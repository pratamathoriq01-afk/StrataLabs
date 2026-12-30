import type { Metadata, Viewport } from "next";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://stratalabs-id.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Strata Labs | Sistem Bisnis, Dashboard Profit & AI Custom",
    template: "%s | Strata Labs",
  },
  description:
    "Studio pengembangan sistem bisnis oleh Thoriq (Financial & AI Systems Builder). Membangun Dashboard Profit SAK EMKM, Kasir POS Realtime, Web App Operasional, dan AI Custom dengan skema beli putus tanpa biaya langganan bulanan.",
  keywords: [
    "Strata Labs",
    "Kasir POS Beli Putus",
    "Kalkulator HPP SAK EMKM",
    "Dashboard Profit UMKM",
    "Jasa Web App Malang Surabaya",
    "AI Business Systems Indonesia",
  ],
  authors: [{ name: "Thoriq, Strata Labs" }],
  verification: {
    google: "ObAGx3SrdT8ILnRGmivOteZ4_Ia6zFQwJB8iyMMcwJ4",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Strata Labs",
    title: "Strata Labs | Sistem Bisnis, Dashboard Profit & AI Custom",
    description:
      "Bangun sistem kasir POS realtime, dashboard profit SAK EMKM, dan automasi AI custom dengan skema beli putus. 100% jadi aset bisnis Anda.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Strata Labs | Sistem Bisnis, Dashboard Profit & AI Custom",
    description:
      "4 sistem produksi live + jasa pembangunan sistem bisnis & AI custom tanpa biaya langganan bulanan.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F9F9FB",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Strata Labs",
  url: siteUrl,
  description:
    "Studio pengembangan sistem bisnis, dashboard profit SAK EMKM, kasir POS realtime, dan AI custom dengan kepemilikan penuh tanpa biaya langganan bulanan.",
  founder: {
    "@type": "Person",
    name: "Thoriq",
    jobTitle: "Financial & AI Systems Builder",
  },
  areaServed: ["Malang", "Surabaya", "Jawa Timur", "Indonesia"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
      </head>
      <body className="font-sans antialiased bg-[#F9F9FB] text-[#18181B] selection:bg-indigo-600 selection:text-white">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
