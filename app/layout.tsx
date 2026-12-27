import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/json-ld";
import { PhoneMenu } from "@/components/phone-menu";
import { github } from "@/lib/github";
import { projects } from "@/lib/projects";
import { pageMetadata, siteGraph } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

const hostGrotesk = localFont({
  src: "../fonts/host-grotesk.woff2",
  weight: "300 800",
  variable: "--font",
  display: "swap",
});

const home = pageMetadata({
  title: `${site.name} | Freelance Full-Stack Developer`,
  description: site.description,
  path: "/",
  image: "home",
  absolute: true,
});

export const metadata: Metadata = {
  description: home.description,
  openGraph: home.openGraph,
  twitter: home.twitter,
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Freelance Full-Stack Developer`, template: `%s | ${site.name}` },
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  // Keep this. Google Search Console uses it, with public/google95daa1a541bbebdc.html, to know the site is yours.
  verification: { google: "2dDKjjyAydJoqf2tPKuHZoOldJHjfg8sV_Cv0uE9OLk" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
};

export const viewport: Viewport = { colorScheme: "light", themeColor: "#ffffff" };

/** Fourteen weeks from the busiest part of the year, for the GitHub card in the phone menu */
const weeks = (github.days.match(/\d{7}/g) ?? [])
  .map((week) => [...week].reduce((sum, day) => sum + Number(day), 0))
  .slice(-40, -26);

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={hostGrotesk.variable}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <PhoneMenu projects={projects.length} contributions={github.total} weeks={weeks} />
        <JsonLd data={siteGraph} />
        <Analytics />
      </body>
    </html>
  );
}
