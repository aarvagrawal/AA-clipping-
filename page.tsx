"use client";

import { useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import {
  VerificationRow,
  type VerificationRowData
} from "@/components/admin/VerificationRow";
import { Empty } from "@/components/dashboard/Empty";

type Filter = "all" | "pending" | "verified" | "rejected";

export default function AdminVerificationsPage() {
  const supabase = createClient();
  const [rows, setRows] = useState<VerificationRowData[] | null>(null);
  const [filter, setFilter] = useState<Filter>("pending");

  async function load() {
    const { data } = await supabase
      .from("channel_verifications")
      .select(
        `
        id,platform,username,verification_code,status,rejection_reason,
        created_at,verified_at,
        profiles:user_id ( full_name, username, email )
      `
      )
      .order("created_at", { ascending: false });

    setRows(
      (data ?? []).map((r: any) => ({
        id: r.id,
        platform: r.platform,
        username: r.username,
        verification_code: r.verification_code,
        status: r.status,
        rejection_reason: r.rejection_reason,
        created_at: r.created_at,
        verified_at: r.verified_at,
        clipper_name: r.profiles?.full_name ?? "Unknown",
        clipper_username: r.profiles?.username ?? "unknown",
        clipper_email: r.profiles?.email ?? ""
      }))
    );
  }

  useEffect(() => {
    load();

    const ch = supabase
      .channel("admin-verifications")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "channel_verifications" },
        load
      )
      .subscribe();

    return () => {
      supabase.removeChannel(ch);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = useMemo(() => {
    if (!rows) return [];
    if (filter === "all") return rows;
    return rows.filter(r => r.status === filter);
  }, [rows, filter]);

  const counts = useMemo(() => {
    const all = rows ?? [];
    return {
      all: all.length,
      pending: all.filter(r => r.status === "pending").length,
      verified: all.filter(r => r.status === "verified").length,
      rejected: all.filter(r => r.status === "rejected").length
    };
  }, [rows]);

  const tabs: { key: Filter; label: string }[] = [
    { key: "pending", label: "Pending" },
    { key: "verified", label: "Verified" },
    { key: "rejected", label: "Rejected" },
    { key: "all", label: "All" }
  ];

  return (
    <div className="fade-up">
      <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
        Channel Verification
      </h1>
      <p className="mt-1.5 text-text-soft">
        Review channel verification requests from your clippers.
      </p>

      <div className="mt-6 flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
        {tabs.map(t => (
          <button
            key={t.key}
            onClick={() => setFilter(t.key)}
            className={`px-4 py-2 rounded-xl text-sm whitespace-nowrap border
              transition-all ${
                filter === t.key
                  ? "bg-primary text-white border-primary shadow-[0_4px_14px_rgba(77,166,255,0.35)]"
                  : "bg-white border-border text-text-soft hover:bg-primary-soft/50"
              }`}
          >
            {t.label}
            <span
              className={`ml-2 text-xs ${
                filter === t.key ? "text-white/80" : "text-text-soft"
              }`}
            >
              {counts[t.key]}
            </span>
          </button>
        ))}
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
              filter === "pending"
                ? "You're all caught up."
                : filter === "all" && (rows?.length ?? 0) === 0
                ? "No verification requests yet."
                : `No ${filter} requests.`
            }
            body={
              filter === "pending"
                ? "There are no pending channel verifications to review."
                : undefined
            }
          />
        ) : (
          filtered.map(r => (
            <VerificationRow key={r.id} request={r} onChanged={load} />
          ))
        )}
      </div>
    </div>
  );
}
