import { routing } from '../../../../i18n/routing';
import { setRequestLocale } from 'next-intl/server';
import ClientThankYouPage from './ClientThankYouPage';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export default async function ThankYouPage({
  params
}: {
  params: Promise<{locale: string}>
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <ClientThankYouPage />;
}
