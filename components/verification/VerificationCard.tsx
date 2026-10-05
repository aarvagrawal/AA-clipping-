```tsx
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Instagram,
  Youtube,
  Music2,
  Clock,
  BadgeCheck,
  XCircle,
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

const platforms: {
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

  const [items, setItems] = useState<Verification[]>([]);
  const [expanded, setExpanded] = useState<Platform | null>(null);
  const [username, setUsername] = useState("");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [error, setError] = useState("");

  async function loadVerifications() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data, error: loadError } = await supabase
      .from("channel_verifications")
      .select(
        "id,platform,username,verification_code,status,rejection_reason,verified_at,created_at"
      )
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (loadError) {
      console.error("Verification load error:", loadError);
      toast.push("error", "Could not load verification requests.");
      return;
    }

    setItems((data ?? []) as Verification[]);
  }

  useEffect(() => {
    loadVerifications();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function getLatest(platform: Platform): Verification | undefined {
    return items.find((item) => item.platform === platform);
  }

  async function submit(platform: Platform) {
    const cleanUsername = username.trim().replace(/^@+/, "");

    if (!cleanUsername) {
      setError("Username is required.");
      return;
    }

    if (!/^[a-zA-Z0-9._-]{2,30}$/.test(cleanUsername)) {
      setError(
        "Use 2–30 letters, numbers, dots, dashes or underscores."
      );
      return;
    }

    setError("");
    setBusy(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setBusy(false);
      toast.push("error", "Please sign in again.");
      return;
    }

    const existing = getLatest(platform);

    if (existing?.status === "pending") {
      setBusy(false);

      toast.push(
        "error",
        "You already have a pending verification request."
      );

      return;
    }

    /*
     * Generate the verification code BEFORE inserting.
     */
    const code = generateCode();

    console.log("Submitting verification:", {
      user_id: user.id,
      platform,
      username: cleanUsername,
      verification_code: code,
    });

    const { error: insertError } = await supabase
      .from("channel_verifications")
      .insert({
        user_id: user.id,
        platform,
        username: cleanUsername,
        verification_code: code,
        status: "pending",
      });

    setBusy(false);

    if (insertError) {
      console.error("Verification insert error:", {
        message: insertError.message,
        details: insertError.details,
        hint: insertError.hint,
        code: insertError.code,
      });

      toast.push(
        "error",
        insertError.message || "Could not submit verification."
      );

      return;
    }

    setUsername("");
    setExpanded(null);

    toast.push(
      "success",
      "Verification request submitted."
    );

    await loadVerifications();
  }

  async function copyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);

      setCopied(code);

      toast.push("success", "Code copied.");

      setTimeout(() => {
        setCopied(null);
      }, 1500);
    } catch {
      toast.push("error", "Could not copy code.");
    }
  }

  return (
    <div className="grid gap-5 md:grid-cols-3">
      {platforms.map((platform) => {
        const record = getLatest(platform.key);
        const Icon = platform.icon;
        const isExpanded = expanded === platform.key;

        return (
          <motion.div
            key={platform.key}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl border border-border bg-white p-5 shadow-card"
          >
            {/* Header */}
            <div className="flex items-center gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center
                           rounded-xl bg-primary-soft text-primary-dark"
              >
                <Icon size={20} />
              </div>

              <div className="min-w-0 flex-1">
                <div className="font-semibold">
                  {platform.label}
                </div>

                {record && (
                  <div className="truncate text-xs text-text-soft">
                    @{record.username}
                  </div>
                )}
              </div>

              {record?.status === "pending" && (
                <Clock
                  size={18}
                  className="shrink-0 text-warning"
                />
              )}

              {record?.status === "verified" && (
                <BadgeCheck
                  size={18}
                  className="shrink-0 text-success"
                />
              )}

              {record?.status === "rejected" && (
                <XCircle
                  size={18}
                  className="shrink-0 text-danger"
                />
              )}
            </div>

            {/* Body */}
            <div className="mt-5">
              {/* No request */}
              {!record && !isExpanded && (
                <>
                  <p className="mb-4 text-sm text-text-soft">
                    Your channel has not been verified yet.
                  </p>

                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => {
                      setExpanded(platform.key);
                      setUsername("");
                      setError("");
                    }}
                  >
                    <Plus size={14} />
                    Verify {platform.label}
                  </Button>
                </>
              )}

              {/* Submit form */}
              {isExpanded &&
                (!record || record.status === "rejected") && (
                  <div className="space-y-3">
                    <Input
                      label={`${platform.label} username`}
                      name={`verification_${platform.key}`}
                      placeholder={platform.placeholder}
                      value={username}
                      onChange={(e) =>
                        setUsername(e.target.value)
                      }
                      error={error}
                      autoFocus
                    />

                    <div className="flex gap-2">
                      <Button
                        variant="primary"
                        size="sm"
                        className="flex-1"
                        loading={busy}
                        loadingText="Submitting..."
                        onClick={() =>
                          submit(platform.key)
                        }
                      >
                        Submit
                      </Button>

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setExpanded(null);
                          setUsername("");
                          setError("");
                        }}
                        disabled={busy}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}

              {/* Pending */}
              {record?.status === "pending" && (
                <div className="space-y-4">
                  <div
                    className="rounded-xl border border-primary/20
                               bg-primary-soft p-4"
                  >
                    <div
                      className="text-xs uppercase tracking-wide
                                 text-text-soft"
                    >
                      Your verification code
                    </div>

                    <div
                      className="mt-2 flex items-center
                                 justify-between gap-3"
                    >
                      <div
                        className="font-mono text-xl font-bold
                                   tracking-widest text-primary-dark"
                      >
                        {record.verification_code}
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          copyCode(record.verification_code)
                        }
                        className="text-primary-dark
                                   hover:opacity-70"
                        aria-label="Copy verification code"
                      >
                        {copied === record.verification_code ? (
                          <Check size={18} />
                        ) : (
                          <Copy size={18} />
                        )}
                      </button>
                    </div>
                  </div>

                  <p
                    className="text-xs leading-relaxed
                               text-text-soft"
                  >
                    Add this code to your {platform.label} bio.
                    After adding it, wait for the admin to
                    manually verify your channel.
                  </p>
                </div>
              )}

              {/* Verified */}
              {record?.status === "verified" && (
                <div
                  className="rounded-xl border border-success/20
                             bg-success/5 p-4"
                >
                  <div
                    className="flex items-center gap-2
                               font-medium text-success"
                  >
                    <BadgeCheck size={18} />
                    Channel Verified
                  </div>

                  <p className="mt-1 text-xs text-success/80">
                    Your {platform.label} channel has been
                    verified.
                  </p>

                  {record.verified_at && (
                    <p className="mt-1 text-xs text-success/70">
                      Verified on{" "}
                      {new Date(
                        record.verified_at
                      ).toLocaleDateString()}
                    </p>
                  )}
                </div>
              )}

              {/* Rejected */}
              {record?.status === "rejected" && !isExpanded && (
                <div className="space-y-3">
                  <div
                    className="rounded-xl border border-danger/20
                               bg-danger/5 p-4 text-danger"
                  >
                    <div className="font-medium">
                      Verification rejected
                    </div>

                    {record.rejection_reason && (
                      <div className="mt-1 text-xs">
                        Reason: {record.rejection_reason}
                      </div>
                    )}
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => {
                      setExpanded(platform.key);
                      setUsername(record.username);
                      setError("");
                    }}
                  >
                    Submit Again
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
```
