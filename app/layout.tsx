import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { site } from "@/config/site";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { TransitionProvider } from "@/components/providers/TransitionProvider";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Cursor } from "@/components/effects/Cursor";
import { Preloader } from "@/components/effects/Preloader";
import { Grain } from "@/components/effects/Grain";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { ChatWidget } from "@/components/chat/ChatWidget";
import "./globals.css";

const instrument = localFont({
  src: [
    { path: "./fonts/InstrumentSerif-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/InstrumentSerif-Italic.ttf", weight: "400", style: "italic" },
  ],
  variable: "--font-instrument",
  display: "swap",
});

const archivo = localFont({
  src: "./fonts/Archivo-Variable.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  // Default link preview for pages that don't set their own (see lib/seo.ts).
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    images: [{ url: "/og/home.jpg", width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: "summary_large_image", images: ["/og/home.jpg"] },
};

export const viewport: Viewport = {
  themeColor: "#05060A",
  colorScheme: "dark",
};

/** Runs before paint: skip preloader if already seen, enable reveal styles, JS-failure fallback. */
const bootScript = `(function(){var d=document.documentElement;try{if(sessionStorage.getItem('zl-preloaded'))d.classList.add('preloaded')}catch(e){}if(!matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('js-motion');setTimeout(function(){d.classList.add('reveal-fallback')},5000)})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${archivo.variable} ${instrument.variable} ${GeistSans.variable} ${GeistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <noscript>
          <style>{`#preloader{display:none!important}[data-reveal]{opacity:1!important}`}</style>
        </noscript>
      </head>
      <body>
        <SmoothScroll>
          <TransitionProvider>
            <Preloader />
            <Nav />
            <main id="main" className="relative">
              {children}
            </main>
            <Footer />
            <SiteChrome />
            <ChatWidget />
            <Cursor />
            <Grain />
          </TransitionProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
