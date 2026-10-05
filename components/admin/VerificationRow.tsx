"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BadgeCheck,
  XCircle,
  Clock,
  Copy,
  Check,
  Save,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { StatusBadge } from "@/components/ui/Badge";
import { useToast } from "@/lib/toast";

export type VerificationRowData = {
  id: string;
  platform: "instagram" | "youtube" | "tiktok";
  username: string;
  verification_code: string | null;
  status: "pending" | "verified" | "rejected";
  rejection_reason: string | null;
  created_at: string;
  verified_at: string | null;
  clipper_name: string;
  clipper_username: string;
  clipper_email: string;
};

const PLATFORM_LABEL: Record<string, string> = {
  instagram: "Instagram",
  youtube: "YouTube",
  tiktok: "TikTok",
};

export function VerificationRow({
  request,
  onChanged,
}: {
  request: VerificationRowData;
  onChanged: () => void;
}) {
  const supabase = createClient();
  const toast = useToast();

  const [verifyOpen, setVerifyOpen] = useState(false);
  const [rejectOpen, setRejectOpen] = useState(false);

  const [reason, setReason] = useState("");

  const [code, setCode] = useState(request.verification_code ?? "");
  const [savingCode, setSavingCode] = useState(false);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  async function saveCode() {
    const cleanCode = code.trim();

    if (!cleanCode) {
      toast.push("error", "Enter a verification code.");
      return;
    }

    if (cleanCode.length > 100) {
      toast.push("error", "Verification code is too long.");
      return;
    }

    setSavingCode(true);
    setError(null);

    const { error } = await supabase
      .from("channel_verifications")
      .update({
        verification_code: cleanCode,
      })
      .eq("id", request.id);

    if (error) {
      console.error("Save verification code error:", error);

      setSavingCode(false);
      setError("Could not save the verification code.");

      toast.push("error", "Could not save verification code.");
      return;
    }

    setSavingCode(false);

    toast.push("success", "Verification code sent to the clipper.");

    onChanged();
  }

  async function verify() {
    if (!code.trim()) {
      setError("Enter and save a verification code before verifying.");
      return;
    }

    setBusy(true);
    setError(null);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setBusy(false);
      setError("Session expired.");
      return;
    }

    const { error } = await supabase
      .from("channel_verifications")
      .update({
        status: "verified",
        verified_by: user.id,
        verified_at: new Date().toISOString(),
        rejection_reason: null,
      })
      .eq("id", request.id);

    if (error) {
      console.error("Verify channel error:", error);

      setBusy(false);
      setError("Could not verify this request. Please try again.");
      toast.push("error", "Could not verify.");
      return;
    }

    setBusy(false);
    setVerifyOpen(false);

    toast.push("success", "Channel verified.");

    onChanged();
  }

  async function reject() {
    setBusy(true);
    setError(null);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setBusy(false);
      setError("Session expired.");
      return;
    }

    const { error } = await supabase
      .from("channel_verifications")
      .update({
        status: "rejected",
        rejection_reason: reason.trim() || null,
        verified_by: null,
        verified_at: null,
      })
      .eq("id", request.id);

    if (error) {
      console.error("Reject verification error:", error);

      setBusy(false);
      setError("Could not reject this request. Please try again.");
      toast.push("error", "Could not reject.");
      return;
    }

    setBusy(false);
    setRejectOpen(false);
    setReason("");

    toast.push("success", "Request rejected.");

    onChanged();
  }

  async function copyCode() {
    if (!code.trim()) {
      toast.push("error", "No verification code has been assigned yet.");
      return;
    }

    try {
      await navigator.clipboard.writeText(code.trim());

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 1500);
    } catch {
      toast.push("error", "Could not copy code.");
    }
  }

  const submitted = new Date(request.created_at).toLocaleDateString(
    undefined,
    {
      month: "short",
      day: "numeric",
      year: "numeric",
    }
  );

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-white border border-border rounded-2xl p-4 sm:p-5 hover:shadow-lift transition-shadow"
      >
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          {/* Clipper */}
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div
              className="w-10 h-10 rounded-full bg-gradient-to-br
                         from-primary to-accent flex items-center justify-center
                         text-white text-sm font-semibold shrink-0"
            >
              {(request.clipper_name || request.clipper_username)
                .charAt(0)
                .toUpperCase()}
            </div>

            <div className="min-w-0">
              <div className="font-medium truncate">
                {request.clipper_name}
              </div>

              <div className="text-xs text-text-soft truncate">
                @{request.clipper_username}
              </div>

              {request.clipper_email && (
                <div className="text-xs text-text-soft truncate">
                  {request.clipper_email}
                </div>
              )}
            </div>
          </div>

          {/* Platform */}
          <div className="min-w-0 lg:w-48">
            <div className="text-xs text-text-soft">Platform</div>

            <div className="font-medium text-sm">
              {PLATFORM_LABEL[request.platform] ?? request.platform}
            </div>

            <div className="text-xs text-text-soft truncate">
              @{request.username}
            </div>
          </div>

          {/* Manual Code */}
          <div className="min-w-0 lg:w-64">
            <div className="text-xs text-text-soft mb-1.5">
              Verification Code
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Enter code"
                disabled={savingCode || request.status === "verified"}
                className="min-w-0 flex-1 bg-white border border-border rounded-xl px-3 py-2 text-sm font-mono focus:outline-none focus:border-primary disabled:bg-gray-50"
              />

              <button
                type="button"
                onClick={saveCode}
                disabled={
                  savingCode ||
                  request.status === "verified" ||
                  !code.trim()
                }
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-primary text-white text-sm disabled:opacity-50 hover:opacity-90 transition-opacity"
                title="Save code"
              >
                <Save size={14} />

                <span className="hidden sm:inline">
                  {savingCode ? "Saving..." : "Save"}
                </span>
              </button>

              <button
                type="button"
                onClick={copyCode}
                disabled={!code.trim()}
                className="inline-flex items-center justify-center px-3 py-2 rounded-xl border border-border text-primary-dark disabled:opacity-40"
                title="Copy code"
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
              </button>
            </div>

            <div className="mt-1 text-[11px] text-text-soft">
              Enter the code manually. It will appear on the clipper's
              dashboard.
            </div>
          </div>

          {/* Date */}
          <div className="lg:w-32">
            <div className="text-xs text-text-soft">Requested</div>

            <div className="text-sm font-medium whitespace-nowrap">
              {submitted}
            </div>
          </div>

          {/* Status */}
          <div className="shrink-0">
            <StatusBadge status={request.status} />
          </div>

          {/* Actions */}
          {request.status === "pending" && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setError(null);
                  setVerifyOpen(true);
                }}
                className="inline-flex items-center gap-1.5 text-sm px-3 py-2 rounded-xl border border-success/30 text-success hover:bg-success/5 transition-colors"
              >
                <BadgeCheck size={14} />
                Verify
              </button>

              <button
                type="button"
                onClick={() => {
                  setError(null);
                  setRejectOpen(true);
                }}
                className="inline-flex items-center gap-1.5 text-sm px-3 py-2 rounded-xl border border-danger/30 text-danger hover:bg-danger/5 transition-colors"
              >
                <XCircle size={14} />
                Reject
              </button>
            </div>
          )}

          {request.status !== "pending" && (
            <div className="shrink-0 text-xs text-text-soft flex items-center gap-1">
              <Clock size={12} />
              Reviewed
            </div>
          )}
        </div>

        {/* Rejection reason */}
        {request.status === "rejected" &&
          request.rejection_reason && (
            <div
              className="mt-3 p-2.5 rounded-xl bg-danger/5 border border-danger/20
                         text-xs text-danger"
            >
              <span className="font-medium">Reason: </span>
              {request.rejection_reason}
            </div>
          )}
      </motion.div>

      {/* Verify Modal */}
      <Modal
        open={verifyOpen}
        onClose={() => !busy && setVerifyOpen(false)}
        title="Verify this channel?"
      >
        <p className="text-sm text-text-soft">
          <strong className="text-text">
            {request.clipper_name}
          </strong>
          's {PLATFORM_LABEL[request.platform]} channel (
          <span className="font-mono">@{request.username}</span>) will
          be marked as{" "}
          <strong className="text-success">Verified</strong>.
        </p>

        <div className="mt-4 p-3 rounded-xl bg-primary-soft border border-primary/20">
          <div className="text-xs text-text-soft">
            Verification code
          </div>

          <div className="mt-1 font-mono font-bold text-primary-dark">
            {code || "No code assigned"}
          </div>
        </div>

        {!code.trim() && (
          <div className="mt-3 p-3 rounded-xl bg-warning/5 border border-warning/20 text-sm text-warning">
            Please enter and save a verification code before verifying
            this channel.
          </div>
        )}

        {error && (
          <div className="mt-4 p-3 rounded-xl bg-danger/5 border border-danger/20 text-sm text-danger">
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
            loadingText="Verifying..."
            disabled={!code.trim()}
          >
            VERIFY CHANNEL
          </Button>
        </div>
      </Modal>

      {/* Reject Modal */}
      <Modal
        open={rejectOpen}
        onClose={() => !busy && setRejectOpen(false)}
        title="Reject this verification?"
      >
        <p className="text-sm text-text-soft">
          The clipper will see this rejection and can submit a new
          request later.
        </p>

        <div className="mt-4">
          <label className="block text-sm font-medium mb-1.5">
            Reason for rejection (optional)
          </label>

          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="e.g. Verification code not found in bio."
            rows={3}
            maxLength={400}
            className="w-full bg-white border border-border rounded-xl px-4 py-2.5 text-sm focus:border-primary transition-colors resize-none"
          />
        </div>

        {error && (
          <div className="mt-4 p-3 rounded-xl bg-danger/5 border border-danger/20 text-sm text-danger">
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
            loadingText="Rejecting..."
          >
            REJECT REQUEST
          </Button>
        </div>
      </Modal>
    </>
  );
}
