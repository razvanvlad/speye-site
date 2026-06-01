"use client";

import { useState } from 'react';
import Image from 'next/image';
import {
  Lock, Clock, Users, ShieldCheck, CalendarCheck, CheckCircle2, Shield, Award,
  LockKeyhole, ArrowRight, User, TrendingUp, Target, Gem, Briefcase,
  Crown, Copy, X, Building2, CreditCard, FileText, Info, Rocket, BarChart2, Eye, Mail
} from 'lucide-react';
import {useTranslations} from 'next-intl';

/* ─────────────────────────────── CONSTANTS ─────────────────────────────── */

const BANK_INFO = {
  company: "SC BETRADER PROFESSIONAL S.R.L",
  address: "Bulevardul Independenței Nr. 26/37, Maramureș, Romania",
  bank: "Intesa Sanpaolo Bank",
  bankAddress: "Bulevardul Dimitrie Cantermir 1, 040231 București",
  ibans: [
    { currency: "RON", iban: "RO08WBAN0245F2462546R001" },
    { currency: "EUR", iban: "RO62WBAN0245F2462546EU01" },
    { currency: "USD", iban: "RO22WBAN0245F2462546US01" },
  ],
};

const CRYPTO_INFO = {
  symbol: "USDt",
  network: "TRC20",
  address: "TSMUKqCiUkvvCsRQhLbtZ9nhEr7pZyC4HZ",
  qr: "/payments/USDt-TRC20.jpeg",
};

/* Tier config keyed by translation IDs — resolved at render time */
const TIER_CONFIGS = [
  {
    nameKey: "tier_entry",
    price: "$1,000",
    equity: "0.10%",
    equityLabelKey: "tier_equity",
    color: "#00d2ff",
    icon: <User className="w-7 h-7" />,
    featureKeys: ["feat_entry_1", "feat_entry_2", "feat_entry_3", "feat_entry_4"],
    popular: false,
    hasCard: true,
    stripeUrl: "https://buy.stripe.com/aFaaEQ9Ll3iyd5n4yQ9MY01",
    ctaKey: "cta_invest",
  },
  {
    nameKey: "tier_growth",
    price: "$5,000",
    equity: "0.22%",
    equityLabelKey: "tier_equity",
    color: "#2c7bff",
    icon: <TrendingUp className="w-7 h-7" />,
    featureKeys: ["feat_growth_1", "feat_growth_2", "feat_growth_3", "feat_growth_4"],
    popular: false,
    hasCard: true,
    stripeUrl: "https://buy.stripe.com/cNicMY4r1bP41mF6GY9MY02",
    ctaKey: "cta_invest",
  },
  {
    nameKey: "tier_strategic",
    price: "$10,000",
    equity: "0.65%",
    equityLabelKey: "tier_equity",
    color: "#7a3cff",
    icon: <Target className="w-7 h-7" />,
    featureKeys: ["feat_strategic_1", "feat_strategic_2", "feat_strategic_3", "feat_strategic_4"],
    popular: false,
    hasCard: true,
    stripeUrl: "https://buy.stripe.com/eVqcMYbTt9GW8P7fdu9MY03",
    ctaKey: "cta_invest",
  },
  {
    nameKey: "tier_premium",
    price: "€25,000",
    equity: "1.40%",
    equityLabelKey: "tier_equity",
    color: "#ffc107",
    icon: <Gem className="w-7 h-7" />,
    featureKeys: ["feat_premium_1", "feat_premium_2", "feat_premium_3", "feat_premium_4"],
    popular: true,
    hasCard: false,
    stripeUrl: null,
    ctaKey: "cta_invest",
  },
  {
    nameKey: "tier_executive",
    price: "€50,000",
    equity: "3.00%",
    equityLabelKey: "tier_equity",
    color: "#ff4d4d",
    icon: <Briefcase className="w-7 h-7" />,
    featureKeys: ["feat_exec_1", "feat_exec_2", "feat_exec_3", "feat_exec_4"],
    popular: false,
    hasCard: false,
    stripeUrl: null,
    ctaKey: "cta_invest",
  },
  {
    nameKey: "tier_founding",
    price: "€100,000+",
    equityKey: "tier_custom_equity",
    equity: "",
    equityLabelKey: "tier_negotiated",
    color: "#d63cff",
    icon: <Crown className="w-7 h-7" />,
    featureKeys: ["feat_founding_1", "feat_founding_2", "feat_founding_3", "feat_founding_4"],
    popular: false,
    hasCard: false,
    stripeUrl: null,
    ctaKey: "cta_selection",
  },
] as const;

type TierConfig = typeof TIER_CONFIGS[number];
type Tab = "card" | "bank" | "crypto";


/* ────────────────────────────── MODAL ────────────────────────────────────── */

function PaymentModal({ tier, onClose }: { tier: TierConfig; onClose: () => void }) {
  const t = useTranslations('Invest');
  const tabs: Tab[] = tier.hasCard ? ["card", "bank", "crypto"] : ["bank", "crypto"];
  const [activeTab, setActiveTab] = useState<Tab>(tabs[0]);
  const [copied, setCopied] = useState<string | null>(null);
  const [hoveredBtn, setHoveredBtn] = useState(false);

  const copy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const tabLabel: Record<Tab, string> = {
    card: t('modal_tab_card'),
    bank: t('modal_tab_bank'),
    crypto: t('modal_tab_crypto'),
  };

  const tabIcon: Record<Tab, React.ReactNode> = {
    card: <CreditCard className="w-4 h-4" />,
    bank: <Building2 className="w-4 h-4" />,
    crypto: <Image src="/payments/usdt-icon.svg" alt="USDT" width={16} height={16} />,
  };


  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

        <div
          className="relative w-full max-w-lg rounded-2xl border bg-[#0a0d1a] shadow-2xl overflow-hidden"
          style={{ borderColor: `${tier.color}40`, boxShadow: `0 0 60px ${tier.color}15` }}
        >
          {/* Modal header */}
          <div
            className="relative flex items-center px-6 sm:px-8 pt-7 pb-5 border-b border-white/10"
            style={{ background: `linear-gradient(135deg, ${tier.color}08, transparent)` }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                style={{ backgroundColor: `${tier.color}15`, color: tier.color, border: `1px solid ${tier.color}40` }}
              >
                {tier.icon}
              </div>
              <div className="max-w-[80%] text-start">
                <div className="text-[11px] uppercase tracking-widest font-mono mb-0.5" style={{ color: tier.color }}>
                  {t('modal_investment')} — {tier.price}
                </div>
                <div className="text-base font-display font-bold leading-tight">{t(tier.nameKey)}</div>
              </div>
            </div>
            <button 
              onClick={onClose} 
              className="absolute top-1/2 -translate-y-1/2 p-2.5 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all shadow-lg hover:scale-105 active:scale-95"
              style={{ right: '1.5rem', left: 'auto' }}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex w-full border-b border-white/10 px-4 sm:px-8 pt-5 gap-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 flex flex-col sm:flex-row items-center justify-center text-center gap-1.5 sm:gap-2 py-3 px-1 sm:px-2 rounded-t-xl text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === tab
                    ? 'text-white border-b-2 -mb-px bg-white/5'
                    : 'text-white/40 hover:text-white/70 hover:bg-white/[0.02]'
                }`}
                style={activeTab === tab ? { borderColor: tier.color, color: tier.color } : {}}
              >
                {tabIcon[tab]}
                <span className="whitespace-nowrap">{tabLabel[tab]}</span>
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="px-6 sm:px-8 py-7">

          {/* ── CARD TAB ── */}
          {activeTab === "card" && tier.hasCard && (
            <div className="flex flex-col items-center text-center gap-6">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{ backgroundColor: `${tier.color}10`, border: `1px solid ${tier.color}30` }}>
                <CreditCard className="w-8 h-8" style={{ color: tier.color }} />
              </div>
              <div>
                <p className="text-white/70 text-sm leading-relaxed mb-4">
                  {t.rich('modal_card_desc', {
                    price: tier.price,
                    strong: (chunks) => <strong className="text-white">{chunks}</strong>
                  })}
                </p>
                {/* Card logos */}
                <div className="flex items-center justify-center gap-4 flex-wrap">
                  <Image src="/payments/stripe-icon.svg" alt="Stripe" height={28} width={0} style={{ height: 28, width: 'auto' }} className="opacity-80" />
                  <Image src="/payments/visa-logo.svg" alt="Visa" height={28} width={0} style={{ height: 28, width: 'auto' }} className="opacity-80" />
                  <Image src="/payments/Mastercard-logo.svg" alt="Mastercard" height={28} width={0} style={{ height: 28, width: 'auto' }} className="opacity-80" />
                  <Image src="/payments/apple-pay-svgrepo-com.svg" alt="Apple Pay" height={28} width={0} style={{ height: 28, width: 'auto' }} className="opacity-80" />
                  <Image src="/payments/google-pay.svg" alt="Google Pay" height={28} width={0} style={{ height: 28, width: 'auto' }} className="opacity-80" />
                </div>
              </div>
              <a
                href={tier.stripeUrl!}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setHoveredBtn(true)}
                onMouseLeave={() => setHoveredBtn(false)}
                className="w-full py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 active:scale-95"
                style={{
                  background: hoveredBtn
                    ? `linear-gradient(90deg, ${tier.color}90, ${tier.color})`
                    : `linear-gradient(90deg, ${tier.color}40, ${tier.color}80)`,
                  boxShadow: hoveredBtn
                    ? `0 0 28px ${tier.color}cc, 0 0 60px ${tier.color}55, 0 6px 20px ${tier.color}80`
                    : `0 4px 15px ${tier.color}25`,
                  border: `1px solid ${tier.color}`,
                  color: 'white',
                  textDecoration: 'none',
                  transform: hoveredBtn ? 'translateY(-2px) scale(1.02)' : 'none',
                  transition: 'all 0.2s ease',
                }}
              >
                {t("modal_card_cta")} <ArrowRight className="w-4 h-4" />
              </a>
              <p className="text-[10px] text-white/25 uppercase tracking-widest font-mono">
                {t("modal_card_footer")}
              </p>
            </div>
          )}

          {/* ── BANK TRANSFER TAB ── */}
          {activeTab === "bank" && (
            <div className="flex flex-col gap-4">
              <p className="text-sm text-white/50 leading-relaxed">
                {t.rich('modal_bank_desc', {
                  price: tier.price,
                  strong: (chunks) => <strong className="text-white">{chunks}</strong>
                })}
              </p>

              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="text-[10px] uppercase tracking-widest text-white/40 mb-1 font-mono">{t("modal_bank_beneficiary")}</div>
                <div className="text-sm font-semibold text-white">{BANK_INFO.company}</div>
                <div className="text-xs text-white/50 mt-0.5">{BANK_INFO.address}</div>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="text-[10px] uppercase tracking-widest text-white/40 mb-1 font-mono">{t("modal_bank_bank")}</div>
                <div className="text-sm font-semibold text-white">{BANK_INFO.bank}</div>
                <div className="text-xs text-white/50 mt-0.5">{BANK_INFO.bankAddress}</div>
              </div>

              <div className="flex flex-col gap-2">
                {BANK_INFO.ibans.map(({ currency, iban }) => (
                  <div key={currency} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                    <div>
                      <div className="text-[10px] uppercase tracking-widest font-mono mb-1" style={{ color: tier.color }}>{currency}</div>
                      <div className="text-sm font-mono tracking-wider text-white">{iban}</div>
                    </div>
                    <button
                      onClick={() => copy(iban, currency)}
                      className="ml-4 p-2 rounded-lg border border-white/10 text-white/40 hover:text-white hover:border-white/30 transition-all shrink-0"
                    >
                      {copied === currency ? <CheckCircle2 className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-4 text-xs text-yellow-200/70 leading-relaxed">
                <strong className="text-yellow-300">Important:</strong> {t("modal_bank_warning")}{" "}
                <a href="mailto:contact@speyephone.com" className="underline text-yellow-300/80 hover:text-yellow-300">
                  contact@speyephone.com
                </a>{" "}
                {t("modal_bank_warning_suffix")}
              </div>

              <a
                href={`mailto:contact@speyephone.com?subject=${encodeURIComponent(`SpEyePhone Investment — Bank Transfer — ${t(tier.nameKey)}`)}&body=${encodeURIComponent(`Hello SpEyePhone Team,\n\nI have completed a bank transfer for the ${t(tier.nameKey)} tier (${tier.price}).\n\nFull Name: [Your Full Name]\nTransfer Date: [Date]\nCurrency & Amount Sent: [e.g. €25,000]\nBank Reference / Transaction ID: [Paste Here]\nEmail: [Your Email]\n\nPlease confirm receipt.\n\nThank you.`)}`}
                className="w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all hover:brightness-110 active:scale-95"
                style={{
                  background: `linear-gradient(90deg, ${tier.color}30, ${tier.color}60)`,
                  border: `1px solid ${tier.color}60`,
                  color: 'white',
                  textDecoration: 'none',
                }}
              >
                <Mail className="w-4 h-4" />
                {t("modal_bank_sent")}
              </a>
            </div>
          )}

          {/* ── CRYPTO TAB ── */}
          {activeTab === "crypto" && (
            <div className="flex flex-col gap-4">
              <p className="text-sm text-white/50 leading-relaxed text-center">
                {t.rich('modal_crypto_desc', {
                  price: tier.price,
                  symbol: CRYPTO_INFO.symbol,
                  network: CRYPTO_INFO.network,
                  strong: (chunks) => <strong className="text-white">{chunks}</strong>
                })}
              </p>

              <div className="flex justify-center">
                <div className="p-3 bg-white rounded-2xl shadow-lg">
                  <Image
                    src={CRYPTO_INFO.qr}
                    alt="USDt TRC20 QR Code"
                    width={160}
                    height={160}
                    className="rounded-xl"
                  />
                </div>
              </div>

              <div className="flex justify-center">
                <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest bg-green-500/10 border border-green-500/30 text-green-400 flex items-center gap-1.5">
                  <Image src="/payments/usdt-icon.svg" alt="USDT" width={14} height={14} />
                  {CRYPTO_INFO.network} · {CRYPTO_INFO.symbol}
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <div className="overflow-hidden">
                  <div className="text-[10px] uppercase tracking-widest font-mono mb-1" style={{ color: tier.color }}>{t("modal_crypto_wallet")}</div>
                  <div className="text-xs font-mono tracking-wider text-white break-all">{CRYPTO_INFO.address}</div>
                </div>
                <button
                  onClick={() => copy(CRYPTO_INFO.address, "wallet")}
                  className="ml-4 p-2 rounded-lg border border-white/10 text-white/40 hover:text-white hover:border-white/30 transition-all shrink-0"
                >
                  {copied === "wallet" ? <CheckCircle2 className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-4 text-xs text-yellow-200/70 leading-relaxed">
                <strong className="text-yellow-300">Important:</strong>{" "}
                {t.rich('modal_crypto_warning', {
                  symbol: CRYPTO_INFO.symbol,
                  network: CRYPTO_INFO.network,
                  strong: (chunks) => <strong className="text-yellow-200">{chunks}</strong>
                })}{" "}
                <a href="mailto:contact@speyephone.com" className="underline text-yellow-300/80 hover:text-yellow-300">
                  contact@speyephone.com
                </a>.
              </div>

              <a
                href={`mailto:contact@speyephone.com?subject=${encodeURIComponent(`SpEyePhone Investment — Crypto (${CRYPTO_INFO.symbol} ${CRYPTO_INFO.network}) — ${t(tier.nameKey)}`)}&body=${encodeURIComponent(`Hello SpEyePhone Team,\n\nI have sent ${CRYPTO_INFO.symbol} on the ${CRYPTO_INFO.network} network for the ${t(tier.nameKey)} tier (${tier.price}).\n\nFull Name: [Your Full Name]\nAmount Sent: [e.g. 25,000 USDt]\nTransaction Hash (TXID): [Paste TX Hash Here]\nWallet Sent From: [Your Wallet Address]\nEmail: [Your Email]\n\nPlease confirm receipt.\n\nThank you.`)}`}
                className="w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all hover:brightness-110 active:scale-95"
                style={{
                  background: `linear-gradient(90deg, ${tier.color}30, ${tier.color}60)`,
                  border: `1px solid ${tier.color}60`,
                  color: 'white',
                  textDecoration: 'none',
                }}
              >
                <Mail className="w-4 h-4" />
                {t("modal_crypto_sent")}
              </a>
            </div>
          )}

        </div>
      </div>
    </div>
  </div>
  );
}

/* ──────────────────────────────── PAGE ──────────────────────────────────── */

export default function InvestPage() {
  const t = useTranslations("Invest");
  const [activeTier, setActiveTier] = useState<TierConfig | null>(null);
  const [hoveredTier, setHoveredTier] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[#05060d] text-white font-sans selection:bg-[#7a3cff] selection:text-white pb-8 relative overflow-hidden">

      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-500/10 blur-[150px] pointer-events-none" />
      <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-500/10 blur-[150px] pointer-events-none" />

      {activeTier && <PaymentModal tier={activeTier} onClose={() => setActiveTier(null)} />}

      <div id="progress" className="max-w-[1440px] mx-auto px-6 pt-16 relative z-10" style={{ scrollMarginTop: '120px' }}>

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/15 bg-white/[0.03] text-white/50 text-[11px] font-semibold tracking-[0.2em] uppercase mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-white/30 inline-block" />
            {t("badge_invitation")}
            <span className="w-1.5 h-1.5 rounded-full bg-white/30 inline-block" />
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-semibold tracking-widest uppercase mb-6 shadow-[0_0_20px_rgba(44,123,255,0.2)]">
            <Lock className="w-3.5 h-3.5" />
            {t("badge_round")}
          </div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 tracking-tight">
            {t("title_choose")} <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">{t("title_partner_tier")}</span>
          </h1>
          <p className="text-white/60 max-w-2xl text-lg md:text-xl">
            {t("subtitle")}
          </p>
        </div>

        {/* Stats Grid & Progress */}
        <div className="flex flex-col lg:flex-row gap-6 mb-16">
          <div className="flex-1 flex flex-col gap-6 p-6 rounded-2xl border border-white/10 bg-[#0a0d1a]/80 backdrop-blur-md">
            
            <div className="text-[11px] tracking-[0.2em] uppercase text-white font-semibold font-mono text-center lg:text-left border-b border-white/5 pb-4">
              {t("limited_partners")}
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="flex flex-col items-start gap-2 border-r border-white/5 last:border-0 pr-4">
                <div className="flex items-center gap-2 text-white/50 text-xs font-mono uppercase tracking-wider">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  {t("stat_total_raise")}
                </div>
                <div className="text-2xl font-display font-bold">€500,000</div>
              </div>
              <div className="flex flex-col items-start gap-2 border-r border-white/5 last:border-0 pr-4 pl-4 lg:pl-0">
                <div className="flex items-center gap-2 text-white/50 text-xs font-mono uppercase tracking-wider">
                  <Users className="w-4 h-4 text-blue-400" />
                  {t("stat_equity_alloc")}
                </div>
                <div className="text-2xl font-display font-bold">20%</div>
              </div>
              <div className="flex flex-col items-start gap-2 border-r border-white/5 last:border-0 pr-4 pt-4 lg:pt-0 lg:pl-4">
                <div className="flex items-center gap-2 text-white/50 text-xs font-mono uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4 text-purple-400" />
                  {t("stat_valuation")}
                </div>
                <div className="text-2xl font-display font-bold">€2,500,000</div>
              </div>
              <div className="flex flex-col items-start gap-2 pt-4 lg:pt-0 pl-4 lg:pl-4">
                <div className="flex items-center gap-2 text-white/50 text-xs font-mono uppercase tracking-wider">
                  <CalendarCheck className="w-4 h-4 text-green-400" />
                  {t("stat_round_status")}
                </div>
                <div className="text-xl font-display font-bold text-green-400">{t("stat_round_value")}</div>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-[320px] shrink-0 p-6 rounded-2xl border border-white/10 bg-[#0a0d1a]/80 backdrop-blur-md flex flex-col justify-center">
            <div className="text-xs font-mono uppercase text-blue-400 tracking-wider font-semibold mb-4">{t("progress_title")}</div>
            <div className="flex items-center gap-6">
              <div className="relative w-20 h-20 shrink-0">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" fill="transparent" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
                  <circle cx="50" cy="50" r="40" fill="transparent" stroke="#2c7bff" strokeWidth="8" strokeDasharray="251.2" strokeDashoffset={251.2 * (1 - 0.32)} strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center font-display font-bold text-xl">32%</div>
              </div>
              <div className="flex flex-col gap-2">
                <div>
                  <div className="text-sm font-semibold">€160,000</div>
                  <div className="text-xs text-white/50">{t("progress_allocated")}</div>
                </div>
                <div>
                  <div className="text-sm font-semibold">€340,000</div>
                  <div className="text-xs text-white/50">{t("progress_remaining")}</div>
                </div>
              </div>
            </div>
            <div className="mt-4 w-full h-1 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 w-[32%]" />
            </div>
            <div className="mt-2 text-[11px] text-center text-white/40 uppercase tracking-widest">{t("progress_limited")}</div>
          </div>
        </div>

        {/* Pricing Tiers Grid */}
        <div id="partnerships" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-8 md:gap-4 mb-16">
          {TIER_CONFIGS.map((tier) => (
            <div
              key={t(tier.nameKey)}
              className={`relative flex flex-col p-6 md:p-4 w-full max-w-[340px] mx-auto md:max-w-none rounded-2xl border transition-all duration-300 hover:-translate-y-2 group ${tier.popular ? 'bg-[#141a35] scale-105 z-10 shadow-[0_0_40px_rgba(255,193,7,0.15)]' : 'bg-[#0a0d1a] hover:bg-[#141a35]'}`}
              style={{
                borderColor: tier.popular ? tier.color : 'rgba(255,255,255,0.1)',
                boxShadow: tier.popular ? `0 0 20px ${tier.color}40, inset 0 0 20px ${tier.color}10` : 'none',
              }}
            >
              {tier.popular && (
                <div
                  className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-black flex items-center gap-1 shadow-lg"
                  style={{ backgroundColor: tier.color }}
                >
                  {t("tier_popular")}
                </div>
              )}

              {!tier.popular && (
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{ boxShadow: `0 0 20px ${tier.color}20, inset 0 0 1px ${tier.color}80` }}
                />
              )}

              {/* Tier header */}
              <div className="flex flex-col items-center text-center mb-6 pb-6 border-b border-white/10 relative z-10">
                <div
                  className="w-16 h-16 rounded-full border mb-4 flex items-center justify-center"
                  style={{ borderColor: `${tier.color}50`, backgroundColor: `${tier.color}12`, color: tier.color, boxShadow: `0 0 24px ${tier.color}30` }}
                >
                  {tier.icon}
                </div>
                <h3 className="text-[13px] font-bold uppercase tracking-wider mb-4" style={{ color: tier.color }}>{t(tier.nameKey)}</h3>
                <div className="text-3xl font-display font-bold mb-3">{tier.price}</div>
                <div
                  className={`font-bold ${("equityKey" in tier) ? "text-sm text-center leading-tight" : "text-lg"}`}
                  style={{ color: tier.color }}
                >
                  {("equityKey" in tier && tier.equityKey) ? t(tier.equityKey as string) : tier.equity}
                </div>
                <div className="text-[10px] text-white/50 uppercase tracking-widest mt-1">{t(tier.equityLabelKey)}</div>
              </div>

              {/* Features */}
              <ul className="flex-1 flex flex-col gap-4 mb-8 relative z-10">
                {tier.featureKeys.map((featureKey, idx) => (
                  <li key={idx} className="flex gap-3 text-[13px] text-white/70 leading-snug">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: tier.color }} />
                    {t(featureKey)}
                  </li>
                ))}
              </ul>

              {/* Single CTA */}
              <div className="relative z-10">
                <button
                  onClick={() => setActiveTier(tier)}
                  onMouseEnter={() => setHoveredTier(tier.nameKey)}
                  onMouseLeave={() => setHoveredTier(null)}
                  className="w-full py-3 rounded-lg font-bold text-sm flex items-center justify-center gap-2 active:scale-95"
                  style={{
                    background: hoveredTier === tier.nameKey
                      ? `linear-gradient(90deg, ${tier.color}90, ${tier.color})`
                      : `linear-gradient(90deg, ${tier.color}40, ${tier.color}80)`,
                    boxShadow: hoveredTier === tier.nameKey
                      ? `0 0 28px ${tier.color}cc, 0 0 60px ${tier.color}55, 0 6px 20px ${tier.color}80`
                      : `0 4px 15px ${tier.color}25`,
                    border: `1px solid ${tier.color}`,
                    color: 'white',
                    transform: hoveredTier === tier.nameKey ? 'translateY(-2px) scale(1.02)' : 'none',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {t(tier.ctaKey)} <ArrowRight className="w-4 h-4" />
                </button>

                {/* Payment method hint */}
                <div className="mt-3 flex items-center justify-center gap-3 flex-nowrap whitespace-nowrap">
                  {tier.hasCard && (
                    <span className="text-[9px] text-white/70 font-mono uppercase tracking-wide">{t("hint_card")}</span>
                  )}
                  {tier.hasCard && <span className="text-white/20 text-[9px]">·</span>}
                  <span className="text-[9px] text-white/70 font-mono uppercase tracking-wide">{t("hint_bank")}</span>
                  <span className="text-white/20 text-[9px]">·</span>
                  <span className="text-[9px] text-white/70 font-mono uppercase tracking-wide flex items-center gap-1">
                    <Image src="/payments/usdt-icon.svg" alt="USDT" width={10} height={10} />
                    {t("modal_tab_crypto")}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contract Download Notice */}
        <div className="mb-6 rounded-2xl border border-blue-500/20 bg-blue-500/[0.04] p-6 flex flex-col sm:flex-row items-center justify-between gap-5">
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
              background: 'linear-gradient(90deg, rgba(44,123,255,0.3), rgba(122,60,255,0.3))',
              border: '1px solid rgba(44,123,255,0.4)',
              color: 'white',
            }}
          >
            <FileText className="w-4 h-4" />
            {t("contract_download")}
          </a>
        </div>

        {/* Footer Assurances */}
        <div className="flex flex-col gap-6 pb-4">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-y-6 gap-x-8 rounded-2xl border border-blue-500/20 bg-blue-500/[0.04] p-6 w-full overflow-hidden divide-y xl:divide-y-0 xl:divide-x divide-blue-500/10">
            
            {/* SECURE & TRUSTED */}
            <div className="flex flex-col justify-center gap-4 xl:pr-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-6 h-6 text-blue-400" strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white mb-0.5 uppercase tracking-wide">{t("footer_secure_title")}</h4>
                  <p className="text-[11px] text-white/50 leading-tight">{t("footer_secure_desc")}</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 pl-16">
                <div className="bg-white/5 rounded px-2 py-1"><img src="/payments/stripe-icon.svg" alt="Stripe" className="h-5 w-auto opacity-90 object-contain" /></div>
                <div className="bg-white/5 rounded px-2 py-1"><img src="/payments/visa-logo.svg" alt="Visa" className="h-5 w-auto opacity-90 object-contain" /></div>
                <div className="bg-white/5 rounded px-2 py-1"><img src="/payments/Mastercard-logo.svg" alt="Mastercard" className="h-5 w-auto opacity-90 object-contain" /></div>
                <div className="bg-white/5 rounded px-2 py-1"><img src="/payments/apple-pay-svgrepo-com.svg" alt="Apple Pay" className="h-5 w-auto opacity-90 object-contain" /></div>
                <div className="bg-white/5 rounded px-2 py-1"><img src="/payments/google-pay.svg" alt="Google Pay" className="h-5 w-auto opacity-90 object-contain" /></div>
              </div>
            </div>

            {/* AUTOMATIC CERTIFICATE */}
            <div className="flex flex-col justify-center gap-4 pt-6 xl:pt-0 xl:pl-8 xl:pr-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6 text-blue-400" strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white mb-0.5 uppercase tracking-wide">{t("footer_cert_title")}</h4>
                  <p className="text-[11px] text-white/50 leading-tight">{t("footer_cert_desc")}</p>
                </div>
              </div>
            </div>

            {/* SAFE & COMPLIANT */}
            <div className="flex flex-col justify-center gap-4 pt-6 xl:pt-0 xl:pl-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center shrink-0">
                  <LockKeyhole className="w-6 h-6 text-blue-400" strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white mb-0.5 uppercase tracking-wide">{t("footer_safe_title")}</h4>
                  <p className="text-[11px] text-white/50 leading-tight">{t("footer_safe_desc")}</p>
                </div>
              </div>
            </div>

          </div>

          {/* Info Disclaimer */}
          <div className="flex items-center justify-center gap-2 rounded-xl border border-white/5 bg-[#0a0d1a]/50 backdrop-blur-sm p-3 text-center w-full">
             <Info className="w-4 h-4 text-white/40 shrink-0" />
             <p className="text-[11px] text-white/40">
               {t("footer_disclaimer")}
             </p>
          </div>

        </div>{/* end footer assurances */}

{/* ── $1B OPPORTUNITY SECTION ── */}
        <div id="upside" className="mt-20 relative z-10 font-sans" style={{ scrollMarginTop: '120px' }}>
          
          {/* Header */}
          <div className="flex flex-col items-center text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-3 tracking-tight">
              {t("opp_title")} <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4ad6ff] via-[#2c7bff] to-[#d63cff]">{t("opp_title_accent")}</span>
            </h2>
            <div className="flex items-center gap-4 w-full max-w-2xl justify-center px-4">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/20 to-white/40" />
              <span className="text-xs md:text-sm font-mono tracking-[0.2em] text-white/70 uppercase text-center max-w-[85%] md:max-w-none md:whitespace-nowrap">
                {t.rich("opp_subtitle", {
                  accent: (chunks) => <span className="text-[#2c7bff] font-bold">{chunks}</span>
                })}
              </span>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent via-white/20 to-white/40" />
            </div>
          </div>

          {/* Grid Layout (3 Cards) */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-6">
            
            {/* Uber Card */}
            <div className="lg:col-span-1 relative h-[420px] rounded-2xl border border-white/10 overflow-hidden group transition-all duration-300 hover:scale-[1.02] hover:border-[#2c7bff]/40 hover:shadow-[0_0_30px_rgba(44,123,255,0.15)] flex flex-col justify-center p-8">
              {/* Background image */}
              <div 
                className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: "url('/uber_bg.png')" }}
              />
              {/* Deep Gradient overlay */}
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#05060d] via-[#05060d]/75 to-[#05060d]/20" />
              
              {/* Content */}
              <div className="relative z-20 flex flex-col h-full justify-center">
                <div className="flex flex-col gap-6">
                  {/* Top: Logo & Title Row */}
                  <div className="flex items-center gap-5">
                    <div className="w-20 h-20 bg-black border border-white/10 rounded-2xl shrink-0 flex items-center justify-center p-4 shadow-lg">
                      <img src="/logos/uber.svg" alt="Uber Logo" className="w-full h-full object-contain brightness-0 invert" />
                    </div>
                    <div className="flex flex-col justify-center">
                      <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-white leading-none mb-2">Uber</h3>
                      <span className="text-xs font-mono font-bold tracking-widest text-[#4ad6ff] uppercase">{t("opp_uber_tagline")}</span>
                    </div>
                  </div>

                  <div className="w-10 h-[2px] bg-[#4ad6ff]/50 rounded-full" />

                  {/* Bottom: Description */}
                  <p className="text-sm md:text-base text-white/80 leading-relaxed font-sans max-w-[95%]">
                    {t("opp_uber_desc")}
                  </p>
                </div>
              </div>
            </div>

            {/* Airbnb Card */}
            <div className="lg:col-span-1 relative h-[420px] rounded-2xl border border-white/10 overflow-hidden group transition-all duration-300 hover:scale-[1.02] hover:border-red-500/40 hover:shadow-[0_0_30px_rgba(239,68,68,0.15)] flex flex-col justify-center p-8">
              {/* Background image */}
              <div 
                className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: "url('/airbnb_bg.png')" }}
              />
              {/* Deep Gradient overlay */}
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#05060d] via-[#05060d]/75 to-[#05060d]/20" />
              
              {/* Content */}
              <div className="relative z-20 flex flex-col h-full justify-center">
                <div className="flex flex-col gap-6">
                  {/* Top: Logo & Title Row */}
                  <div className="flex items-center gap-5">
                    <div className="w-20 h-20 bg-[#ff385c] border border-white/10 rounded-2xl shrink-0 flex items-center justify-center p-4 shadow-lg">
                      <img src="/logos/airbnb.svg" alt="Airbnb Logo" className="w-full h-full object-contain brightness-0 invert" />
                    </div>
                    <div className="flex flex-col justify-center">
                      <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-white leading-none mb-2">airbnb</h3>
                      <span className="text-xs font-mono font-bold tracking-widest text-[#ff385c] uppercase">{t("opp_airbnb_tagline")}</span>
                    </div>
                  </div>

                  <div className="w-10 h-[2px] bg-[#ff385c]/50 rounded-full" />

                  {/* Bottom: Description */}
                  <p className="text-sm md:text-base text-white/80 leading-relaxed font-sans max-w-[95%]">
                    {t("opp_airbnb_desc")}
                  </p>
                </div>
              </div>
            </div>

            {/* SpEyePhone Card */}
            <div className="lg:col-span-2 relative h-[420px] rounded-2xl border border-purple-500/25 overflow-hidden group transition-all duration-300 hover:scale-[1.02] hover:border-[#7a3cff]/50 hover:shadow-[0_0_35px_rgba(122,60,255,0.25)] flex flex-col">
              {/* Background image */}
              <div 
                className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: "url('/speyephone_bg.png')" }}
              />
              {/* Left-to-right deep Gradient overlay */}
              <div className="absolute inset-0 z-10 bg-gradient-to-r from-transparent via-[#05060d]/60 to-[#05060d]/95" />
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#05060d]/60 via-transparent to-transparent md:hidden" />
              
              {/* Content */}
              <div className="relative z-20 flex flex-col h-full justify-end md:justify-center items-start md:items-end p-8 text-left md:text-left">
                <div className="w-full md:w-[65%] flex flex-col items-start md:items-start gap-8">
                  
                  {/* Top: Logo & Title Row */}
                  <div className="flex flex-col lg:flex-row items-start lg:items-center gap-5 justify-start w-full">
                    <div className="w-20 h-20 bg-[#0a0d1a]/80 backdrop-blur-md border border-[#7a3cff]/40 rounded-2xl shrink-0 flex items-center justify-center p-3.5 shadow-[0_0_25px_rgba(214,60,255,0.35)]">
                      <img src="/speye-logo-eye.webp" alt="SpEyePhone Logo" className="w-full h-full object-contain animate-pulse" />
                    </div>
                    <div className="flex flex-col items-start justify-center">
                      <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-white leading-none mb-2">SpEyePhone</h3>
                      <span className="text-xs font-mono font-bold tracking-widest text-[#d63cff] uppercase">{t("opp_speye_tagline")}</span>
                    </div>
                  </div>

                  <div className="w-10 h-[2px] bg-[#d63cff]/50 rounded-full" />

                  {/* Bottom: Description */}
                  <div className="flex flex-col items-start gap-2">
                    <p className="text-sm md:text-base text-white/80 leading-relaxed font-sans max-w-[95%]">
                      {t("opp_speye_desc")}
                    </p>
                    <p className="text-sm md:text-base font-bold font-sans text-[#d63cff] drop-shadow-[0_0_8px_rgba(214,60,255,0.4)]">
                      {t("opp_speye_new_cat")}
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Simplified Investor Explanation */}
          <div className="flex flex-col items-center text-center border border-white/10 rounded-2xl bg-[#05060d]/60 backdrop-blur-md p-6 md:px-12 md:py-10 mb-6 shadow-[0_0_30px_rgba(122,60,255,0.03)] w-full">
            <h4 className="text-[11px] font-mono uppercase tracking-[0.2em] text-white/50 mb-6 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2c7bff] inline-block" />
              Simplified Investor Explanation
              <span className="w-1.5 h-1.5 rounded-full bg-[#2c7bff] inline-block" />
            </h4>
            
            <p className="text-white text-lg md:text-xl leading-relaxed font-sans max-w-2xl mx-auto mb-8">
              The niche SpEyePhone is uniquely positioned to dominate:<br/>
              <strong className="text-[#d63cff] drop-shadow-[0_0_8px_rgba(214,60,255,0.4)]">real-time controlled live experiences.</strong>
            </p>
            
            <div className="w-24 h-px bg-white/10 mx-auto mb-8" />
            
            <p className="text-white/80 text-base md:text-lg leading-relaxed font-sans max-w-2xl mx-auto mb-8">
              We are not trying to capture the entire streaming market.<br/>
              We are focusing on a very specific high-value segment:<br/>
              <strong className="text-[#4ad6ff]">real-time interactive human experiences.</strong>
            </p>
            
            <div className="w-24 h-px bg-[#2c7bff]/30 mx-auto mb-8" />
            
            <p className="text-white/60 text-base md:text-lg leading-relaxed italic font-sans max-w-2xl mx-auto">
              “Uber didn’t own all transportation.<br/>
              Airbnb didn’t own all hospitality.<br/>
              They dominated a new category inside a massive market.<br/>
              <strong className="text-white not-italic">That’s exactly what SpEyePhone is doing.</strong>”
            </p>
          </div>

          
          {/* Valuation Row Box */}
          <div className="flex flex-col md:flex-row items-center justify-between border border-white/10 rounded-2xl bg-[#05060d]/60 backdrop-blur-md p-6 md:px-12 md:py-8 gap-8 mb-6">
            <div className="flex flex-col md:flex-row items-center text-center md:text-left gap-8 flex-1">
              {/* Icon circle */}
              <div className="w-20 h-20 rounded-full border border-[#7a3cff]/50 bg-transparent text-white flex items-center justify-center shrink-0 shadow-[0_0_30px_rgba(122,60,255,0.3)]">
                <TrendingUp className="w-8 h-8 text-[#d63cff]" strokeWidth={1.5} />
              </div>
              <div className="flex flex-col">
                <h4 className="text-2xl sm:text-3xl font-bold font-sans text-white tracking-tight mb-2">
                  {t("opp_val_title")}
                </h4>
                <p className="text-sm sm:text-base text-white/50 mb-1 font-sans">
                  {t("opp_val_sub")}
                </p>
                <p className="text-sm sm:text-base text-[#d63cff] font-sans drop-shadow-[0_0_8px_rgba(214,60,255,0.3)]">
                  {t("opp_val_accent")}
                </p>
              </div>
            </div>
            
            {/* Divider */}
            <div className="hidden md:block w-px h-24 bg-white/10 mx-4 shrink-0" />
            <div className="md:hidden w-full h-px bg-white/10 my-2" />

            {/* Valuation callout */}
            <div className="flex flex-col items-center justify-center shrink-0 text-center md:pl-8 md:pr-4">
              <span className="text-6xl font-bold font-sans tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#2c7bff] to-[#9d4edd] pb-1">
                $1B+
              </span>
              <span className="text-[11px] font-sans font-semibold tracking-[0.15em] text-white/90 mt-1 uppercase">
                {t("opp_val_target")}
              </span>
            </div>
          </div>

          {/* Four trust badges row */}
          <div className="flex flex-col lg:flex-row items-stretch justify-between border border-white/10 rounded-2xl bg-[#05060d]/60 backdrop-blur-md p-6 lg:p-8 mb-6 gap-8 lg:gap-0 shadow-[0_0_30px_rgba(122,60,255,0.03)]">
            
            {/* Badge 1: Early Entry */}
            <div className="flex flex-1 gap-4 items-center lg:items-start lg:pr-6 group">
              <Clock className="w-12 h-12 text-[#2c7bff] shrink-0 drop-shadow-[0_0_12px_rgba(44,123,255,0.4)] transition-transform duration-300 group-hover:scale-105" strokeWidth={1.2} />
              <div className="flex flex-col">
                <h5 className="text-[13px] font-bold tracking-wider text-[#4ad6ff] uppercase mb-1">{t("opp_badge_early")}</h5>
                <p className="text-xs sm:text-sm text-white/60 leading-relaxed font-sans">
                  {t("opp_badge_early_desc")}
                </p>
              </div>
            </div>

            <div className="hidden lg:block w-px bg-white/10 shrink-0" />

            {/* Badge 2: Exponential Upside */}
            <div className="flex flex-1 gap-4 items-center lg:items-start lg:px-6 group">
              <TrendingUp className="w-12 h-12 text-[#2c7bff] shrink-0 drop-shadow-[0_0_12px_rgba(44,123,255,0.4)] transition-transform duration-300 group-hover:scale-105" strokeWidth={1.2} />
              <div className="flex flex-col">
                <h5 className="text-[13px] font-bold tracking-wider text-[#4ad6ff] uppercase mb-1">{t("opp_badge_upside")}</h5>
                <p className="text-xs sm:text-sm text-white/60 leading-relaxed font-sans">
                  {t("opp_badge_upside_desc")}
                </p>
              </div>
            </div>

            <div className="hidden lg:block w-px bg-white/10 shrink-0" />

            {/* Badge 3: Large Addressable Market */}
            <div className="flex flex-1 gap-4 items-center lg:items-start lg:px-6 group">
              <Gem className="w-12 h-12 text-[#9d4edd] shrink-0 drop-shadow-[0_0_12px_rgba(157,78,221,0.4)] transition-transform duration-300 group-hover:scale-105" strokeWidth={1.2} />
              <div className="flex flex-col">
                <h5 className="text-[13px] font-bold tracking-wider text-[#d63cff] uppercase mb-1">{t("opp_badge_market")}</h5>
                <p className="text-xs sm:text-sm text-white/60 leading-relaxed font-sans">
                  {t("opp_badge_market_desc")}
                </p>
              </div>
            </div>

            <div className="hidden lg:block w-px bg-white/10 shrink-0" />

            {/* Badge 4: Real Utility */}
            <div className="flex flex-1 gap-4 items-center lg:items-start lg:pl-6 group">
              <ShieldCheck className="w-12 h-12 text-[#9d4edd] shrink-0 drop-shadow-[0_0_12px_rgba(157,78,221,0.4)] transition-transform duration-300 group-hover:scale-105" strokeWidth={1.2} />
              <div className="flex flex-col">
                <h5 className="text-[13px] font-bold tracking-wider text-[#d63cff] uppercase mb-1">{t("opp_badge_utility")}</h5>
                <p className="text-xs sm:text-sm text-white/60 leading-relaxed font-sans">
                  {t("opp_badge_utility_desc")}
                </p>
              </div>
            </div>
          </div>

          {/* Invitation banner locked */}
          <div className="flex flex-col items-center justify-center border border-white/10 rounded-2xl bg-[#05060d]/60 backdrop-blur-md p-6 lg:p-8 gap-1 shadow-[0_0_30px_rgba(122,60,255,0.03)] mb-6 mt-8">
            <div className="flex items-center gap-3 mb-1">
              <Lock className="w-6 h-6 text-[#9d4edd] drop-shadow-[0_0_10px_rgba(157,78,221,0.4)]" strokeWidth={1.5} />
              <h5 className="text-xl sm:text-2xl font-bold font-sans tracking-widest text-[#d63cff] drop-shadow-[0_0_8px_rgba(214,60,255,0.2)] uppercase leading-none mt-0.5">
                {t("opp_invitation")}
              </h5>
            </div>
            <p className="text-sm text-white/50 font-sans mt-1">
              {t("progress_limited")}
            </p>
          </div>

        </div>

        {/* Market Opportunity Section */}
        <div id="market" className="mt-28 relative z-10" style={{ scrollMarginTop: '120px' }}>
          {/* Symmetrical unboxed Earth planet background on the right side */}
          <div 
            className="absolute right-[-10%] top-[-10%] w-[60%] h-[120%] z-0 bg-contain bg-right bg-no-repeat opacity-35 mix-blend-screen pointer-events-none" 
            style={{ backgroundImage: "url('/earth_nebula_bg.png')" }}
          />

          {/* Header */}
          <div className="flex flex-col items-center text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-3 tracking-tight">
              {t("market_title")} <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4ad6ff] via-[#2c7bff] to-[#d63cff]">{t("market_title_accent")}</span>
            </h2>
            <div className="flex items-center gap-4 w-full max-w-2xl justify-center px-4">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/20 to-white/40" />
              <span className="text-xs md:text-sm font-mono tracking-[0.2em] text-white/70 uppercase text-center max-w-[85%] md:max-w-none md:whitespace-nowrap">
                {t("market_subtitle")}
              </span>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent via-white/20 to-white/40" />
            </div>
          </div>

          {/* Grid Layout (Perfect Symmetrical Sizing: 3-6-3) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fade-in">
            {/* Left Side: TAM/SAM/SOM badges */}
            <div className="lg:col-span-3 flex flex-col gap-2 order-2 lg:order-1">
              {/* TAM Item */}
              <div className="flex items-center gap-5 py-5 border-b border-white/10 group transition-all duration-300">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-[#2c7bff] bg-[#2c7bff]/5 flex items-center justify-center text-[#4ad6ff] shadow-[0_0_20px_rgba(44,123,255,0.2)] group-hover:scale-105 transition-all duration-300 shrink-0">
                  <BarChart2 className="w-7 h-7 md:w-9 md:h-9" />
                </div>
                <div>
                  <div className="text-base md:text-lg lg:text-xl font-bold text-[#4ad6ff] tracking-tight mb-1 font-sans">{t("market_tam")}</div>
                  <div className="text-xs sm:text-sm text-white/70 leading-normal font-sans whitespace-pre-line">
                    {t("market_tam_desc")}
                  </div>
                </div>
              </div>

              {/* SAM Item */}
              <div className="flex items-center gap-5 py-5 border-b border-white/10 group transition-all duration-300">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-[#7a3cff] bg-[#7a3cff]/5 flex items-center justify-center text-[#7a3cff] shadow-[0_0_20px_rgba(122,60,255,0.2)] group-hover:scale-105 transition-all duration-300 shrink-0">
                  <Users className="w-7 h-7 md:w-9 md:h-9" />
                </div>
                <div>
                  <div className="text-base md:text-lg lg:text-xl font-bold text-[#7a3cff] tracking-tight mb-1 font-sans">{t("market_sam")}</div>
                  <div className="text-xs sm:text-sm text-white/70 leading-normal font-sans whitespace-pre-line">
                    {t("market_sam_desc")}
                  </div>
                </div>
              </div>

              {/* SOM Item */}
              <div className="flex items-center gap-5 py-5 border-b border-white/10 group transition-all duration-300">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-[#ff3ea5] bg-[#ff3ea5]/5 flex items-center justify-center text-[#ff3ea5] shadow-[0_0_20px_rgba(255,62,165,0.2)] group-hover:scale-105 transition-all duration-300 shrink-0">
                  <Target className="w-7 h-7 md:w-9 md:h-9" />
                </div>
                <div>
                  <div className="text-base md:text-lg lg:text-xl font-bold text-[#ff3ea5] tracking-tight mb-1 font-sans">{t("market_som")}</div>
                  <div className="text-xs sm:text-sm text-white/70 leading-normal font-sans whitespace-pre-line">
                    {t("market_som_desc")}
                  </div>
                </div>
              </div>
            </div>

            {/* Center: Intersecting Venn Diagram (lg:col-span-6 is perfectly centered on desktop) */}
            <div className="lg:col-span-6 flex justify-center order-1 lg:order-2 my-8 lg:my-0">
              <div className="venn-diagram-container">
                {/* Symmetrical Vector SVG Circles (01. Classic Neon Circles) */}
                <svg className="absolute inset-0 w-full h-full drop-shadow-[0_0_15px_rgba(122,60,255,0.08)]" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <filter id="glow-medium-main" x="-15%" y="-15%" width="130%" height="130%">
                      <feGaussianBlur stdDeviation="4" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                    
                    {/* Seamless linear gradients of circle colors with deep blending shadows */}
                    <linearGradient id="tam-spin-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00ffff" />
                      <stop offset="50%" stopColor="#0055ff" />
                      <stop offset="80%" stopColor="#ccffff" />
                      <stop offset="100%" stopColor="#00ffff" />
                    </linearGradient>

                    <linearGradient id="sam-spin-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#d500ff" />
                      <stop offset="50%" stopColor="#4400cc" />
                      <stop offset="80%" stopColor="#eeddff" />
                      <stop offset="100%" stopColor="#d500ff" />
                    </linearGradient>

                    <linearGradient id="som-spin-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ff007f" />
                      <stop offset="50%" stopColor="#aa0055" />
                      <stop offset="80%" stopColor="#ffddf0" />
                      <stop offset="100%" stopColor="#ff007f" />
                    </linearGradient>
                  </defs>
                  
                  {/* Scaled group by exactly 20% around diagram center (200, 200) */}
                  <g transform="translate(200, 200) scale(1.2) translate(-200, -200)">
                    {/* Circle TAM (Top) - Rotates Clockwise */}
                    <circle cx="200" cy="140" r="105" stroke="url(#tam-spin-grad)" strokeWidth="2.5" fill="none" filter="url(#glow-medium-main)" className="animate-spin-tam" />
                    {/* Circle SAM (Bottom Left) - Rotates Clockwise */}
                    <circle cx="145" cy="245" r="105" stroke="url(#sam-spin-grad)" strokeWidth="2.5" fill="none" filter="url(#glow-medium-main)" className="animate-spin-sam" />
                    {/* Circle SOM (Bottom Right) - Rotates Counter-Clockwise */}
                    <circle cx="255" cy="245" r="105" stroke="url(#som-spin-grad)" strokeWidth="2.5" fill="none" filter="url(#glow-medium-main)" className="animate-spin-som" />
                    
                    {/* Central Ring Outline (Solid opaque backdrop to cover overlaps) */}
                    <circle cx="200" cy="210" r="62" stroke="rgba(122, 60, 255, 0.6)" strokeWidth="1.6" fill="#04050a" filter="url(#glow-medium-main)" />
                  </g>
                </svg>

                {/* ABSOLUTE HTML OVERLAYS LAYERED SYMMETRICALLY (Scaled by exactly 20% around center) */}
                <div className="absolute inset-0 z-20 pointer-events-none origin-center scale-[1.2]">
                  
                  {/* TAM label (positioned strictly in the top segment) */}
                  <div className="absolute top-[16%] left-[50%] -translate-x-1/2 flex flex-col items-center text-center">
                    <span className="venn-text-title text-[#4ad6ff] uppercase tracking-wider mb-0.5">TAM</span>
                    <span className="venn-text-value leading-none mb-1 text-white tracking-tight drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]">{t("market_tam").split(': ')[1]}</span>
                    <span className="venn-text-desc text-white/60 tracking-wider w-[24cqw] block text-center uppercase whitespace-pre-line">
                      {t("market_tam_desc")}
                    </span>
                  </div>

                  {/* SAM label (positioned strictly in the bottom-left segment) */}
                  <div className="absolute bottom-[25%] left-[26.5%] -translate-x-1/2 flex flex-col items-center text-center">
                    <span className="venn-text-title text-[#7a3cff] uppercase tracking-wider mb-0.5">SAM</span>
                    <span className="venn-text-value leading-none mb-1 text-white tracking-tight drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]">{t("market_sam").split(': ')[1]}</span>
                    <span className="venn-text-desc text-white/60 tracking-wider w-[24cqw] block text-center uppercase whitespace-pre-line">
                      {t("market_sam_desc")}
                    </span>
                  </div>

                  {/* SOM label (positioned strictly in the bottom-right segment) */}
                  <div className="absolute bottom-[25%] left-[73.5%] -translate-x-1/2 flex flex-col items-center text-center">
                    <span className="venn-text-title text-[#ff3ea5] uppercase tracking-wider mb-0.5">SOM</span>
                    <span className="venn-text-value leading-none mb-1 text-white tracking-tight drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]">{t("market_som").split(': ')[1]}</span>
                    <span className="venn-text-desc text-white/60 tracking-wider w-[24cqw] block text-center uppercase whitespace-pre-line">
                      {t("market_som_desc")}
                    </span>
                  </div>

                  {/* Unified Center Core Intersection Content */}
                  <div className="absolute top-[52.5%] left-[50%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center text-center">
                    {/* Glowing Logo Eye Image */}
                    <img 
                      src="/speye-logo-eye.webp" 
                      alt="SpEyePhone Eye Logo" 
                      className="w-14 h-auto object-contain mb-1.5 drop-shadow-[0_0_12px_rgba(122,60,255,0.75)] animate-pulse shrink-0"
                    />
                    
                    {/* White Logo Text Image */}
                    <img 
                      src="/speye-phone-logo-white.webp" 
                      alt="SpEyePhone Text Logo" 
                      className="w-28 md:w-32 h-auto object-contain mb-2 filter drop-shadow-[0_0_8px_rgba(255,255,255,0.15)] shrink-0"
                    />

                    <span className="venn-text-center-desc text-white/85 tracking-widest uppercase text-center mt-1.5 w-[16cqw] block whitespace-pre-line">
                      {t("market_center_desc")}
                    </span>
                  </div>

                </div>
              </div>
            </div>

            {/* Right Side: Description with Glowing Vertical Line & Arrow (lg:col-span-3) */}
            <div className="lg:col-span-3 order-3 flex items-stretch gap-4 relative z-10 mt-8 lg:mt-0">
              {/* Vertical Glowing Line & Arrow */}
              <div className="relative flex items-center justify-center w-8 shrink-0 min-h-[180px]">
                {/* Glowing Vertical Line */}
                <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[1.5px] bg-gradient-to-b from-transparent via-[#7a3cff] to-transparent shadow-[0_0_8px_rgba(122,60,255,0.5)]" />
                {/* Centered Glowing Purple Arrow */}
                <div className="relative z-10 bg-[#05060d] py-1 text-[#ff3ea5] drop-shadow-[0_0_8px_rgba(255,62,165,0.9)] animate-pulse">
                  <ArrowRight className="w-6 h-6 stroke-[2.5]" />
                </div>
              </div>

              {/* High-Contrast Symmetrical Brand Typography */}
              <div className="flex flex-col justify-center flex-1 pr-4">
                <h3 className="font-display text-2xl sm:text-3xl md:text-3xl font-extrabold tracking-tight uppercase leading-tight text-white mb-4">
                  {t("market_capture_title")}<br />
                  <span className="text-[#ff3ea5]">{t("market_capture_niche")}</span><br />
                  {t("market_capture_in")}<br />
                  <span className="text-[#4ad6ff]">{t("market_capture_market")}</span>
                </h3>
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans">
                  {t.rich("market_capture_desc", {
                    strong: (chunks) => <strong className="text-white">{chunks}</strong>
                  })}
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Card Row */}
          <div className="mt-10 rounded-2xl border border-[#2c7bff]/15 bg-[#0a0d1a]/60 backdrop-blur-md px-8 py-8 shadow-[0_0_30px_rgba(44,123,255,0.03),inset_0_0_15px_rgba(44,123,255,0.02)]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-center">
              
              {/* Early Position */}
              <div className="flex items-center gap-5 group transition-all duration-300">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-[#2c7bff] bg-[#2c7bff]/5 flex items-center justify-center text-[#4ad6ff] shadow-[0_0_20px_rgba(44,123,255,0.2)] group-hover:scale-105 transition-all duration-300 shrink-0">
                  <Rocket className="w-7 h-7 md:w-9 md:h-9" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm md:text-base font-mono font-bold text-[#4ad6ff] tracking-wider uppercase mb-1">{t("market_early_position")}</h4>
                  <p className="text-xs sm:text-sm text-white/50 leading-relaxed font-sans">{t("market_early_desc")}</p>
                </div>
              </div>

              {/* Massive Scale */}
              <div className="flex items-center gap-5 group transition-all duration-300">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-[#7a3cff] bg-[#7a3cff]/5 flex items-center justify-center text-[#7a3cff] shadow-[0_0_20px_rgba(122,60,255,0.2)] group-hover:scale-105 transition-all duration-300 shrink-0">
                  <TrendingUp className="w-7 h-7 md:w-9 md:h-9" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm md:text-base font-mono font-bold text-[#7a3cff] tracking-wider uppercase mb-1">{t("market_massive_scale")}</h4>
                  <p className="text-xs sm:text-sm text-white/50 leading-relaxed font-sans">{t("market_massive_desc")}</p>
                </div>
              </div>

              {/* Strong Economic Moat */}
              <div className="flex items-center gap-5 group transition-all duration-300">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-[#ff3ea5] bg-[#ff3ea5]/5 flex items-center justify-center text-[#ff3ea5] shadow-[0_0_20px_rgba(255,62,165,0.2)] group-hover:scale-105 transition-all duration-300 shrink-0">
                  <Gem className="w-7 h-7 md:w-9 md:h-9" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm md:text-base font-mono font-bold text-[#ff3ea5] tracking-wider uppercase mb-1">{t("market_moat")}</h4>
                  <p className="text-xs sm:text-sm text-white/50 leading-relaxed font-sans">{t("market_moat_desc")}</p>
                </div>
              </div>

              {/* Sustainable Advantage */}
              <div className="flex items-center gap-5 group transition-all duration-300">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-[#2c7bff] bg-[#2c7bff]/5 flex items-center justify-center text-[#2c7bff] shadow-[0_0_20px_rgba(44,123,255,0.2)] group-hover:scale-105 transition-all duration-300 shrink-0">
                  <Shield className="w-7 h-7 md:w-9 md:h-9" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm md:text-base font-mono font-bold text-[#2c7bff] tracking-wider uppercase mb-1">{t("market_sustainable")}</h4>
                  <p className="text-xs sm:text-sm text-white/50 leading-relaxed font-sans">{t("market_sustainable_desc")}</p>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
