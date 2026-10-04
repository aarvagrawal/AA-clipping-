"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search, ExternalLink } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { StatusBadge } from "@/components/ui/Badge";
import { Empty } from "@/components/dashboard/Empty";

type Filter = "all" | "pending" | "verified" | "rejected";

type Row = {
  id: string;
  title: string;
  url: string;
  platform: string;
  status: "pending" | "verified" | "rejected";
  created_at: string;
  clipper_name: string;
  clipper_username: string;
};

const PLATFORM_LABEL: Record<string, string> = {
  tiktok: "TikTok",
  instagram: "Instagram",
  youtube: "YouTube",
  x: "X",
  other: "Other"
};

export default function AdminClipsClient() {
  const supabase = createClient();
  const searchParams = useSearchParams();
  const initialStatus = (searchParams.get("status") as Filter) || "all";
  const initialQuery = searchParams.get("q") ?? "";

  const [rows, setRows] = useState<Row[] | null>(null);
  const [q, setQ] = useState(initialQuery);
  const [filter, setFilter] = useState<Filter>(initialStatus);

  async function load() {
    const { data } = await supabase
      .from("clips")
      .select(
        `
        id,title,url,platform,status,created_at,
        profiles:user_id ( full_name, username )
      `
      )
      .order("created_at", { ascending: false });

    setRows(
      (data ?? []).map((c: any) => ({
        id: c.id,
        title: c.title,
        url: c.url,
        platform: c.platform,
        status: c.status,
        created_at: c.created_at,
        clipper_name: c.profiles?.full_name ?? "Unknown",
        clipper_username: c.profiles?.username ?? "unknown"
      }))
    );
  }

  useEffect(() => {
    load();

    const ch = supabase
      .channel("admin-clips")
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
        r.title.toLowerCase().includes(needle) ||
        r.clipper_name.toLowerCase().includes(needle) ||
        r.clipper_username.toLowerCase().includes(needle)
      );
    });
  }, [rows, q, filter]);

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
    { key: "all", label: "All" },
    { key: "pending", label: "Pending" },
    { key: "verified", label: "Verified" },
    { key: "rejected", label: "Rejected" }
  ];

  return (
    <div className="fade-up">
      <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
        Clip Submissions
      </h1>
      <p className="mt-1.5 text-text-soft">
        Review, verify or reject clips submitted by your clippers.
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
            placeholder="Search by title, clipper or username…"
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
      </div>

      <div className="mt-6">
        {rows === null ? (
          <div className="space-y-3">
            <div className="h-16 rounded-2xl shimmer" />
            <div className="h-16 rounded-2xl shimmer" />
            <div className="h-16 rounded-2xl shimmer" />
          </div>
        ) : filtered.length === 0 ? (
          <Empty
            title={
              filter === "all" && !q
                ? "No submissions yet."
                : filter === "pending" && !q
                ? "No pending clips to review."
                : "No matches."
            }
            body={
              filter === "all" && !q
                ? "Once clippers start submitting, they'll appear here."
                : undefined
            }
          />
        ) : (
          <>
            {/* Desktop table */}
            <div
              className="hidden md:block bg-white border border-border
                         rounded-2xl overflow-hidden"
            >
              <table className="w-full text-sm">
                <thead className="bg-bg border-b border-border text-text-soft">
                  <tr>
                    <th className="text-left font-medium px-5 py-3">
                      Clipper
                    </th>
                    <th className="text-left font-medium px-5 py-3">Title</th>
                    <th className="text-left font-medium px-5 py-3">
                      Platform
                    </th>
                    <th className="text-left font-medium px-5 py-3">
                      Submitted
                    </th>
                    <th className="text-left font-medium px-5 py-3">Status</th>
                    <th className="px-5 py-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(r => (
                    <tr
                      key={r.id}
                      className="border-b border-border last:border-0
                                 hover:bg-primary-soft/30 transition-colors"
                    >
                      <td className="px-5 py-3.5">
                        <div className="font-medium">{r.clipper_name}</div>
                        <div className="text-xs text-text-soft">
                          @{r.clipper_username}
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <a
                          href={r.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5
                                     hover:text-primary-dark transition-colors
                                     max-w-[240px] truncate"
                        >
                          {r.title}{" "}
                          <ExternalLink size={12} className="shrink-0" />
                        </a>
                      </td>
                      <td className="px-5 py-3.5 text-text-soft">
                        {PLATFORM_LABEL[r.platform] ?? r.platform}
                      </td>
                      <td className="px-5 py-3.5 text-text-soft">
                        {new Date(r.created_at).toLocaleDateString()}
                      </td>
                      <td className="px-5 py-3.5">
                        <StatusBadge status={r.status} />
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <Link
                          href={`/admin/clips/${r.id}`}
                          className="text-primary-dark font-medium
                                     hover:underline text-sm"
                        >
                          Review
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="md:hidden space-y-3">
              {filtered.map(r => (
                <Link
                  key={r.id}
                  href={`/admin/clips/${r.id}`}
                  className="block bg-white border border-border rounded-2xl p-4
                             hover:shadow-lift transition-shadow"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="font-medium truncate">{r.title}</div>
                      <div className="mt-1 text-xs text-text-soft truncate">
                        {r.clipper_name} · @{r.clipper_username}
                      </div>
                      <div className="mt-1 text-xs text-text-soft">
                        {PLATFORM_LABEL[r.platform] ?? r.platform} ·{" "}
                        {new Date(r.created_at).toLocaleDateString()}
                      </div>
                    </div>
                    <StatusBadge status={r.status} />
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
