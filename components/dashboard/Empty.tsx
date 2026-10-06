import Link from "next/link";
import { ArrowRight, Inbox } from "lucide-react";

export function Empty({
  title,
  body,
  action
}: {
  title: string;
  body?: string;
  action?: { label: string; href: string };
}) {
  return (
    <div className="relative overflow-hidden text-center py-14 px-6 bg-white border border-dashed border-border rounded-2xl">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_0%,rgba(255,31,53,.10),transparent_40%)]" />
      <div className="relative">
        <div className="mx-auto w-14 h-14 rounded-2xl bg-primary-soft border border-[#ff1f35]/15 flex items-center justify-center text-primary-dark">
          <Inbox size={22} />
        </div>
        <h3 className="mt-4 font-semibold text-white">{title}</h3>
        {body && (
          <p className="mt-1.5 text-sm text-text-soft max-w-sm mx-auto">{body}</p>
        )}
        {action && (
          <Link
            href={action.href}
            className="inline-flex items-center gap-2 mt-5 bg-[#ff1f35] hover:bg-[#ff3044] text-white font-medium px-4 py-2.5 rounded-xl shadow-[0_8px_24px_rgba(255,31,53,.25)] transition-all hover:-translate-y-0.5"
          >
            {action.label}
            <ArrowRight size={15} />
          </Link>
        )}
      </div>
    </div>
  );
}
