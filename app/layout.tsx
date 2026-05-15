import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://adacavesuites.com"),
  title: {
    default: "Göreme Rock Cave | Göreme Cave Hotel",
    template: "%s | Göreme Rock Cave",
  },
  description:
    "Göreme Rock Cave in Cappadocia. Cave and stone suites, terrace views, breakfast, Wi-Fi, parking and direct reservation.",
  alternates: {
    canonical: "/tr",
    languages: {
      tr: "/tr",
      en: "/en",
    },
  },
  openGraph: {
    title: "Göreme Rock Cave",
    description:
      "Premium cave and stone suites in Göreme, Cappadocia with direct reservation.",
    url: "https://adacavesuites.com",
    siteName: "Göreme Rock Cave",
    locale: "tr_TR",
    type: "website",
    images: [
      {
        url: "/rock-cave-goreme-hero.jpeg",
        width: 1200,
        height: 800,
        alt: "Göreme Rock Cave",
      },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
