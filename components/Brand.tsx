import Link from "next/link";

export function Brand({
  href = "/",
  size = "md"
}: {
  href?: string;
  size?: "sm" | "md" | "lg";
}) {
  const sizes = { sm: "text-sm", md: "text-base", lg: "text-xl" }[size];

  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 font-semibold tracking-widest
                  text-text ${sizes}`}
    >
      <span
        className="relative inline-flex w-6 h-6 rounded-lg
                   bg-gradient-to-br from-primary to-accent
                   shadow-[0_2px_8px_rgba(77,166,255,0.4)]"
      >
        <span className="absolute inset-[3px] rounded-md bg-white" />
        <span
          className="absolute inset-[7px] rounded-sm
                     bg-gradient-to-br from-primary to-accent"
        />
      </span>
      AA CLIPPING
    </Link>
  );
}
