"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/lib/toast";

type Errors = {
  full_name?: string;
  username?: string;
  email?: string;
  password?: string;
  confirm?: string;
  form?: string;
};

export default function RegisterPage() {
  const router = useRouter();
  const toast = useToast();
  const supabase = createClient();

  const [form, setForm] = useState({
    full_name: "",
    username: "",
    email: "",
    password: "",
    confirm: "",
  });

  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  function set<K extends keyof typeof form>(k: K, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  function validate(): Errors {
    const e: Errors = {};

    if (!form.full_name.trim()) {
      e.full_name = "Full name is required.";
    } else if (form.full_name.trim().length < 2) {
      e.full_name = "Enter your full name.";
    }

    if (!form.username.trim()) {
      e.username = "Username is required.";
    } else if (!/^[a-zA-Z0-9_]{3,20}$/.test(form.username.trim())) {
      e.username = "3–20 characters, letters, numbers or underscore.";
    }

    if (!form.email.trim()) {
      e.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = "Enter a valid email.";
    }

    if (!form.password) {
      e.password = "Password is required.";
    } else if (form.password.length < 8) {
      e.password = "At least 8 characters.";
    } else if (!/[A-Za-z]/.test(form.password) || !/\d/.test(form.password)) {
      e.password = "Must contain a letter and a number.";
    }

    if (form.confirm !== form.password) {
      e.confirm = "Passwords do not match.";
    }

    return e;
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length) {
      return;
    }

    setLoading(true);

    const { data, error } = await supabase.auth.signUp({
      email: form.email.trim(),
      password: form.password,
      options: {
        data: {
          full_name: form.full_name.trim(),
          username: form.username.trim().toLowerCase(),
        },
        emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback?next=/dashboard`,
      },
    });

    if (error) {
      setLoading(false);

      const msg = error.message.toLowerCase();

      let friendly =
        "Could not create your account. Please try again.";

      if (
        msg.includes("user already registered") ||
        msg.includes("already")
      ) {
        friendly = "That email is already registered.";
      } else if (
        msg.includes("duplicate") &&
        msg.includes("username")
      ) {
        friendly = "That username is already taken.";
      }

      setErrors({ form: friendly });
      toast.push("error", friendly);
      return;
    }

    // Detect duplicate signup attempt
    if (
      data.user &&
      (!data.user.identities || data.user.identities.length === 0)
    ) {
      setLoading(false);

      const msg = "That email or username is already registered.";

      setErrors({ form: msg });
      toast.push("error", msg);
      return;
    }

    setSuccess(true);

    toast.push(
      "success",
      "Account created! Check your email to confirm."
    );

    if (data.session) {
      // Email confirmation is disabled — user is already signed in
      setTimeout(() => {
        router.push("/dashboard");
        router.refresh();
      }, 1400);
    } else {
      // Email confirmation is on — send them to login
      setTimeout(() => {
        router.push("/login");
      }, 2400);
    }
  }

  if (success) {
    return <SuccessCard />;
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
        Join AA Clipping
      </h1>

      <p className="mt-2 text-text-soft">
        Create your account and start submitting clips.
      </p>

      <form
        onSubmit={onSubmit}
        className="mt-8 space-y-5"
        noValidate
      >
        <Input
          label="Full Name"
          name="full_name"
          placeholder="Jane Doe"
          value={form.full_name}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            set("full_name", e.target.value)
          }
          error={errors.full_name}
        />

        <Input
          label="Username"
          name="username"
          placeholder="jane_clips"
          autoComplete="username"
          value={form.username}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            set("username", e.target.value)
          }
          error={errors.username}
          hint="This is how other clippers will see you."
        />

        <Input
          label="Email"
          name="email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          value={form.email}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            set("email", e.target.value)
          }
          error={errors.email}
        />

        <Input
          label="Password"
          name="password"
          type="password"
          placeholder="At least 8 characters"
          autoComplete="new-password"
          value={form.password}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            set("password", e.target.value)
          }
          error={errors.password}
        />

        <Input
          label="Confirm Password"
          name="confirm"
          type="password"
          placeholder="Repeat your password"
          autoComplete="new-password"
          value={form.confirm}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            set("confirm", e.target.value)
          }
          error={errors.confirm}
        />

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
          className="w-full"
          size="lg"
          loading={loading}
          loadingText="Creating account…"
        >
          CREATE ACCOUNT
        </Button>
      </form>

      <p className="mt-8 text-sm text-text-soft text-center">
        Already have an account?{" "}
        <Link
          href="/login"
          className="text-primary-dark font-medium hover:underline"
        >
          Sign in
        </Link>
      </p>
    </motion.div>
  );
}

function SuccessCard() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 24,
      }}
      className="text-center py-10"
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          delay: 0.1,
          type: "spring",
          stiffness: 400,
          damping: 20,
        }}
        className="mx-auto w-16 h-16 rounded-2xl bg-success/10
                   flex items-center justify-center"
      >
        <motion.svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-8 h-8 text-success"
        >
          <motion.path
            d="M4 12l5 5L20 7"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{
              delay: 0.25,
              duration: 0.5,
            }}
          />
        </motion.svg>
      </motion.div>

      <h2 className="mt-6 text-2xl font-bold">
        Welcome to AA Clipping
      </h2>

      <p className="mt-2 text-text-soft">
        Your account is ready. Check your email to confirm and then sign in.
      </p>
    </motion.div>
  );
}
