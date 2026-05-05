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

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const starfieldRef = useRef<HTMLCanvasElement>(null);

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
      // Fade in animations for each section content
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
    <div ref={containerRef} className="bg-void min-h-screen text-foreground max-w-[1440px] mx-auto border-x border-white/5 relative">
      {/* Top Navigation */}
      <nav className="topnav relative">
        <div className="topnav-brand cursor-pointer flex-shrink-0 z-10">
          <Image src="/speye-phone-logo-white.png" alt="SpEyePhone" width={180} height={40} className="h-8 w-auto" />
        </div>
        <div className="topnav-links absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center gap-8">
          <a href="#vision" className="hover:text-white transition duration-200">Vision</a>
          <a href="#product" className="hover:text-white transition duration-200">Product</a>
          <a href="#opp" className="hover:text-white transition duration-200">Opportunity</a>
          <a href="#biz" className="hover:text-white transition duration-200">Business</a>
          <a href="#inv" className="hover:text-white transition duration-200">Investors</a>
        </div>
        <div className="z-10 flex-shrink-0">
          <a href="#foot" className="btn btn-primary text-xs flex items-center gap-1.5 py-2 px-4">
            Request Private Access <ArrowRight className="arrow w-3 h-3" />
          </a>
        </div>
      </nav>

      {/* 01 HERO SECTION */}
      <section id="vision" className="band s-hero overflow-hidden">
        <canvas ref={starfieldRef} className="absolute inset-0 pointer-events-none opacity-45" />
        <div className="band-inner w-full relative z-10">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="eyebrow">
                <span className="num">01</span>
                <span className="bar"></span>
                <span>The Vision</span>
              </div>
              <h1 className="font-extrabold text-white leading-none">
                We're Not Building an App.
                <span className="accent block mt-1">We're Building a New Market.</span>
              </h1>
              <p className="sub text-lg text-white/70 max-w-sm mt-4">
                Real-time. Controlled. Monetized.
              </p>
              <div className="hero-ctas mt-8">
                <a href="#foot" className="btn btn-primary flex items-center">
                  Request Private Access <ArrowRight className="arrow w-4 h-4 ml-1" />
                </a>
                <button className="btn btn-ghost flex items-center">
                  <Film className="w-4 h-4 mr-1.5" /> Watch Vision
                </button>
              </div>
            </div>

            <div className="hero-art min-h-[380px] sm:min-h-[440px]">
              <div className="iris"></div>
              <div className="floating-phone l flex flex-col justify-between p-3">
                <div className="flex items-center gap-1 text-[8px] font-bold tracking-widest text-live uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-live block"></span> LIVE
                </div>
              </div>
              <div className="floating-phone r flex flex-col justify-between p-3">
                <div className="text-[7px] text-white/60 font-mono">REC // 00:14</div>
              </div>
              <div className="placeholder-note font-mono text-[9px] tracking-wider text-white/40">
                PREMIUM CINEMATIC VISION MODE
              </div>
            </div>

            <div className="hero-features">
              <div className="feature-pill flex items-center gap-3">
                <div className="icon"><Globe className="w-4 h-4" /></div>
                <div>
                  <div className="label">Live Experiences</div>
                  <div className="desc">Anywhere in the World</div>
                </div>
              </div>
              <div className="feature-pill flex items-center gap-3">
                <div className="icon"><Eye className="w-4 h-4" /></div>
                <div>
                  <div className="label">Viewers Can Control</div>
                  <div className="desc">In Real Time</div>
                </div>
              </div>
              <div className="feature-pill flex items-center gap-3">
                <div className="icon"><Shield className="w-4 h-4" /></div>
                <div>
                  <div className="label">Monetized Access</div>
                  <div className="desc">For Everyone</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 OPPORTUNITY */}
      <section id="opp" className="band s-opp">
        <div className="band-inner">
          <div className="opp-grid">
            <div>
              <div className="eyebrow">
                <span className="num">02</span>
                <span className="bar"></span>
                <span>The Opportunity</span>
              </div>
              <h2 className="section-title">The world is shifting.</h2>
              <p className="section-sub">People want real, unfiltered, real-time experiences.</p>
              <p className="section-sub opacity-80 text-sm">
                SpEyePhone sits at the intersection of live streaming, creator economy, and on-demand access.
              </p>
            </div>
            <div className="opp-strip">
              <div className="opp-tile relative overflow-hidden group">
                <div className="ph t1"></div>
                <div className="cap backdrop-blur-md">Breaking News</div>
              </div>
              <div className="opp-tile relative overflow-hidden group">
                <div className="ph t2"></div>
                <div className="cap backdrop-blur-md">Exclusive Access</div>
              </div>
              <div className="opp-tile relative overflow-hidden group">
                <div className="ph t3"></div>
                <div className="cap backdrop-blur-md">Unique Places</div>
              </div>
              <div className="opp-tile relative overflow-hidden group">
                <div className="ph t4"></div>
                <div className="cap backdrop-blur-md">Real People</div>
              </div>
              <div className="opp-tile relative overflow-hidden group">
                <div className="ph t5"></div>
                <div className="cap backdrop-blur-md">Unfiltered Reality</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 HOW IT WORKS */}
      <section id="product" className="band s-how">
        <div className="band-inner">
          <div className="how-grid">
            <div>
              <div className="eyebrow">
                <span className="num">03</span>
                <span className="bar"></span>
                <span>How it Works</span>
              </div>
              <h2 className="section-title">
                Simple. Powerful. <span className="accent">Live.</span>
              </h2>
              <div className="how-steps flex flex-wrap md:flex-nowrap gap-6 md:gap-4">
                <div className="how-step">
                  <div className="circle">
                    <Radio className="w-8 h-8" />
                  </div>
                  <span className="how-arrow hidden md:block">→</span>
                  <div className="lbl"><b>1.</b> Creator Goes LIVE anywhere</div>
                </div>
                <div className="how-step">
                  <div className="circle">
                    <CreditCard className="w-8 h-8" />
                  </div>
                  <span className="how-arrow hidden md:block">→</span>
                  <div className="lbl"><b>2.</b> Viewers Join &amp; Pay instantly</div>
                </div>
                <div className="how-step">
                  <div className="circle">
                    <Gamepad2 className="w-8 h-8" />
                  </div>
                  <span className="how-arrow hidden md:block">→</span>
                  <div className="lbl"><b>3.</b> Viewers Control the Camera</div>
                </div>
                <div className="how-step">
                  <div className="circle">
                    <TrendingUp className="w-8 h-8" />
                  </div>
                  <div className="lbl"><b>4.</b> Creator Executes &amp; Earns</div>
                </div>
              </div>
            </div>

            <div className="how-phone">
              <div className="scene">
                <span className="live-tag">
                  <span className="dot"></span>LIVE · 14,256 watching
                </span>
                <span className="viewers">⏱ 00:15</span>
              </div>
              <div className="leaderboard">
                <div className="lb-head text-white/50 tracking-wider font-mono text-[9px] mb-2">
                  Bidding ends in <b className="text-neon-cyan">00:15</b>
                </div>
                <div className="lb-row top mb-1 flex justify-between">
                  <span className="name text-white/90">Global News</span>
                  <span className="val text-white">$1,500</span>
                </div>
                <div className="lb-row mb-1 flex justify-between">
                  <span className="name text-white/70">NEWS24</span>
                  <span className="val text-white">$1,300</span>
                </div>
                <div className="lb-row mb-1 flex justify-between">
                  <span className="name text-white/70">WB News</span>
                  <span className="val text-white">$1,100</span>
                </div>
                <div className="lb-place mt-auto font-bold tracking-tight text-white cursor-pointer">
                  PLACE BID
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04 BUSINESS MODEL */}
      <section id="biz" className="band s-biz">
        <div className="band-inner">
          <div className="biz-grid">
            <div>
              <div className="eyebrow">
                <span className="num">04</span>
                <span className="bar"></span>
                <span>Business Model</span>
              </div>
              <h2 className="section-title">Multiple Revenue Streams.</h2>
              <div className="biz-icons">
                <div className="biz-icon">
                  <div className="ic"><Timer className="w-8 h-8" /></div>
                  <span className="how-arrow hidden md:block" style={{position:'absolute',right:'-22px',top:'36px'}}>→</span>
                  <div className="lbl"><b>Pay-per-minute</b> sessions</div>
                </div>
                <div className="biz-icon" style={{position:'relative'}}>
                  <div className="ic"><Heart className="w-8 h-8" /></div>
                  <span className="how-arrow hidden md:block" style={{position:'absolute',right:'-22px',top:'36px'}}>→</span>
                  <div className="lbl"><b>Tips &amp;</b> Requests</div>
                </div>
                <div className="biz-icon" style={{position:'relative'}}>
                  <div className="ic"><Crown className="w-8 h-8" /></div>
                  <span className="how-arrow hidden md:block" style={{position:'absolute',right:'-22px',top:'36px'}}>→</span>
                  <div className="lbl"><b>Premium</b> Access</div>
                </div>
                <div className="biz-icon" style={{position:'relative'}}>
                  <div className="ic"><Zap className="w-8 h-8" /></div>
                  <span className="how-arrow hidden md:block" style={{position:'absolute',right:'-22px',top:'36px'}}>→</span>
                  <div className="lbl"><b>Media Bidding</b> System</div>
                </div>
                <div className="biz-icon">
                  <div className="ic"><PercentCircle className="w-8 h-8" /></div>
                  <div className="lbl"><b>Platform</b> Commissions</div>
                </div>
              </div>
            </div>

            <div className="biz-chart">
              <div className="biz-chart-head">
                <span className="ttl">Earnings Overview · This Month</span>
                <span className="top text-white/60 font-medium">Top Earners</span>
              </div>
              <div className="biz-chart-row">
                <div>
                  <div className="figure">$128,750</div>
                  <div className="delta">+24.2% vs last month</div>
                  <svg viewBox="0 0 200 70" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="#d63cff" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="#d63cff" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path d="M0 55 L20 50 L40 52 L60 40 L80 42 L100 30 L120 32 L140 22 L160 18 L180 12 L200 8 L200 70 L0 70 Z" fill="url(#g1)" />
                    <path d="M0 55 L20 50 L40 52 L60 40 L80 42 L100 30 L120 32 L140 22 L160 18 L180 12 L200 8" fill="none" stroke="#d63cff" strokeWidth="1.8" />
                  </svg>
                </div>
                <div className="biz-leaders">
                  <div className="row flex justify-between"><span>FashionMax</span><span className="v font-mono">$19,540</span></div>
                  <div className="row flex justify-between"><span>CityWalker</span><span className="v font-mono">$14,230</span></div>
                  <div className="row flex justify-between"><span>TravelVibe</span><span className="v font-mono">$12,860</span></div>
                  <div className="row flex justify-between"><span>LiveHunter</span><span className="v font-mono">$11,420</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05 DIFFERENCE */}
      <section className="band s-diff">
        <div className="band-inner">
          <div className="diff-grid">
            <div className="diff-left">
              <div className="eyebrow">
                <span className="num">05</span>
                <span className="bar"></span>
                <span>The Difference</span>
              </div>
              <h2 className="section-title">
                Not social media.<br />Not streaming.<br />Not <span className="accent">gig economy</span>.
              </h2>
            </div>

            <div className="diff-eye"><div className="iris2"></div></div>

            <div className="diff-features">
              <div className="diff-cell">
                <div className="ic"><RefreshCw className="w-8 h-8" /></div>
                <div className="ttl">Real-time Control</div>
              </div>
              <div className="diff-cell">
                <div className="ic"><DollarSign className="w-8 h-8" /></div>
                <div className="ttl">Monetized Live Access</div>
              </div>
              <div className="diff-cell">
                <div className="ic"><Globe className="w-8 h-8" /></div>
                <div className="ttl">Global Marketplace</div>
              </div>
              <div className="diff-cell">
                <div className="ic"><Layers className="w-8 h-8" /></div>
                <div className="ttl">Scalable Technology</div>
              </div>
              <div className="diff-cell">
                <div className="ic"><ShieldCheck className="w-8 h-8" /></div>
                <div className="ttl">Secure Payments</div>
              </div>
              <div className="diff-cell">
                <div className="ic"><EyeOff className="w-8 h-8" /></div>
                <div className="ttl">AI-Powered Moderation</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06 SCALE */}
      <section className="band s-scale">
        <div className="band-inner">
          <div className="scale-grid">
            <div>
              <div className="eyebrow">
                <span className="num">06</span>
                <span className="bar"></span>
                <span>Scale</span>
              </div>
              <h2 className="section-title">
                Infinite Supply.<br />Infinite Demand.
              </h2>
              <ul className="scale-list">
                <li className="flex gap-2">
                  <span className="check font-bold text-neon-cyan">✓</span>
                  Every user can become a creator
                </li>
                <li className="flex gap-2">
                  <span className="check font-bold text-neon-cyan">✓</span>
                  Every location becomes content
                </li>
                <li className="flex gap-2">
                  <span className="check font-bold text-neon-cyan">✓</span>
                  Every moment has value
                </li>
              </ul>
            </div>

            <div className="scale-map min-h-[190px]"></div>

            <div className="scale-stats">
              <div className="scale-stat">
                <div className="lbl">Global Market Potential</div>
                <div className="val accent">$250B+</div>
              </div>
              <div className="scale-stat">
                <div className="lbl">Live Streaming Market CAGR</div>
                <div className="val">21.7%</div>
              </div>
              <div className="scale-stat">
                <div className="lbl">Creator Economy Growth</div>
                <div className="val">Exploding</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 07 FUTURE */}
      <section className="band s-future">
        <div className="band-inner">
          <div className="future-grid">
            <div>
              <div className="eyebrow">
                <span className="num">07</span>
                <span className="bar"></span>
                <span>The Future</span>
              </div>
              <h2 className="section-title">
                Building the Infrastructure of <span className="accent">Live Reality</span>.
              </h2>
              <p className="section-sub">
                From real-time news to exclusive experiences, SpEyePhone becomes the global layer for live human connection.
              </p>
            </div>
            <div className="future-images">
              <div className="future-img-card">
                <div className="img-fill fi1"></div>
                <div className="img-cap">Breaking News Live</div>
              </div>
              <div className="future-img-card">
                <div className="img-fill fi2"></div>
                <div className="img-cap">Exclusive Events</div>
              </div>
              <div className="future-img-card">
                <div className="img-fill fi3"></div>
                <div className="img-cap">Global Creators</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 08 INVESTOR OPPORTUNITY */}
      <section id="inv" className="band s-inv">
        <div className="band-inner">
          <div className="inv-grid">
            <div>
              <div className="eyebrow">
                <span className="num">08</span>
                <span className="bar"></span>
                <span>Investor Opportunity</span>
              </div>
              <h2 className="section-title">We are opening private discussions.</h2>
              <ul className="inv-list flex flex-col gap-2 mt-4">
                <li>Early-stage investors</li>
                <li>Strategic partners</li>
                <li>Technology &amp; payment partners</li>
                <li>Global expansion contributors</li>
              </ul>
            </div>

            <div className="inv-cards">
              <div className="inv-card">
                <div className="ic"><MoveUpRight className="w-8 h-8" /></div>
                <div className="ttl">High Growth Market</div>
                <div className="body">Massive global demand for real-time content and interactive experiences.</div>
              </div>
              <div className="inv-card">
                <div className="ic"><Lock className="w-8 h-8" /></div>
                <div className="ttl">Scalable &amp; Defensible</div>
                <div className="body">Unique technology and network effects create a strong competitive moat.</div>
              </div>
              <div className="inv-card">
                <div className="ic"><Sparkles className="w-8 h-8" /></div>
                <div className="ttl">Long-Term Vision</div>
                <div className="body">Building a category-defining platform with global impact and returns.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 09 LET'S BUILD THE FUTURE */}
      <section id="cta" className="band s-cta">
        <div className="band-inner">
          <div className="cta-grid">
            <div className="cta-text">
              <div className="eyebrow">
                <span className="num">09</span>
                <span className="bar"></span>
                <span>Let&apos;s Build the Future</span>
              </div>
              <p className="headline">The future won&apos;t be watched.<br />It will be <span className="accent">experienced live</span>.</p>
              <p className="sub">SpEyePhone — A new market category.</p>
            </div>
            <div className="cta-col">
              <a href="#foot" className="btn btn-primary w-fit">Request Private Access <ArrowRight className="arrow w-4 h-4" /></a>
            </div>
            <div className="cta-contact">
              <a href="mailto:contact@speyephone.com" className="contact-link"><Mail className="w-5 h-5" /> contact@speyephone.com</a>
              <a href="https://speyephone.com" target="_blank" className="contact-link"><Globe className="w-5 h-5" /> speyephone.com</a>
            </div>
            <div className="cta-logo">
              <Image src="/speye-phone-logo-white.png" alt="SpEyePhone" width={160} height={36} className="h-8 w-auto opacity-80" />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER BAR */}
      <footer id="foot" className="s-foot">
        <div className="band-inner flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/50 font-medium">
          <div className="flex items-center gap-6 flex-wrap justify-center">
            <span>&copy; {new Date().getFullYear()} SpEyePhone</span>
            <Link href="/terms" className="hover:text-neon-cyan transition duration-150">Terms of Service</Link>
            <Link href="/privacy" className="hover:text-neon-magenta transition duration-150">Privacy Policy</Link>
            <Link href="/moderation" className="hover:text-live transition duration-150">Content Moderation</Link>
            <Link href="/guidelines" className="hover:text-neon-cyan transition duration-150">Community Guidelines</Link>
            <Link href="/creator-policy" className="hover:text-neon-magenta transition duration-150">Creator Policy</Link>
            <Link href="/kyc-aml" className="hover:text-neon-cyan transition duration-150">KYC &amp; AML</Link>
          </div>
          <span className="hover:text-white transition cursor-pointer">✉ contact@speyephone.com</span>
        </div>
      </footer>
    </div>
  );
}
