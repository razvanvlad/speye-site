import React from "react";
import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";

export default function KycAmlPage() {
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
            <Shield className="w-8 h-8 text-neon-magenta" /> KYC & AML Policy.
          </h1>
          <p className="sub text-white/60 mb-12 text-sm max-w-md">
            Last Updated: May 4, 2026. This policy explains our procedures for identity verification and anti-money laundering compliance.
          </p>

          <div className="bg-ink/40 border border-white/5 p-8 sm:p-12 rounded-2xl flex flex-col gap-8 text-white/80 leading-relaxed text-sm">
            <section className="flex flex-col gap-2">
              <h2 className="text-xl font-bold text-white tracking-tight">1. Know Your Customer (KYC)</h2>
              <p>
                To safeguard the platform against financial fraud and maintain a secure creator economy, SpEyePhone requires mandatory verification of all creators withdrawing platform tokens or bidding funds.
              </p>
            </section>

            <section className="flex flex-col gap-2">
              <h2 className="text-xl font-bold text-white tracking-tight">2. AML Screening</h2>
              <p>
                Transactions are continuously monitored for suspicious activities or volume shifts. We enforce global anti-money laundering (AML) checks across banking, creator settlement, and wallet connections.
              </p>
            </section>

            <section className="flex flex-col gap-2">
              <h2 className="text-xl font-bold text-white tracking-tight">3. Reporting & Account Closure</h2>
              <p>
                Any verified breaches or fraudulent attempts result in immediate suspension, cancellation of all remaining platform funds, and appropriate reporting to relevant authorities.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
