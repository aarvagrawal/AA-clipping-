import Link from "next/link";
import { Brand } from "@/components/Brand";
import { AuthSide } from "@/components/auth/AuthSide";

export default function AuthLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="auth-shell min-h-screen lg:grid lg:grid-cols-[minmax(0,.85fr)_minmax(420px,1.15fr)]">
      <div className="flex min-h-screen flex-col border-r border-white/10">
        <div className="border-b border-white/10 px-6 py-5 sm:px-10">
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="text-2xl font-black tracking-[-.08em] text-[#ff1020]">AA</span>
            <span className="font-semibold tracking-[.16em] text-white">CLIPPING</span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center px-6 py-12 sm:px-10">
          <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#0a0a0a] p-7 shadow-[0_30px_100px_rgba(0,0,0,.45)] sm:p-9">
            {children}
          </div>
        </div>
        <div className="border-t border-white/10 px-6 py-5 text-center text-[10px] uppercase tracking-[.2em] text-white/30">
          © {new Date().getFullYear()} AA Clipping ·{" "}
          <Link href="/" className="text-white/50 transition hover:text-[#ff1020]">Home</Link>
        </div>
      </div>
      <AuthSide />
    </div>
  );
}
