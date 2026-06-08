import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import "../globals.css";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { localeProfiles, locales, type Locale } from "@/lib/locales";
import { organizationSchema } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const profile = localeProfiles[locale as Locale];
  if (!profile) return {};

  return {
    metadataBase: new URL("https://sportspulsearena.example.com"),
    title: {
      default: profile.seo.homeTitle,
      template: `%s | Sports Pulse Arena`,
    },
    description: profile.seo.homeDescription,
    alternates: {
      canonical: `/${locale}`,
      languages: Object.fromEntries([
        ...locales.map((item) => [item, `/${item}`]),
        ["x-default", "/en-us"],
      ]),
    },
    openGraph: {
      title: profile.seo.homeTitle,
      description: profile.seo.homeDescription,
      url: `/${locale}`,
      siteName: "Sports Pulse Arena",
      type: "website",
      locale: locale.replace("-", "_"),
    },
    twitter: {
      card: "summary_large_image",
      title: profile.seo.homeTitle,
      description: profile.seo.homeDescription,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();

  const messages = await getMessages();
  const profile = localeProfiles[locale as Locale];

  return (
    <html lang={profile.htmlLang} className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <NextIntlClientProvider messages={messages}>
          <SiteHeader locale={locale as Locale} />
          <main>{children}</main>
          <SiteFooter locale={locale as Locale} />
          <JsonLd data={organizationSchema(locale as Locale)} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
