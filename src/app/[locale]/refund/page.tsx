import React from "react";
import Link from "next/link";
import { ArrowLeft, RefreshCw } from "lucide-react";

export default function RefundPage() {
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
            <RefreshCw className="w-8 h-8 text-neon-cyan" /> Refund Policy.
          </h1>
          <p className="sub text-white/60 mb-12 text-sm max-w-md">
            Last Updated: May 4, 2026. This policy outlines conditions for refunding transaction tokens or pay-per-minute stream credits.
          </p>

          <div className="bg-ink/40 border border-white/5 p-8 sm:p-12 rounded-2xl flex flex-col gap-8 text-white/80 leading-relaxed text-sm">
            <section className="flex flex-col gap-2">
              <h2 className="text-xl font-bold text-white tracking-tight">1. Stream Disruption</h2>
              <p>
                In the event of a significant technical outage on our end that interrupts a paid live stream, users are entitled to credit adjustments matching the affected time.
              </p>
            </section>

            <section className="flex flex-col gap-2">
              <h2 className="text-xl font-bold text-white tracking-tight">2. Non-Refundable Items</h2>
              <p>
                Tips, completed bidding marketplace purchases, and minutes watched during active streams are entirely non-refundable. All platform payouts settle immediately.
              </p>
            </section>

            <section className="flex flex-col gap-2">
              <h2 className="text-xl font-bold text-white tracking-tight">3. Request Handling</h2>
              <p>
                To request a specific refund, open a support ticket within 24 hours of the live session. Every request is reviewed manually by checking recorded platform activity.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
