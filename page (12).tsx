import { VerificationCard } from "@/components/verification/VerificationCard";

function BadgeCheckIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2l7 4v6c0 5.25-3.5 9-7 10-3.5-1-7-4.75-7-10V6l7-4z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

export const dynamic = "force-dynamic";

export default function VerifyChannelPage() {
  return (
    <div className="fade-up">
      <div className="flex items-center gap-3">
        <div
          className="w-11 h-11 rounded-2xl bg-primary-soft
                     flex items-center justify-center text-primary-dark"
        >
          <BadgeCheckIcon size={22} />
        </div>
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
            Verify Your Channel
          </h1>
          <p className="mt-1 text-text-soft">
            Prove ownership of your channel to unlock a verified badge.
          </p>
        </div>
      </div>

      <div
        className="mt-6 p-4 rounded-2xl bg-primary-soft/50
                   border border-primary/20 text-sm text-primary-dark"
      >
        <strong>How it works: </strong>
        Pick a platform, enter your handle, and we'll give you a unique code.
        Add that code to your channel bio, then wait for our team to review.
      </div>

      <div className="mt-6">
        <VerificationCard />
      </div>
    </div>
  );
}
