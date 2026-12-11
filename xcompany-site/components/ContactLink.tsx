import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/lib/site";

export function ContactLink({
  label = "Email XCompany",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <a className={className} href={`mailto:${SITE.email}`}>
      <span>{label}</span>
      <ArrowUpRight size={16} strokeWidth={1.8} />
    </a>
  );
}