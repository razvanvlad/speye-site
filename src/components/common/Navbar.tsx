"use client";

import React from 'react';
import { Link } from '../../i18n/routing';
import CeckLogoCheckbox from '../ceck/CeckLogoCheckbox';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { ArrowRight } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const isInvestPage = pathname.includes('/invest');
  const isLegalPage = ['/community-guidelines', '/content-moderation-policy', '/creator-monetization-policy', '/kyc-aml-policy', '/privacy-policy', '/refund-policy', '/terms-and-conditions', '/terms-for-investors'].some(p => pathname.includes(p));

  const tNav = useTranslations('Nav');

  const isHome = /^\/[a-z]{2}\/?$/.test(pathname);

  // The home page renders its own header in the ceck.app design.
  if (isLegalPage || isHome) return null;

  return (
    <nav className="topnav relative flex flex-col md:flex-row items-center gap-4 md:gap-0 w-full max-w-[1440px] mx-auto">
      <div className="topnav-brand cursor-pointer flex-shrink-0 z-10 w-full md:w-auto flex justify-center md:justify-start">
          <div className="flex items-center gap-3">
          <CeckLogoCheckbox />
          <Link href="/">
            <span className="text-2xl font-bold tracking-tight text-white">ceck.app</span>
          </Link>
          </div>
        </div>
        
        <div className="topnav-links absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center gap-8">
          {!isInvestPage ? (
            <>
            <a href="#vision" className="hover:text-white transition duration-200">{tNav('vision')}</a>
            <a href="#product" className="hover:text-white transition duration-200">{tNav('product')}</a>
            <a href="#opp" className="hover:text-white transition duration-200">{tNav('opportunity')}</a>
            <a href="#biz" className="hover:text-white transition duration-200">{tNav('business')}</a>
            <a href="#inv" className="hover:text-white transition duration-200">{tNav('investors')}</a>
            </>
          ) : (
            <>
              <a href="#progress" className="hover:text-white transition duration-200">INVESTMENT PROGRESS</a>
              <a href="#upside" className="hover:text-white transition duration-200">WHY INVEST</a>
              <a href="#market" className="hover:text-white transition duration-200">OPPORTUNITY</a>
            </>
          )}
        </div>

        <div className="z-10 flex-shrink-0 w-full md:w-auto flex justify-center md:justify-end md:ml-auto">
          {!isInvestPage && (
            <Link href="/invest" className="btn btn-primary text-[10px] md:text-xs flex items-center gap-1 md:gap-1.5 py-1.5 md:py-2 px-3 md:px-4">
              {tNav('early_invest')} <ArrowRight className="arrow w-3 h-3" />
            </Link>
          )}
        </div>
    </nav>
  );
}
