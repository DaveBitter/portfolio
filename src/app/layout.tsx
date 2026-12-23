import type { Metadata } from "next";
import { Public_Sans } from "next/font/google";
import { SiteNav } from "@/components/site/site-nav";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteBreadcrumbs } from "@/components/site/site-breadcrumbs";
import { Analytics } from "@/components/analytics";
import { JsonLd } from "@/components/json-ld";
import { ViewTransitionHandler } from "@/components/view-transition-handler";
import { ThemeProvider, ThemeWrapper } from "@/components/theme-provider";
import { DotMatrixBackground } from "@/components/dot-matrix-background";
import { buildSiteJsonLd } from "@/lib/structured-data";
import "./globals.css";

const publicSans = Public_Sans({
  subsets: ["latin"],
  variable: "--font-public-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Dave Bitter - Engineering Manager & Technology Leader",
    template: "%s | Dave Bitter",
  },
  description:
    "Technology leader, engineering manager, and Google Developer Expert for Web who helps people and teams grow, writes about web development, speaks at conferences, and occasionally makes things that work.",
  metadataBase: new URL("https://www.davebitter.com"),
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/img/favicons/favicon.ico", sizes: "any" },
      {
        url: "/img/favicons/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/img/favicons/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
    ],
    shortcut: ["/img/favicons/favicon.ico"],
    apple: [
      {
        url: "/img/favicons/apple-icon-180x180.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  openGraph: {
    type: "website",
    siteName: "Dave Bitter",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Dave Bitter - Engineering Manager & Technology Leader",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@Dave_Bitter",
    images: ["/opengraph-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const siteJsonLd = buildSiteJsonLd();

  return (
    <html lang="en" className={publicSans.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `if("startViewTransition"in document){let r=null,t=null;window.__vtResolve=function(){t&&(clearTimeout(t),t=null);r&&(r(),r=null)};window.addEventListener("popstate",function(){if(r)return;document.documentElement.dataset.vtDirection="back";document.startViewTransition(function(){return new Promise(function(s){r=s;t=setTimeout(function(){if(r===s){s();r=null}},150)})})},!0)}`,
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <DotMatrixBackground />
        <JsonLd data={siteJsonLd} />
        <ThemeProvider>
          <ThemeWrapper>
            <div className="flex min-h-dvh flex-col">
              <SiteNav />
              <SiteBreadcrumbs />
              <main className="flex-1">{children}</main>
              <SiteFooter />
            </div>
          </ThemeWrapper>
        </ThemeProvider>
        <ViewTransitionHandler />
        <Analytics />
      </body>
    </html>
  );
}
