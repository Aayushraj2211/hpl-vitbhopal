import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hostel Premier League (HPL) | VIT Bhopal Inter-Hostel Sports League",
  description:
    "Official hub for the Hostel Premier League (HPL) at VIT Bhopal University — live scores, house standings, announcements, team rosters, gallery, and registrations.",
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
      "VIT Bhopal's premier inter-hostel sports & esports championship. Track live standings, phase results, announcements, and register your house squad.",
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
      "Inter-hostel sports & esports championship at VIT Bhopal University.",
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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[#C8F26B] selection:text-[#0B0B0D]">
        {children}
      </body>
    </html>
  );
}
