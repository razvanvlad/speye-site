"use client";

import { useState } from 'react';
import { Lock, Clock, Users, ShieldCheck, CalendarCheck, Check, Shield, Award, LockKeyhole, ArrowRight, User, TrendingUp, Target, Gem, Briefcase, Crown, Copy, X, Building2 } from 'lucide-react';

const BANK_INFO = {
  company: "SC BETRADER PROFESSIONAL S.R.L",
  address: "Bulevardul Independenței Nr. 26/37, Maramureș, Romania",
  ibans: [
    { currency: "RON", iban: "RO08WBAN0245F2462546R001" },
    { currency: "EUR", iban: "RO62WBAN0245F2462546EU01" },
    { currency: "USD", iban: "RO22WBAN0245F2462546US01" },
  ],
};

const tiers = [
  {
    name: "ENTRY PARTNER",
    price: "€1,000",
    equity: "0.05%",
    color: "#00d2ff",
    icon: <User className="w-5 h-5" />,
    features: [
      "Access to early investor updates",
      "Welcome package",
      "Quarterly newsletter"
    ],
    popular: false,
    paymentType: "stripe",
    stripeUrl: "https://buy.stripe.com/PLACEHOLDER_1000",
  },
  {
    name: "GROWTH PARTNER",
    price: "€5,000",
    equity: "0.25%",
    color: "#2c7bff",
    icon: <TrendingUp className="w-5 h-5" />,
    features: [
      "All Entry Partner benefits",
      "Priority updates",
      "Behind-the-scenes content"
    ],
    popular: false,
    paymentType: "stripe",
    stripeUrl: "https://buy.stripe.com/PLACEHOLDER_5000",
  },
  {
    name: "STRATEGIC PARTNER",
    price: "€10,000",
    equity: "0.50%",
    color: "#7a3cff",
    icon: <Target className="w-5 h-5" />,
    features: [
      "All Growth Partner benefits",
      "Early access to new features",
      "Invitations to private AMA sessions"
    ],
    popular: false,
    paymentType: "stripe",
    stripeUrl: "https://buy.stripe.com/PLACEHOLDER_10000",
  },
  {
    name: "PREMIUM PARTNER",
    price: "€25,000",
    equity: "1.25%",
    color: "#ffc107",
    icon: <Gem className="w-5 h-5" />,
    features: [
      "All Strategic Partner benefits",
      "Private investor group access",
      "Priority communication",
      "Exclusive updates"
    ],
    popular: true,
    paymentType: "bank",
    stripeUrl: null,
  },
  {
    name: "EXECUTIVE PARTNER",
    price: "€50,000",
    equity: "2.50%",
    color: "#ff4d4d",
    icon: <Briefcase className="w-5 h-5" />,
    features: [
      "All Premium Partner benefits",
      "Direct communication channel",
      "Strategic business updates",
      "Potential co-marketing opportunities"
    ],
    popular: false,
    paymentType: "bank",
    stripeUrl: null,
  },
  {
    name: "FOUNDING PARTNER",
    price: "€100,000",
    equity: "5.00%",
    color: "#d63cff",
    icon: <Crown className="w-5 h-5" />,
    features: [
      "All Executive Partner benefits",
      "Founding Circle status",
      "Potential advisory involvement",
      "Invitation to special events & dinners"
    ],
    popular: false,
    paymentType: "bank",
    stripeUrl: null,
  }
];

function BankModal({ tier, onClose }: { tier: typeof tiers[0]; onClose: () => void }) {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div
        className="relative w-full max-w-lg rounded-2xl border bg-[#0a0d1a] p-8 shadow-2xl"
        style={{ borderColor: `${tier.color}40`, boxShadow: `0 0 40px ${tier.color}20` }}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/40 hover:text-white/80 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ backgroundColor: `${tier.color}15`, color: tier.color, border: `1px solid ${tier.color}40` }}
          >
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-widest font-mono" style={{ color: tier.color }}>
              Bank Transfer
            </div>
            <div className="text-lg font-display font-bold">{tier.name} — {tier.price}</div>
          </div>
        </div>

        <p className="text-sm text-white/50 mb-6 leading-relaxed">
          Please transfer <strong className="text-white">{tier.price}</strong> to the account below and mention your full name and email in the payment reference. We will confirm your investment within 24–48 hours.
        </p>

        {/* Company Info */}
        <div className="rounded-xl border border-white/10 bg-white/5 p-4 mb-4">
          <div className="text-[10px] uppercase tracking-widest text-white/40 mb-1 font-mono">Beneficiary</div>
          <div className="text-sm font-semibold text-white">{BANK_INFO.company}</div>
          <div className="text-xs text-white/50 mt-0.5">{BANK_INFO.address}</div>
        </div>

        {/* IBANs */}
        <div className="flex flex-col gap-3 mb-6">
          {BANK_INFO.ibans.map(({ currency, iban }) => (
            <div
              key={currency}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 group"
            >
              <div>
                <div className="text-[10px] uppercase tracking-widest font-mono mb-1" style={{ color: tier.color }}>{currency}</div>
                <div className="text-sm font-mono tracking-wider text-white">{iban}</div>
              </div>
              <button
                onClick={() => copy(iban, currency)}
                className="ml-4 p-2 rounded-lg border border-white/10 text-white/40 hover:text-white hover:border-white/30 transition-all shrink-0"
                title="Copy IBAN"
              >
                {copied === currency ? (
                  <Check className="w-4 h-4 text-green-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-4 text-xs text-yellow-200/70 leading-relaxed">
          <strong className="text-yellow-300">Important:</strong> Include your full name and e-mail address in the transfer reference. After payment, please email us at{" "}
          <a href="mailto:invest@seyephone.com" className="underline text-yellow-300/80 hover:text-yellow-300">invest@seyephone.com</a>{" "}
          to expedite your confirmation.
        </div>
      </div>
    </div>
  );
}

export default function InvestPage() {
  const [bankTier, setBankTier] = useState<typeof tiers[0] | null>(null);

  return (
    <div className="min-h-screen bg-[#05060d] text-white font-sans selection:bg-[#7a3cff] selection:text-white pb-20 relative overflow-hidden">

      {/* Background Glow Effects */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-500/10 blur-[150px] pointer-events-none" />
      <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-500/10 blur-[150px] pointer-events-none" />

      {/* Bank Transfer Modal */}
      {bankTier && <BankModal tier={bankTier} onClose={() => setBankTier(null)} />}

      {/* Container */}
      <div className="max-w-[1440px] mx-auto px-6 pt-16 relative z-10">

        {/* Header Area */}
        <div className="flex flex-col items-center text-center mb-12">

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-semibold tracking-widest uppercase mb-6 shadow-[0_0_20px_rgba(44,123,255,0.2)]">
            <Lock className="w-3.5 h-3.5" />
            PRIVATE EARLY INVESTMENT ROUND
          </div>

          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 tracking-tight">
            CHOOSE YOUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">PARTNER TIER</span>
          </h1>

          <p className="text-white/60 max-w-2xl text-lg md:text-xl">
            Join the Founding Circle of SpEyePhone and secure your equity position before the public launch.
          </p>
        </div>

        {/* Stats Grid & Progress */}
        <div className="flex flex-col lg:flex-row gap-6 mb-16">

          {/* Left Stats */}
          <div className="flex-1 grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 rounded-2xl border border-white/10 bg-[#0a0d1a]/80 backdrop-blur-md">

            <div className="flex flex-col items-start gap-2 border-r border-white/5 last:border-0 pr-4">
              <div className="flex items-center gap-2 text-white/50 text-xs font-mono uppercase tracking-wider">
                <Clock className="w-4 h-4 text-cyan-400" />
                TOTAL ALLOCATED
              </div>
              <div className="text-2xl font-display font-bold">€1,000,000</div>
            </div>

            <div className="flex flex-col items-start gap-2 border-r border-white/5 last:border-0 pr-4 pl-4 lg:pl-0">
              <div className="flex items-center gap-2 text-white/50 text-xs font-mono uppercase tracking-wider">
                <Users className="w-4 h-4 text-blue-400" />
                EQUITY AVAILABLE
              </div>
              <div className="text-2xl font-display font-bold">50%</div>
            </div>

            <div className="flex flex-col items-start gap-2 border-r border-white/5 last:border-0 pr-4 pt-4 lg:pt-0 lg:pl-4">
              <div className="flex items-center gap-2 text-white/50 text-xs font-mono uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-purple-400" />
                VALUATION (POST-MONEY)
              </div>
              <div className="text-2xl font-display font-bold">€2,000,000</div>
            </div>

            <div className="flex flex-col items-start gap-2 pt-4 lg:pt-0 pl-4 lg:pl-4">
              <div className="flex items-center gap-2 text-white/50 text-xs font-mono uppercase tracking-wider">
                <CalendarCheck className="w-4 h-4 text-green-400" />
                ROUND STATUS
              </div>
              <div className="text-xl font-display font-bold text-green-400">PRIVATE ROUND</div>
            </div>

          </div>

          {/* Right Progress Card */}
          <div className="w-full lg:w-[320px] shrink-0 p-6 rounded-2xl border border-white/10 bg-[#0a0d1a]/80 backdrop-blur-md flex flex-col justify-center">
            <div className="flex items-center justify-between mb-4">
              <div className="text-xs font-mono uppercase text-blue-400 tracking-wider font-semibold">INVESTMENT PROGRESS</div>
            </div>

            <div className="flex items-center gap-6">
              {/* Progress Circle Visual */}
              <div className="relative w-20 h-20 shrink-0">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" fill="transparent" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
                  <circle cx="50" cy="50" r="40" fill="transparent" stroke="#2c7bff" strokeWidth="8" strokeDasharray="251.2" strokeDashoffset={251.2 * (1 - 0.32)} strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center font-display font-bold text-xl">
                  32%
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div>
                  <div className="text-sm font-semibold">€320,000</div>
                  <div className="text-xs text-white/50">already allocated</div>
                </div>
                <div>
                  <div className="text-sm font-semibold">€680,000</div>
                  <div className="text-xs text-white/50">remaining</div>
                </div>
              </div>
            </div>

            <div className="mt-4 w-full h-1 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 w-[32%]" />
            </div>
            <div className="mt-2 text-[11px] text-center text-white/40 uppercase tracking-widest">Limited spots available!</div>
          </div>

        </div>

        {/* Pricing Tiers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-16">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative flex flex-col p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-2 group ${tier.popular ? 'bg-[#141a35] scale-105 z-10 shadow-[0_0_40px_rgba(255,193,7,0.15)]' : 'bg-[#0a0d1a] hover:bg-[#141a35]'}`}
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

              {/* Hover Glow on normal tiers */}
              {!tier.popular && (
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{ boxShadow: `0 0 20px ${tier.color}20, inset 0 0 1px ${tier.color}80` }}
                />
              )}

              <div className="flex flex-col items-center text-center mb-6 pb-6 border-b border-white/10 relative z-10">
                <div
                  className="w-12 h-12 rounded-full border mb-4 flex items-center justify-center text-2xl"
                  style={{ borderColor: `${tier.color}40`, backgroundColor: `${tier.color}10`, color: tier.color, boxShadow: `0 0 15px ${tier.color}20` }}
                >
                  {tier.icon}
                </div>
                <h3 className="text-[13px] font-bold uppercase tracking-wider mb-4" style={{ color: tier.color }}>{tier.name}</h3>
                <div className="text-3xl font-display font-bold mb-3">{tier.price}</div>
                <div className="text-lg font-bold" style={{ color: tier.color }}>{tier.equity}</div>
                <div className="text-[10px] text-white/50 uppercase tracking-widest mt-1">EQUITY</div>
              </div>

              <ul className="flex-1 flex flex-col gap-4 mb-8 relative z-10">
                {tier.features.map((feature, idx) => (
                  <li key={idx} className="flex gap-3 text-[13px] text-white/70 leading-snug">
                    <Check className="w-4 h-4 shrink-0 mt-0.5" style={{ color: tier.color }} />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              {tier.paymentType === "stripe" ? (
                <a
                  href={tier.stripeUrl!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-all relative z-10 hover:brightness-110 active:scale-95"
                  style={{
                    background: `linear-gradient(90deg, ${tier.color}40, ${tier.color}80)`,
                    boxShadow: `0 4px 15px ${tier.color}30`,
                    border: `1px solid ${tier.color}60`,
                    color: 'white',
                    textDecoration: 'none',
                  }}
                >
                  PAY WITH CARD <ArrowRight className="w-4 h-4" />
                </a>
              ) : (
                <button
                  onClick={() => setBankTier(tier)}
                  className="w-full py-3 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-all relative z-10 hover:brightness-110 active:scale-95"
                  style={{
                    background: `linear-gradient(90deg, ${tier.color}40, ${tier.color}80)`,
                    boxShadow: `0 4px 15px ${tier.color}30`,
                    border: `1px solid ${tier.color}60`,
                  }}
                >
                  BANK TRANSFER <Building2 className="w-4 h-4" />
                </button>
              )}

              {/* Payment method badge */}
              <div className="mt-3 text-center relative z-10">
                <span className="text-[10px] text-white/30 uppercase tracking-widest font-mono">
                  {tier.paymentType === "stripe" ? "💳 Card / Apple Pay / Google Pay" : "🏦 Wire Transfer"}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Assurances */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-8 border-t border-white/10">

          <div className="flex items-start gap-4">
            <Shield className="w-8 h-8 text-blue-400 shrink-0" />
            <div>
              <h4 className="text-xs font-mono uppercase text-white/80 tracking-wider mb-1">SECURE & TRUSTED</h4>
              <p className="text-xs text-white/50 mb-3">Card payments securely processed by Stripe. Bank transfers via verified IBAN accounts.</p>
              <div className="flex items-center gap-3">
                <div className="text-sm font-bold opacity-70">stripe</div>
                <div className="text-sm font-bold opacity-70 italic">VISA</div>
                <div className="w-6 h-4 bg-orange-500/70 rounded-sm" />
                <div className="text-sm font-bold opacity-70">Pay</div>
                <div className="text-sm font-bold opacity-70">G Pay</div>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Award className="w-8 h-8 text-purple-400 shrink-0" />
            <div>
              <h4 className="text-xs font-mono uppercase text-white/80 tracking-wider mb-1">AUTOMATIC CERTIFICATE</h4>
              <p className="text-xs text-white/50">Receive your personalized investor certificate instantly after payment.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <LockKeyhole className="w-8 h-8 text-cyan-400 shrink-0" />
            <div>
              <h4 className="text-xs font-mono uppercase text-white/80 tracking-wider mb-1">SAFE & COMPLIANT</h4>
              <p className="text-xs text-white/50">Your investment is protected with legal agreements and compliance.</p>
            </div>
          </div>

        </div>

        <div className="mt-8 text-center pb-8">
          <p className="text-[11px] text-white/40 flex items-center justify-center gap-1.5">
            <span className="inline-flex items-center justify-center w-3 h-3 rounded-full border border-white/40 text-[8px]">i</span>
            This is a private investment round. No guaranteed returns. Participation is subject to verification and final legal agreement.
          </p>
        </div>

      </div>
    </div>
  );
}
