import { StatusBadge } from "@/components/ui/Badge";
import { ExternalLink, Film } from "lucide-react";

export function ClipRow({
  clip
}: {
  clip: {
    id: string;
    title: string;
    url: string;
    platform: string;
    status: "pending" | "verified" | "rejected";
    rejection_reason?: string | null;
    created_at: string;
  };
}) {
  const platformLabel: Record<string, string> = {
    tiktok: "TikTok",
    instagram: "Instagram",
    youtube: "YouTube",
    x: "X",
    other: "Other"
  };

  const date = new Date(clip.created_at).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric"
  });

  return (
    <div className="group relative overflow-hidden bg-white border border-border rounded-2xl p-4 sm:p-5 hover:-translate-y-0.5 hover:border-[#ff1f35]/25 hover:shadow-[0_18px_45px_rgba(0,0,0,.32)] transition-all">
      <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#ff1f35] via-[#ff1f35]/20 to-transparent opacity-60 group-hover:opacity-100" />
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
        <div className="h-11 w-11 rounded-xl border border-white/10 bg-[#0b0d10] flex items-center justify-center text-[#ff5262] shrink-0">
          <Film size={18} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <a
              href={clip.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-text hover:text-primary-dark transition-colors truncate max-w-full"
            >
              {clip.title}
            </a>
            <ExternalLink size={13} className="text-text-soft shrink-0" />
          </div>
          <div className="mt-1.5 flex items-center gap-3 text-xs text-text-soft">
            <span>{platformLabel[clip.platform] ?? clip.platform}</span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span>Submitted {date}</span>
          </div>
        </div>
        <div className="shrink-0">
          <StatusBadge status={clip.status} />
        </div>
      </div>
      {clip.status === "rejected" && clip.rejection_reason && (
        <div className="mt-3 p-3 rounded-xl bg-danger/5 border border-danger/20 text-xs text-danger">
          <span className="font-medium">Reason: </span>
          {clip.rejection_reason}
        </div>
      )}
    </div>
  );
}
