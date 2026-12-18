/**
 * Centralized HPL content store.
 * Swap placeholder values with real details from `content.md` and `/assets/*` images.
 */

export interface HouseCard {
  id: string;
  name: string;
  incharge: string;
  captainG: string;
  captainB: string;
  image: string;
  alt: string;
  glowColor: string;
}

export interface SponsorItem {
  id: string;
  name: string;
  role: string;
  badgeText: string;
  logo?: string;
  logoAlt?: string;
  invertOnLight?: boolean;
  roundedLogo?: boolean;
}

export interface HouseStanding {
  rank: number;
  house: string;
  points: number;
  status: string;
}

export interface AnnouncementItem {
  id: string;
  date: string;
  category: string;
  title: string;
  summary: string;
  pinned?: boolean;
  href?: string;
  ctaLabel?: string;
}



export interface LeaderMember {
  id: string;
  name: string;
  initials: string;
  badge: string;
  role: string;
  tagline?: string;
  bio: string;
  group: "leadership" | "hac";
  featured?: boolean;
  photo?: string;
}

export const hplData = {
  navLinks: [
    { label: "Home", href: "#home" },
    { label: "Announcements", href: "#announcements" },
    { label: "About", href: "#about" },
    { label: "Registration", href: "#registration" },
    { label: "Results", href: "#results" },
    { label: "Gallery", href: "#gallery" },
    { label: "Our Leaders", href: "#leaders" },
    { label: "Team", href: "#team" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    eyebrow: "VIT Bhopal",
    titleLine1: "HOSTEL",
    titleHighlight: "PREMIER",
    titleLine2End: "LEAGUE",
    description:
      "HPL is a structured multi-phase sports league integrating esports, racquet sports, athletics, strength events, court games, football, and cricket into one unified hostel championship system. Every month introduces a new competitive phase designed to build rivalry, participation, and campus sports culture.",
    /** Target date for the live hero countdown (Placeholder: update to exact next match timestamp) */
    nextMatchIso: "2026-12-06T03:50:00+05:30",
    matchDateLabel: "Dec 6, 2026 [Placeholder]",
    venueLabel: "VIT Bhopal Sports Complex • Kothri Kalan",
    heroImage: "/images/hero-stadium.webp",
    heroImageAlt:
      "Dramatic night stadium pitch under floodlights for Hostel Premier League VIT Bhopal",
  },

  housesSection: {
    title: "FEATURED HOUSES",
    subtitle:
      "Meet the seven VIT Bhopal hostel houses, their faculty incharges, and house captains competing for the HPL Championship Trophy.",
    houses: [
      {
        id: "ken-cheetahs",
        name: "Ken Cheetahs",
        incharge: "Dr Ashfaque",
        captainG: "Parikrama Gargav",
        captainB: "Atiqur Rehman",
        image: "/images/houses/ken-cheetahs.webp",
        alt: "Ken Cheetahs official house crest",
        glowColor: "rgba(239, 68, 68, 0.36)",
      },
      {
        id: "tons-tigers",
        name: "Tons Tigers",
        incharge: "Dr Siva Balan",
        captainG: "Aditi Singh",
        captainB: "Deepender Yadav",
        image: "/images/houses/tons-tigers.webp",
        alt: "Tons Tigers official house crest",
        glowColor: "rgba(249, 115, 22, 0.36)",
      },
      {
        id: "harangi-jaguars",
        name: "Harangi Jaguars",
        incharge: "Dr Velmani",
        captainG: "Punyatirtha",
        captainB: "Asmit Yadav",
        image: "/images/houses/harangi-jaguars.webp",
        alt: "Harangi Jaguars official house crest",
        glowColor: "rgba(34, 197, 94, 0.34)",
      },
      {
        id: "shimsha-panthers",
        name: "Shimsha Panthers",
        incharge: "Dr Ashish",
        captainG: "P Soumya",
        captainB: "Shashank Kumar",
        image: "/images/houses/shimsha-panthers.webp",
        alt: "Shimsha Panthers official house crest",
        glowColor: "rgba(59, 130, 246, 0.38)",
      },
      {
        id: "kabini-lynx",
        name: "Kabini Lynx",
        incharge: "Dr Anurag",
        captainG: "Riddhi Garg",
        captainB: "Rajveer",
        image: "/images/houses/kabini-lynx.webp",
        alt: "Kabini Lynx official house crest",
        glowColor: "rgba(168, 85, 247, 0.36)",
      },
      {
        id: "orsang-leopards",
        name: "Orsang Leopards",
        incharge: "Dr Clement",
        captainG: "Isha",
        captainB: "Kaif",
        image: "/images/houses/orsang-leopards.webp",
        alt: "Orsang Leopards official house crest",
        glowColor: "rgba(56, 189, 248, 0.36)",
      },
      {
        id: "arkavati-lions",
        name: "Arkavati Lions",
        incharge: "Dr Krishna",
        captainG: "Adrija",
        captainB: "Divyansh",
        image: "/images/houses/arkavati-lions.webp",
        alt: "Arkavati Lions official house crest",
        glowColor: "rgba(234, 179, 8, 0.34)",
      },
    ] as HouseCard[],
  },

  sponsors: {
    label: "Powered by",
    items: [
      {
        id: "vit-bhopal",
        name: "VIT BHOPAL SPORTS",
        role: "Host University",
        badgeText: "HOST UNIVERSITY",
        logo: "/images/vit-bhopal-logo.webp",
        logoAlt: "VIT Bhopal University logo",
        invertOnLight: true,
      },
      {
        id: "hpl-council",
        name: "HOSTEL ADMINISTRATION COUNCIL",
        role: "Official League Partner",
        badgeText: "OFFICIAL PARTNER",
        logo: "/images/hpl-logo.webp",
        logoAlt: "Hostel Premier League (HPL) official logo",
        roundedLogo: true,
      },
    ] as SponsorItem[],
  },

  about: {
    badge: "HOSTEL PREMIER LEAGUE 2025",
    heading: "ABOUT",
    statement: "THE ULTIMATE HOSTEL CHAMPIONSHIP ECOSYSTEM",
    col1Title: "About HPL",
    col1Body:
      "HPL is a structured multi-phase sports league integrating esports, racquet sports, athletics, strength events, court games, football, and cricket into one unified hostel championship system. Every month introduces a new competitive phase designed to build rivalry, participation, and campus sports culture.",
    col2Title: "Season Overview",
    col2Body:
      "Two structured competitive phases spread across the academic year — bringing together seven hostel houses across outdoor field sports, indoor courts, strength challenges, and competitive esports.",
    overviewStats: [
      { value: "2", label: "Championship Phases" },
      { value: "30+", label: "Games & Events" },
      { value: "3000+", label: "Participants" },
      { value: "100K+", label: "Engagement & Audience" },
    ],
  },

  results: {
    eyebrow: "OFFICIAL HPL MATCH CENTER — PHASE 1 RESULTS",
    badges: ["HPL 2026", "7 HOUSES", "22 EVENTS"],
    title: "OVERALL STANDINGS — THE RACE",
    subtitle:
      "Live Match Center showing the overall River House championship race and detailed Phase 1 breakdowns.",
    houseStandings: [
      {
        rank: 1,
        house: "Harangi Jaguars",
        points: 941,
        status: "Tournament Leader",
      },
      {
        rank: 2,
        house: "Tons Tigers",
        points: 928,
        status: "Chaser · -13 pts",
      },
      {
        rank: 3,
        house: "Kabini Lynx",
        points: 814,
        status: "Active Contender",
      },
      {
        rank: 4,
        house: "Orsang Leopards",
        points: 730,
        status: "Mid Table",
      },
      {
        rank: 5,
        house: "Ken Cheetahs",
        points: 711,
        status: "Mid Table",
      },
      {
        rank: 6,
        house: "Shimsha Panthers",
        points: 706,
        status: "Lower Table",
      },
      {
        rank: 7,
        house: "Arkavati Lions",
        points: 661,
        status: "Lower Table",
      },
    ] as HouseStanding[],

  },

  announcements: {
    title: "ANNOUNCEMENTS",
    subtitle:
      "Official fixtures, tournament milestones, and live match updates for Hostel Premier League.",
    items: [
      {
        id: "ann-1",
        date: "FROM 26 DEC",
        category: "PHASE 2",
        title: "Remaining Matches of Phase 2 Will Start from 26 Dec",
        summary:
          "Remaining Phase 2 fixtures and matchups resume from 26th December. Captains and squads must report ahead of scheduled match timings.",
        pinned: true,
      },
      {
        id: "ann-2",
        date: "DEC 30",
        category: "CLOSING CEREMONY",
        title: "HPL Closing Ceremony Event on 30th December",
        summary:
          "Celebrate the culmination of the season with the official HPL Closing Ceremony and championship felicitation on 30th December.",
      },
      {
        id: "ann-3",
        date: "LIVE UPDATES",
        category: "LIVE SCORES",
        title: "Check the Live Scoring Website for Every Match Update",
        summary:
          "Follow live scores, schedules, and real-time match progress on the official HPL Match Center.",
        href: "https://hpl-match-center-jc6z.onrender.com/",
        ctaLabel: "Open Live Scoring Site →",
      },
    ] as AnnouncementItem[],
  },

  registration: {
    titleLine1: "PREMIER",
    titleLine2: "INTER-HOSTEL",
    titleLine3: "SHOWDOWN",
    subtitle: "Sign up your hostel squad before registrations close [Placeholder]",
    ctaLabel: "Register Now",
    ctaHref: "#contact",
    bannerImage: "/images/registration-banner.webp",
    bannerImageAlt:
      "Athlete preparing under stadium lights for HPL registration banner",
    stats: [
      { value: "14", label: "Days Left [Placeholder]" },
      { value: "07", label: "Houses" },
      { value: "10+", label: "Sports & Esports" },
    ],
  },


  leaders: {
    title: "OUR LEADERS",
    subtitle:
      "The institutional leadership, administrative authorities, and Hostel Administrative Council of VIT Bhopal University guiding Hostel Premier League.",
    universityTitle: "University Leadership & Administration",
    hacTitle: "Hostel Administrative Council",
    members: [
      {
        id: "dr-g-viswanathan",
        name: "Dr. G. Viswanathan",
        initials: "GV",
        badge: "CHANCELLOR",
        role: "Founder & Chancellor • VIT University",
        tagline: "Shaping VIT's global excellence.",
        bio: "Founder of Vellore Engineering College in 1984 and visionary leader behind the transformation of VIT into a globally recognized institution for education, innovation, research, and student excellence.",
        group: "leadership",
        featured: true,
        photo: "/images/leaders/dr-g-viswanathan.webp",
      },
      {
        id: "dr-sankar-viswanathan",
        name: "Dr. Sankar Viswanathan",
        initials: "SV",
        badge: "VICE PRESIDENT",
        role: "Vice President • VIT University",
        tagline: "Driving global VIT collaborations.",
        bio: "Leading international academic collaborations, innovation-driven education systems, and strategic development initiatives across VIT institutions.",
        group: "leadership",
        photo: "/images/leaders/dr-sankar-viswanathan.webp",
      },
      {
        id: "ms-kadhambari-viswanathan",
        name: "Ms. Kadhambari S. Viswanathan",
        initials: "KV",
        badge: "ASSISTANT VICE PRESIDENT",
        role: "Assistant Vice President • VIT University",
        tagline: "Advancing next-gen VIT leadership.",
        bio: "Advancing next-generation educational leadership and strengthening the global academic and research ecosystem established at VIT.",
        group: "leadership",
        photo: "/images/leaders/ms-kadhambari-viswanathan.webp",
      },
      {
        id: "prof-satish-kumar-modh",
        name: "Prof. Satish Kumar Modh",
        initials: "SM",
        badge: "VICE CHANCELLOR",
        role: "Vice-Chancellor • VIT Bhopal University",
        tagline: "Guiding strategy and growth.",
        bio: "Academic leader with extensive experience in university administration, institutional strategy, management education, and organizational transformation.",
        group: "leadership",
        photo: "/images/leaders/prof-satish-kumar-modh.webp",
      },
      {
        id: "prof-t-b-sridharan",
        name: "Prof. T. B. Sridharan",
        initials: "TS",
        badge: "PRO VICE CHANCELLOR",
        role: "Pro Vice-Chancellor • VIT Bhopal University",
        tagline: "Leading research and operations.",
        bio: "Research scholar and academic administrator with expertise in biological sciences, research development, institutional operations, and academic leadership.",
        group: "leadership",
        photo: "/images/leaders/prof-t-b-sridharan.webp",
      },
      {
        id: "dr-gyaan-prakash",
        name: "Dr. Gyaan Prakash Mishra",
        initials: "GP",
        badge: "ACTING REGISTRAR",
        role: "Acting Registrar • VIT Bhopal University",
        tagline: "Overseeing governance and admin.",
        bio: "Senior administrative professional with extensive expertise in human resource management, legal administration, institutional governance, and university operations.",
        group: "leadership",
        photo: "/images/leaders/dr-gyaan-prakash.webp",
      },
      {
        id: "dr-prabakar-s",
        name: "Dr. Prabakar S",
        initials: "PS",
        badge: "CHAIRPERSON",
        role: "Hostel Administrative Council Chairperson",
        tagline: "Leading hostel welfare and policy.",
        bio: "Leading the Hostel Administrative Council with authority over hostel governance, policy direction, student welfare, and coordination between residential services and university administration.",
        group: "leadership",
        photo: "/images/leaders/dr-prabakar-s.webp",
      },
      {
        id: "dr-jastin-samuel-r",
        name: "Dr. Jastin Samuel R",
        initials: "JS",
        badge: "HAC MEMBER SECRETARY",
        role: "SBET • Member Secretary (MS)",
        tagline: "Coordinating hostel operations.",
        bio: "Supervising hostel administration coordination, institutional activity governance, and operational support systems across all hostels.",
        group: "hac",
        photo: "/images/leaders/dr-jastin-samuel-r.webp",
      },
      {
        id: "dr-neha-choubey",
        name: "Dr. Neha Choubey",
        initials: "NC",
        badge: "HAC MEMBER SECRETARY",
        role: "SASL-Maths • Member Secretary (MS)",
        tagline: "Supporting student hostel life.",
        bio: "Supporting student activity management, hostel governance, academic coordination, and institutional supervision for all hostels.",
        group: "hac",
        photo: "/images/leaders/dr-neha-choubey.webp",
      },
      {
        id: "dr-poonkuntran-s",
        name: "Dr. Poonkuntran S",
        initials: "PS",
        badge: "OBSERVER",
        role: "Hostel Administrative Council Observer",
        tagline: "Supporting council policy review.",
        bio: "Appointed as an observer for the Hostel Administrative Council, supporting governance review, policy oversight, and coordination between university and hostel administration.",
        group: "hac",
        photo: "/images/leaders/dr-poonkuntran-s.webp",
      },
      {
        id: "dr-anant-kant-shukla",
        name: "Dr. Anant Kant Shukla",
        initials: "AS",
        badge: "OBSERVER",
        role: "Hostel Administrative Council Observer",
        tagline: "Overseeing hostel welfare policy.",
        bio: "Appointed as an observer for the Hostel Administrative Council, contributing to oversight of student welfare, hostel policy, and council coordination.",
        group: "hac",
        photo: "/images/leaders/dr-anant-kant-shukla.webp",
      },
      {
        id: "dr-abhishek-israel",
        name: "Dr. Abhishek Israel",
        initials: "AI",
        badge: "FR SPORTS",
        role: "Faculty Mentor • FR Sports",
        tagline: "Mentoring HPL tournament delivery.",
        bio: "Supervising the complete operational framework of Hostel Premier League, including leadership coordination, championship execution, sports discipline systems, tournament governance, and large-scale event management standards.",
        group: "hac",
        photo: "/images/leaders/dr-abhishek-israel.webp",
      },
    ] as LeaderMember[],
  },


  contact: {
    heading: "GET IN TOUCH",
    subheading:
      "Have questions about house trials, match fixtures, sponsorships, or volunteer roles?",
    email: "hpl@vitbhopal.ac.in",
    phone: "7869315910 | 7024240871 | 7024240862",
    phones: ["7869315910", "7024240871", "7024240862"],
    location: "VIT Bhopal University, Kothri Kalan, Sehore, MP 466114",
    instagram: "https://www.instagram.com/hpl.vitbhopal?igsh=MWFpYWg2czE5aDNpcQ==",
    instagramHandle: "@hpl.vitbhopal",
    youtube: "https://www.youtube.com/",
    website: "https://www.hplvitbhopal.site/",
  },

  ourSponsors: {
    title: "OUR SPONSORS",
    subtitle:
      "Official food, beverage, and hospitality partners supporting Hostel Premier League.",
    badge: "Season Partners",
    items: [
      {
        id: "sp-dominos",
        name: "Domino's Pizza",
        logo: "/images/sponsors/dominos.webp",
        alt: "Domino's Pizza official sponsor logo",
      },
      {
        id: "sp-belgian-waffle",
        name: "The Belgian Waffle Co.",
        logo: "/images/sponsors/belgian-waffle.webp",
        alt: "The Belgian Waffle Co. official sponsor logo",
      },
      {
        id: "sp-baskin-robbins",
        name: "Baskin Robbins",
        logo: "/images/sponsors/baskin-robbins.webp",
        alt: "Baskin Robbins official sponsor logo",
      },
      {
        id: "sp-sanjay-juice",
        name: "Sanjay Juice Centre",
        logo: "/images/sponsors/sanjay-juice.webp",
        alt: "Sanjay Juice Centre (SKC Fruit Company) official sponsor logo",
      },
    ],
  },
};
