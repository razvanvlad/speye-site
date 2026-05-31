import React from "react";
import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";

export default function TermsPage() {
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
            <Shield className="w-8 h-8 text-neon-cyan" /> Terms of Service.
          </h1>
          <p className="sub text-white/60 mb-12 text-sm max-w-md">
            Last Updated: May 4, 2026. Review our terms and conditions before engaging with our live-streaming and market platforms.
          </p>

          <div className="bg-ink/40 border border-white/5 p-8 sm:p-12 rounded-2xl flex flex-col gap-8 text-white/80 leading-relaxed text-sm">
            <section className="flex flex-col gap-2">
              <h2 className="text-xl font-bold text-white tracking-tight">1. Acceptance of Terms</h2>
              <p>
                By accessing or using SpEyePhone, you agree to be bound by these Terms of Service. If you disagree with any part of these terms, you may not access our platforms.
              </p>
            </section>

            <section className="flex flex-col gap-2">
              <h2 className="text-xl font-bold text-white tracking-tight">2. Use of Services</h2>
              <p>
                Users must register an account to interact with bidding and control mechanics. You agree to use SpEyePhone solely for authorized, non-commercial purposes unless approved by explicit creator licenses.
              </p>
            </section>

            <section className="flex flex-col gap-2">
              <h2 className="text-xl font-bold text-white tracking-tight">3. Bidding & Market Rules</h2>
              <p>
                All bids on the SpEyePhone platform are final. Once placed, bids cannot be retracted or modified. Platform commissions apply to both creator payouts and transaction volume.
              </p>
            </section>

            <section className="flex flex-col gap-2">
              <h2 className="text-xl font-bold text-white tracking-tight">4. Restrictions on Content</h2>
              <p>
                Harassment, hate speech, explicit content, or dangerous activities are strictly prohibited. SpEyePhone enforces continuous automated AI-moderation across all video assets.
              </p>
            </section>

            <section className="flex flex-col gap-2">
              <h2 className="text-xl font-bold text-white tracking-tight">5. Limitation of Liability</h2>
              <p>
                SpEyePhone and its creators shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from the use or inability to use the streaming platform.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
