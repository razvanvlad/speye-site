"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { 
  Eye, EyeOff, Film, Zap, Lock, RefreshCw, BarChart2, Globe, Shield, 
  ArrowRight, ShieldCheck, TrendingUp, Sparkles, CheckCircle,
  Radio, CreditCard, Gamepad2, Timer, Heart, Crown, DollarSign, PercentCircle,
  MoveUpRight, Users, Layers, Mail
} from "lucide-react";

import {useTranslations} from 'next-intl';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const starfieldRef = useRef<HTMLCanvasElement>(null);
  
  const tNav = useTranslations('Nav');
  const tHero = useTranslations('Hero');
  const tOpp = useTranslations('Opportunity');
  const tHow = useTranslations('HowItWorks');
  const tBiz = useTranslations('Business');
  const tDiff = useTranslations('Difference');
  const tScale = useTranslations('Scale');
  const tFut = useTranslations('Future');
  const tInv = useTranslations('Investor');
  const tCta = useTranslations('CTA');
  const tFoot = useTranslations('Footer');

  // Slow-drifting starfield particles in background of hero section
  useEffect(() => {
    const canvas = starfieldRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 800);
    const particles: { x: number; y: number; r: number; s: number }[] = [];
    for (let i = 0; i < 110; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.5 + 0.5,
        s: Math.random() * 0.2 + 0.05,
      });
    }
    const handleResize = () => {
      if (canvas.parentElement) {
        width = canvas.width = canvas.parentElement.clientWidth;
        height = canvas.height = canvas.parentElement.clientHeight;
      }
    };
    window.addEventListener("resize", handleResize);
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "rgba(255, 255, 255, 0.6)";
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        p.y -= p.s;
        if (p.y < 0) {
          p.y = height;
          p.x = Math.random() * width;
        }
      });
      animationFrameId = requestAnimationFrame(render);
    };
    render();
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useGSAP(
    () => {
      const sections = gsap.utils.toArray(".band");
      sections.forEach((section: any) => {
        const eyebrow = section.querySelector(".eyebrow");
        const title = section.querySelector(".section-title, h1");
        const sub = section.querySelector(".section-sub, .sub");
        const cards = section.querySelectorAll(".feature-pill, .opp-tile, .how-step, .biz-icon, .biz-chart, .diff-cell, .scale-stat, .scale-list li, .inv-card");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        });
        if (eyebrow) {
          tl.fromTo(eyebrow, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.8, ease: "power2.out" });
        }
        if (title) {
          tl.fromTo(title, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.5");
        }
        if (sub) {
          tl.fromTo(sub, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, "-=0.5");
        }
        if (cards && cards.length > 0) {
          tl.fromTo(
            cards,
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 1, stagger: 0.1, ease: "back.out(1.7)" },
            "-=0.4"
          );
        }
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="bg-void min-h-screen text-foreground max-w-[1440px] mx-auto relative">
      <nav className="topnav relative flex flex-col md:flex-row items-center gap-4 md:gap-0">
        <div className="topnav-brand cursor-pointer flex-shrink-0 z-10 w-full md:w-auto flex justify-center md:justify-start">
          <Image src="/speye-phone-logo-white.webp" alt="SpEyePhone" width={180} height={40} className="h-8 w-auto" />
        </div>
        <div className="topnav-links absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center gap-8">
          <a href="#vision" className="hover:text-white transition duration-200">{tNav('vision')}</a>
          <a href="#product" className="hover:text-white transition duration-200">{tNav('product')}</a>
          <a href="#opp" className="hover:text-white transition duration-200">{tNav('opportunity')}</a>
          <a href="#biz" className="hover:text-white transition duration-200">{tNav('business')}</a>
          <a href="#inv" className="hover:text-white transition duration-200">{tNav('investors')}</a>
        </div>
        <div className="z-10 flex-shrink-0 w-full md:w-auto flex justify-center md:justify-end">
          <a href="/invest" className="btn btn-primary text-[10px] md:text-xs flex items-center gap-1 md:gap-1.5 py-1.5 md:py-2 px-3 md:px-4">
            {tNav('early_invest')} <ArrowRight className="arrow w-3 h-3" />
          </a>
        </div>
      </nav>

      <section id="vision" className="band s-hero overflow-hidden">
        <canvas ref={starfieldRef} className="absolute inset-0 pointer-events-none opacity-45" />
        <div className="band-inner w-full relative z-10">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="eyebrow">
                <span className="num">{tHero('eyebrow_num')}</span>
                <span className="bar"></span>
                <span>{tHero('eyebrow_text')}</span>
              </div>
              <h1 className="font-extrabold text-white">
                {tHero('title')}
                <span className="accent block">{tHero('subtitle')}</span>
              </h1>
              <p className="sub text-lg text-white/70 max-w-sm mt-4">
                {tHero('desc')}
              </p>
              <div className="hero-ctas mt-8 flex flex-col sm:flex-row items-center gap-4">
                <a href="/invest" className="btn btn-primary flex items-center justify-center w-full sm:w-fit">
                  {tNav('early_invest')} <ArrowRight className="arrow w-4 h-4 ml-1" />
                </a>
                <button className="btn btn-ghost flex items-center justify-center w-full sm:w-fit">
                  <Film className="w-4 h-4 mr-1.5" /> {tHero('watch_vision')}
                </button>
              </div>
            </div>

            <div className="hero-art relative flex items-end justify-center overflow-visible order-last md:order-none mt-12 md:mt-0">
              <Image 
                src="/01/hero-image-speyephone.png" 
                alt="SpEyePhone Experience" 
                width={800}
                height={600}
                className="relative z-10 w-full h-auto object-contain pointer-events-none -mb-20 md:mb-0"
                priority
              />
            </div>

            <div className="hero-features flex flex-col sm:flex-row gap-4 mt-12 md:mt-0">
              <div className="feature-pill">
                <div className="icon"><Globe className="w-8 h-8" /></div>
                <div>
                  <div className="label">{tHero('pill1_title')}</div>
                  <div className="desc">{tHero('pill1_desc')}</div>
                </div>
              </div>
              <div className="feature-pill">
                <div className="icon"><Eye className="w-8 h-8" /></div>
                <div>
                  <div className="label">{tHero('pill2_title')}</div>
                  <div className="desc">{tHero('pill2_desc')}</div>
                </div>
              </div>
              <div className="feature-pill">
                <div className="icon"><Shield className="w-8 h-8" /></div>
                <div>
                  <div className="label">{tHero('pill3_title')}</div>
                  <div className="desc">{tHero('pill3_desc')}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="opp" className="band s-opp">
        <div className="band-inner">
          <div className="opp-grid">
            <div>
              <div className="eyebrow">
                <span className="num">{tOpp('eyebrow_num')}</span>
                <span className="bar"></span>
                <span>{tOpp('eyebrow_text')}</span>
              </div>
              <h2 className="section-title">{tOpp('title')}</h2>
              <p className="section-sub">{tOpp('sub1')}</p>
              <p className="section-sub opacity-80 text-sm">
                {tOpp('sub2')}
              </p>
            </div>
            <div className="opp-strip">
              <div className="opp-tile relative overflow-hidden group">
                <div className="ph t1"></div>
                <div className="cap backdrop-blur-md">{tOpp('tile1')}</div>
              </div>
              <div className="opp-tile relative overflow-hidden group">
                <div className="ph t2"></div>
                <div className="cap backdrop-blur-md">{tOpp('tile2')}</div>
              </div>
              <div className="opp-tile relative overflow-hidden group">
                <div className="ph t3"></div>
                <div className="cap backdrop-blur-md">{tOpp('tile3')}</div>
              </div>
              <div className="opp-tile relative overflow-hidden group">
                <div className="ph t4"></div>
                <div className="cap backdrop-blur-md">{tOpp('tile4')}</div>
              </div>
              <div className="opp-tile relative overflow-hidden group">
                <div className="ph t5"></div>
                <div className="cap backdrop-blur-md">{tOpp('tile5')}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="product" className="band s-how">
        <div className="band-inner">
          <div className="how-grid">
            <div>
              <div className="eyebrow">
                <span className="num">{tHow('eyebrow_num')}</span>
                <span className="bar"></span>
                <span>{tHow('eyebrow_text')}</span>
              </div>
              <h2 className="section-title">
                {tHow('title1')} <span className="accent">{tHow('title_accent')}</span>
              </h2>
              <div className="how-steps flex flex-wrap md:flex-nowrap gap-6 md:gap-4">
                <div className="how-step">
                  <div className="circle">
                    <Radio className="w-8 h-8" />
                  </div>
                  <span className="how-arrow hidden md:block">→</span>
                  <div className="lbl">
                    {tHow.rich('step1', { b: (chunks) => <b>{chunks}</b> })}
                  </div>
                </div>
                <div className="how-step">
                  <div className="circle">
                    <CreditCard className="w-8 h-8" />
                  </div>
                  <span className="how-arrow hidden md:block">→</span>
                  <div className="lbl">
                    {tHow.rich('step2', { b: (chunks) => <b>{chunks}</b> })}
                  </div>
                </div>
                <div className="how-step">
                  <div className="circle">
                    <Gamepad2 className="w-8 h-8" />
                  </div>
                  <span className="how-arrow hidden md:block">→</span>
                  <div className="lbl">
                    {tHow.rich('step3', { b: (chunks) => <b>{chunks}</b> })}
                  </div>
                </div>
                <div className="how-step">
                  <div className="circle">
                    <TrendingUp className="w-8 h-8" />
                  </div>
                  <div className="lbl">
                    {tHow.rich('step4', { b: (chunks) => <b>{chunks}</b> })}
                  </div>
                </div>
              </div>
            </div>

            <div className="how-phone">
              <Image 
                src="/03/03-full-size.webp" 
                alt="How it Works" 
                width={600} 
                height={320} 
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="biz" className="band s-biz">
        <div className="band-inner">
          <div className="biz-grid">
            <div>
              <div className="eyebrow">
                <span className="num">{tBiz('eyebrow_num')}</span>
                <span className="bar"></span>
                <span>{tBiz('eyebrow_text')}</span>
              </div>
              <h2 className="section-title">{tBiz('title')}</h2>
              <div className="biz-icons">
                <div className="biz-icon">
                  <div className="ic"><Timer className="w-8 h-8" /></div>
                  <span className="how-arrow">→</span>
                  <div className="lbl">{tBiz.rich('stream1', { b: (chunks) => <b>{chunks}</b> })}</div>
                </div>
                <div className="biz-icon">
                  <div className="ic"><Heart className="w-8 h-8" /></div>
                  <span className="how-arrow">→</span>
                  <div className="lbl">{tBiz.rich('stream2', { b: (chunks) => <b>{chunks}</b> })}</div>
                </div>
                <div className="biz-icon">
                  <div className="ic"><Crown className="w-8 h-8" /></div>
                  <span className="how-arrow">→</span>
                  <div className="lbl">{tBiz.rich('stream3', { b: (chunks) => <b>{chunks}</b> })}</div>
                </div>
                <div className="biz-icon">
                  <div className="ic"><Zap className="w-8 h-8" /></div>
                  <span className="how-arrow">→</span>
                  <div className="lbl">{tBiz.rich('stream4', { b: (chunks) => <b>{chunks}</b> })}</div>
                </div>
                <div className="biz-icon">
                  <div className="ic"><PercentCircle className="w-8 h-8" /></div>
                  <div className="lbl">{tBiz.rich('stream5', { b: (chunks) => <b>{chunks}</b> })}</div>
                </div>
              </div>
            </div>

            <div className="biz-chart">
              <Image 
                src="/04/04-full-image.webp" 
                alt="Earnings Overview" 
                width={600} 
                height={320} 
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="band s-diff">
        <div className="band-inner">
          <div className="diff-grid">
            <div className="diff-left">
              <div className="eyebrow">
                <span className="num">{tDiff('eyebrow_num')}</span>
                <span className="bar"></span>
                <span>{tDiff('eyebrow_text')}</span>
              </div>
              <h2 className="section-title">
                {tDiff('title1')}<br />{tDiff('title2')}<br />{tDiff('title3')} <span className="accent">{tDiff('title_accent')}</span>.
              </h2>
            </div>

            <div className="diff-eye">
              <Image 
                src="/speye-logo-eye.webp" 
                alt="The Difference" 
                width={300} 
                height={300} 
                className="w-full h-auto filter drop-shadow-[0_0_30px_rgba(122,60,255,0.65)] animate-pulse"
              />
            </div>

            <div className="diff-features">
              <div className="diff-cell">
                <div className="ic"><RefreshCw className="w-8 h-8" /></div>
                <div className="ttl">{tDiff('diff1')}</div>
              </div>
              <div className="diff-cell">
                <div className="ic"><DollarSign className="w-8 h-8" /></div>
                <div className="ttl">{tDiff('diff2')}</div>
              </div>
              <div className="diff-cell">
                <div className="ic"><Globe className="w-8 h-8" /></div>
                <div className="ttl">{tDiff('diff3')}</div>
              </div>
              <div className="diff-cell">
                <div className="ic"><Layers className="w-8 h-8" /></div>
                <div className="ttl">{tDiff('diff4')}</div>
              </div>
              <div className="diff-cell">
                <div className="ic"><ShieldCheck className="w-8 h-8" /></div>
                <div className="ttl">{tDiff('diff5')}</div>
              </div>
              <div className="diff-cell">
                <div className="ic"><EyeOff className="w-8 h-8" /></div>
                <div className="ttl">{tDiff('diff6')}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="band s-scale">
        <div className="band-inner">
          <div className="scale-grid">
            <div>
              <div className="eyebrow">
                <span className="num">{tScale('eyebrow_num')}</span>
                <span className="bar"></span>
                <span>{tScale('eyebrow_text')}</span>
              </div>
              <h2 className="section-title">
                {tScale('title1')}<br />{tScale('title2')}
              </h2>
              <ul className="scale-list">
                <li className="flex gap-2">
                  <span className="check font-bold text-neon-cyan">✓</span>
                  {tScale('list1')}
                </li>
                <li className="flex gap-2">
                  <span className="check font-bold text-neon-cyan">✓</span>
                  {tScale('list2')}
                </li>
                <li className="flex gap-2">
                  <span className="check font-bold text-neon-cyan">✓</span>
                  {tScale('list3')}
                </li>
              </ul>
            </div>

            <div className="scale-map">
              <Image 
                src="/06/06-full-image.webp" 
                alt="Global Market Connectivity" 
                width={800} 
                height={400} 
                className="w-full h-auto"
              />
            </div>

            <div className="scale-stats">
              <div className="scale-stat">
                <div className="lbl">{tScale('stat1_lbl')}</div>
                <div className="val accent">{tScale('stat1_val')}</div>
              </div>
              <div className="scale-stat">
                <div className="lbl">{tScale('stat2_lbl')}</div>
                <div className="val">{tScale('stat2_val')}</div>
              </div>
              <div className="scale-stat">
                <div className="lbl">{tScale('stat3_lbl')}</div>
                <div className="val">{tScale('stat3_val')}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="band s-future">
        <div className="band-inner">
          <div className="future-grid flex flex-col items-center text-center md:text-left md:grid md:grid-cols-[1fr_2fr]">
            <div className="future-title-wrapper">
              <div className="eyebrow flex justify-center md:justify-start">
                <span className="num">{tFut('eyebrow_num')}</span>
                <span className="bar"></span>
                <span>{tFut('eyebrow_text')}</span>
              </div>
              <h2 className="section-title">
                {tFut('title1')} <span className="accent">{tFut('title_accent')}</span>
              </h2>
            </div>
            
            <div className="future-image-wide my-8 md:my-0">
              <Image 
                src="/07/07-full-image.webp" 
                alt="Infrastructure of Live Reality" 
                width={1200} 
                height={500} 
                className="w-full h-auto rounded-2xl border border-white/10"
              />
            </div>

            <div className="future-desc-wrapper max-w-[480px] md:max-w-none">
              <p className="section-desc mt-0 md:mt-6 text-white/70">
                {tFut('desc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="inv" className="band s-inv">
        <div className="band-inner">
          <div className="inv-grid">
            <div>
              <div className="eyebrow">
                <span className="num">{tInv('eyebrow_num')}</span>
                <span className="bar"></span>
                <span>{tInv('eyebrow_text')}</span>
              </div>
              <h2 className="section-title">{tInv('title')}</h2>
              <ul className="inv-list flex flex-col gap-2 mt-4">
                <li>{tInv('list1')}</li>
                <li>{tInv('list2')}</li>
                <li>{tInv('list3')}</li>
                <li>{tInv('list4')}</li>
              </ul>
            </div>

            <div className="inv-cards">
              <div className="inv-card">
                <div className="icon-box"><MoveUpRight className="w-8 h-8" /></div>
                <div className="ttl">{tInv('card1_ttl')}</div>
                <div className="body">{tInv('card1_body')}</div>
              </div>
              <div className="inv-card">
                <div className="icon-box"><Lock className="w-8 h-8" /></div>
                <div className="ttl">{tInv('card2_ttl')}</div>
                <div className="body">{tInv('card2_body')}</div>
              </div>
              <div className="inv-card">
                <div className="icon-box"><Sparkles className="w-8 h-8" /></div>
                <div className="ttl">{tInv('card3_ttl')}</div>
                <div className="body">{tInv('card3_body')}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="cta" className="band s-cta">
        <div className="band-inner">
          <div className="cta-grid">
            <div className="cta-text">
              <div className="eyebrow">
                <span className="num">{tCta('eyebrow_num')}</span>
                <span className="bar"></span>
                <span>{tCta('eyebrow_text')}</span>
              </div>
              <p className="headline">{tCta('headline1')}<br />{tCta('headline_accent')} <span className="accent">{tCta('headline_accent2')}</span>.</p>
              <p className="sub">{tCta('sub')}</p>
            </div>
            <div className="cta-col">
              <a href="/invest" className="btn btn-primary w-fit">{tNav('early_invest')} <ArrowRight className="arrow w-4 h-4" /></a>
            </div>
            <div className="cta-contact">
              <a href="mailto:contact@speyephone.com" className="contact-link"><Mail className="w-5 h-5" /> contact@speyephone.com</a>
              <a href="https://speyephone.com" target="_blank" className="contact-link"><Globe className="w-5 h-5" /> speyephone.com</a>
            </div>
            <div className="cta-logo flex justify-center md:justify-end">
              <Image src="/speye-phone-logo-white.webp" alt="SpEyePhone" width={160} height={36} className="h-8 w-auto opacity-80" />
            </div>
          </div>
        </div>
      </section>

      <footer id="foot" className="s-foot">
        <div className="band-inner flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/50 font-medium">
          <div className="flex items-center gap-6 flex-wrap justify-center">
            <span>&copy; {new Date().getFullYear()} SpEyePhone</span>
            <Link href="/terms" className="hover:text-neon-cyan transition duration-150">{tFoot('terms')}</Link>
            <Link href="/privacy" className="hover:text-neon-magenta transition duration-150">{tFoot('privacy')}</Link>
            <Link href="/moderation" className="hover:text-live transition duration-150">{tFoot('moderation')}</Link>
            <Link href="/guidelines" className="hover:text-neon-cyan transition duration-150">{tFoot('guidelines')}</Link>
            <Link href="/creator-policy" className="hover:text-neon-magenta transition duration-150">{tFoot('creator')}</Link>
            <Link href="/kyc-aml" className="hover:text-neon-cyan transition duration-150">{tFoot('kyc')}</Link>
          </div>
          <span className="hover:text-white transition cursor-pointer">✉ contact@speyephone.com</span>
        </div>
      </footer>
    </div>
  );
}
