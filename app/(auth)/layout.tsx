import Link from "next/link";
import { Brand } from "@/components/Brand";
import { AuthSide } from "@/components/auth/AuthSide";

export default function AuthLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="flex flex-col">
        <div className="p-6">
          <Brand />
        </div>
        <div className="flex-1 flex items-center justify-center px-6 pb-10">
          <div className="w-full max-w-md">{children}</div>
        </div>
        <div className="p-6 text-xs text-text-soft text-center">
          © {new Date().getFullYear()} AA Clipping ·{" "}
          <Link href="/" className="hover:text-text">
            Home
          </Link>
        </div>
      </div>

      <AuthSide />
    </div>
  );
}
