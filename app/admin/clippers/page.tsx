"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, Users, UserCheck, UserX } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { ClipperRow, type ClipperRowData } from "@/components/admin/ClipperRow";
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

    const { data: clips } = await supabase.from("clips").select("user_id,status");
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
      .on("postgres_changes", { event: "*", schema: "public", table: "profiles" }, load)
      .on("postgres_changes", { event: "*", schema: "public", table: "clips" }, load)
      .subscribe();
    return () => { supabase.removeChannel(ch); };
  }, [supabase]);

  const filtered = useMemo(() => {
    if (!rows) return [];
    const needle = q.trim().toLowerCase();
    return rows.filter(r => {
      if (filter !== "all" && r.status !== filter) return false;
      if (!needle) return true;
      return r.full_name.toLowerCase().includes(needle) || r.username.toLowerCase().includes(needle) || r.email.toLowerCase().includes(needle);
    });
  }, [rows, q, filter]);

  const tabs: { key: Filter; label: string }[] = [
    { key: "all", label: "All" },
    { key: "active", label: "Active" },
    { key: "suspended", label: "Suspended" }
  ];

  const allCount = rows?.length ?? 0;
  const activeCount = rows?.filter(r => r.status === "active").length ?? 0;
  const suspendedCount = rows?.filter(r => r.status === "suspended").length ?? 0;

  return (
    <div className="fade-up">
      <section className="workspace-accent relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0a0b0d] p-6 md:p-8">
        <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[#ff1f35]/10 blur-3xl" />
        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#ff1f35]/20 bg-[#ff1f35]/[0.06] px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#ff5262]">
            <Users size={12} /> Network
          </div>
          <div className="mt-4 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white">Clippers</h1>
              <p className="mt-2 text-sm text-[#98a0aa]">Manage every clipper registered with AA Clipping.</p>
            </div>
            <div className="flex gap-2 text-xs text-[#8e96a1]">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2"><span className="text-white font-semibold">{allCount}</span> total</div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2"><span className="text-[#35d98b] font-semibold">{activeCount}</span> active</div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2"><span className="text-[#ff5d6d] font-semibold">{suspendedCount}</span> suspended</div>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-6 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
        <div className="relative md:max-w-sm w-full">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-soft" />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search name, username or email…" className="w-full bg-white border border-border rounded-xl pl-10 pr-4 py-3 text-sm focus:border-[#ff1f35] transition-colors" />
        </div>
        <div className="flex gap-2 overflow-x-auto">
          {tabs.map(t => (
            <button key={t.key} onClick={() => setFilter(t.key)} className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm border whitespace-nowrap transition-all ${filter === t.key ? "bg-[#ff1f35] text-white border-[#ff1f35] shadow-[0_8px_22px_rgba(255,31,53,.22)]" : "bg-white border-border text-text-soft hover:text-white hover:bg-white/[0.05]"}`}>
              {t.key === "all" ? <Users size={14} /> : t.key === "active" ? <UserCheck size={14} /> : <UserX size={14} />}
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
          <Empty title={rows.length === 0 ? "No clippers registered yet." : "No matches."} body={rows.length === 0 ? "When clippers sign up, they'll appear here." : "Try a different search or filter."} />
        ) : (
          filtered.map(c => <ClipperRow key={c.id} clipper={c} onChanged={load} />)
        )}
      </div>
    </div>
  );
}
