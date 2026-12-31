import type { Metadata, Viewport } from "next";
import { Anybody, Hanken_Grotesk } from "next/font/google";
import { SmoothScroll } from "@/components/SmoothScroll";
import { site } from "@/content/site";
import "./globals.css";

const display = Anybody({ variable: "--font-display", subsets: ["latin"], axes: ["wdth"] });
const body = Hanken_Grotesk({ variable: "--font-body", subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${site.name} | ${site.role}`,
  description: site.intro,
  ...(site.url && { metadataBase: new URL(site.url) }),
  openGraph: { title: `${site.name}, ${site.role.toLowerCase()}`, description: site.intro, type: "website" },
};

export const viewport: Viewport = { themeColor: "#dbe4d9" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
