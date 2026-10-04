"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { useToast } from "@/lib/toast";

export default function ProfilePage() {
  const supabase = createClient();
  const toast = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState<{
    id: string;
    full_name: string;
    username: string;
    email: string;
    created_at: string;
    role: string;
    status: string;
  } | null>(null);
  const [form, setForm] = useState({ full_name: "", username: "" });
  const [errors, setErrors] = useState<{
    full_name?: string;
    username?: string;
    form?: string;
  }>({});

  useEffect(() => {
    (async () => {
      const {
        data: { user }
      } = await supabase.auth.getUser();
      if (!user) return;

      const { data } = await supabase
        .from("profiles")
        .select("id,full_name,username,email,created_at,role,status")
        .eq("id", user.id)
        .single();

      if (data) {
        setProfile(data as any);
        setForm({ full_name: data.full_name, username: data.username });
      }
      setLoading(false);
    })();
  }, [supabase]);

  async function onSave(e: React.FormEvent) {
    e.preventDefault();
    const errs: typeof errors = {};
    if (!form.full_name.trim()) errs.full_name = "Full name is required.";
    if (!/^[a-zA-Z0-9_]{3,20}$/.test(form.username.trim()))
      errs.username = "3–20 characters, letters, numbers or underscore.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setSaving(true);
    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: form.full_name.trim(),
        username: form.username.trim().toLowerCase()
      })
      .eq("id", profile!.id);
    setSaving(false);

    if (error) {
      const msg = error.message.toLowerCase().includes("duplicate")
        ? "That username is already taken."
        : "Could not save your changes. Please try again.";
      setErrors({ form: msg });
      toast.push("error", msg);
      return;
    }

    toast.push("success", "Profile updated.");
  }

  if (loading)
    return (
      <div className="max-w-2xl space-y-4">
        <div className="h-8 w-48 rounded-lg shimmer" />
        <div className="h-40 rounded-2xl shimmer" />
      </div>
    );

  if (!profile) return null;

  const joined = new Date(profile.created_at).toLocaleDateString(undefined, {
    month: "long",
    day: "numeric",
    year: "numeric"
  });

  return (
    <div className="fade-up max-w-2xl">
      <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Profile</h1>
      <p className="mt-1.5 text-text-soft">Your account details.</p>

      <Card className="mt-8 p-6">
        <div className="flex items-center gap-4">
          <div
            className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary
                       to-accent flex items-center justify-center
                       text-white text-xl font-semibold"
          >
            {(profile.full_name || profile.username).charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="font-semibold">{profile.full_name}</div>
            <div className="text-sm text-text-soft">@{profile.username}</div>
          </div>
        </div>

        <dl className="mt-6 grid sm:grid-cols-2 gap-4 text-sm">
          <div>
            <dt className="text-text-soft">Email</dt>
            <dd className="mt-0.5 font-medium break-all">{profile.email}</dd>
          </div>
          <div>
            <dt className="text-text-soft">Joined</dt>
            <dd className="mt-0.5 font-medium">{joined}</dd>
          </div>
          <div>
            <dt className="text-text-soft">Role</dt>
            <dd className="mt-0.5 font-medium capitalize">{profile.role}</dd>
          </div>
          <div>
            <dt className="text-text-soft">Status</dt>
            <dd className="mt-0.5 font-medium capitalize">{profile.status}</dd>
          </div>
        </dl>
      </Card>

      <Card className="mt-6 p-6">
        <h2 className="font-semibold">Edit profile</h2>
        <form onSubmit={onSave} className="mt-4 space-y-5" noValidate>
          <Input
            label="Full Name"
            name="full_name"
            value={form.full_name}
            onChange={e =>
              setForm(f => ({ ...f, full_name: e.target.value }))
            }
            error={errors.full_name}
          />
          <Input
            label="Username"
            name="username"
            value={form.username}
            onChange={e => setForm(f => ({ ...f, username: e.target.value }))}
            error={errors.username}
          />

          {errors.form && (
            <div
              className="p-3 rounded-xl bg-danger/5 border border-danger/20
                         text-sm text-danger"
            >
              {errors.form}
            </div>
          )}

          <div className="flex gap-3">
            <Button type="submit" loading={saving} loadingText="Saving…">
              SAVE CHANGES
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setForm({
                  full_name: profile.full_name,
                  username: profile.username
                });
                setErrors({});
              }}
            >
              Reset
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
