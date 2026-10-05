"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Instagram,
  Youtube,
  Music2,
  BadgeCheck,
  XCircle,
  Clock,
  Copy,
  Check,
  Plus,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/lib/toast";

type Platform = "instagram" | "youtube" | "tiktok";

type Verification = {
  id: string;
  platform: Platform;
  username: string;
  verification_code: string;
  status: "pending" | "verified" | "rejected";
  rejection_reason: string | null;
  verified_at: string | null;
  created_at: string;
};

const PLATFORMS: {
  key: Platform;
  label: string;
  icon: typeof Instagram;
  placeholder: string;
}[] = [
  {
    key: "instagram",
    label: "Instagram",
    icon: Instagram,
    placeholder: "@yourhandle",
  },
  {
    key: "youtube",
    label: "YouTube",
    icon: Youtube,
    placeholder: "@yourchannel",
  },
  {
    key: "tiktok",
    label: "TikTok",
    icon: Music2,
    placeholder: "@yourhandle",
  },
];

function generateCode(): string {
  const chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const arr = new Uint32Array(5);
  crypto.getRandomValues(arr);

  let out = "";

  for (let i = 0; i < 5; i++) {
    out += chars[arr[i] % chars.length];
  }

  return `AA-${out}`;
}

export function VerificationCard() {
  const supabase = createClient();
  const toast = useToast();

  const [items, setItems] = useState<Verification[] | null>(null);
  const [expanded, setExpanded] = useState<Platform | null>(null);
  const [username, setUsername] = useState("");
  const [busy, setBusy] = useState<Platform | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function load() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data, error } = await supabase
      .from("channel_verifications")
      .select(
        "id,platform,username,verification_code,status,rejection_reason,verified_at,created_at"
      )
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Channel verification load error:", error);
      return;
    }

    setItems((data ?? []) as Verification[]);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function latestFor(platform: Platform): Verification | undefined {
    return items?.find((i) => i.platform === platform);
  }

  async function submit(platform: Platform) {
    const raw = username.trim().replace(/^@+/, "");

    if (!raw) {
      setErrors({ [platform]: "Username is required." });
      return;
    }

    if (!/^[a-zA-Z0-9._-]{2,30}$/.test(raw)) {
      setErrors({
        [platform]:
          "Use 2–30 letters, numbers, dots, dashes or underscores.",
      });
      return;
    }

    setErrors({});
    setBusy(platform);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setBusy(null);
      toast.push("error", "Session expired. Please sign in again.");
      return;
    }

    for (let attempt = 0; attempt < 3; attempt++) {
      const code = generateCode();

      const { error } = await supabase
        .from("channel_verifications")
        .insert({
          user_id: user.id,
          platform,
          username: raw,
          verification_code: code,
        });

      if (!error) {
        setBusy(null);
        setExpanded(null);
        setUsername("");

        toast.push("success", "Verification request submitted.");

        await load();
        return;
      }

      console.error("Channel verification submit error:", {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code,
      });

      const msg = error.message.toLowerCase();

      if (
        msg.includes("verification_code") &&
        (msg.includes("duplicate") || msg.includes("unique"))
      ) {
        continue;
      }

      if (msg.includes("cv_one_pending") || msg.includes("unique")) {
        setBusy(null);

        toast.push(
          "error",
          "You already have a pending request for this platform."
        );

        await load();
        return;
      }

      if (
        msg.includes("row-level security") ||
        msg.includes("policy") ||
        error.code === "42501"
      ) {
        setBusy(null);

        toast.push(
          "error",
          "Supabase blocked this submission. Check the channel_verifications INSERT policy."
        );

        return;
      }

      setBusy(null);

      toast.push(
        "error",
        error.message || "Could not submit. Please try again."
      );

      return;
    }

    setBusy(null);

    toast.push(
      "error",
      "Could not generate a unique code. Please try again."
    );
  }

  async function copyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(code);

      toast.push("success", "Code copied to clipboard.");

      setTimeout(() => setCopied(null), 1800);
    } catch {
      toast.push(
        "error",
        "Copy failed — please select the code manually."
      );
    }
  }

  return (
    <div className="grid gap-5 md:grid-cols-3">
      {PLATFORMS.map((p) => {
        const record = latestFor(p.key);
        const isExpanded = expanded === p.key;
        const isBusy = busy === p.key;
        const Icon = p.icon;
        const fieldError = errors[p.key];

        return (
          <motion.div
            key={p.key}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="bg-white border border-border rounded-2xl p-5 shadow-card flex flex-col"
          >
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl bg-primary-soft
                           flex items-center justify-center text-primary-dark"
              >
                <Icon size={20} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="font-semibold">{p.label}</div>

                {record && (
                  <div className="text-xs text-text-soft truncate">
                    @{record.username}
                  </div>
                )}
              </div>

              {record?.status === "verified" && (
                <BadgeCheck size={18} className="text-success shrink-0" />
              )}

              {record?.status === "pending" && (
                <Clock size={18} className="text-warning shrink-0" />
              )}

              {record?.status === "rejected" && (
                <XCircle size={18} className="text-danger shrink-0" />
              )}
            </div>

            <div className="mt-5 flex-1">
              <AnimatePresence mode="wait" initial={false}>
                {!record && !isExpanded && (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <p className="text-sm text-text-soft">
                      Not verified yet.
                    </p>
                  </motion.div>
                )}

                {(!record || record.status === "rejected") && isExpanded && (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    className="space-y-3"
                  >
                    <Input
                      label="Your handle"
                      name={`u_${p.key}`}
                      placeholder={p.placeholder}
                      value={username}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setUsername(e.target.value)
                      }
                      error={fieldError}
                      autoFocus
                    />
                  </motion.div>
                )}

                {record?.status === "pending" && (
                  <motion.div
                    key="pending"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-3"
                  >
                    <div className="text-xs uppercase tracking-wider text-text-soft">
                      Verification code
                    </div>

                    <div
                      className="flex items-center justify-between gap-2
                                 bg-primary-soft border border-primary/20
                                 rounded-xl px-3.5 py-3"
                    >
                      <span
                        className="font-mono font-semibold text-primary-dark
                                   tracking-wider text-lg"
                      >
                        {record.verification_code}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          copyCode(record.verification_code)
                        }
                        className="text-primary-dark hover:text-primary
                                   transition-colors"
                        aria-label="Copy code"
                      >
                        {copied === record.verification_code ? (
                          <Check size={16} />
                        ) : (
                          <Copy size={16} />
                        )}
                      </button>
                    </div>

                    <p className="text-xs text-text-soft leading-relaxed">
                      Add this code to your {p.label} bio, then wait for our
                      team to review it.
                    </p>
                  </motion.div>
                )}

                {record?.status === "verified" && (
                  <motion.div
                    key="verified"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-3 rounded-xl bg-success/5 border border-success/20
                               flex items-start gap-2"
                  >
                    <BadgeCheck
                      size={16}
                      className="text-success mt-0.5"
                    />

                    <div className="text-sm text-success">
                      <div className="font-medium">
                        ✓ {p.label} Channel Verified
                      </div>

                      <div className="text-xs mt-0.5 text-success/80">
                        Confirmed{" "}
                        {record.verified_at
                          ? new Date(
                              record.verified_at
                            ).toLocaleDateString()
                          : ""}
                      </div>
                    </div>
                  </motion.div>
                )}

                {record?.status === "rejected" && (
                  <motion.div
                    key="rejected"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-2"
                  >
                    <div
                      className="p-3 rounded-xl bg-danger/5
                                 border border-danger/20 text-sm text-danger"
                    >
                      <div className="font-medium">Rejected</div>

                      {record.rejection_reason && (
                        <div className="text-xs mt-0.5">
                          Reason: {record.rejection_reason}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setExpanded(p.key);
                        setUsername(record.username);
                        setErrors({});
                      }}
                      className="text-xs text-primary-dark font-medium
                                 hover:underline"
                    >
                      Try again
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-5">
              {!record && !isExpanded && (
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => {
                    setExpanded(p.key);
                    setUsername("");
                    setErrors({});
                  }}
                >
                  <Plus size={14} /> Verify {p.label}
                </Button>
              )}

              {(!record || record.status === "rejected") && isExpanded && (
                <div className="flex gap-2">
                  <Button
                    variant="primary"
                    size="sm"
                    className="flex-1"
                    onClick={() => submit(p.key)}
                    loading={isBusy}
                    loadingText="Submitting…"
                  >
                    Submit
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setExpanded(null);
                      setUsername("");
                      setErrors({});
                    }}
                    disabled={isBusy}
                  >
                    Cancel
                  </Button>
                </div>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
