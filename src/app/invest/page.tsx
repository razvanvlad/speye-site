"use client";

import { useState } from 'react';
import Image from 'next/image';
import {
  Lock, Clock, Users, ShieldCheck, CalendarCheck, CheckCircle2, Shield, Award,
  LockKeyhole, ArrowRight, User, TrendingUp, Target, Gem, Briefcase,
  Crown, Copy, X, Building2, CreditCard, FileText, Info, Rocket, BarChart2, Eye
} from 'lucide-react';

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

const tiers = [
  {
    name: "ENTRY PARTNER",
    price: "$1,000",
    equity: "0.10%",
    equityLabel: "EQUITY",
    color: "#00d2ff",
    icon: <User className="w-7 h-7" />,
    features: [
      "Access to investor updates",
      "Founding member status",
      "Quarterly reports",
      "Early product access",
    ],
    popular: false,
    hasCard: true,
    stripeUrl: "https://buy.stripe.com/aFaaEQ9Ll3iyd5n4yQ9MY01",
    cta: "BECOME INVESTOR",
  },
  {
    name: "GROWTH PARTNER",
    price: "$5,000",
    equity: "0.22%",
    equityLabel: "EQUITY",
    color: "#2c7bff",
    icon: <TrendingUp className="w-7 h-7" />,
    features: [
      "All Entry benefits",
      "Priority communication",
      "Behind-the-scenes development updates",
      "Private investor newsletter",
    ],
    popular: false,
    hasCard: true,
    stripeUrl: "https://buy.stripe.com/cNicMY4r1bP41mF6GY9MY02",
    cta: "BECOME INVESTOR",
  },
  {
    name: "STRATEGIC PARTNER",
    price: "$10,000",
    equity: "0.65%",
    equityLabel: "EQUITY",
    color: "#7a3cff",
    icon: <Target className="w-7 h-7" />,
    features: [
      "All Growth benefits",
      "Early access to future features",
      "Invitations to private online sessions",
      "Strategic partner status",
    ],
    popular: false,
    hasCard: true,
    stripeUrl: "https://buy.stripe.com/eVqcMYbTt9GW8P7fdu9MY03",
    cta: "BECOME INVESTOR",
  },
  {
    name: "PREMIUM PARTNER",
    price: "€25,000",
    equity: "1.40%",
    equityLabel: "EQUITY",
    color: "#ffc107",
    icon: <Gem className="w-7 h-7" />,
    features: [
      "All Strategic benefits",
      "Private investor group access",
      "Priority founder communication",
      "Exclusive project updates",
    ],
    popular: true,
    hasCard: false,
    stripeUrl: null,
    cta: "BECOME INVESTOR",
  },
  {
    name: "EXECUTIVE PARTNER",
    price: "€50,000",
    equity: "3.00%",
    equityLabel: "EQUITY",
    color: "#ff4d4d",
    icon: <Briefcase className="w-7 h-7" />,
    features: [
      "All Premium benefits",
      "Direct founder communication",
      "Strategic business updates",
      "Potential co-marketing opportunities",
    ],
    popular: false,
    hasCard: false,
    stripeUrl: null,
    cta: "BECOME INVESTOR",
  },
  {
    name: "FOUNDING PARTNER",
    price: "€100,000+",
    equity: "Custom Strategic Allocation",
    equityLabel: "NEGOTIATED TERMS",
    color: "#d63cff",
    icon: <Crown className="w-7 h-7" />,
    features: [
      "Founding Circle status",
      "Potential advisory involvement",
      "Invitation to private events & dinners",
      "Direct strategic participation",
    ],
    popular: false,
    hasCard: false,
    stripeUrl: null,
    cta: "BY SELECTION ONLY",
  },
];

type Tier = typeof tiers[0];
type Tab = "card" | "bank" | "crypto";

/* ────────────────────────────── MODAL ────────────────────────────────────── */

function PaymentModal({ tier, onClose }: { tier: Tier; onClose: () => void }) {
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
    card: "Card",
    bank: "Bank Transfer",
    crypto: "Crypto",
  };

  const tabIcon: Record<Tab, React.ReactNode> = {
    card: <CreditCard className="w-4 h-4" />,
    bank: <Building2 className="w-4 h-4" />,
    crypto: <Image src="/payments/usdt-icon.svg" alt="USDT" width={16} height={16} />,
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      <div
        className="relative w-full max-w-lg rounded-2xl border bg-[#0a0d1a] shadow-2xl overflow-hidden"
        style={{ borderColor: `${tier.color}40`, boxShadow: `0 0 60px ${tier.color}15` }}
      >
        {/* Modal header */}
        <div
          className="flex items-center justify-between px-8 pt-7 pb-5 border-b border-white/10"
          style={{ background: `linear-gradient(135deg, ${tier.color}08, transparent)` }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
              style={{ backgroundColor: `${tier.color}15`, color: tier.color, border: `1px solid ${tier.color}40` }}
            >
              {tier.icon}
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-widest font-mono mb-0.5" style={{ color: tier.color }}>
                Investment — {tier.price}
              </div>
              <div className="text-base font-display font-bold leading-tight">{tier.name}</div>
            </div>
          </div>
          <button onClick={onClose} className="text-white/30 hover:text-white/70 transition-colors ml-4 shrink-0">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex justify-center sm:justify-start border-b border-white/10 px-2 sm:px-8 pt-5 gap-1 sm:gap-2 overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex items-center justify-center text-center gap-2 px-3 sm:px-4 py-2.5 rounded-t-lg text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                activeTab === tab
                  ? 'text-white border-b-2 -mb-px'
                  : 'text-white/40 hover:text-white/70'
              }`}
              style={activeTab === tab ? { borderColor: tier.color, color: tier.color } : {}}
            >
              {tabIcon[tab]}
              {tabLabel[tab]}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="px-8 py-7 overflow-y-auto max-h-[60vh]">

          {/* ── CARD TAB ── */}
          {activeTab === "card" && tier.hasCard && (
            <div className="flex flex-col items-center text-center gap-6">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{ backgroundColor: `${tier.color}10`, border: `1px solid ${tier.color}30` }}>
                <CreditCard className="w-8 h-8" style={{ color: tier.color }} />
              </div>
              <div>
                <p className="text-white/70 text-sm leading-relaxed mb-4">
                  Secure payment of <strong className="text-white">{tier.price}</strong> via Stripe.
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
                CONTINUE TO SECURE PAYMENT <ArrowRight className="w-4 h-4" />
              </a>
              <p className="text-[10px] text-white/25 uppercase tracking-widest font-mono">
                Powered by Stripe · SSL Encrypted
              </p>
            </div>
          )}

          {/* ── BANK TRANSFER TAB ── */}
          {activeTab === "bank" && (
            <div className="flex flex-col gap-4">
              <p className="text-sm text-white/50 leading-relaxed">
                Transfer <strong className="text-white">{tier.price}</strong> to the account below. Include your full name and email in the reference.
              </p>

              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="text-[10px] uppercase tracking-widest text-white/40 mb-1 font-mono">Beneficiary</div>
                <div className="text-sm font-semibold text-white">{BANK_INFO.company}</div>
                <div className="text-xs text-white/50 mt-0.5">{BANK_INFO.address}</div>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="text-[10px] uppercase tracking-widest text-white/40 mb-1 font-mono">Bank</div>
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
                <strong className="text-yellow-300">Important:</strong> After transfer, email us at{" "}
                <a href="mailto:contact@speyephone.com" className="underline text-yellow-300/80 hover:text-yellow-300">
                  contact@speyephone.com
                </a>{" "}
                with your name and payment reference.
              </div>
            </div>
          )}

          {/* ── CRYPTO TAB ── */}
          {activeTab === "crypto" && (
            <div className="flex flex-col gap-4">
              <p className="text-sm text-white/50 leading-relaxed text-center">
                Send the equivalent of <strong className="text-white">{tier.price}</strong> in{" "}
                <strong className="text-white">{CRYPTO_INFO.symbol}</strong> on the{" "}
                <strong className="text-white">{CRYPTO_INFO.network}</strong> network only.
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
                  <div className="text-[10px] uppercase tracking-widest font-mono mb-1" style={{ color: tier.color }}>Wallet Address</div>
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
                <strong className="text-yellow-300">Important:</strong> Only send {CRYPTO_INFO.symbol} on the{" "}
                <strong className="text-yellow-200">{CRYPTO_INFO.network}</strong> network. Wrong network = lost funds.
                After sending, email your transaction hash to{" "}
                <a href="mailto:contact@speyephone.com" className="underline text-yellow-300/80 hover:text-yellow-300">
                  contact@speyephone.com
                </a>.
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────── PAGE ──────────────────────────────────── */

export default function InvestPage() {
  const [activeTier, setActiveTier] = useState<Tier | null>(null);
  const [hoveredTier, setHoveredTier] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[#05060d] text-white font-sans selection:bg-[#7a3cff] selection:text-white pb-20 relative overflow-hidden">

      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-500/10 blur-[150px] pointer-events-none" />
      <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-500/10 blur-[150px] pointer-events-none" />

      {activeTier && <PaymentModal tier={activeTier} onClose={() => setActiveTier(null)} />}

      <div className="max-w-[1440px] mx-auto px-6 pt-16 relative z-10">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/15 bg-white/[0.03] text-white/50 text-[11px] font-semibold tracking-[0.2em] uppercase mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-white/30 inline-block" />
            BY INVITATION ONLY
            <span className="w-1.5 h-1.5 rounded-full bg-white/30 inline-block" />
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-semibold tracking-widest uppercase mb-6 shadow-[0_0_20px_rgba(44,123,255,0.2)]">
            <Lock className="w-3.5 h-3.5" />
            PRIVATE EARLY INVESTMENT ROUND
          </div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 tracking-tight">
            CHOOSE YOUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">PARTNER TIER</span>
          </h1>
          <p className="text-white/60 max-w-2xl text-lg md:text-xl">
            Join the Founding Circle of SpEyePhone and secure your strategic position before the public launch.
          </p>
        </div>

        {/* Stats Grid & Progress */}
        <div className="flex flex-col lg:flex-row gap-6 mb-16">
          <div className="flex-1 flex flex-col gap-6 p-6 rounded-2xl border border-white/10 bg-[#0a0d1a]/80 backdrop-blur-md">
            
            <div className="text-[11px] tracking-[0.2em] uppercase text-white font-semibold font-mono text-center lg:text-left border-b border-white/5 pb-4">
              Limited to 10 Strategic Founding Partners Worldwide
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="flex flex-col items-start gap-2 border-r border-white/5 last:border-0 pr-4">
                <div className="flex items-center gap-2 text-white/50 text-xs font-mono uppercase tracking-wider">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  TOTAL RAISE
                </div>
                <div className="text-2xl font-display font-bold">€500,000</div>
              </div>
              <div className="flex flex-col items-start gap-2 border-r border-white/5 last:border-0 pr-4 pl-4 lg:pl-0">
                <div className="flex items-center gap-2 text-white/50 text-xs font-mono uppercase tracking-wider">
                  <Users className="w-4 h-4 text-blue-400" />
                  PRIVATE EQUITY ALLOCATION
                </div>
                <div className="text-2xl font-display font-bold">20%</div>
              </div>
              <div className="flex flex-col items-start gap-2 border-r border-white/5 last:border-0 pr-4 pt-4 lg:pt-0 lg:pl-4">
                <div className="flex items-center gap-2 text-white/50 text-xs font-mono uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4 text-purple-400" />
                  VALUATION (POST-MONEY)
                </div>
                <div className="text-2xl font-display font-bold">€2,500,000</div>
              </div>
              <div className="flex flex-col items-start gap-2 pt-4 lg:pt-0 pl-4 lg:pl-4">
                <div className="flex items-center gap-2 text-white/50 text-xs font-mono uppercase tracking-wider">
                  <CalendarCheck className="w-4 h-4 text-green-400" />
                  ROUND STATUS
                </div>
                <div className="text-xl font-display font-bold text-green-400">PRIVATE ROUND</div>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-[320px] shrink-0 p-6 rounded-2xl border border-white/10 bg-[#0a0d1a]/80 backdrop-blur-md flex flex-col justify-center">
            <div className="text-xs font-mono uppercase text-blue-400 tracking-wider font-semibold mb-4">INVESTMENT PROGRESS</div>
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
                  <div className="text-xs text-white/50">already allocated</div>
                </div>
                <div>
                  <div className="text-sm font-semibold">€340,000</div>
                  <div className="text-xs text-white/50">remaining</div>
                </div>
              </div>
            </div>
            <div className="mt-4 w-full h-1 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 w-[32%]" />
            </div>
            <div className="mt-2 text-[11px] text-center text-white/40 uppercase tracking-widest">Limited spots available</div>
          </div>
        </div>



        {/* Pricing Tiers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-8 md:gap-4 mb-16">
          {tiers.map((tier) => (
            <div
              key={tier.name}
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
                  ★ MOST POPULAR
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
                <h3 className="text-[13px] font-bold uppercase tracking-wider mb-4" style={{ color: tier.color }}>{tier.name}</h3>
                <div className="text-3xl font-display font-bold mb-3">{tier.price}</div>
                <div
                  className={`font-bold ${tier.equity === "Custom Strategic Allocation" ? "text-sm text-center leading-tight" : "text-lg"}`}
                  style={{ color: tier.color }}
                >
                  {tier.equity}
                </div>
                <div className="text-[10px] text-white/50 uppercase tracking-widest mt-1">{tier.equityLabel}</div>
              </div>

              {/* Features */}
              <ul className="flex-1 flex flex-col gap-4 mb-8 relative z-10">
                {tier.features.map((feature, idx) => (
                  <li key={idx} className="flex gap-3 text-[13px] text-white/70 leading-snug">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: tier.color }} />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Single CTA */}
              <div className="relative z-10">
                <button
                  onClick={() => setActiveTier(tier)}
                  onMouseEnter={() => setHoveredTier(tier.name)}
                  onMouseLeave={() => setHoveredTier(null)}
                  className="w-full py-3 rounded-lg font-bold text-sm flex items-center justify-center gap-2 active:scale-95"
                  style={{
                    background: hoveredTier === tier.name
                      ? `linear-gradient(90deg, ${tier.color}90, ${tier.color})`
                      : `linear-gradient(90deg, ${tier.color}40, ${tier.color}80)`,
                    boxShadow: hoveredTier === tier.name
                      ? `0 0 28px ${tier.color}cc, 0 0 60px ${tier.color}55, 0 6px 20px ${tier.color}80`
                      : `0 4px 15px ${tier.color}25`,
                    border: `1px solid ${tier.color}`,
                    color: 'white',
                    transform: hoveredTier === tier.name ? 'translateY(-2px) scale(1.02)' : 'none',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {tier.cta} <ArrowRight className="w-4 h-4" />
                </button>

                {/* Payment method hint */}
                <div className="mt-3 flex items-center justify-center gap-3 flex-nowrap whitespace-nowrap">
                  {tier.hasCard && (
                    <span className="text-[9px] text-white/70 font-mono uppercase tracking-wide">💳 Card</span>
                  )}
                  {tier.hasCard && <span className="text-white/20 text-[9px]">·</span>}
                  <span className="text-[9px] text-white/70 font-mono uppercase tracking-wide">🏦 Bank</span>
                  <span className="text-white/20 text-[9px]">·</span>
                  <span className="text-[9px] text-white/70 font-mono uppercase tracking-wide flex items-center gap-1">
                    <Image src="/payments/usdt-icon.svg" alt="USDT" width={10} height={10} />
                    Crypto
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contract Download Notice */}
        <div className="mb-8 rounded-2xl border border-blue-500/20 bg-blue-500/[0.04] p-6 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center shrink-0">
              <FileText className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <div className="text-sm font-bold text-white mb-0.5 uppercase tracking-wide">
                Investment Agreement — Early Investment 2.0
              </div>
              <div className="text-xs text-white/50 leading-relaxed max-w-lg">
                Please download and read the full investment contract before proceeding with any payment. Participation is subject to agreement with these terms.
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
            DOWNLOAD CONTRACT
          </a>
        </div>

        {/* Footer Assurances */}
        <div className="flex flex-col gap-3 pt-5 pb-4 border-t border-white/10">

          <div className="flex flex-col xl:flex-row items-center justify-center gap-8 xl:gap-14 rounded-2xl border border-white/10 bg-[#0a0d1a]/80 backdrop-blur-md px-4 sm:px-6 py-8 xl:py-5 w-full overflow-hidden">
            
            {/* SECURE & TRUSTED */}
            <div className="flex flex-col xl:flex-row items-center gap-6 xl:gap-4 w-full xl:w-auto">
              <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-3 sm:gap-4">
                <ShieldCheck className="w-8 h-8 text-blue-500 shrink-0" strokeWidth={1.5} />
                <div>
                  <h4 className="text-[11px] font-mono uppercase text-blue-500 tracking-wider font-bold leading-none mb-1.5">SECURE & TRUSTED</h4>
                  <p className="text-[11px] text-white/50 leading-tight">All payments are securely<br className="hidden sm:block"/>processed by Stripe.</p>
                </div>
              </div>
              <div className="hidden xl:block w-px h-8 bg-white/10 shrink-0 mx-2" />
              <div className="flex flex-wrap items-center justify-center gap-4 xl:gap-5 w-full xl:w-auto px-2 xl:px-0">
                <img src="/payments/stripe-icon.svg" alt="Stripe" className="h-8 xl:h-10 w-auto opacity-80 object-contain" />
                <img src="/payments/visa-logo.svg" alt="Visa" className="h-8 xl:h-10 w-auto opacity-80 object-contain" />
                <img src="/payments/Mastercard-logo.svg" alt="Mastercard" className="h-8 xl:h-10 w-auto opacity-80 object-contain" />
                <img src="/payments/apple-pay-svgrepo-com.svg" alt="Apple Pay" className="h-8 xl:h-10 w-auto opacity-80 object-contain" />
                <img src="/payments/google-pay.svg" alt="Google Pay" className="h-8 xl:h-10 w-auto opacity-80 object-contain" />
              </div>
            </div>

            <div className="hidden xl:block w-px h-8 bg-white/10 shrink-0" />
            <div className="xl:hidden w-full max-w-[200px] h-px bg-white/10" />

            {/* AUTOMATIC CERTIFICATE */}
            <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-3 sm:gap-4 w-full xl:w-auto justify-center xl:justify-start">
              <Award className="w-8 h-8 text-blue-500 shrink-0" strokeWidth={1.5} />
              <div>
                <h4 className="text-[11px] font-mono uppercase text-blue-500 tracking-wider font-bold leading-none mb-1.5">AUTOMATIC CERTIFICATE</h4>
                <p className="text-[11px] text-white/50 leading-tight">Receive your personalized investor<br className="hidden sm:block"/>certificate instantly after payment.</p>
              </div>
            </div>

            <div className="hidden xl:block w-px h-8 bg-white/10 shrink-0" />
            <div className="xl:hidden w-full max-w-[200px] h-px bg-white/10" />

            {/* SAFE & COMPLIANT */}
            <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-3 sm:gap-4 w-full xl:w-auto justify-center xl:justify-start">
              <LockKeyhole className="w-8 h-8 text-blue-500 shrink-0" strokeWidth={1.5} />
              <div>
                <h4 className="text-[11px] font-mono uppercase text-blue-500 tracking-wider font-bold leading-none mb-1.5">SAFE & COMPLIANT</h4>
                <p className="text-[11px] text-white/50 leading-tight">Your investment is protected with<br className="hidden sm:block"/>legal agreements and compliance.</p>
              </div>
            </div>

          </div>

          {/* Info Disclaimer */}
          <div className="flex items-center justify-center gap-2 rounded-xl border border-white/5 bg-[#0a0d1a]/50 backdrop-blur-sm p-3 text-center w-full">
             <Info className="w-4 h-4 text-white/40 shrink-0" />
             <p className="text-[11px] text-white/40">
               This is a private investment round. No guaranteed returns. Participation is subject to verification and final legal agreement.
             </p>
          </div>

        </div>{/* end footer assurances */}

        {/* Market Opportunity Section */}
        <div className="mt-28 mb-24 relative z-10">
          {/* Header */}
          <div className="flex flex-col items-center text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-3 tracking-tight">
              THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4ad6ff] via-[#2c7bff] to-[#d63cff]">MARKET OPPORTUNITY</span>
            </h2>
            <div className="flex items-center gap-4 w-full max-w-2xl justify-center">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/20 to-white/40" />
              <span className="text-xs md:text-sm font-mono tracking-[0.2em] text-white/70 uppercase whitespace-nowrap">
                UNLEASHING THE FULL POTENTIAL OF MONETIZED LIVE STREAMING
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
                  <div className="text-base md:text-lg lg:text-xl font-bold text-[#4ad6ff] tracking-tight mb-1 font-sans">TAM: $75B</div>
                  <div className="text-xs sm:text-sm text-white/70 leading-normal font-sans">
                    Monetized Live<br />Streaming Market
                  </div>
                </div>
              </div>

              {/* SAM Item */}
              <div className="flex items-center gap-5 py-5 border-b border-white/10 group transition-all duration-300">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-[#7a3cff] bg-[#7a3cff]/5 flex items-center justify-center text-[#7a3cff] shadow-[0_0_20px_rgba(122,60,255,0.2)] group-hover:scale-105 transition-all duration-300 shrink-0">
                  <Users className="w-7 h-7 md:w-9 md:h-9" />
                </div>
                <div>
                  <div className="text-base md:text-lg lg:text-xl font-bold text-[#7a3cff] tracking-tight mb-1 font-sans">SAM: $45B</div>
                  <div className="text-xs sm:text-sm text-white/70 leading-normal font-sans">
                    Interactive<br />Streaming Segment
                  </div>
                </div>
              </div>

              {/* SOM Item */}
              <div className="flex items-center gap-5 py-5 border-b border-white/10 group transition-all duration-300">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-[#ff3ea5] bg-[#ff3ea5]/5 flex items-center justify-center text-[#ff3ea5] shadow-[0_0_20px_rgba(255,62,165,0.2)] group-hover:scale-105 transition-all duration-300 shrink-0">
                  <Target className="w-7 h-7 md:w-9 md:h-9" />
                </div>
                <div>
                  <div className="text-base md:text-lg lg:text-xl font-bold text-[#ff3ea5] tracking-tight mb-1 font-sans">SOM: $15B</div>
                  <div className="text-xs sm:text-sm text-white/70 leading-normal font-sans">
                    Controlled Streaming<br />Niche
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
                      <stop offset="0%" stopColor="#4ad6ff" />
                      <stop offset="35%" stopColor="#2c7bff" />
                      <stop offset="70%" stopColor="#050b1e" />
                      <stop offset="100%" stopColor="#4ad6ff" />
                    </linearGradient>

                    <linearGradient id="sam-spin-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#b87cff" />
                      <stop offset="35%" stopColor="#7a3cff" />
                      <stop offset="70%" stopColor="#100520" />
                      <stop offset="100%" stopColor="#b87cff" />
                    </linearGradient>

                    <linearGradient id="som-spin-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ff7dbb" />
                      <stop offset="35%" stopColor="#ff3ea5" />
                      <stop offset="70%" stopColor="#200314" />
                      <stop offset="100%" stopColor="#ff7dbb" />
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
                    <span className="venn-text-value leading-none mb-1 text-white tracking-tight drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]">$75B</span>
                    <span className="venn-text-desc text-white/60 tracking-wider w-[24cqw] block text-center uppercase">
                      MONETIZED LIVE<br />STREAMING MARKET
                    </span>
                  </div>

                  {/* SAM label (positioned strictly in the bottom-left segment) */}
                  <div className="absolute bottom-[25%] left-[26.5%] -translate-x-1/2 flex flex-col items-center text-center">
                    <span className="venn-text-title text-[#7a3cff] uppercase tracking-wider mb-0.5">SAM</span>
                    <span className="venn-text-value leading-none mb-1 text-white tracking-tight drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]">$45B</span>
                    <span className="venn-text-desc text-white/60 tracking-wider w-[24cqw] block text-center uppercase">
                      INTERACTIVE<br />STREAMING SEGMENT
                    </span>
                  </div>

                  {/* SOM label (positioned strictly in the bottom-right segment) */}
                  <div className="absolute bottom-[25%] left-[73.5%] -translate-x-1/2 flex flex-col items-center text-center">
                    <span className="venn-text-title text-[#ff3ea5] uppercase tracking-wider mb-0.5">SOM</span>
                    <span className="venn-text-value leading-none mb-1 text-white tracking-tight drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]">$15B</span>
                    <span className="venn-text-desc text-white/60 tracking-wider w-[24cqw] block text-center uppercase">
                      CONTROLLED<br />STREAMING NICHE
                    </span>
                  </div>

                  {/* Unified Center Core Intersection Content */}
                  <div className="absolute top-[52.5%] left-[50%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center text-center">
                    {/* Beautiful custom glowing SVG eye graphic */}
                    <svg className="w-14 h-9 text-cyan-400 drop-shadow-[0_0_12px_rgba(122,60,255,0.85)] mb-1.5 animate-pulse" viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10 30C30 10 70 10 90 30C70 50 30 50 10 30Z" stroke="url(#eye-lid-grad-main)" strokeWidth="3.5" strokeLinecap="round" />
                      <path d="M22 30C35 17 65 17 78 30" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
                      <circle cx="50" cy="30" r="13" fill="url(#iris-grad-main)" stroke="#d63cff" strokeWidth="1.5" />
                      <circle cx="50" cy="30" r="5.5" fill="#000" />
                      <circle cx="47" cy="27" r="2.5" fill="#fff" />
                      
                      <defs>
                        <linearGradient id="eye-lid-grad-main" x1="0" y1="0" x2="1" y2="0">
                          <stop stopColor="#4ad6ff" />
                          <stop offset="0.5" stopColor="#7a3cff" />
                          <stop offset="1" stopColor="#ff3ea5" />
                        </linearGradient>
                        <radialGradient id="iris-grad-main" cx="50%" cy="50%" r="50%">
                          <stop stopColor="#ff3ea5" />
                          <stop offset="60%" stopColor="#7a3cff" />
                          <stop offset="100%" stopColor="#04050a" />
                        </radialGradient>
                      </defs>
                    </svg>
                    
                    <span className="venn-text-center-title italic tracking-tight leading-none mb-1">
                      <span className="text-[#4ad6ff]">Sp</span><span className="text-[#7a3cff]">Eye</span><span className="text-[#ff3ea5]">Phone</span>
                    </span>
                    <span className="venn-text-center-desc text-white/85 tracking-widest uppercase text-center mt-1.5 w-[16cqw] block">
                      REAL-TIME<br />INTERACTIVE<br />EXPERIENCES
                    </span>
                  </div>

                </div>
              </div>
            </div>

            {/* Right Side: Description and Space Earth BG (lg:col-span-3) */}
            <div className="lg:col-span-3 order-3">
              <div className="relative p-6 rounded-2xl border border-white/10 bg-[#0a0d1a]/80 backdrop-blur-md overflow-hidden min-h-[300px] flex flex-col justify-center shadow-[inset_0_0_20px_rgba(255,255,255,0.02)]">
                {/* Earth Nebula Background inside the card */}
                <div 
                  className="absolute inset-0 z-0 bg-cover bg-right opacity-35 mix-blend-screen pointer-events-none" 
                  style={{ backgroundImage: "url('/earth_nebula_bg.png')" }}
                />
                
                {/* Content over background */}
                <div className="relative z-10">
                  <div className="flex items-start gap-3 mb-4">
                    <ArrowRight className="w-5 h-5 text-[#ff3ea5] shrink-0 mt-1 shadow-[0_0_10px_rgba(255,62,165,0.3)] animate-pulse" />
                    <h3 className="text-lg md:text-xl font-display font-bold tracking-tight leading-tight">
                      CAPTURING A <span className="text-[#ff3ea5]">$15B NICHE</span> IN THE <span className="text-[#4ad6ff]">$75B MARKET</span>
                    </h3>
                  </div>
                  <p className="text-xs text-white/70 leading-relaxed font-sans">
                    We focus on the most valuable intersection: <strong className="text-white">real-time, interactive, controlled</strong> live experiences.
                  </p>
                </div>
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
                  <h4 className="text-xs sm:text-sm md:text-base font-mono font-bold text-[#4ad6ff] tracking-wider uppercase mb-1">EARLY POSITION</h4>
                  <p className="text-xs sm:text-sm text-white/50 leading-relaxed font-sans">Be part of a category defining the future.</p>
                </div>
              </div>

              {/* Massive Scale */}
              <div className="flex items-center gap-5 group transition-all duration-300">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-[#7a3cff] bg-[#7a3cff]/5 flex items-center justify-center text-[#7a3cff] shadow-[0_0_20px_rgba(122,60,255,0.2)] group-hover:scale-105 transition-all duration-300 shrink-0">
                  <TrendingUp className="w-7 h-7 md:w-9 md:h-9" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm md:text-base font-mono font-bold text-[#7a3cff] tracking-wider uppercase mb-1">MASSIVE SCALE</h4>
                  <p className="text-xs sm:text-sm text-white/50 leading-relaxed font-sans">Tap into a multi-billion dollar global market.</p>
                </div>
              </div>

              {/* Strong Economic Moat */}
              <div className="flex items-center gap-5 group transition-all duration-300">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-[#ff3ea5] bg-[#ff3ea5]/5 flex items-center justify-center text-[#ff3ea5] shadow-[0_0_20px_rgba(255,62,165,0.2)] group-hover:scale-105 transition-all duration-300 shrink-0">
                  <Gem className="w-7 h-7 md:w-9 md:h-9" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm md:text-base font-mono font-bold text-[#ff3ea5] tracking-wider uppercase mb-1">ECONOMIC MOAT</h4>
                  <p className="text-xs sm:text-sm text-white/50 leading-relaxed font-sans">Built on real utility, real demand, real revenue.</p>
                </div>
              </div>

              {/* Sustainable Advantage */}
              <div className="flex items-center gap-5 group transition-all duration-300">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-[#2c7bff] bg-[#2c7bff]/5 flex items-center justify-center text-[#2c7bff] shadow-[0_0_20px_rgba(44,123,255,0.2)] group-hover:scale-105 transition-all duration-300 shrink-0">
                  <Shield className="w-7 h-7 md:w-9 md:h-9" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm md:text-base font-mono font-bold text-[#2c7bff] tracking-wider uppercase mb-1">SUSTAINABLE</h4>
                  <p className="text-xs sm:text-sm text-white/50 leading-relaxed font-sans">Proprietary tech, network effects, and brand.</p>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
