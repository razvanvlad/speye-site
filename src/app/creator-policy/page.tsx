import React from "react";
import Link from "next/link";
import { ArrowLeft, Film } from "lucide-react";

export default function CreatorPolicyPage() {
  return (
    <div className="bg-void min-h-screen text-foreground select-none">
      <nav className="topnav flex items-center justify-between">
        <Link href="/" className="topnav-brand cursor-pointer flex items-center gap-2">
          <div className="mark flex items-center justify-center text-white text-xs font-black">
            SP
          </div>
          <span className="word font-bold tracking-tight">SpEyePhone</span>
        </Link>
        <Link href="/" className="btn btn-ghost text-xs flex items-center gap-1.5 py-2 px-4 hover:text-white">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
        </Link>
      </nav>

      <div className="band py-16">
        <div className="band-inner max-w-4xl">
          <div className="eyebrow flex items-center gap-3">
            <span className="num">LEGAL</span>
            <span className="bar"></span>
            <span>Policy Document</span>
          </div>

          <h1 className="font-extrabold text-white leading-none text-4xl sm:text-5xl tracking-tight flex items-center gap-3 mb-6">
            <Film className="w-8 h-8 text-neon-cyan" /> Creator Policy.
          </h1>
          <p className="sub text-white/60 mb-12 text-sm max-w-md">
            Last Updated: May 4, 2026. Review rules for onboarding as a creator and using monetization mechanics on SpEyePhone.
          </p>

          <div className="bg-ink/40 border border-white/5 p-8 sm:p-12 rounded-2xl flex flex-col gap-8 text-white/80 leading-relaxed text-sm">
            <section className="flex flex-col gap-2">
              <h2 className="text-xl font-bold text-white tracking-tight">1. Creator Verification</h2>
              <p>
                To broadcast live on SpEyePhone, creators must fulfill our multi-step identity verification process (KYC) to maintain safety across the platform's global marketplace.
              </p>
            </section>

            <section className="flex flex-col gap-2">
              <h2 className="text-xl font-bold text-white tracking-tight">2. Streaming Standards</h2>
              <p>
                Creators are solely responsible for compliance with local and international regulations. Content must match high-fidelity display and visual streaming quality.
              </p>
            </section>

            <section className="flex flex-col gap-2">
              <h2 className="text-xl font-bold text-white tracking-tight">3. Monetization & Earnings</h2>
              <p>
                Monetization options such as pay-per-minute or tipping are instantly credited to the creator's wallet. We deduct transparent platform commissions for payment routing.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
