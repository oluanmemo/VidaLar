import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteShell } from "@/components/layout/site-shell";
import {
  defaultMetadataDescription,
  siteKeywords,
  siteName,
  siteUrl,
} from "@/lib/metadata";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description: defaultMetadataDescription,
  keywords: [...siteKeywords],
  applicationName: siteName,
  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteName,
    description: defaultMetadataDescription,
    url: "/",
    siteName,
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: defaultMetadataDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${manrope.variable} ${fraunces.variable}`}
      data-scroll-behavior="smooth"
    >
      <body className="bg-canvas font-sans text-copy antialiased">
        <a
          href="#conteudo-principal"
          className="sr-only fixed left-4 top-4 z-[60] rounded-full bg-brand px-4 py-2 text-sm font-semibold text-brand-foreground shadow-card focus:not-sr-only focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
        >
          Pular para o conteúdo
        </a>
        <SiteShell header={<SiteHeader />} footer={<SiteFooter />}>
          {children}
        </SiteShell>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MedicalBusiness",
              name: "VidaLar Saúde",
              url: "https://vidalarsaude.com.br",
              telephone: "+551131713178",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Rua Maestro Cardim, 1191, 5° andar, sala 52",
                addressLocality: "São Paulo",
                addressRegion: "SP",
                postalCode: "01323-001",
                addressCountry: "BR",
              },
              openingHours: "Mo-Su 00:00-23:59",
              areaServed: "São Paulo",
            }),
          }}
        />
      </body>
    </html>
  );
}
