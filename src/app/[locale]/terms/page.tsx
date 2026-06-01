import React from "react";
import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";

export default async function TermsPage({
  params
}: {
  params: Promise<{locale: string}>
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Legal");

  return (
    <div className="bg-void min-h-screen text-foreground select-none">
      <nav className="topnav flex items-center justify-between">
        <Link href={`/${locale}`} className="topnav-brand cursor-pointer flex items-center gap-2">
          <div className="mark flex items-center justify-center text-white text-xs font-black">
            SP
          </div>
          <span className="word font-bold tracking-tight">SpEyePhone</span>
        </Link>
        <Link href={`/${locale}`} className="btn btn-ghost text-xs flex items-center gap-1.5 py-2 px-4 hover:text-white">
          <ArrowLeft className="w-3.5 h-3.5" /> {t("back_to_home")}
        </Link>
      </nav>

      <div className="band py-16">
        <div className="band-inner max-w-4xl">
          <div className="eyebrow flex items-center gap-3">
            <span className="num">{t("legal_eyebrow")}</span>
            <span className="bar"></span>
            <span>{t("policy_document")}</span>
          </div>

          <h1 className="font-extrabold text-white leading-none text-4xl sm:text-5xl tracking-tight flex items-center gap-3 mb-6">
            <Shield className="w-8 h-8 text-neon-cyan" /> {t("terms.title")}
          </h1>
          <p className="sub text-white/60 mb-12 text-sm max-w-md">
            {t("last_updated")}: {t("terms.updated")}
          </p>

          <div className="bg-ink/40 border border-white/5 p-8 sm:p-12 rounded-2xl flex flex-col gap-8 text-white/80 leading-relaxed text-sm">
            <section className="flex flex-col gap-2">
              <h2 className="text-xl font-bold text-white tracking-tight">{t("terms.t1")}</h2>
              <p>{t("terms.p1")}</p>
            </section>

            <section className="flex flex-col gap-2">
              <h2 className="text-xl font-bold text-white tracking-tight">{t("terms.t2")}</h2>
              <p>{t("terms.p2")}</p>
            </section>

            <section className="flex flex-col gap-2">
              <h2 className="text-xl font-bold text-white tracking-tight">{t("terms.t3")}</h2>
              <p>{t("terms.p3")}</p>
            </section>

            <section className="flex flex-col gap-2">
              <h2 className="text-xl font-bold text-white tracking-tight">{t("terms.t4")}</h2>
              <p>{t("terms.p4")}</p>
            </section>

            <section className="flex flex-col gap-2">
              <h2 className="text-xl font-bold text-white tracking-tight">{t("terms.t5")}</h2>
              <p>{t("terms.p5")}</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
