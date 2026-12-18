import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import { hplData } from "@/data/hplData";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const inter = Inter({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.hplvitbhopal.site"),
  title: "Hostel Premier League (HPL) | VIT Bhopal Inter-Hostel Sports League",
  description:
    "HPL is a structured multi-phase sports league integrating esports, racquet sports, athletics, strength events, court games, football, and cricket into one unified hostel championship system. Every month introduces a new competitive phase designed to build rivalry, participation, and campus sports culture.",
  keywords: [
    "Hostel Premier League",
    "HPL VIT Bhopal",
    "VIT Bhopal sports",
    "inter-hostel league",
    "VIT Bhopal esports",
    "HPL standings",
  ],
  icons: {
    icon: "/images/hpl-logo.webp",
    apple: "/images/hpl-logo.webp",
  },
  openGraph: {
    title: "Hostel Premier League (HPL) | VIT Bhopal",
    description:
      "HPL is a structured multi-phase sports league integrating esports, racquet sports, athletics, strength events, court games, football, and cricket into one unified hostel championship system. Every month introduces a new competitive phase designed to build rivalry, participation, and campus sports culture.",
    url: "https://www.hplvitbhopal.site/",
    siteName: "Hostel Premier League — VIT Bhopal",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/hero-stadium.webp",
        width: 1440,
        height: 841,
        alt: "Hostel Premier League (HPL) VIT Bhopal stadium floodlights and turf",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hostel Premier League (HPL) | VIT Bhopal",
    description:
      "HPL is a structured multi-phase sports league integrating esports, racquet sports, athletics, strength events, court games, football, and cricket into one unified hostel championship system. Every month introduces a new competitive phase designed to build rivalry, participation, and campus sports culture.",
    images: ["/images/hero-stadium.webp"],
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
      className={`${anton.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="theme-color" content="#FFFFFF" />
        <link rel="preload" as="image" href={hplData.hero.heroImage} />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var k='hpl-theme';var s=localStorage.getItem(k);var d=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;var r=document.documentElement;r.classList.toggle('dark',d);var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',d?'#0B0B0D':'#FFFFFF');}catch(e){}})();`,
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="antialiased selection:bg-[#C8F26B] selection:text-[#0B0B0D]"
      >
        {children}
      </body>
    </html>
  );
}
