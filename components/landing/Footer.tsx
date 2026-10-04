import Link from "next/link";
import { Brand } from "@/components/Brand";

export function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div
        className="max-w-6xl mx-auto px-5 py-12 grid sm:grid-cols-2
                   md:grid-cols-4 gap-8"
      >
        <div className="md:col-span-2">
          <Brand />
          <p className="mt-3 text-sm text-text-soft max-w-xs">
            A modern clipping agency platform for creators, brands and clippers.
          </p>
        </div>
        <div>
          <div className="text-sm font-semibold">Platform</div>
          <ul className="mt-3 space-y-2 text-sm text-text-soft">
            <li>
              <a href="#how" className="hover:text-text">
                How It Works
              </a>
            </li>
            <li>
              <a href="#benefits" className="hover:text-text">
                Benefits
              </a>
            </li>
            <li>
              <Link href="/register" className="hover:text-text">
                Join as Clipper
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <div className="text-sm font-semibold">Account</div>
          <ul className="mt-3 space-y-2 text-sm text-text-soft">
            <li>
              <Link href="/login" className="hover:text-text">
                Sign In
              </Link>
            </li>
            <li>
              <Link href="/forgot-password" className="hover:text-text">
                Forgot Password
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div
          className="max-w-6xl mx-auto px-5 py-6 text-xs text-text-soft
                     flex flex-col sm:flex-row items-center justify-between gap-2"
        >
          <span>
            © {new Date().getFullYear()} AA Clipping. All rights reserved.
          </span>
          <span>Built for clippers.</span>
        </div>
      </div>
    </footer>
  );
}
