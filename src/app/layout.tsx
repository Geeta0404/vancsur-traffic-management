import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { fontHeading, fontBody } from "@/lib/fonts";
import { getThemeInitScript } from "@/lib/theme-script";
import { PaletteProvider } from "@/context/PaletteContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { PaletteSwitcher } from "@/components/shared/PaletteSwitcher";
import { Toaster } from "@/components/ui/sonner";
import { siteConfig } from "@/lib/site-config";
import { localBusinessJsonLd } from "@/lib/structured-data";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Professional Traffic Control Services`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1a2540",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="overflow-x-clip" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: getThemeInitScript() }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
      </head>
      <body
        className={`${fontHeading.variable} ${fontBody.variable} overflow-x-clip font-sans antialiased`}
        suppressHydrationWarning
      >
        <PaletteProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
          <PaletteSwitcher />
          <Toaster />
        </PaletteProvider>
      </body>
    </html>
  );
}
