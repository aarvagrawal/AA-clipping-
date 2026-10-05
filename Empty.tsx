import Link from "next/link";
import { Inbox } from "lucide-react";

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
    <div
      className="text-center py-14 px-6 bg-white border border-dashed
                 border-border rounded-2xl"
    >
      <div
        className="mx-auto w-14 h-14 rounded-2xl bg-primary-soft
                   flex items-center justify-center text-primary-dark"
      >
        <Inbox size={22} />
      </div>
      <h3 className="mt-4 font-semibold">{title}</h3>
      {body && (
        <p className="mt-1.5 text-sm text-text-soft max-w-sm mx-auto">
          {body}
        </p>
      )}
      {action && (
        <Link
          href={action.href}
          className="inline-flex items-center gap-2 mt-5 bg-accent
                     hover:brightness-95 text-text font-medium px-4 py-2.5
                     rounded-xl shadow-[0_4px_14px_rgba(255,201,60,0.35)]
                     transition-all hover:-translate-y-0.5"
        >
          {action.label}
        </Link>
      )}
    </div>
  );
}
