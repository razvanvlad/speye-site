import React from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "../../../i18n/routing";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function ContentModerationPage({
  params
}: {
  params: Promise<{locale: string}>
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Legal");

  const sections = [1,2,3,4,5,6,7,8,9,10,11,12,13,14] as const;

  return (
    <div className="bg-void min-h-screen text-foreground select-none">
      <div className="max-w-4xl mx-auto px-6 pt-8">
        <Link href={`/${locale}`} className="inline-flex items-center gap-1.5 text-xs text-white/60 hover:text-white transition duration-150">
          <ArrowLeft className="w-3.5 h-3.5" /> {t("back_to_home")}
        </Link>
      </div>

      <div className="band py-16">
        <div className="band-inner max-w-4xl">
          <div className="eyebrow flex items-center gap-3">
            <span className="num">{t("legal_eyebrow")}</span>
            <span className="bar"></span>
            <span>{t("policy_document")}</span>
          </div>

          <h1 className="font-extrabold text-white leading-none text-4xl sm:text-5xl tracking-tight flex items-center gap-3 mb-6">
            <ShieldCheck className="w-8 h-8 text-live" /> {t("moderation.title")}
          </h1>
          <p className="sub text-white/60 mb-12 text-sm max-w-md">
            {t("last_updated")}: {t("moderation.updated")}
          </p>

          <div className="bg-ink/40 border border-white/5 p-8 sm:p-12 rounded-2xl flex flex-col gap-8 text-white/80 leading-relaxed text-sm">
            {sections.map(n => (
              <section key={n} className="flex flex-col gap-2">
                <h2 className="text-xl font-bold text-white tracking-tight">{t(`moderation.t${n}` as any)}</h2>
                <p className="whitespace-pre-line">{t(`moderation.p${n}` as any)}</p>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
