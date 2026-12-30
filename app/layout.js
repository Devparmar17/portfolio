import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Poppins } from "next/font/google";

import ThemeProvider from "@/components/providers/ThemeProvider";
import Preloader from "@/components/ui/Preloader";
import ScrollRail from "@/components/ui/ScrollRail";
import ThemeFx from "@/components/ui/ThemeFx";
import { contact, profile, siteUrl, socials } from "@/data/portfolio";
import "./globals.css";

const description =
  "Dev Parmar is a UI/UX Designer and Frontend Developer with a Computer Engineering background - user research, user flows, wireframing, prototyping, and UI design in Figma, HTML, CSS, and JavaScript.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Dev Parmar | UI/UX Designer & Frontend Developer",
    template: "%s | Dev Parmar",
  },
  description,
  applicationName: "Dev Parmar - Portfolio",
  authors: [{ name: profile.name }],
  creator: profile.name,
  publisher: profile.name,
  keywords: [
    "Dev Parmar",
    "UI/UX Designer",
    "Frontend Developer",
    "Product Design",
    "User Research",
    "Wireframing",
    "Prototyping",
    "Figma",
    "Portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Dev Parmar - Portfolio",
    title: "Dev Parmar | UI/UX Designer & Frontend Developer",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Dev Parmar | UI/UX Designer & Frontend Developer",
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "portfolio",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fdfdfd" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0c0e" },
  ],
};

/** Structured data so search engines can read the profile directly. */
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.headline,
  description: profile.summary,
  email: `mailto:${contact.email}`,
  telephone: contact.phoneHref,
  url: siteUrl,
  sameAs: socials.filter((s) => s.url && s.id !== "email").map((s) => s.url),
};

/* Case-study pages are set in Poppins; the rest of the site keeps Geist. */
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} ${poppins.variable}`}
    >
      <body className="font-sans antialiased">
        {/*
          Runs before first paint so the page never flashes behind the intro,
          and only on the first visit of a session.

          The timeout is a failsafe: if this script runs but React never
          hydrates, the attribute would otherwise keep the overlay up and the
          body locked. It is longer than the sequence it guards.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "var r=document.documentElement;" +
              "try{if(!sessionStorage.getItem('intro-seen'))r.setAttribute('data-intro','1')}catch(e){}" +
              "setTimeout(function(){r.removeAttribute('data-intro')},9000);",
          }}
        />

        <Preloader />

        {/*
          Scroll-reveal elements are server-rendered at opacity 0 and animated
          in by Framer Motion. Without JS they would stay invisible, so force
          them visible instead.
        */}
        <noscript>
          <style
            dangerouslySetInnerHTML={{
              __html:
                '[style*="opacity:0"]{opacity:1!important;transform:none!important}',
            }}
          />
        </noscript>

        <ThemeProvider>
          {children}
          {/*
            Both live here rather than beside the controls that drive them:
            the navbar is transformed when it hides, and a transformed
            ancestor makes position: fixed resolve against that ancestor
            instead of the viewport.
          */}
          <ThemeFx />
          <ScrollRail />
        </ThemeProvider>
        <script
          type="application/ld+json"
          // Static, locally-authored object - no user input reaches this.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
