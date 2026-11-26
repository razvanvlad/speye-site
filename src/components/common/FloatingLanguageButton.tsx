"use client";

import React, { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import { FlagEN, FlagFR, FlagRO, FlagIT, FlagES, FlagZH, FlagAR, FlagJA } from './Flags';
import './FloatingLanguageButton.css';
import { Check } from 'lucide-react';

const FloatingLanguageButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const currentLocale = useLocale();

  useEffect(() => {
    setMounted(true);
  }, []);

  const languages = [
    { code: 'en', name: 'English', FlagComponent: FlagEN },
    { code: 'fr', name: 'Français', FlagComponent: FlagFR },
    { code: 'ro', name: 'Română', FlagComponent: FlagRO },
    { code: 'it', name: 'Italiano', FlagComponent: FlagIT },
    { code: 'es', name: 'Español', FlagComponent: FlagES },
    { code: 'zh', name: '中文', FlagComponent: FlagZH },
    { code: 'ar', name: 'العربية', FlagComponent: FlagAR },
    { code: 'ja', name: '日本語', FlagComponent: FlagJA }
  ];

  const currentLanguage = languages.find(lang => lang.code === currentLocale) || languages[0];
  const CurrentFlag = currentLanguage.FlagComponent;

  const handleLanguageChange = (newLocale: string) => {
    // pathname starts with current locale, e.g., /en/about
    // We want to replace the first path segment with the new locale
    const segments = pathname.split('/');
    if (segments[1] === currentLocale) {
      segments[1] = newLocale;
    } else {
      // fallback if missing
      segments.splice(1, 0, newLocale);
    }
    const newPath = segments.join('/');
    router.push(newPath);
    setIsOpen(false);
  };

  if (!mounted) return null;

  return (
    <div className="floating-lang-button">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="floating-lang-btn"
        aria-label="Change language"
      >
        <CurrentFlag />
      </button>

      {isOpen && (
        <>
          <div
            className="floating-lang-overlay"
            onClick={() => setIsOpen(false)}
          />
          <div className="floating-lang-dropdown">
            <div className="floating-lang-header">
              Select Language
            </div>
            <ul className="floating-lang-list">
              {languages.map((lang) => {
                const Flag = lang.FlagComponent;
                return (
                  <li
                    key={lang.code}
                    onClick={() => handleLanguageChange(lang.code)}
                    className={currentLocale === lang.code ? 'active' : ''}
                  >
                    <Flag />
                    <span>{lang.name}</span>
                    {currentLocale === lang.code && (
                      <Check className="w-4 h-4 text-white" />
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </>
      )}
    </div>
  );
};

export default FloatingLanguageButton;
