"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ShieldCheck,
  Award,
  ArrowRight,
  Mail,
  FileText,
  Sparkles,
  Clock,
  ExternalLink,
} from "lucide-react";
import { useTranslations } from "next-intl";

/* ─────────────────────────── ANIMATED CHECKMARK ─────────────────────────── */

function AnimatedCheckmark() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative w-28 h-28 mx-auto mb-8">
      {/* Outer glow ring */}
      <div
        className="absolute inset-0 rounded-full transition-all duration-1000 ease-out"
        style={{
          background: "radial-gradient(circle, rgba(46,230,168,0.25) 0%, transparent 70%)",
          transform: visible ? "scale(1.4)" : "scale(0.5)",
          opacity: visible ? 1 : 0,
        }}
      />
      {/* Pulsing ring */}
      <div
        className="absolute inset-0 rounded-full border-2 border-green-400/30 animate-ping"
        style={{ animationDuration: "2s" }}
      />
      {/* Main circle */}
      <div
        className="relative w-full h-full rounded-full border-2 border-green-400 flex items-center justify-center transition-all duration-700 ease-out"
        style={{
          background: visible
            ? "linear-gradient(135deg, rgba(46,230,168,0.15), rgba(46,230,168,0.05))"
            : "transparent",
          boxShadow: visible
            ? "0 0 40px rgba(46,230,168,0.35), 0 0 80px rgba(46,230,168,0.15), inset 0 0 30px rgba(46,230,168,0.1)"
            : "none",
          transform: visible ? "scale(1)" : "scale(0.6)",
          opacity: visible ? 1 : 0,
        }}
      >
      	<CheckCircle2
          className="w-14 h-14 text-green-400 transition-all duration-500 ease-out"
          style={{
            transform: visible ? "scale(1)" : "scale(0)",
            opacity: visible ? 1 : 0,
            transitionDelay: "400ms",
            filter: "drop-shadow(0 0 12px rgba(46,230,168,0.6))",
          }}
        />
      </div>
    </div>
  );
}

/* ─────────────────────────── NEXT STEPS HELPER ─────────────────────────── */

function getNextSteps(t: any) {
  return [
    {
      icon: <Mail className="w-5 h-5" />,
      title: t("step1_title"),
      description: t("step1_desc"),
      color: "#4ad6ff",
    },
    {
      icon: <FileText className="w-5 h-5" />,
      title: t("step2_title"),
      description: t("step2_desc"),
      color: "#2c7bff",
    },
    {
      icon: <Award className="w-5 h-5" />,
      title: t("step3_title"),
      description: t("step3_desc"),
      color: "#7a3cff",
    },
    {
      icon: <Sparkles className="w-5 h-5" />,
      title: t("step4_title"),
      description: t("step4_desc"),
      color: "#d63cff",
    },
  ];
}

/* ─────────────────────────── PAGE ─────────────────────────── */

export default function ClientThankYouPage() {
  const t = useTranslations("ThankYou");
  const [mounted, setMounted] = useState(false);
  const nextSteps = getNextSteps(t);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#05060d] text-white font-sans selection:bg-[#7a3cff] selection:text-white relative overflow-hidden">
      {/* Background ambient effects */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-green-500/5 blur-[150px] pointer-events-none" />
      <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-500/8 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[30%] w-[40%] h-[30%] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.015]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-3xl mx-auto px-6 pt-20 pb-24 relative z-10">
        {/* ── Success header ── */}
        <div
          className="flex flex-col items-center text-center mb-14 transition-all duration-1000 ease-out"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(30px)",
          }}
        >
          <AnimatedCheckmark />

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 text-xs font-semibold tracking-widest uppercase mb-6 shadow-[0_0_20px_rgba(46,230,168,0.2)]">
            <ShieldCheck className="w-3.5 h-3.5" />
            {t("badge_confirmed")}
          </div>

          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-5 tracking-tight">
            {t("title_thank_you")}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">
              {t("title_partner")}
            </span>
          </h1>

          <p className="text-white/60 max-w-xl text-lg md:text-xl leading-relaxed">
            {t.rich("subtitle", {
              strong: (chunks) => <strong className="text-white">{chunks}</strong>
            })}
          </p>
        </div>

        {/* ── Confirmation card ── */}
        <div
          className="rounded-2xl border border-white/10 bg-[#0a0d1a]/80 backdrop-blur-md p-8 mb-10 transition-all duration-1000 ease-out"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(40px)",
            transitionDelay: "200ms",
            boxShadow: "0 0 60px rgba(122,60,255,0.08), inset 0 0 30px rgba(122,60,255,0.03)",
          }}
        >
          <div className="flex items-center gap-3 mb-6 pb-5 border-b border-white/10">
            <div className="w-10 h-10 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-green-400 mb-0.5">
                {t("tx_successful")}
              </div>
              <div className="text-sm text-white/50">
                {t("processed_by")}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex flex-col gap-1.5">
              <div className="text-[10px] uppercase tracking-widest text-white/40 font-mono">
                {t("status_label")}
              </div>
              <div className="text-sm font-semibold text-green-400 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                {t("status_val")}
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <div className="text-[10px] uppercase tracking-widest text-white/40 font-mono">
                {t("receipt_label")}
              </div>
              <div className="text-sm text-white/70">
                {t("receipt_val")}
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <div className="text-[10px] uppercase tracking-widest text-white/40 font-mono">
                {t("time_label")}
              </div>
              <div className="text-sm text-white/70 flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-white/40" />
                {t("time_val")}
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <div className="text-[10px] uppercase tracking-widest text-white/40 font-mono">
                {t("support_label")}
              </div>
              <a
                href="mailto:contact@speyephone.com"
                className="text-sm text-[#4ad6ff] hover:text-white transition-colors flex items-center gap-1.5"
              >
                contact@speyephone.com
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* ── What happens next ── */}
        <div
          className="mb-10 transition-all duration-1000 ease-out"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(40px)",
            transitionDelay: "400ms",
          }}
        >
          <h2 className="text-xs font-mono uppercase tracking-widest text-white/50 mb-6 text-center">
            {t("next_steps_title")}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {nextSteps.map((step, idx) => (
              <div
                key={idx}
                className="group rounded-xl border border-white/10 bg-[#0a0d1a]/60 p-5 transition-all duration-300 hover:border-white/20 hover:bg-[#141a35]/60"
                style={{
                  boxShadow: `0 0 0 0 ${step.color}00`,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 0 20px ${step.color}15`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 0 0 0 ${step.color}00`;
                }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110"
                    style={{
                      backgroundColor: `${step.color}12`,
                      border: `1px solid ${step.color}30`,
                      color: step.color,
                    }}
                  >
                    {step.icon}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white mb-1">
                      {step.title}
                    </div>
                    <div className="text-xs text-white/50 leading-relaxed">
                      {step.description}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Contract download ── */}
        <div
          className="rounded-2xl border border-blue-500/20 bg-blue-500/[0.04] p-6 flex flex-col sm:flex-row items-center justify-between gap-5 mb-10 transition-all duration-1000 ease-out"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(40px)",
            transitionDelay: "600ms",
          }}
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center shrink-0">
              <FileText className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <div className="text-sm font-bold text-white mb-0.5 uppercase tracking-wide">
                {t("contract_title")}
              </div>
              <div className="text-xs text-white/50 leading-relaxed max-w-lg">
                {t("contract_desc")}
              </div>
            </div>
          </div>
          <a
            href="/payments/EARLY%20INVESTMENT%202.0.pdf"
            download
            className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm uppercase tracking-widest whitespace-nowrap transition-all hover:brightness-110 active:scale-95 shrink-0"
            style={{
              background: "linear-gradient(90deg, rgba(44,123,255,0.3), rgba(122,60,255,0.3))",
              border: "1px solid rgba(44,123,255,0.4)",
              color: "white",
            }}
          >
            <FileText className="w-4 h-4" />
            {t("contract_download")}
          </a>
        </div>

        {/* ── Footer actions ── */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 ease-out"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(40px)",
            transitionDelay: "800ms",
          }}
        >
          <Link
            href="/"
            className="flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm uppercase tracking-widest transition-all hover:brightness-110 active:scale-95"
            style={{
              background: "var(--gradient-brand)",
              boxShadow: "0 0 0 1px rgba(255,255,255,0.08), 0 8px 24px rgba(122,60,255,0.45), 0 0 64px rgba(214,60,255,0.25)",
              color: "white",
              textDecoration: "none",
            }}
          >
            {t("cta_explore")} <ArrowRight className="w-4 h-4" />
          </Link>

          <a
            href="mailto:contact@speyephone.com?subject=Investment%20Inquiry"
            className="flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm uppercase tracking-widest transition-all hover:brightness-110 active:scale-95"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.15)",
              color: "white",
              textDecoration: "none",
            }}
          >
            <Mail className="w-4 h-4" />
            {t("cta_contact")}
          </a>
        </div>

        {/* ── Trust footer ── */}
        <div
          className="mt-14 flex flex-col items-center gap-4 transition-all duration-1000 ease-out"
          style={{
            opacity: mounted ? 1 : 0,
            transitionDelay: "1000ms",
          }}
        >
          <div className="flex items-center gap-4">
            <Image src="/payments/stripe-icon.svg" alt="Stripe" height={24} width={0} style={{ height: 24, width: "auto" }} className="opacity-50" />
            <Image src="/payments/visa-logo.svg" alt="Visa" height={24} width={0} style={{ height: 24, width: "auto" }} className="opacity-50" />
            <Image src="/payments/Mastercard-logo.svg" alt="Mastercard" height={24} width={0} style={{ height: 24, width: "auto" }} className="opacity-50" />
          </div>
          <p className="text-[10px] text-white/25 uppercase tracking-widest font-mono text-center">
            {t("footer_text")}
          </p>
        </div>
      </div>
    </div>
  );
}
