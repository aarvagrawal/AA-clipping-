"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ExternalLink,
  BadgeCheck,
  XCircle,
  Clock
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { Card } from "@/components/ui/Card";
import { useToast } from "@/lib/toast";

const PLATFORM_LABEL: Record<string, string> = {
  tiktok: "TikTok",
  instagram: "Instagram",
  youtube: "YouTube",
  x: "X",
  other: "Other"
};

export type ClipFull = {
  id: string;
  title: string;
  url: string;
  platform: string;
  status: "pending" | "verified" | "rejected";
  rejection_reason: string | null;
  created_at: string;
  verified_at: string | null;
  rejected_at: string | null;
  verifier_name: string | null;
  rejecter_name: string | null;
  clipper: {
    id: string;
    full_name: string;
    username: string;
    email: string;
  };
};

export function ClipReview({ clip }: { clip: ClipFull }) {
  const router = useRouter();
  const supabase = createClient();
  const toast = useToast();

  const [verifyOpen, setVerifyOpen] = useState(false);
  const [rejectOpen, setRejectOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function verify() {
    setBusy(true);
    setError(null);

    const {
      data: { user }
    } = await supabase.auth.getUser();
    if (!user) {
      setBusy(false);
      setError("Session expired.");
      return;
    }

    const { error } = await supabase
      .from("clips")
      .update({
        status: "verified",
        verified_by: user.id,
        verified_at: new Date().toISOString(),
        rejected_by: null,
        rejected_at: null,
        rejection_reason: null
      })
      .eq("id", clip.id);

    if (error) {
      setBusy(false);
      setError("Could not verify this clip. Please try again.");
      toast.push("error", "Could not verify clip.");
      return;
    }

    setBusy(false);
    setVerifyOpen(false);
    toast.push("success", "Clip verified successfully.");
    router.push("/admin/clips");
    router.refresh();
  }

  async function reject() {
    setBusy(true);
    setError(null);

    const {
      data: { user }
    } = await supabase.auth.getUser();
    if (!user) {
      setBusy(false);
      setError("Session expired.");
      return;
    }

    const { error } = await supabase
      .from("clips")
      .update({
        status: "rejected",
        rejected_by: user.id,
        rejected_at: new Date().toISOString(),
        rejection_reason: reason.trim() || null,
        verified_by: null,
        verified_at: null
      })
      .eq("id", clip.id);

    if (error) {
      setBusy(false);
      setError("Could not reject this clip. Please try again.");
      toast.push("error", "Could not reject clip.");
      return;
    }

    setBusy(false);
    setRejectOpen(false);
    toast.push("success", "Clip rejected.");
    router.push("/admin/clips");
    router.refresh();
  }

  const submitted = new Date(clip.created_at).toLocaleString();
  const verifiedAt = clip.verified_at
    ? new Date(clip.verified_at).toLocaleString()
    : null;
  const rejectedAt = clip.rejected_at
    ? new Date(clip.rejected_at).toLocaleString()
    : null;

  return (
    <div className="fade-up max-w-3xl">
      <Link
        href="/admin/clips"
        className="inline-flex items-center gap-2 text-sm text-text-soft
                   hover:text-text transition-colors"
      >
        <ArrowLeft size={14} /> Back to submissions
      </Link>

      <div className="mt-4 flex items-center gap-3 flex-wrap">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
          Review Clip
        </h1>
        <StatusBadge status={clip.status} />
      </div>

      <Card className="mt-8 p-6">
        <h2 className="text-xs uppercase tracking-wider text-text-soft font-medium">
          Clip Details
        </h2>

        <div className="mt-4 space-y-4">
          <div>
            <div className="text-xs text-text-soft">Title</div>
            <div className="mt-0.5 font-medium">{clip.title}</div>
          </div>

          <div>
            <div className="text-xs text-text-soft">URL</div>
            <a
              href={clip.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-0.5 inline-flex items-center gap-1.5
                         text-primary-dark hover:underline break-all"
            >
              {clip.url} <ExternalLink size={12} className="shrink-0" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-xs text-text-soft">Platform</div>
              <div className="mt-0.5 font-medium">
                {PLATFORM_LABEL[clip.platform] ?? clip.platform}
              </div>
            </div>
            <div>
              <div className="text-xs text-text-soft">Submitted</div>
              <div className="mt-0.5 font-medium">{submitted}</div>
            </div>
          </div>

          {verifiedAt && (
            <div
              className="p-3 rounded-xl bg-success/5 border border-success/20
                         text-sm text-success"
            >
              Verified {verifiedAt}
              {clip.verifier_name && ` by ${clip.verifier_name}`}
            </div>
          )}
          {rejectedAt && (
            <div
              className="p-3 rounded-xl bg-danger/5 border border-danger/20
                         text-sm text-danger"
            >
              Rejected {rejectedAt}
              {clip.rejecter_name && ` by ${clip.rejecter_name}`}
              {clip.rejection_reason && (
                <div className="mt-1 text-text">
                  <span className="font-medium">Reason: </span>
                  {clip.rejection_reason}
                </div>
              )}
            </div>
          )}
        </div>
      </Card>

      <Card className="mt-6 p-6">
        <h2 className="text-xs uppercase tracking-wider text-text-soft font-medium">
          Clipper
        </h2>
        <div className="mt-4 flex items-center gap-3">
          <div
            className="w-11 h-11 rounded-full bg-gradient-to-br
                       from-primary to-accent flex items-center justify-center
                       text-white font-semibold"
          >
            {(clip.clipper.full_name || clip.clipper.username)
              .charAt(0)
              .toUpperCase()}
          </div>
          <div>
            <div className="font-medium">{clip.clipper.full_name}</div>
            <div className="text-sm text-text-soft">
              @{clip.clipper.username} · {clip.clipper.email}
            </div>
          </div>
        </div>
      </Card>

      {clip.status === "pending" ? (
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <Button
            variant="success"
            size="lg"
            className="flex-1"
            onClick={() => setVerifyOpen(true)}
          >
            <BadgeCheck size={18} /> VERIFY CLIP
          </Button>
          <Button
            variant="danger"
            size="lg"
            className="flex-1"
            onClick={() => setRejectOpen(true)}
          >
            <XCircle size={18} /> REJECT CLIP
          </Button>
        </div>
      ) : (
        <div
          className="mt-8 p-4 rounded-2xl bg-bg border border-border
                     text-sm text-text-soft flex items-center gap-3"
        >
          <Clock size={16} />
          This clip has already been {clip.status}. No further action needed.
        </div>
      )}

      <Modal
        open={verifyOpen}
        onClose={() => !busy && setVerifyOpen(false)}
        title="Confirm this clip?"
      >
        <p className="text-sm text-text-soft">
          The clip status will change to{" "}
          <strong className="text-success">Verified</strong>. This will be
          visible to the clipper immediately.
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
            onClick={() => setVerifyOpen(false)}
            disabled={busy}
          >
            Cancel
          </Button>
          <Button
            variant="success"
            onClick={verify}
            loading={busy}
            loadingText="Verifying…"
          >
            VERIFY CLIP
          </Button>
        </div>
      </Modal>

      <Modal
        open={rejectOpen}
        onClose={() => !busy && setRejectOpen(false)}
        title="Reject this submission?"
      >
        <p className="text-sm text-text-soft">
          The clipper will see this rejection. Optionally explain why.
        </p>
        <div className="mt-4">
          <label className="block text-sm font-medium mb-1.5">
            Reason for rejection (optional)
          </label>
          <textarea
            value={reason}
            onChange={e => setReason(e.target.value)}
            placeholder="e.g. Link could not be verified."
            rows={3}
            maxLength={400}
            className="w-full bg-white border border-border rounded-xl
                       px-4 py-2.5 text-sm focus:border-primary
                       transition-colors resize-none"
          />
        </div>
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
            onClick={() => setRejectOpen(false)}
            disabled={busy}
          >
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={reject}
            loading={busy}
            loadingText="Rejecting…"
          >
            REJECT CLIP
          </Button>
        </div>
      </Modal>
    </div>
  );
}
