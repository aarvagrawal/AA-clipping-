"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/lib/toast";

const PLATFORMS = [
  { value: "tiktok", label: "TikTok" },
  { value: "instagram", label: "Instagram" },
  { value: "youtube", label: "YouTube" },
  { value: "x", label: "X" },
  { value: "other", label: "Other" }
];

export default function NewClipPage() {
  const router = useRouter();
  const toast = useToast();
  const supabase = createClient();

  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [platform, setPlatform] = useState("tiktok");
  const [errors, setErrors] = useState<{
    title?: string;
    url?: string;
    form?: string;
  }>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  function validate() {
    const e: typeof errors = {};
    if (!title.trim()) e.title = "Clip title is required.";
    else if (title.trim().length > 200) e.title = "Title is too long.";

    const v = url.trim();
    if (!v) e.url = "Clip URL is required.";
    else {
      try {
        const parsed = new URL(v);
        if (!/^https?:$/.test(parsed.protocol))
          e.url = "URL must start with http:// or https://";
      } catch {
        e.url = "Enter a valid URL (starting with https://).";
      }
    }
    return e;
  }

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;

    setLoading(true);
    const {
      data: { user }
    } = await supabase.auth.getUser();

    if (!user) {
      setLoading(false);
      setErrors({ form: "Your session expired. Please sign in again." });
      return;
    }

    const { error } = await supabase.from("clips").insert({
      user_id: user.id,
      title: title.trim(),
      url: url.trim(),
      platform
    });

    if (error) {
      setLoading(false);
      const raw = error.message.toLowerCase();
      const msg =
        raw.includes("row-level security") || raw.includes("policy")
          ? "You can't submit clips right now. Your account may be suspended."
          : "Could not submit your clip. Please try again.";
      setErrors({ form: msg });
      toast.push("error", msg);
      return;
    }

    setSuccess(true);
    toast.push("success", "Clip submitted successfully.");

    setTimeout(() => {
      router.push("/dashboard/clips");
      router.refresh();
    }, 1600);
  }

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
        className="max-w-md mx-auto text-center py-16"
      >
        <motion.div
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            delay: 0.05,
            type: "spring",
            stiffness: 400,
            damping: 18
          }}
          className="mx-auto w-16 h-16 rounded-2xl bg-success/10
                     flex items-center justify-center text-success"
        >
          <CheckCircle2 size={30} />
        </motion.div>
        <h2 className="mt-6 text-2xl font-bold">Clip Submitted</h2>
        <p className="mt-2 text-text-soft">
          Your clip has been sent to the AA Clipping team for verification.
        </p>
        <div
          className="mt-4 inline-flex items-center gap-2 text-xs text-warning
                     bg-warning/5 border border-warning/20 px-3 py-1.5
                     rounded-full"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-warning" /> Status:
          Pending
        </div>
      </motion.div>
    );
  }

  return (
    <div className="fade-up max-w-2xl">
      <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
        Submit a Clip
      </h1>
      <p className="mt-1.5 text-text-soft">
        Provide the clip title, link and platform. It will go to the team for
        review.
      </p>

      <form onSubmit={onSubmit} className="mt-8 space-y-5" noValidate>
        <Input
          label="Clip Title"
          name="title"
          placeholder="e.g. Viral moment — Podcast Ep. 12"
          value={title}
          onChange={e => setTitle(e.target.value)}
          error={errors.title}
        />

        <Input
          label="Clip URL"
          name="url"
          type="url"
          placeholder="https://www.tiktok.com/@you/video/…"
          value={url}
          onChange={e => setUrl(e.target.value)}
          error={errors.url}
          hint="Paste the direct link to your posted clip."
        />

        <div className="space-y-1.5">
          <label className="block text-sm font-medium">Platform</label>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {PLATFORMS.map(p => (
              <button
                type="button"
                key={p.value}
                onClick={() => setPlatform(p.value)}
                className={`py-2.5 rounded-xl text-sm border transition-all ${
                  platform === p.value
                    ? "border-primary bg-primary-soft text-primary-dark font-medium"
                    : "border-border bg-white text-text-soft hover:bg-primary-soft/40"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {errors.form && (
          <div
            className="p-3 rounded-xl bg-danger/5 border border-danger/20
                       text-sm text-danger"
          >
            {errors.form}
          </div>
        )}

        <div className="flex gap-3">
          <Button
            type="submit"
            size="lg"
            loading={loading}
            loadingText="Submitting…"
          >
            SUBMIT FOR VERIFICATION
          </Button>
        </div>
      </form>
    </div>
  );
}
