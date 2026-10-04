"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { ClipRow } from "@/components/dashboard/ClipRow";
import { Empty } from "@/components/dashboard/Empty";
import { SkeletonRow } from "@/components/dashboard/Skeleton";

type Filter = "all" | "pending" | "verified" | "rejected";

type Clip = {
  id: string;
  title: string;
  url: string;
  platform: string;
  status: "pending" | "verified" | "rejected";
  rejection_reason: string | null;
  created_at: string;
};

export default function MyClipsPage() {
  const supabase = createClient();
  const [clips, setClips] = useState<Clip[] | null>(null);
  const [filter, setFilter] = useState<Filter>("all");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const {
        data: { user }
      } = await supabase.auth.getUser();
      if (!user) return;

      const { data } = await supabase
        .from("clips")
        .select("id,title,url,platform,status,rejection_reason,created_at")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (!cancelled) setClips((data ?? []) as Clip[]);
    }
    load();

    const channel = supabase
      .channel("my-clips")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "clips" },
        load
      )
      .subscribe();

    return () => {
      cancelled = true;
      supabase.removeChannel(channel);
    };
  }, [supabase]);

  const filtered = useMemo(() => {
    if (!clips) return [];
    if (filter === "all") return clips;
    return clips.filter(c => c.status === filter);
  }, [clips, filter]);

  const counts = useMemo(() => {
    const all = clips ?? [];
    return {
      all: all.length,
      pending: all.filter(c => c.status === "pending").length,
      verified: all.filter(c => c.status === "verified").length,
      rejected: all.filter(c => c.status === "rejected").length
    };
  }, [clips]);

  const tabs: { key: Filter; label: string }[] = [
    { key: "all", label: "All" },
    { key: "pending", label: "Pending" },
    { key: "verified", label: "Verified" },
    { key: "rejected", label: "Rejected" }
  ];

  return (
    <div className="fade-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
            My Clips
          </h1>
          <p className="mt-1.5 text-text-soft">
            All your submitted clips in one place.
          </p>
        </div>
        <Link
          href="/dashboard/clips/new"
          className="inline-flex items-center gap-2 bg-accent
                     hover:brightness-95 text-text font-medium px-4 py-2.5
                     rounded-xl shadow-[0_4px_14px_rgba(255,201,60,0.35)]
                     transition-all hover:-translate-y-0.5
                     self-start sm:self-auto"
        >
          <PlusCircle size={16} /> Submit Clip
        </Link>
      </div>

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
        {clips === null ? (
          <>
            <SkeletonRow />
            <SkeletonRow />
            <SkeletonRow />
          </>
        ) : filtered.length === 0 ? (
          <Empty
            title={
              filter === "all"
                ? "No clips submitted yet."
                : `No ${filter} clips.`
            }
            body={
              filter === "all"
                ? "Submit your first clip to get started."
                : "Try a different filter or submit a new clip."
            }
            action={
              filter === "all"
                ? {
                    label: "Submit Your First Clip",
                    href: "/dashboard/clips/new"
                  }
                : undefined
            }
          />
        ) : (
          filtered.map(c => <ClipRow key={c.id} clip={c} />)
        )}
      </div>
    </div>
  );
}
