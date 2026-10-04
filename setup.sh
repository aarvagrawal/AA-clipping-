#!/usr/bin/env bash
# ------------------------------------------------------------------
# AA CLIPPING — one-time folder scaffold
# Usage:  bash setup.sh
# Creates every folder the project needs so you can drop files in
# without manually clicking "New Folder" 40 times.
# ------------------------------------------------------------------

set -e

dirs=(
  "app"
  "app/(auth)"
  "app/(auth)/login"
  "app/(auth)/register"
  "app/(auth)/forgot-password"
  "app/auth"
  "app/auth/callback"
  "app/dashboard"
  "app/dashboard/clips"
  "app/dashboard/clips/new"
  "app/dashboard/profile"
  "app/admin"
  "app/admin/clippers"
  "app/admin/clips"
  "app/admin/clips/[id]"
  "app/admin/settings"
  "components"
  "components/ui"
  "components/motion"
  "components/auth"
  "components/landing"
  "components/dashboard"
  "components/admin"
  "lib"
  "lib/supabase"
  "supabase"
)

for d in "${dirs[@]}"; do
  mkdir -p "$d"
  echo "  ✓ $d"
done

echo ""
echo "Folder structure created. Now paste your .tsx / .ts files."
