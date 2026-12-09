import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import localFont from "next/font/local";
import ToastProvider from "../components/common/ToastProvider";
import { SettingsProvider } from "../contexts/SettingsContext";
import MetadataUpdater from "../components/common/MetadataUpdater";
import VersionCheck from "../components/common/VersionCheck";
import Script from "next/script";
// ---------------- MONT FONT ----------------
const mont = localFont({
  src: [
    { path: "../public/fonts/Mont/Mont-Light.ttf", weight: "400", style: "normal" },
    { path: "../public/fonts/Mont/Mont-Regular.ttf", weight: "500", style: "normal" },
    { path: "../public/fonts/Mont/Mont-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "../public/fonts/Mont/Mont-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-mont",
  display: "swap",
});

// ---------------- SF PRO FONT ----------------

const sfPro = localFont({
  src: [
    { path: "../public/fonts/SF-Pro-Text/SF-Pro-Text-Regular.otf", weight: "400", style: "normal" },
    { path: "../public/fonts/SF-Pro-Text/SF-Pro-Text-Medium.otf", weight: "500", style: "normal" },
    { path: "../public/fonts/SF-Pro-Text/SF-Pro-Text-Semibold.otf", weight: "600", style: "normal" },
    { path: "../public/fonts/SF-Pro-Text/SF-Pro-Text-Bold.otf", weight: "700", style: "normal" },
  ],
  variable: "--font-sfpro",
  display: "swap",
});

import { DEFAULT_COMPANY, DEFAULT_URL } from "@/lib/seoMetadata";

export const metadata: Metadata = {
  title: `${DEFAULT_COMPANY} | ${DEFAULT_URL}`,
  description: `Buy or bid on construction and farm equipment with ${DEFAULT_COMPANY} at ${DEFAULT_URL}. Browse machinery listings, photos and specifications.`,
  icons: {
    icon: `/favicon.png?time=${new Date().getTime()}`,
  },

   robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  
  return (
       <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href={`/favicon.png?time=${new Date().getTime()}`} />
        <meta
          httpEquiv="Cache-Control"
          content="no-cache, no-store, must-revalidate"
        />
        <meta httpEquiv="Pragma" content="no-cache" />
        <meta httpEquiv="Expires" content="0" />
        {/* Google Tag Manager */}
        <Script id="gtm-script" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];
            w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});
            var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
            j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;
            f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-TR8PKCRG');
          `}
        </Script>
        {/* End Google Tag Manager */}
      </head>

      <body
        className={`${mont.variable} ${sfPro.variable} antialiased`}
        suppressHydrationWarning
      >
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TR8PKCRG"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}

        <SettingsProvider>
          <Suspense fallback={null}>
            <MetadataUpdater />
            <VersionCheck />
          </Suspense>
          {children}
          <ToastProvider />
        </SettingsProvider>
      </body>
    </html>
  );
}
