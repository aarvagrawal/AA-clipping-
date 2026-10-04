"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { UserCheck, UserX, Eye } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/lib/toast";

export type ClipperRowData = {
  id: string;
  full_name: string;
  username: string;
  email: string;
  status: "active" | "suspended";
  created_at: string;
  clip_count: number;
  verified_count: number;
};

export function ClipperRow({
  clipper,
  onChanged
}: {
  clipper: ClipperRowData;
  onChanged: () => void;
}) {
  const supabase = createClient();
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const nextStatus = clipper.status === "active" ? "suspended" : "active";
  const isSuspend = nextStatus === "suspended";

  async function confirm() {
    setBusy(true);
    setError(null);

    const { error } = await supabase
      .from("profiles")
      .update({ status: nextStatus })
      .eq("id", clipper.id);

    if (error) {
      setBusy(false);
      setError("Could not update this clipper. Please try again.");
      toast.push("error", "Could not update clipper.");
      return;
    }

    setBusy(false);
    setOpen(false);
    toast.push(
      "success",
      isSuspend ? "Clipper suspended." : "Clipper reactivated."
    );
    onChanged();
  }

  const joined = new Date(clipper.created_at).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric"
  });

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-white border border-border rounded-2xl p-4 sm:p-5
                   hover:shadow-lift transition-shadow"
      >
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div
              className="w-10 h-10 rounded-full bg-gradient-to-br
                         from-primary to-accent flex items-center justify-center
                         text-white text-sm font-semibold shrink-0"
            >
              {(clipper.full_name || clipper.username).charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="font-medium truncate">{clipper.full_name}</div>
              <div className="text-xs text-text-soft truncate">
                @{clipper.username} · {clipper.email}
              </div>
            </div>
          </div>

          <div
            className="grid grid-cols-3 lg:flex lg:items-center gap-4
                       lg:gap-8 text-sm"
          >
            <div>
              <div className="text-xs text-text-soft">Clips</div>
              <div className="font-semibold">{clipper.clip_count}</div>
            </div>
            <div>
              <div className="text-xs text-text-soft">Verified</div>
              <div className="font-semibold text-success">
                {clipper.verified_count}
              </div>
            </div>
            <div>
              <div className="text-xs text-text-soft">Joined</div>
              <div className="font-semibold whitespace-nowrap">{joined}</div>
            </div>
          </div>

          <span
            className={`self-start lg:self-center text-xs font-medium
              px-2.5 py-1 rounded-full border whitespace-nowrap ${
                clipper.status === "active"
                  ? "bg-success/10 text-success border-success/25"
                  : "bg-warning/10 text-warning border-warning/25"
              }`}
          >
            {clipper.status === "active" ? "Active" : "Suspended"}
          </span>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href={`/admin/clips?q=${encodeURIComponent(clipper.username)}`}
              className="inline-flex items-center gap-1.5 text-sm px-3 py-2
                         rounded-xl border border-border bg-white
                         hover:bg-primary-soft transition-colors"
            >
              <Eye size={14} /> View
            </Link>
            <button
              onClick={() => setOpen(true)}
              className={`inline-flex items-center gap-1.5 text-sm px-3 py-2
                rounded-xl border transition-colors ${
                  isSuspend
                    ? "border-warning/30 text-warning hover:bg-warning/5"
                    : "border-success/30 text-success hover:bg-success/5"
                }`}
            >
              {isSuspend ? (
                <>
                  <UserX size={14} /> Suspend
                </>
              ) : (
                <>
                  <UserCheck size={14} /> Reactivate
                </>
              )}
            </button>
          </div>
        </div>
      </motion.div>

      <Modal
        open={open}
        onClose={() => !busy && setOpen(false)}
        title={isSuspend ? "Suspend this clipper?" : "Reactivate this clipper?"}
      >
        <p className="text-sm text-text-soft">
          {isSuspend ? (
            <>
              <strong className="text-text">{clipper.full_name}</strong> will
              no longer be able to submit new clips. They can still sign in and
              see their existing submissions.
            </>
          ) : (
            <>
              <strong className="text-text">{clipper.full_name}</strong> will
              be able to submit new clips again.
            </>
          )}
        </p>

        {error && (
          <div
            className="mt-4 p-3 rounded-xl bg-danger/5 border border-danger/20
                       text-sm text-danger"
          >
            {error}
          </div>
        )}

        <div className="mt-6 flex justify-end gap-3">
          <Button
            variant="outline"
            onClick={() => setOpen(false)}
            disabled={busy}
          >
            Cancel
          </Button>
          <Button
            variant={isSuspend ? "danger" : "success"}
            onClick={confirm}
            loading={busy}
            loadingText="Updating…"
          >
            {isSuspend ? "SUSPEND CLIPPER" : "REACTIVATE CLIPPER"}
          </Button>
        </div>
      </Modal>
    </>
  );
}
