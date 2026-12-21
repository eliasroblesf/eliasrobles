import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LanguageProvider } from "@/components/LanguageProvider";
import { SITE_URL } from "@/lib/schema";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ER Sustainable Architecture | Dr. Elías Robles Fernández",
    template: "%s | ER Sustainable Architecture",
  },
  description:
    "AIA & CFIA licensed sustainable architecture, giga-project Lean strategy, and international corporate training across Middle East, Americas, Europe & Africa.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "ER Sustainable Architecture",
    title: "ER Sustainable Architecture | Dr. Elías Robles Fernández",
    description:
      "Sustainable architecture, giga-project strategy, and executive corporate education across four continents.",
    images: [
      {
        url: "/images/projects/ande-headquarters/auditorium-hero.jpg",
        width: 1024,
        height: 1023,
        alt: "ANDE Auditorium sculptural staircase and sunset glass atrium",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ER Sustainable Architecture | Dr. Elías Robles Fernández",
    description:
      "Architecture, Giga-Project Strategy & Executive Education across Middle East, Americas, Europe & Africa.",
    images: ["/images/projects/ande-headquarters/auditorium-hero.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-zinc-950">
        <LanguageProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
