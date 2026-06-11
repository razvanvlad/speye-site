import React from 'react';
import { Link } from '../../i18n/routing';
import { useTranslations } from 'next-intl';

export default function Footer() {
  const tFoot = useTranslations('Footer');

  return (
    <footer id="foot" className="s-foot py-8 w-full">
      <div className="max-w-[1440px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/50 font-medium">
        <div className="flex items-center gap-6 flex-wrap justify-center">
          <span className="text-white">&copy; {new Date().getFullYear()} SpEyePhone</span>
          <Link href="/terms" className="hover:text-neon-cyan transition duration-150">{tFoot('terms')}</Link>
          <Link href="/privacy" className="hover:text-neon-magenta transition duration-150">{tFoot('privacy')}</Link>
          <Link href="/moderation" className="hover:text-live transition duration-150">{tFoot('moderation')}</Link>
          <Link href="/guidelines" className="hover:text-neon-cyan transition duration-150">{tFoot('guidelines')}</Link>
          <Link href="/creator-policy" className="hover:text-neon-magenta transition duration-150">{tFoot('creator')}</Link>
          <Link href="/kyc-aml" className="hover:text-neon-cyan transition duration-150">{tFoot('kyc')}</Link>
          <Link href="/refund" className="hover:text-neon-magenta transition duration-150">{tFoot('refund')}</Link>
          <Link href="/tos" className="hover:text-neon-cyan transition duration-150">{tFoot('tos')}</Link>
        </div>
        <span className="text-white hover:text-white transition cursor-pointer">✉ contact@speyephone.com</span>
      </div>
    </footer>
  );
}
