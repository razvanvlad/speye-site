"use client";

import React, { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { ChevronLeft } from 'lucide-react';

export default function ScrollNav() {
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const router = useRouter();
  const pathname = usePathname();
  const isInvestPage = pathname.includes('/invest');
  const isLegalPage = ['/community-guidelines', '/content-moderation-policy', '/creator-monetization-policy', '/kyc-aml-policy', '/privacy-policy', '/refund-policy', '/terms-and-conditions', '/terms-for-investors'].some(p => pathname.includes(p));

  const tNav = useTranslations('Nav');

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      
      if (scrollTop > 200) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }

      if (docHeight > 0) {
        setProgress(Math.min((scrollTop / docHeight) * 100, 100));
      } else {
        setProgress(0);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHome = /^\/[a-z]{2}\/?$/.test(pathname);

  // The home page renders its own header in the ceck.app design.
  if (isLegalPage || isHome) return null;

  return (
    <div 
      className={`fixed top-0 left-0 right-0 z-[60] bg-[#05060d]/90 backdrop-blur-md border-b border-white/10 transition-transform duration-300 ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}
    >
      <div className="flex items-center justify-between px-4 md:px-8 py-3 max-w-[1440px] mx-auto">
        
        {/* Go Back Button */}
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-1.5 text-xs font-mono tracking-widest uppercase text-white/60 hover:text-white transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          GO BACK
        </button>

        {/* Section Links */}
        <div className="hidden md:flex items-center gap-8 text-xs font-mono tracking-wider uppercase text-white/60">
          {!isInvestPage ? (
            <>
              <a href="#vision" className="hover:text-white transition-colors">{tNav('vision')}</a>
              <a href="#product" className="hover:text-white transition-colors">{tNav('product')}</a>
              <a href="#opp" className="hover:text-white transition-colors">{tNav('opportunity')}</a>
              <a href="#biz" className="hover:text-white transition-colors">{tNav('business')}</a>
              <a href="#inv" className="hover:text-white transition-colors">{tNav('investors')}</a>
            </>
          ) : (
            <>
              <a href="#progress" className="hover:text-white transition-colors">INVESTMENT PROGRESS</a>
              <a href="#upside" className="hover:text-white transition-colors">WHY INVEST</a>
              <a href="#market" className="hover:text-white transition-colors">OPPORTUNITY</a>
            </>
          )}
        </div>
        
        <div className="w-[80px] hidden md:block"></div> {/* Spacer for symmetry on desktop */}
      </div>

      {/* Progress Bar Line */}
      <div className="h-[2px] bg-white/5 w-full absolute bottom-0 left-0">
        <div 
          className="h-full bg-gradient-to-r from-[#4ad6ff] via-[#2c7bff] to-[#d63cff] transition-all duration-100 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
