const fs = require('fs');
const filePath = 'src/app/[locale]/invest/ClientInvestPage.tsx';
let content = fs.readFileSync(filePath, 'utf8');

// Modal header: tier.name references
content = content.replace(/Investment — \{tier\.price\}/g, `{t('modal_investment')} — {tier.price}`);
content = content.replace(/<div className="text-base font-display font-bold leading-tight">\{tier\.name\}<\/div>/g, '<div className="text-base font-display font-bold leading-tight">{t(tier.nameKey)}</div>');

// Modal card tab text
content = content.replace(/CONTINUE TO SECURE PAYMENT/g, '{t("modal_card_cta")}');
content = content.replace(/Powered by Stripe · SSL Encrypted/g, '{t("modal_card_footer")}');

// Modal bank labels
content = content.replace(/>Beneficiary</g, '>{t("modal_bank_beneficiary")}<');
content = content.replace(/<div className="text-\[10px\] uppercase tracking-widest text-white\/40 mb-1 font-mono">Bank<\/div>/g, '<div className="text-[10px] uppercase tracking-widest text-white/40 mb-1 font-mono">{t("modal_bank_bank")}</div>');

// Bank sent button
content = content.replace(/I&apos;VE COMPLETED MY TRANSFER/g, '{t("modal_bank_sent")}');

// Crypto wallet label
content = content.replace(/>Wallet Address</g, '>{t("modal_crypto_wallet")}<');

// Crypto sent button
content = content.replace(/I&apos;VE SENT MY PAYMENT/g, '{t("modal_crypto_sent")}');

// Main page: header section
content = content.replace('BY INVITATION ONLY\n            <span', '{t("badge_invitation")}\n            <span');
content = content.replace(/<span className="w-1\.5 h-1\.5 rounded-full bg-white\/30 inline-block" \/>\n            BY INVITATION ONLY/g, '<span className="w-1.5 h-1.5 rounded-full bg-white/30 inline-block" />\n            {t("badge_invitation")}');
content = content.replace(/PRIVATE EARLY INVESTMENT ROUND/g, '{t("badge_round")}');
content = content.replace(/CHOOSE YOUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">PARTNER TIER<\/span>/g, '{t("title_choose")} <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">{t("title_partner_tier")}</span>');
content = content.replace(/Join the Founding Circle of SpEyePhone and secure your strategic position before the public launch\./g, '{t("subtitle")}');

// Stats section
content = content.replace(/Limited to 10 Strategic Founding Partners Worldwide/g, '{t("limited_partners")}');
content = content.replace(/TOTAL RAISE/g, '{t("stat_total_raise")}');
content = content.replace(/PRIVATE EQUITY ALLOCATION/g, '{t("stat_equity_alloc")}');
content = content.replace(/VALUATION \(POST-MONEY\)/g, '{t("stat_valuation")}');
content = content.replace(/ROUND STATUS/g, '{t("stat_round_status")}');
content = content.replace(/>PRIVATE ROUND</g, '>{t("stat_round_value")}<');
content = content.replace(/INVESTMENT PROGRESS/g, '{t("progress_title")}');
content = content.replace(/>already allocated</g, '>{t("progress_allocated")}<');
content = content.replace(/>remaining</g, '>{t("progress_remaining")}<');
content = content.replace(/Limited spots available/g, '{t("progress_limited")}');

// Tier cards: name, cta, features, equityLabel, popular badge
content = content.replace(/\{tier\.name\}/g, '{t(tier.nameKey)}');
content = content.replace(/\{tier\.cta\}/g, '{t(tier.ctaKey)}');
content = content.replace(/\{tier\.equityLabel\}/g, '{t(tier.equityLabelKey)}');

// Features rendering
content = content.replace(/\{tier\.features\.map\(\(feature, idx\) => \(/g, '{tier.featureKeys.map((featureKey, idx) => (');
content = content.replace(/\{feature\}/g, '{t(featureKey)}');

// Popular badge
content = content.replace(/★ MOST POPULAR/g, '{t("tier_popular")}');

// Equity rendering
content = content.replace(/\{tier\.equity\}/g, '{("equityKey" in tier && tier.equityKey) ? t(tier.equityKey as string) : tier.equity}');

// Contract section
content = content.replace(/Investment Agreement — Early Investment 2\.0/g, '{t("contract_title")}');
content = content.replace(/Please download and read the full investment contract before proceeding with any payment\. Participation is subject to agreement with these terms\./g, '{t("contract_desc")}');
content = content.replace(/DOWNLOAD CONTRACT/g, '{t("contract_download")}');

// Footer assurances
content = content.replace(/>SECURE & TRUSTED</g, '>{t("footer_secure_title")}<');
content = content.replace(/All payments are securely<br className="hidden sm:block"\/>processed by Stripe\./g, '{t("footer_secure_desc")}');
content = content.replace(/>AUTOMATIC CERTIFICATE</g, '>{t("footer_cert_title")}<');
content = content.replace(/Receive your personalized investor<br className="hidden sm:block"\/>certificate instantly after payment\./g, '{t("footer_cert_desc")}');
content = content.replace(/>SAFE & COMPLIANT</g, '>{t("footer_safe_title")}<');
content = content.replace(/Your investment is protected with<br className="hidden sm:block"\/>legal agreements and compliance\./g, '{t("footer_safe_desc")}');
content = content.replace(/This is a private investment round\. No guaranteed returns\. Participation is subject to verification and final legal agreement\./g, '{t("footer_disclaimer")}');

// Market Opportunity section headers
content = content.replace('THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4ad6ff] via-[#2c7bff] to-[#d63cff]">MARKET OPPORTUNITY</span>', '{t("market_title")} <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4ad6ff] via-[#2c7bff] to-[#d63cff]">{t("market_title_accent")}</span>');
content = content.replace(/UNLEASHING THE FULL POTENTIAL OF MONETIZED LIVE STREAMING/g, '{t("market_subtitle")}');

// Market badges
content = content.replace(/>EARLY POSITION</g, '>{t("market_early_position")}<');
content = content.replace(/Be part of a category defining the future\./g, '{t("market_early_desc")}');
content = content.replace(/>MASSIVE SCALE</g, '>{t("market_massive_scale")}<');
content = content.replace(/Tap into a multi-billion dollar global market\./g, '{t("market_massive_desc")}');
content = content.replace(/>ECONOMIC MOAT</g, '>{t("market_moat")}<');
content = content.replace(/Built on real utility, real demand, real revenue\./g, '{t("market_moat_desc")}');
content = content.replace(/>SUSTAINABLE</g, '>{t("market_sustainable")}<');
content = content.replace(/Proprietary tech, network effects, and brand\./g, '{t("market_sustainable_desc")}');

// Payment hints
content = content.replace(/💳 Card/g, '{t("hint_card")}');
content = content.replace(/🏦 Bank/g, '{t("hint_bank")}');

// $1B Opportunity section
content = content.replace('WHY THIS IS A <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4ad6ff] via-[#2c7bff] to-[#d63cff]">$1B OPPORTUNITY</span>', '{t("opp_title")} <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4ad6ff] via-[#2c7bff] to-[#d63cff]">{t("opp_title_accent")}</span>');

// Uber/Airbnb/SpEyePhone cards
content = content.replace(/>RIDES AS A SERVICE</g, '>{t("opp_uber_tagline")}<');
content = content.replace(/Transformed car rides into a global on-demand economy worth hundreds of billions\./g, '{t("opp_uber_desc")}');
content = content.replace(/>ROOMS AS A SERVICE</g, '>{t("opp_airbnb_tagline")}<');
content = content.replace(/Turned empty rooms into a global hospitality marketplace worth tens of billions\./g, '{t("opp_airbnb_desc")}');
content = content.replace(/>LIVE ATTENTION AS A SERVICE</g, '>{t("opp_speye_tagline")}<');
content = content.replace(/We turn live human attention and real-time experiences into a scalable marketplace\./g, '{t("opp_speye_desc")}');
content = content.replace(/A completely new category\./g, '{t("opp_speye_new_cat")}');

// Valuation section
content = content.replace("You don't need a big percentage to win big.", '{t("opp_val_title")}');
content = content.replace(/The biggest companies in history were once startups\./g, '{t("opp_val_sub")}');
content = content.replace(/Early ownership in category-defining companies creates exponential upside\./g, '{t("opp_val_accent")}');
content = content.replace(/>TARGET VALUATION</g, '>{t("opp_val_target")}<');

// Trust badges at bottom
content = content.replace(/>EARLY ENTRY</g, '>{t("opp_badge_early")}<');
content = content.replace(/Get in before mainstream adoption\./g, '{t("opp_badge_early_desc")}');
content = content.replace(/>EXPONENTIAL UPSIDE</g, '>{t("opp_badge_upside")}<');
content = content.replace(/Small equity today, massive value tomorrow\./g, '{t("opp_badge_upside_desc")}');
content = content.replace(/>LARGE ADDRESSABLE MARKET</g, '>{t("opp_badge_market")}<');
content = content.replace("Content, mobility, travel & attention — all in one.", '{t("opp_badge_market_desc")}');
content = content.replace(/REAL UTILITY \+ REAL REVENUE/g, '{t("opp_badge_utility")}');
content = content.replace("Built on utility, not hype. Revenue-generating from day one.", '{t("opp_badge_utility_desc")}');

// Invitation banner at very bottom
content = content.replace(/Limited to 10 Founding Partners Worldwide\./g, '{t("opp_invitation_sub")}');

// Main page function: add useTranslations
content = content.replace(
  'export default function InvestPage() {\n  const [activeTier, setActiveTier] = useState<Tier | null>(null);',
  'export default function InvestPage() {\n  const t = useTranslations("Invest");\n  const [activeTier, setActiveTier] = useState<TierConfig | null>(null);'
);

// Fix any remaining Tier references
content = content.replace(/useState<Tier \| null>/g, 'useState<TierConfig | null>');

// tiers.map -> TIER_CONFIGS.map
content = content.replace(/\{tiers\.map\(\(tier\)/g, '{TIER_CONFIGS.map((tier)');

// hoveredTier uses tier.name for comparison - use nameKey instead
content = content.replace(/hoveredTier === tier\.name/g, 'hoveredTier === tier.nameKey');
content = content.replace(/setHoveredTier\(tier\.name\)/g, 'setHoveredTier(tier.nameKey)');

fs.writeFileSync(filePath, content, 'utf8');
console.log('Done! All string replacements applied.');
