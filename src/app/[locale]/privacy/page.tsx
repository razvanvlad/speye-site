import React from "react";
import Link from "next/link";
import { ArrowLeft, Lock } from "lucide-react";

export default function PrivacyPage() {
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
            <Lock className="w-8 h-8 text-neon-magenta" /> Privacy Policy.
          </h1>
          <p className="sub text-white/60 mb-12 text-sm max-w-md">
            Last Updated: May 4, 2026. This Privacy Policy details how we collect, store, and utilize user information across SpEyePhone.
          </p>

          <div className="bg-ink/40 border border-white/5 p-8 sm:p-12 rounded-2xl flex flex-col gap-8 text-white/80 leading-relaxed text-sm">
            <section className="flex flex-col gap-2">
              <h2 className="text-xl font-bold text-white tracking-tight">1. Information We Collect</h2>
              <p>
                We collect personal information such as name, email address, payment identifiers, and geolocation data necessary to fulfill interactive and bidding mechanics safely.
              </p>
            </section>

            <section className="flex flex-col gap-2">
              <h2 className="text-xl font-bold text-white tracking-tight">2. Use of Information</h2>
              <p>
                Collected information helps authenticate sessions, optimize server regions for live streams, prevent fraud, and handle direct payouts to creators securely.
              </p>
            </section>

            <section className="flex flex-col gap-2">
              <h2 className="text-xl font-bold text-white tracking-tight">3. Data Sharing & Security</h2>
              <p>
                We do not sell user data. Data is shared solely with vetted processing partners for security auditing, KYC verification, and transactional mechanics. High-fidelity SSL and tokenization are applied for ultimate security.
              </p>
            </section>

            <section className="flex flex-col gap-2">
              <h2 className="text-xl font-bold text-white tracking-tight">4. Your Rights</h2>
              <p>
                You have the right to access, amend, or request the full deletion of all stored data associated with your user profile. Reach our support team to start a data review request.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
