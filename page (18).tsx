"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/lib/toast";

export default function ResetPasswordPage() {
  const router = useRouter();
  const toast = useToast();
  const [supabase] = useState(() => createClient());
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    supabase.auth.getUser().then(({ data }) => {
      if (!active) return;
      setReady(Boolean(data.user));
      setLoading(false);
    });
    return () => { active = false; };
  }, [supabase.auth]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (password.length < 8 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) {
      setError("Password must be at least 8 characters and contain a letter and a number.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }

    setSaving(true);
    const { error: updateError } = await supabase.auth.updateUser({ password });
    setSaving(false);

    if (updateError) {
      const message = "Could not update your password. Please request a new reset link.";
      setError(message);
      toast.push("error", message);
      return;
    }

    toast.push("success", "Password updated successfully.");
    router.push("/dashboard/profile");
    router.refresh();
  }

  if (loading) {
    return <div className="h-48 rounded-2xl shimmer" />;
  }

  if (!ready) {
    return (
      <div className="text-center py-10">
        <h1 className="text-2xl font-bold">Reset link expired</h1>
        <p className="mt-2 text-text-soft">Request a new password reset link to continue.</p>
        <Link href="/forgot-password" className="inline-block mt-6 text-primary-dark font-medium hover:underline">
          Request a new link
        </Link>
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <h1 className="text-3xl font-bold tracking-tight">Set a new password</h1>
      <p className="mt-2 text-text-soft">Choose a new password for your AA Clipping account.</p>

      <form onSubmit={onSubmit} className="mt-8 space-y-5" noValidate>
        <Input
          label="New Password"
          name="password"
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          hint="At least 8 characters, including a letter and a number."
        />
        <Input
          label="Confirm Password"
          name="confirm"
          type="password"
          autoComplete="new-password"
          value={confirm}
          onChange={e => setConfirm(e.target.value)}
        />
        {error && <div className="p-3 rounded-xl bg-danger/5 border border-danger/20 text-sm text-danger">{error}</div>}
        <Button type="submit" className="w-full" size="lg" loading={saving} loadingText="Updating…">
          UPDATE PASSWORD
        </Button>
      </form>
    </motion.div>
  );
}
