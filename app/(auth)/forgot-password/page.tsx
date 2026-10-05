"use client";

import { useState, type ChangeEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/lib/toast";

export default function ForgotPasswordPage() {
  const supabase = createClient();
  const toast = useToast();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  async function onSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    const trimmedEmail = email.trim();

    if (
      !trimmedEmail ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)
    ) {
      toast.push("error", "Enter a valid email.");
      return;
    }

    setLoading(true);

    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL ||
      window.location.origin;

    const { error } =
      await supabase.auth.resetPasswordForEmail(
        trimmedEmail,
        {
          redirectTo:
            `${siteUrl}/auth/callback?next=/reset-password`,
        }
      );

    setLoading(false);

    if (error) {
      console.error(
        "Password reset error:",
        error
      );

      toast.push(
        "error",
        "Could not send reset email."
      );

      return;
    }

    setSent(true);

    toast.push(
      "success",
      "Reset link sent. Check your inbox."
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className="text-3xl font-bold tracking-tight">
        Reset password
      </h1>

      <p className="mt-2 text-text-soft">
        Enter your email and we'll send you a reset link.
      </p>

      {sent ? (
        <div
          className="mt-8 p-4 rounded-xl bg-success/5 border border-success/20
                     text-sm text-success"
        >
          If an account exists for{" "}
          <strong>{email}</strong>, a reset link is on
          its way.
        </div>
      ) : (
        <form
          onSubmit={onSubmit}
          className="mt-8 space-y-5"
          noValidate
        >
          <Input
            label="Email"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            value={email}
            onChange={(
              e: ChangeEvent<HTMLInputElement>
            ) => setEmail(e.target.value)}
          />

          <Button
            type="submit"
            className="w-full"
            size="lg"
            loading={loading}
            loadingText="Sending…"
          >
            SEND RESET LINK
          </Button>
        </form>
      )}

      <p className="mt-8 text-sm text-text-soft text-center">
        Remembered it?{" "}
        <Link
          href="/login"
          className="text-primary-dark font-medium hover:underline"
        >
          Back to sign in
        </Link>
      </p>
    </motion.div>
  );
}
