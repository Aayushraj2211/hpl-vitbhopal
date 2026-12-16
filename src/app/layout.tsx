import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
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
    icon: "/images/hpl-logo.jpg",
    apple: "/images/hpl-logo.jpg",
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
        url: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1600&q=85",
        width: 1600,
        height: 900,
        alt: "Hostel Premier League (HPL) VIT Bhopal stadium floodlights and turf",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hostel Premier League (HPL) | VIT Bhopal",
    description:
      "HPL is a structured multi-phase sports league integrating esports, racquet sports, athletics, strength events, court games, football, and cricket into one unified hostel championship system. Every month introduces a new competitive phase designed to build rivalry, participation, and campus sports culture.",
    images: [
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1600&q=85",
    ],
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
        <meta name="theme-color" content="#FFFFFF" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var k='hpl-theme';var s=localStorage.getItem(k);var d=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;var r=document.documentElement;r.classList.toggle('dark',d);var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',d?'#0B0B0D':'#FFFFFF');}catch(e){}})();`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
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
