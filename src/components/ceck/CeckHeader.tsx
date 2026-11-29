"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { Link } from "../../i18n/routing";
import CeckLogoCheckbox from "./CeckLogoCheckbox";

const SECTIONS = [
  { href: "#vision", key: "vision" },
  { href: "#product", key: "product" },
  { href: "#opp", key: "opportunity" },
  { href: "#biz", key: "business" },
  { href: "#inv", key: "investors" },
] as const;

export default function CeckHeader() {
  const tNav = useTranslations("Nav");

  return (
    <header className="ceck-header">
      <div className="flex items-center gap-6 lg:gap-8">
        <CeckLogoCheckbox />
        <nav className="hidden lg:flex items-center gap-6" aria-label="Sections">
          {SECTIONS.map((s) => (
            <a key={s.key} href={s.href} className="ceck-nav-link">{tNav(s.key)}</a>
          ))}
        </nav>
      </div>

      <Link href="/" className="ceck-wordmark md:absolute md:left-1/2 md:-translate-x-1/2" aria-label="ceck.app home">
        ceck.app
      </Link>

      <Link href="/invest" className="ceck-btn ceck-btn-primary !h-11 !px-5">
        {tNav("early_invest")} <ArrowRight className="w-4 h-4" />
      </Link>
    </header>
  );
}
