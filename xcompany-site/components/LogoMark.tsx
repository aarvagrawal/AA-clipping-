import Image from "next/image";

type LogoMarkProps = { size?: "sm" | "md" | "lg"; dark?: boolean; className?: string };

export default function LogoMark({ size = "md", dark = false, className = "" }: LogoMarkProps) {
  return <span className={`logo-mark logo-mark--${size}${dark ? " logo-mark--dark" : ""} ${className}`.trim()} aria-label="Calder Automation">
    <Image src="/ca-logo.svg" alt="" width={256} height={144} priority className="logo-mark-image" />
  </span>;
}
