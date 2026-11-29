"use client";

import React from "react";
import { useTranslations } from "next-intl";
import {
  ArrowRight, Radio, Gamepad2, CreditCard, TrendingUp, Timer, Heart, Crown, Zap,
  PercentCircle, Globe, Layers, ShieldCheck, Sparkles, MoveUpRight, Check,
} from "lucide-react";
import { Link } from "../../i18n/routing";
import CeckHeader from "../../components/ceck/CeckHeader";
import CeckFooter from "../../components/ceck/CeckFooter";
import SpiralHeroCanvas from "../../components/ceck/SpiralHeroCanvas";
import "../../components/ceck/ceck.css";

const HERO_IMAGES = [
  "/02/breaking-news.webp",
  "/02/exclusive-access.webp",
  "/02/unique-places.webp",
  "/02/real-people.webp",
  "/02/unfiltered-reality.webp",
  "/03/03-full-size.webp",
  "/04/04-full-image.webp",
  "/05/05-full.webp",
  "/06/06-full-image.webp",
  "/07/07-full-image.webp",
  "/08/08-image.webp",
];

const OPP_TILES = [
  { key: "tile1", img: "/02/breaking-news.webp" },
  { key: "tile2", img: "/02/exclusive-access.webp" },
  { key: "tile3", img: "/02/unique-places.webp" },
  { key: "tile4", img: "/02/real-people.webp" },
  { key: "tile5", img: "/02/unfiltered-reality.webp" },
] as const;

const HOW_STEPS = [
  { key: "step1", Icon: Radio },
  { key: "step2", Icon: CreditCard },
  { key: "step3", Icon: Gamepad2 },
  { key: "step4", Icon: TrendingUp },
] as const;

const STREAMS = [
  { key: "stream1", Icon: Timer },
  { key: "stream2", Icon: Heart },
  { key: "stream3", Icon: Crown },
  { key: "stream4", Icon: Zap },
  { key: "stream5", Icon: PercentCircle },
] as const;

const DIFFS = [
  { key: "diff1", Icon: Gamepad2 },
  { key: "diff2", Icon: CreditCard },
  { key: "diff3", Icon: Globe },
  { key: "diff4", Icon: Layers },
  { key: "diff5", Icon: ShieldCheck },
  { key: "diff6", Icon: Sparkles },
] as const;

function Eyebrow({ num, text }: { num: string; text: string }) {
  return (
    <p className="ceck-eyebrow mb-4">
      <span className="tabular-nums">{num}</span> <span aria-hidden="true">·</span> {text}
    </p>
  );
}

export default function Home() {
  const tNav = useTranslations("Nav");
  const tHero = useTranslations("Hero");
  const tOpp = useTranslations("Opportunity");
  const tHow = useTranslations("HowItWorks");
  const tBiz = useTranslations("Business");
  const tDiff = useTranslations("Difference");
  const tScale = useTranslations("Scale");
  const tFut = useTranslations("Future");
  const tInv = useTranslations("Investor");

  const bold = { b: (chunks: React.ReactNode) => <b>{chunks}</b> };

  return (
    <div className="ceck">
      <CeckHeader />

      <main>
        {/* 01 — Vision / hero */}
        <section id="vision" className="ceck-hero">
          <div className="ceck-hero-stage">
            <SpiralHeroCanvas images={HERO_IMAGES} />
          </div>
          <div className="relative z-10 flex max-w-4xl flex-col items-center">
            <p className="ceck-eyebrow mb-6">{tHero("eyebrow_text")}</p>
            <h1 className="ceck-display-xxl text-balance">
              {tHero("title")}
              <br />
              <span className="ceck-faint">{tHero("subtitle")}</span>
            </h1>
            <p className="ceck-body mt-6 text-lg">{tHero("desc")}</p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
              <Link href="/invest" className="ceck-btn ceck-btn-primary ceck-btn-lg">
                {tNav("early_invest")} <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="#product" className="ceck-btn ceck-btn-secondary ceck-btn-lg">
                {tHero("watch_vision")}
              </a>
            </div>
            <div className="mt-12 flex flex-wrap justify-center gap-3">
              {[1, 2, 3].map((n) => (
                <div key={n} className="ceck-pill">
                  <span className="text-sm font-bold">{tHero(`pill${n}_title`)}</span>
                  <span className="text-sm ceck-muted">{tHero(`pill${n}_desc`)}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 02 — Opportunity */}
        <section id="opp" className="ceck-section">
          <div className="ceck-container">
            <Eyebrow num={tOpp("eyebrow_num")} text={tOpp("eyebrow_text")} />
            <h2 className="ceck-display-l mb-4 max-w-3xl">{tOpp("title")}</h2>
            <p className="ceck-body mb-10 max-w-2xl text-lg">{tOpp("sub1")}</p>
            <div className="grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {OPP_TILES.map((tile) => (
                <article key={tile.key}>
                  <div className="ceck-media">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={tile.img} alt="" loading="lazy" decoding="async" />
                  </div>
                  <h3 className="ceck-heading-l mt-5">{tOpp(tile.key)}</h3>
                </article>
              ))}
              <article className="ceck-card flex aspect-[4/3] flex-col justify-end p-8">
                <MoveUpRight className="mb-auto h-6 w-6 ceck-faint" />
                <p className="ceck-heading-l">{tOpp("sub2")}</p>
              </article>
            </div>
          </div>
        </section>

        {/* 03 — How it works */}
        <section id="product" className="ceck-section">
          <div className="ceck-container grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <Eyebrow num={tHow("eyebrow_num")} text={tHow("eyebrow_text")} />
              <h2 className="ceck-display-l mb-10">
                {tHow("title1")} <span className="ceck-faint">{tHow("title_accent")}</span>
              </h2>
              <ol>
                {HOW_STEPS.map(({ key, Icon }) => (
                  <li key={key} className="ceck-stat flex items-center gap-5 pb-5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full" style={{ background: "var(--ceck-elevation)" }}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="ceck-heading ceck-muted">{tHow.rich(key, bold)}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="ceck-media !aspect-square">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/03/03-full-size.webp" alt="" loading="lazy" decoding="async" />
            </div>
          </div>
        </section>

        {/* 04 — Business model */}
        <section id="biz" className="ceck-section overflow-clip">
          <div className="ceck-container">
            <Eyebrow num={tBiz("eyebrow_num")} text={tBiz("eyebrow_text")} />
            <h2 className="ceck-display-l mb-10 max-w-3xl">{tBiz("title")}</h2>
          </div>
          <div className="flex flex-col gap-4">
            {[false, true].map((reverse) => (
              <div key={String(reverse)} className="ceck-marquee">
                <div className={`ceck-marquee-track ${reverse ? "is-reverse" : ""}`} aria-hidden={reverse}>
                  {[...STREAMS, ...STREAMS, ...STREAMS, ...STREAMS].map(({ key, Icon }, i) => (
                    <span key={`${key}-${i}`} className="flex items-center gap-4 whitespace-nowrap">
                      <span className="flex h-14 w-14 items-center justify-center rounded-2xl" style={{ background: "var(--ceck-card)" }}>
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="ceck-display-l !font-normal ceck-muted">{tBiz.rich(key, bold)}</span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 05 — The difference */}
        <section className="ceck-section">
          <div className="ceck-container">
            <Eyebrow num={tDiff("eyebrow_num")} text={tDiff("eyebrow_text")} />
            <h2 className="ceck-display-l mb-10 max-w-3xl">
              {tDiff("title1")} {tDiff("title2")} {tDiff("title3")}{" "}
              <span className="ceck-faint">{tDiff("title_accent")}.</span>
            </h2>
            <div className="ceck-scroller">
              <div className="ceck-media !aspect-[3/4] w-72 md:w-80">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/05/05-full.webp" alt="" loading="lazy" decoding="async" />
              </div>
              {DIFFS.map(({ key, Icon }) => (
                <article key={key} className="ceck-card flex aspect-[3/4] w-60 flex-col justify-between p-6 md:w-64">
                  <Icon className="h-7 w-7" />
                  <h3 className="ceck-heading-l">{tDiff(key)}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 06 — Scale */}
        <section className="ceck-section">
          <div className="ceck-container grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div>
              <Eyebrow num={tScale("eyebrow_num")} text={tScale("eyebrow_text")} />
              <h2 className="ceck-display-l mb-8">
                {tScale("title1")} <span className="ceck-faint">{tScale("title2")}</span>
              </h2>
              <ul className="mb-12 flex flex-wrap gap-2">
                {[1, 2, 3].map((n) => (
                  <li key={n} className="ceck-chip"><Check className="h-4 w-4" /> {tScale(`list${n}`)}</li>
                ))}
              </ul>
              <dl className="grid gap-8 sm:grid-cols-3">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="ceck-stat">
                    <dd className="ceck-display-l !font-bold">{tScale(`stat${n}_val`)}</dd>
                    <dt className="ceck-body mt-2 text-sm">{tScale(`stat${n}_lbl`)}</dt>
                  </div>
                ))}
              </dl>
            </div>
            <div className="ceck-media !aspect-[4/5]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/06/06-full-image.webp" alt="" loading="lazy" decoding="async" />
            </div>
          </div>
        </section>

        {/* 07 — Future */}
        <section className="ceck-section">
          <div className="ceck-container text-center">
            <Eyebrow num={tFut("eyebrow_num")} text={tFut("eyebrow_text")} />
            <h2 className="ceck-display-xxl mx-auto max-w-4xl text-balance">
              {tFut("title1")} <span className="ceck-faint">{tFut("title_accent")}</span>
            </h2>
            <p className="ceck-body mx-auto mt-6 max-w-2xl text-lg">{tFut("desc")}</p>
            <div className="ceck-media mt-12 !aspect-[21/9]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/07/07-full-image.webp" alt="" loading="lazy" decoding="async" />
            </div>
          </div>
        </section>

        {/* 08 — Investors */}
        <section id="inv" className="ceck-section">
          <div className="ceck-container">
            <Eyebrow num={tInv("eyebrow_num")} text={tInv("eyebrow_text")} />
            <h2 className="ceck-display-l mb-6 max-w-3xl">{tInv("title")}</h2>
            <ul className="mb-10 flex flex-wrap gap-2">
              {[1, 2, 3, 4].map((n) => (
                <li key={n} className="ceck-chip">{tInv(`list${n}`)}</li>
              ))}
            </ul>
            <div className="grid gap-4 md:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <article key={n} className="ceck-card p-8">
                  <h3 className="ceck-heading-l mb-3">{tInv(`card${n}_ttl`)}</h3>
                  <p className="ceck-body">{tInv(`card${n}_body`)}</p>
                </article>
              ))}
            </div>
            <div className="ceck-media mt-4 !aspect-[21/9]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/08/08-image.webp" alt="" loading="lazy" decoding="async" />
            </div>
          </div>
        </section>
      </main>

      <CeckFooter />
    </div>
  );
}
