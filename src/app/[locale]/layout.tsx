import type { Metadata } from "next";
import {NextIntlClientProvider} from 'next-intl';
import {getMessages, setRequestLocale} from 'next-intl/server';
import {routing} from '../../i18n/routing';
import FloatingLanguageButton from '../../components/common/FloatingLanguageButton';
import Navbar from '../../components/common/Navbar';
import ScrollNav from '../../components/common/ScrollNav';
import Footer from '../../components/common/Footer';
import "./globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export const metadata: Metadata = {
  title: "SpEyePhone — A Cinematic Visual Marketplace",
  description: "Experience the premium, live-streaming, live video, and bidding/market mechanics platform designed to redefine cinematic content.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default async function RootLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}>) {
  const {locale} = await params;
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <body className="antialiased">
        <NextIntlClientProvider messages={messages}>
          <ScrollNav />
          <Navbar />
          {children}
          <Footer />
          <FloatingLanguageButton />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
