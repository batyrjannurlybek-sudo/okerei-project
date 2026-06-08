import type { Metadata } from "next";
import { Nunito, Manrope } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { OrganizationJsonLd } from "@/components/JsonLd";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin", "cyrillic"],
  weight: ["600", "700", "800", "900"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — курсы английского языка в Актобе | IELTS, дети, взрослые`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "английский актобе",
    "курсы английского актобе",
    "ielts актобе",
    "подготовка к ielts актобе",
    "языковой центр актобе",
    "английский для детей актобе",
    "английский для подростков актобе",
  ],
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: site.name,
    title: `${site.name} — школа английского в Актобе`,
    description: site.description,
    url: site.url,
    images: [{ url: "/logo-okerei.jpg", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — школа английского в Актобе`,
    description: site.description,
    images: ["/logo-okerei.jpg"],
  },
  alternates: { canonical: site.url },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ru"
      className={`${nunito.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <OrganizationJsonLd />
        {children}
      </body>
    </html>
  );
}
