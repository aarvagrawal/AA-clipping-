import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { ClipReview } from "@/components/admin/ClipReview";

export const dynamic = "force-dynamic";

export default async function ClipReviewPage({
  params
}: {
  params: { id: string };
}) {
  await requireAdmin();
  const supabase = createClient();

  const { data: clip } = await supabase
    .from("clips")
    .select(
      `
      id,title,url,platform,status,rejection_reason,
      created_at,updated_at,verified_at,rejected_at,
      verified_by,rejected_by,
      profiles:user_id ( id, full_name, username, email )
    `
    )
    .eq("id", params.id)
    .single();

  if (!clip) notFound();

  let verifierName: string | null = null;
  if ((clip as any).verified_by) {
    const { data: v } = await supabase
      .from("profiles")
      .select("full_name,username")
      .eq("id", (clip as any).verified_by)
      .maybeSingle();
    if (v) verifierName = v.full_name || v.username;
  }

  let rejecterName: string | null = null;
  if ((clip as any).rejected_by) {
    const { data: r } = await supabase
      .from("profiles")
      .select("full_name,username")
      .eq("id", (clip as any).rejected_by)
      .maybeSingle();
    if (r) rejecterName = r.full_name || r.username;
  }

  return (
    <ClipReview
      clip={{
        id: clip.id,
        title: clip.title,
        url: clip.url,
        platform: clip.platform,
        status: clip.status,
        rejection_reason: clip.rejection_reason,
        created_at: clip.created_at,
        verified_at: clip.verified_at,
        rejected_at: clip.rejected_at,
        verifier_name: verifierName,
        rejecter_name: rejecterName,
        clipper: {
          id: (clip as any).profiles?.id ?? "",
          full_name: (clip as any).profiles?.full_name ?? "",
          username: (clip as any).profiles?.username ?? "",
          email: (clip as any).profiles?.email ?? ""
        }
      }}
    />
  );
}
