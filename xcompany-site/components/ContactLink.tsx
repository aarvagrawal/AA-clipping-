import { ArrowUpRight } from "lucide-react";

export function ContactLink({ label = "Contact Calder Automation", className = "" }: { label?: string; className?: string }) {
  return <a className={className} href="/#contact-form"><span>{label}</span><ArrowUpRight size={16} strokeWidth={1.8} /></a>;
}
