"use client";

import { useEffect, useState } from "react";
import {
  Check,
  X,
  Instagram,
  Youtube,
  Music2,
  Clock,
  BadgeCheck,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/lib/toast";

type Platform = "instagram" | "youtube" | "tiktok";

type Verification = {
  id: string;
  user_id: string;
  platform: Platform;
  username: string;
  verification_code: string | null;
  status: "pending" | "verified" | "rejected";
  rejection_reason: string | null;
  created_at: string;
  verified_at: string | null;
};

const platformIcons = {
  instagram: Instagram,
  youtube: Youtube,
  tiktok: Music2,
};

function generateAdminCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

  let code = "AA-";

  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }

  return code;
}

export default function ChannelVerificationManager() {
  const supabase = createClient();
  const toast = useToast();

  const [requests, setRequests] = useState<Verification[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [codeInputs, setCodeInputs] = useState<
    Record<string, string>
  >({});
  const [rejectInputs, setRejectInputs] = useState<
    Record<string, string>
  >({});

  async function loadRequests() {
    setLoading(true);

    const { data, error } = await supabase
      .from("channel_verifications")
      .select(
        "id,user_id,platform,username,verification_code,status,rejection_reason,created_at,verified_at"
      )
      .order("created_at", { ascending: false });

    setLoading(false);

    if (error) {
      console.error(error);
      toast.push("error", "Could not load verification requests.");
      return;
    }

    setRequests((data || []) as Verification[]);
  }

  useEffect(() => {
    loadRequests();
  }, []);

  async function giveCode(request: Verification) {
    setBusyId(request.id);

    const code =
      codeInputs[request.id]?.trim() || generateAdminCode();

    const { error } = await supabase
      .from("channel_verifications")
      .update({
        verification_code: code,
        status: "pending",
      })
      .eq("id", request.id);

    setBusyId(null);

    if (error) {
      console.error(error);
      toast.push("error", "Could not give verification code.");
      return;
    }

    toast.push(
      "success",
      "Code sent to the clipper's website dashboard."
    );

    await loadRequests();
  }

  async function verify(request: Verification) {
    if (!request.verification_code) {
      toast.push(
        "error",
        "Give the clipper a verification code first."
      );
      return;
    }

    setBusyId(request.id);

    const { error } = await supabase
      .from("channel_verifications")
      .update({
        status: "verified",
        verified_at: new Date().toISOString(),
      })
      .eq("id", request.id);

    setBusyId(null);

    if (error) {
      console.error(error);
      toast.push("error", "Could not verify channel.");
      return;
    }

    toast.push("success", "Channel verified.");

    await loadRequests();
  }

  async function reject(request: Verification) {
    const reason =
      rejectInputs[request.id]?.trim() ||
      "Verification could not be confirmed.";

    setBusyId(request.id);

    const { error } = await supabase
      .from("channel_verifications")
      .update({
        status: "rejected",
        rejection_reason: reason,
      })
      .eq("id", request.id);

    setBusyId(null);

    if (error) {
      console.error(error);
      toast.push("error", "Could not reject request.");
      return;
    }

    toast.push("success", "Verification request rejected.");

    await loadRequests();
  }

  if (loading) {
    return (
      <div className="rounded-2xl border border-border bg-white p-8 text-center text-text-soft">
        Loading verification requests...
      </div>
    );
  }

  const pending = requests.filter(
    (request) => request.status === "pending"
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">
          Channel Verification
        </h1>

        <p className="mt-1 text-sm text-text-soft">
          Give codes to clippers and manually verify their social
          channels.
        </p>
      </div>

      {pending.length === 0 ? (
        <div className="rounded-2xl border border-border bg-white p-8 text-center">
          <Clock
            size={32}
            className="mx-auto text-text-soft"
          />

          <p className="mt-3 font-medium">
            No pending verification requests.
          </p>

          <p className="mt-1 text-sm text-text-soft">
            New requests will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {pending.map((request) => {
            const Icon = platformIcons[request.platform];
            const isBusy = busyId === request.id;

            return (
              <div
                key={request.id}
                className="rounded-2xl border border-border bg-white p-5 shadow-card"
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-start">
                  <div className="flex min-w-0 flex-1 items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-dark">
                      <Icon size={21} />
                    </div>

                    <div className="min-w-0">
                      <div className="font-semibold">
                        {request.platform.toUpperCase()}
                      </div>

                      <div className="mt-1 text-sm">
                        @{request.username}
                      </div>

                      <div className="mt-1 text-xs text-text-soft">
                        Request ID: {request.id}
                      </div>

                      <div className="mt-1 text-xs text-text-soft">
                        Submitted{" "}
                        {new Date(
                          request.created_at
                        ).toLocaleString()}
                      </div>
                    </div>
                  </div>

                  <div className="w-full lg:max-w-md">
                    <div className="text-xs font-medium uppercase tracking-wide text-text-soft">
                      Verification code
                    </div>

                    <div className="mt-2 flex gap-2">
                      <Input
                        label=""
                        name={`code_${request.id}`}
                        placeholder="AA-ABC123"
                        value={
                          codeInputs[request.id] ??
                          request.verification_code ??
                          ""
                        }
                        onChange={(e) =>
                          setCodeInputs((current) => ({
                            ...current,
                            [request.id]: e.target.value,
                          }))
                        }
                      />

                      <Button
                        variant="primary"
                        size="sm"
                        className="mt-0 shrink-0"
                        loading={isBusy}
                        loadingText="Sending..."
                        onClick={() => giveCode(request)}
                      >
                        Give Code
                      </Button>
                    </div>

                    {request.verification_code && (
                      <div className="mt-3 rounded-xl bg-primary-soft p-3">
                        <div className="text-xs text-text-soft">
                          Current code
                        </div>

                        <div className="mt-1 font-mono text-lg font-bold tracking-widest text-primary-dark">
                          {request.verification_code}
                        </div>

                        <div className="mt-1 text-xs text-text-soft">
                          The clipper can now see this code on their
                          website dashboard.
                        </div>
                      </div>
                    )}

                    <div className="mt-4">
                      <Input
                        label="Rejection reason"
                        name={`reject_${request.id}`}
                        placeholder="Optional reason..."
                        value={rejectInputs[request.id] ?? ""}
                        onChange={(e) =>
                          setRejectInputs((current) => ({
                            ...current,
                            [request.id]: e.target.value,
                          }))
                        }
                      />
                    </div>

                    <div className="mt-3 flex gap-2">
                      <Button
                        variant="primary"
                        size="sm"
                        className="flex-1"
                        disabled={!request.verification_code}
                        loading={isBusy}
                        onClick={() => verify(request)}
                      >
                        <Check size={15} />
                        Verify
                      </Button>

                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        loading={isBusy}
                        onClick={() => reject(request)}
                      >
                        <X size={15} />
                        Reject
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
