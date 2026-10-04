"use client";

import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import {
  ClipperRow,
  type ClipperRowData
} from "@/components/admin/ClipperRow";
import { Empty } from "@/components/dashboard/Empty";

type Filter = "all" | "active" | "suspended";

export default function AdminClippersPage() {
  const supabase = createClient();
  const [rows, setRows] = useState<ClipperRowData[] | null>(null);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  async function load() {
    const { data: profiles } = await supabase
      .from("profiles")
      .select("id,full_name,username,email,status,created_at,role")
      .eq("role", "clipper")
      .order("created_at", { ascending: false });

    const { data: clips } = await supabase
      .from("clips")
      .select("user_id,status");

    const clipMap = new Map<string, { total: number; verified: number }>();
    (clips ?? []).forEach((c: any) => {
      const cur = clipMap.get(c.user_id) ?? { total: 0, verified: 0 };
      cur.total += 1;
      if (c.status === "verified") cur.verified += 1;
      clipMap.set(c.user_id, cur);
    });

    setRows(
      (profiles ?? []).map((p: any) => {
        const c = clipMap.get(p.id) ?? { total: 0, verified: 0 };
        return {
          id: p.id,
          full_name: p.full_name,
          username: p.username,
          email: p.email,
          status: p.status,
          created_at: p.created_at,
          clip_count: c.total,
          verified_count: c.verified
        };
      })
    );
  }

  useEffect(() => {
    load();

    const ch = supabase
      .channel("admin-clippers")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "profiles" },
        load
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "clips" },
        load
      )
      .subscribe();

    return () => {
      supabase.removeChannel(ch);
    };
  }, [supabase]);

  const filtered = useMemo(() => {
    if (!rows) return [];
    const needle = q.trim().toLowerCase();

    return rows.filter(r => {
      if (filter !== "all" && r.status !== filter) return false;
      if (!needle) return true;
      return (
        r.full_name.toLowerCase().includes(needle) ||
        r.username.toLowerCase().includes(needle) ||
        r.email.toLowerCase().includes(needle)
      );
    });
  }, [rows, q, filter]);

  const tabs: { key: Filter; label: string }[] = [
    { key: "all", label: "All" },
    { key: "active", label: "Active" },
    { key: "suspended", label: "Suspended" }
  ];

  return (
    <div className="fade-up">
      <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
        Clippers
      </h1>
      <p className="mt-1.5 text-text-soft">
        Every clipper registered with AA Clipping.
      </p>

      <div
        className="mt-6 flex flex-col md:flex-row gap-3 md:items-center
                   md:justify-between"
      >
        <div className="relative md:max-w-sm w-full">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2
                       text-text-soft"
          />
          <input
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder="Search clippers…"
            className="w-full bg-white border border-border rounded-xl
                       pl-10 pr-4 py-2.5 text-sm
                       focus:border-primary transition-colors"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto">
          {tabs.map(t => (
            <button
              key={t.key}
              onClick={() => setFilter(t.key)}
              className={`px-4 py-2 rounded-xl text-sm border whitespace-nowrap
                transition-all ${
                  filter === t.key
                    ? "bg-primary text-white border-primary shadow-[0_4px_14px_rgba(77,166,255,0.35)]"
                    : "bg-white border-border text-text-soft hover:bg-primary-soft/50"
                }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 space-y-3">
        {rows === null ? (
          <>
            <div className="h-24 rounded-2xl shimmer" />
            <div className="h-24 rounded-2xl shimmer" />
            <div className="h-24 rounded-2xl shimmer" />
          </>
        ) : filtered.length === 0 ? (
          <Empty
            title={
              rows.length === 0
                ? "No clippers registered yet."
                : "No matches."
            }
            body={
              rows.length === 0
                ? "When clippers sign up, they'll appear here."
                : "Try a different search or filter."
            }
          />
        ) : (
          filtered.map(c => (
            <ClipperRow key={c.id} clipper={c} onChanged={load} />
          ))
        )}
      </div>
    </div>
  );
}
