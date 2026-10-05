import { StatusBadge } from "@/components/ui/Badge";

function ExternalLinkIcon({ size = 13, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M14 3h7v7" />
      <path d="M10 14L21 3" />
      <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
    </svg>
  );
}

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
    <div
      className="bg-white border border-border rounded-2xl p-4 sm:p-5
                 hover:shadow-lift transition-shadow"
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <a
              href={clip.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-text hover:text-primary-dark
                         transition-colors truncate max-w-full"
            >
              {clip.title}
            </a>
            <ExternalLinkIcon size={13} className="text-text-soft shrink-0" />
          </div>
          <div className="mt-1 flex items-center gap-3 text-xs text-text-soft">
            <span>{platformLabel[clip.platform] ?? clip.platform}</span>
            <span className="w-1 h-1 rounded-full bg-border" />
            <span>Submitted {date}</span>
          </div>
        </div>
        <div className="shrink-0">
          <StatusBadge status={clip.status} />
        </div>
      </div>
      {clip.status === "rejected" && clip.rejection_reason && (
        <div
          className="mt-3 p-3 rounded-xl bg-danger/5 border border-danger/20
                     text-xs text-danger"
        >
          <span className="font-medium">Reason: </span>
          {clip.rejection_reason}
        </div>
      )}
    </div>
  );
}
