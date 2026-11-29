import React from "react";
import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { Link } from "../../i18n/routing";

const LEGAL = [
  { href: "/terms-and-conditions", key: "tos" },
  { href: "/privacy-policy", key: "privacy" },
  { href: "/community-guidelines", key: "guidelines" },
  { href: "/content-moderation-policy", key: "moderation" },
  { href: "/creator-monetization-policy", key: "creator" },
  { href: "/kyc-aml-policy", key: "kyc" },
  { href: "/refund-policy", key: "refund" },
  { href: "/terms-for-investors", key: "terms" },
] as const;

export const CONTACT_EMAIL = "contact@speyephone.com";

export default function CeckFooter() {
  const tFoot = useTranslations("Footer");
  const tCta = useTranslations("CTA");
  const tNav = useTranslations("Nav");

  return (
    <footer id="cta" className="ceck-footer">
      <div className="ceck-container">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="ceck-eyebrow mb-5">{tCta("eyebrow_text")}</p>
            <h2 className="ceck-display-xxl max-w-4xl">
              {tCta("headline1")}{" "}
              <span className="ceck-faint">{tCta("headline_accent")} {tCta("headline_accent2")}.</span>
            </h2>
            <p className="ceck-body mt-5">{tCta("sub")}</p>
          </div>
          <Link href="/invest" className="ceck-btn ceck-btn-primary ceck-btn-lg w-fit">
            {tNav("early_invest")} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="mt-20 grid gap-12 md:grid-cols-[2fr_1fr]">
          <div>
            <h3 className="ceck-heading ceck-faint mb-5">{tFoot("legal_title")}</h3>
            <div className="grid gap-x-10 gap-y-3 sm:grid-cols-2">
              {LEGAL.map((l) => (
                <Link key={l.key} href={l.href} className="ceck-footer-link">{tFoot(l.key)}</Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="ceck-heading ceck-faint mb-5">{tFoot("contact_title")}</h3>
            <a href={`mailto:${CONTACT_EMAIL}`} className="ceck-footer-link">{CONTACT_EMAIL}</a>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t pt-6 text-sm sm:flex-row sm:justify-between" style={{ borderColor: "var(--ceck-border)" }}>
          <span className="ceck-wordmark !text-base">ceck.app</span>
          <span className="ceck-faint">&copy; {new Date().getFullYear()} ceck.app</span>
        </div>
      </div>
    </footer>
  );
}
