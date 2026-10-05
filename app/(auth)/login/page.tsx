"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/lib/toast";

export default function LoginPage() {
  const router = useRouter();
  const toast = useToast();
  const supabase = createClient();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
    form?: string;
  }>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors({});

    const errs: typeof errors = {};

    if (!email.trim()) {
      errs.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = "Enter a valid email.";
    }

    if (!password) {
      errs.password = "Password is required.";
    }

    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    setLoading(true);

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      setLoading(false);

      const msg = error.message.toLowerCase().includes("invalid")
        ? "Wrong email or password."
        : "Could not sign you in. Please try again.";

      setErrors({ form: msg });
      toast.push("error", msg);
      return;
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("role,status")
      .eq("id", data.user!.id)
      .single();

    if (!profile) {
      setLoading(false);
      setErrors({
        form: "Your account is missing a profile. Contact support.",
      });
      return;
    }

    if (profile.status === "suspended") {
      toast.push(
        "info",
        "Your account is suspended. You can still view your clips."
      );
    } else {
      toast.push("success", "Welcome back.");
    }

    const dest = profile.role === "admin" ? "/admin" : "/dashboard";

    router.push(dest);
    router.refresh();
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <h1 className="text-3xl font-bold tracking-tight">
        Welcome back
      </h1>

      <p className="mt-2 text-text-soft">
        Sign in to your AA Clipping account
      </p>

      <form
        onSubmit={onSubmit}
        className="mt-8 space-y-5"
        noValidate
      >
        <Input
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setEmail(e.target.value)
          }
          error={errors.email}
        />

        <Input
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••"
          value={password}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setPassword(e.target.value)
          }
          error={errors.password}
        />

        <div className="flex items-center justify-between text-sm">
          <Link
            href="/forgot-password"
            className="text-primary-dark hover:underline font-medium"
          >
            Forgot password?
          </Link>
        </div>

        {errors.form && (
          <div
            className="p-3 rounded-xl bg-danger/5 border border-danger/20
                       text-sm text-danger"
          >
            {errors.form}
          </div>
        )}

        <Button
          type="submit"
          variant="primary"
          className="w-full"
          size="lg"
          loading={loading}
          loadingText="Signing in…"
        >
          SIGN IN
        </Button>
      </form>

      <p className="mt-8 text-sm text-text-soft text-center">
        Don't have an account?{" "}
        <Link
          href="/register"
          className="text-primary-dark font-medium hover:underline"
        >
          Join as a Clipper
        </Link>
      </p>
    </motion.div>
  );
}
