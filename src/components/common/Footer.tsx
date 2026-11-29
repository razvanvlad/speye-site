"use client";

import React from 'react';
import { usePathname } from 'next/navigation';
import { Link } from '../../i18n/routing';
import { useTranslations } from 'next-intl';

export default function Footer() {
  const tFoot = useTranslations('Footer');
  const pathname = usePathname();

  // The home page renders its own footer in the ceck.app design.
  if (/^\/[a-z]{2}\/?$/.test(pathname)) return null;

  return (
    <footer id="foot" className="s-foot py-8 w-full">
      <div className="max-w-[1440px] mx-auto px-6 text-xs text-white/50 font-medium">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-3 justify-items-center mb-6">
          <Link href="/terms-and-conditions" className="hover:text-neon-cyan transition duration-150">{tFoot('tos')}</Link>
          <Link href="/privacy-policy" className="hover:text-neon-magenta transition duration-150">{tFoot('privacy')}</Link>
          <Link href="/community-guidelines" className="hover:text-neon-cyan transition duration-150">{tFoot('guidelines')}</Link>
          <Link href="/content-moderation-policy" className="hover:text-live transition duration-150">{tFoot('moderation')}</Link>
          <Link href="/creator-monetization-policy" className="hover:text-neon-magenta transition duration-150">{tFoot('creator')}</Link>
          <Link href="/kyc-aml-policy" className="hover:text-neon-cyan transition duration-150">{tFoot('kyc')}</Link>
          <Link href="/refund-policy" className="hover:text-neon-magenta transition duration-150">{tFoot('refund')}</Link>
          <Link href="/terms-for-investors" className="hover:text-neon-cyan transition duration-150">{tFoot('terms')}</Link>
        </div>
        <div className="border-t border-white/10 pt-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-white">&copy; {new Date().getFullYear()} ceck.app</span>
          <span className="text-white hover:text-white transition cursor-pointer">✉ contact@speyephone.com</span>
        </div>
      </div>
    </footer>
  );
}
