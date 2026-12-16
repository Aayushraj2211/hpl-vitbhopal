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

export interface PhaseResult {
  id: string;
  category:
  | "Badminton"
  | "Table Tennis"
  | "Chess"
  | "Cube Solving"
  | "Carrom"
  | "FIFA"
  | "Free Fire"
  | "BGMI"
  | "Valorant"
  | "Gully Cricket"
  | "Basketball"
  | "Mini Soccer";
  event: string;
  winnerNames: string;
  winnerHouseAndReg: string;
  runnerUpNames: string;
  runnerUpHouseAndReg: string;
  winnerRoster?: string[];
  runnerUpRoster?: string[];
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

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  sport: string;
  tall?: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  photo: string;
  alt: string;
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
    heroImage:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=2000&q=85",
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
        image: "/images/houses/ken-cheetahs.png",
        alt: "Ken Cheetahs official house crest",
        glowColor: "rgba(239, 68, 68, 0.36)",
      },
      {
        id: "tons-tigers",
        name: "Tons Tigers",
        incharge: "Dr Siva Balan",
        captainG: "Aditi Singh",
        captainB: "Deepender Yadav",
        image: "/images/houses/tons-tigers.png",
        alt: "Tons Tigers official house crest",
        glowColor: "rgba(249, 115, 22, 0.36)",
      },
      {
        id: "harangi-jaguars",
        name: "Harangi Jaguars",
        incharge: "Dr Velmani",
        captainG: "Punyatirtha",
        captainB: "Asmit Yadav",
        image: "/images/houses/harangi-jaguars.png",
        alt: "Harangi Jaguars official house crest",
        glowColor: "rgba(34, 197, 94, 0.34)",
      },
      {
        id: "shimsha-panthers",
        name: "Shimsha Panthers",
        incharge: "Dr Ashish",
        captainG: "P Soumya",
        captainB: "Shashank Kumar",
        image: "/images/houses/shimsha-panthers.png",
        alt: "Shimsha Panthers official house crest",
        glowColor: "rgba(59, 130, 246, 0.38)",
      },
      {
        id: "kabini-lynx",
        name: "Kabini Lynx",
        incharge: "Dr Anurag",
        captainG: "Riddhi Garg",
        captainB: "Rajveer",
        image: "/images/houses/kabini-lynx.png",
        alt: "Kabini Lynx official house crest",
        glowColor: "rgba(168, 85, 247, 0.36)",
      },
      {
        id: "orsang-leopards",
        name: "Orsang Leopards",
        incharge: "Dr Clement",
        captainG: "Isha",
        captainB: "Kaif",
        image: "/images/houses/orsang-leopards.png",
        alt: "Orsang Leopards official house crest",
        glowColor: "rgba(56, 189, 248, 0.36)",
      },
      {
        id: "arkavati-lions",
        name: "Arkavati Lions",
        incharge: "Dr Krishna",
        captainG: "Adrija",
        captainB: "Divyansh",
        image: "/images/houses/arkavati-lions.png",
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
        logo: "/images/vit-bhopal-logo.png",
        logoAlt: "VIT Bhopal University logo",
        invertOnLight: true,
      },
      {
        id: "hpl-council",
        name: "HOSTEL ADMINISTRATION COUNCIL",
        role: "Official League Partner",
        badgeText: "OFFICIAL PARTNER",
        logo: "/images/hpl-logo.jpg",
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
    phase1Results: [
      {
        id: "p1-1",
        category: "Badminton",
        event: "Badminton Singles Boys",
        winnerNames: "Abhyuday Sharma",
        winnerHouseAndReg: "Shimsha Panthers (25BCE11221)",
        runnerUpNames: "Prateek Chaturvedi",
        runnerUpHouseAndReg: "Arkavati Lions (24BCE10168)",
      },
      {
        id: "p1-2",
        category: "Badminton",
        event: "Badminton Singles Girls",
        winnerNames: "Vikashini A",
        winnerHouseAndReg: "Kabini Lynx (26MIP10065)",
        runnerUpNames: "Akshima Sharma",
        runnerUpHouseAndReg: "Arkavati Lions (26BAI10830)",
      },
      {
        id: "p1-3",
        category: "Badminton",
        event: "Badminton Doubles Girls",
        winnerNames: "Disha K Moolya & Tulsi Sharma",
        winnerHouseAndReg: "Tons Tigers (25BCY10003 / 25BCY10120)",
        runnerUpNames: "Padmakshyee Behera & Vikashini A",
        runnerUpHouseAndReg: "Kabini Lynx (24BCE10125 / 26MIP10065)",
      },
      {
        id: "p1-4",
        category: "Badminton",
        event: "Badminton Doubles Boys",
        winnerNames: "Yashwardhan Singh & Ankit Saha",
        winnerHouseAndReg: "Shimsha Panthers (26BAI10828 / 26BCE10859)",
        runnerUpNames: "Sanskar Yadav & Tanmay Sharda",
        runnerUpHouseAndReg: "Kabini Lynx (25BCE10643 / 25BAI11394)",
      },
      {
        id: "p1-5",
        category: "Table Tennis",
        event: "Table Tennis Girls",
        winnerNames: "Krupa Kotecha",
        winnerHouseAndReg: "Harangi Jaguars (24BCE11262)",
        runnerUpNames: "Alviya Kazmi",
        runnerUpHouseAndReg: "Orsang Leopards (24MEI10100)",
      },
      {
        id: "p1-6",
        category: "Table Tennis",
        event: "Table Tennis Boys",
        winnerNames: "Rachit Jain",
        winnerHouseAndReg: "Harangi Jaguars (26BAI10197)",
        runnerUpNames: "Lakshanya Chhabra",
        runnerUpHouseAndReg: "Kabini Lynx (24BCE11517)",
      },
      {
        id: "p1-7",
        category: "Chess",
        event: "Chess Boys",
        winnerNames: "Anish Godse",
        winnerHouseAndReg: "Orsang Leopards (26MVD10017)",
        runnerUpNames: "Shivesh Pratap Singh",
        runnerUpHouseAndReg: "Orsang Leopards (25BSA10131)",
      },
      {
        id: "p1-8",
        category: "Chess",
        event: "Chess Girls",
        winnerNames: "Khushi Mishra",
        winnerHouseAndReg: "Orsang Leopards (24BAI10509)",
        runnerUpNames: "Khanak Lohana",
        runnerUpHouseAndReg: "Tons Tigers (25BEC10085)",
      },
      {
        id: "p1-9",
        category: "Cube Solving",
        event: "Cube Solving Boys",
        winnerNames: "Kumar Utkarsh",
        winnerHouseAndReg: "Ken Cheetahs (26BCE11651)",
        runnerUpNames: "Shreeraj Chittewan",
        runnerUpHouseAndReg: "Tons Tigers (25BAI10366)",
      },
      {
        id: "p1-10",
        category: "Cube Solving",
        event: "Cube Solving Girls",
        winnerNames: "Vaishnavi Jha",
        winnerHouseAndReg: "Harangi Jaguars (23MIP10125)",
        runnerUpNames: "Divyanshi Shrivastava",
        runnerUpHouseAndReg: "Orsang Leopards (24BAI10822)",
      },
      {
        id: "p1-11",
        category: "Carrom",
        event: "Carrom",
        winnerNames: "Arjun Mishra",
        winnerHouseAndReg: "Ken Cheetahs (25BCY10063)",
        runnerUpNames: "Priyansh Kumar",
        runnerUpHouseAndReg: "Ken Cheetahs (26BCE11086)",
      },
      {
        id: "p1-12",
        category: "FIFA",
        event: "FIFA",
        winnerNames: "Sankalp Sarthak",
        winnerHouseAndReg: "Ken Cheetahs (26BCE10974)",
        runnerUpNames: "Abhishek Tandan",
        runnerUpHouseAndReg: "Harangi Jaguars (25BHI10097)",
      },
      {
        id: "p1-13",
        category: "Free Fire",
        event: "Free Fire",
        winnerNames: "TEAM MAHAKAL",
        winnerHouseAndReg: "Kabini Lynx • 4 Players",
        runnerUpNames: "ADS SQUARE",
        runnerUpHouseAndReg: "Ken Cheetahs • 4 Players",
        winnerRoster: [
          "Prashant Taparia (25BCE11043)",
          "Anany Dubey (26BAI10492)",
          "Abhijeet Pathak (26MEI10044)",
          "Sunny Kr Yadav (25BCE11132)",
        ],
        runnerUpRoster: [
          "Ayushman Dwivedi (24BCY10055)",
          "Shorya Pratap Singh (24BCY10298)",
          "Dipanshu (24BAI10731)",
          "Saumya Bari (25MIM10064)",
        ],
      },
      {
        id: "p1-14",
        category: "BGMI",
        event: "BGMI",
        winnerNames: "TEAM BILLU",
        winnerHouseAndReg: "Orsang Leopards • 4 Players",
        runnerUpNames: "4STRONGMEN",
        runnerUpHouseAndReg: "Arkavati Lions • 4 Players",
        winnerRoster: [
          "Shreyansh Singh (24BSA10072)",
          "Pratham Singh (24BCG10084)",
          "Aditya Anand (24BAI10855)",
          "Manmeet Walmik Sonawane (24BAI10180)",
        ],
        runnerUpRoster: [
          "Naman (26BAI10792)",
          "Himanshu (26BAI10025)",
          "Rahul (25MIP10165)",
          "Harsh (26BAI10893)",
        ],
      },
      {
        id: "p1-15",
        category: "Valorant",
        event: "Valorant",
        winnerNames: "Team OpTic",
        winnerHouseAndReg: "Kabini Lynx • 5 Players",
        runnerUpNames: "Team Kaizen",
        runnerUpHouseAndReg: "Orsang Leopards • 5 Players",
        winnerRoster: [
          "Humaid Idris Khan (25BCE10959)",
          "Suyash Singh (25BCE10642)",
          "Tanmay Sharda (25BAI11394)",
          "Swapnil Basu (25BHI10098)",
          "Abhra Banerjee (25BCY10118)",
        ],
        runnerUpRoster: [
          "Manmeet Walmik Sonawane (24BAI10180)",
          "Sajal Saxena (24BOE10045)",
          "Pratham Singh (24BCG10084)",
          "Aryan Singh (24BAS10059)",
          "Varun Batta (25MEI10094)",
        ],
      },
      {
        id: "p1-16",
        category: "Gully Cricket",
        event: "Gully Cricket Boys",
        winnerNames: "HPL-4",
        winnerHouseAndReg: "Tons Tigers • 7 Players",
        runnerUpNames: "Pirates",
        runnerUpHouseAndReg: "Tons Tigers • 7 Players",
        winnerRoster: [
          "Piyush Kumar (23BCE10572)",
          "Achintya Raj (23BCE10440)",
          "Adarsh Mishra (23BCE10246)",
          "Arsh Baktoo (23BCE10430)",
          "Arnav Tripathi (23BAI10763)",
          "Anshul Patidar (23BAI10709)",
          "Aman Pal (23BSA10007)",
        ],
        runnerUpRoster: [
          "Shaan Agarwal (25BAI10436)",
          "Satyam Kumar (25BAI10428)",
          "Hardik (25BCE10576)",
          "Devesh Katneshwarkar (25BAI10381)",
          "Mayank Verma (25BAI10369)",
          "Anshuman Mudgal (25BAI10720)",
          "Aryan Tiwari (25BAI11127)",
        ],
      },
      {
        id: "p1-17",
        category: "Gully Cricket",
        event: "Gully Cricket Girls",
        winnerNames: "Orsang Leopards Squad",
        winnerHouseAndReg: "Orsang Leopards • 5 Players",
        runnerUpNames: "Harangi Jaguars Squad",
        runnerUpHouseAndReg: "Harangi Jaguars • 7 Players",
        winnerRoster: [
          "Reg 25BCE11037",
          "Singh Bhumija Lalitkumar (24BCE11200)",
          "Kavya Rajesh Jangawar (24BOE10010)",
          "Shreya Singh (26BCE11161)",
          "Raghavi Gupta (26BCE11218)",
        ],
        runnerUpRoster: [
          "Reg 25BAI11251",
          "Surya Munda (26BAI10663)",
          "Riya Maheshwari (26BAI11062)",
          "Monika Gujjar (26BAI10697)",
          "Raol Divyaba Pruthvirajsinh (26BAI10145)",
          "Amisha Patel (26BCE10105)",
          "Anushka Dubey (25BCE11387)",
        ],
      },
      {
        id: "p1-18",
        category: "Basketball",
        event: "Basketball Boys",
        winnerNames: "Kabini Lynx Squad",
        winnerHouseAndReg: "Kabini Lynx • 7 Players",
        runnerUpNames: "Shimsha Panthers Squad",
        runnerUpHouseAndReg: "Shimsha Panthers • 7 Players",
        winnerRoster: [
          "Reg 25MIM10243",
          "Shreyas Kumar (26BCE10531)",
          "Shiv Pratap Singh (24MEI10137)",
          "Aryan Gupta (25BAI11516)",
          "Vikas Kumar Singh (23BCY10306)",
          "Aditya (26BCE10193)",
          "Sanket Dubey (26MEI10077)",
        ],
        runnerUpRoster: [
          "Reg 26BCE11041",
          "Parth Malguri (25BCE10325)",
          "Pranay Singh (24BAI10856)",
          "Divyansh Kothari (23MIP10091)",
          "Hardik P Aradhya (26MIB10005)",
          "Hirdyansh Garg (24BCY10157)",
          "Vaibhav Tyagi (26BCE10325)",
        ],
      },
      {
        id: "p1-19",
        category: "Basketball",
        event: "Basketball Girls",
        winnerNames: "Shimsha Panthers Squad",
        winnerHouseAndReg: "Shimsha Panthers • 4 Players",
        runnerUpNames: "Harangi Jaguars Squad",
        runnerUpHouseAndReg: "Harangi Jaguars • 3 Players",
        winnerRoster: [
          "Reg 25BCE10703",
          "Srishti (25BAI10321)",
          "Aadya Sharma (25BCE11123)",
          "Anubha Sharma (25BCE11044)",
        ],
        runnerUpRoster: [
          "Reg 25BCE10048",
          "Varnika Banerjee (24BCY10084)",
          "Nishita (24BAS10373)",
        ],
      },
      {
        id: "p1-20",
        category: "Mini Soccer",
        event: "Mini Soccer Girls",
        winnerNames: "Harangi Jaguars Squad",
        winnerHouseAndReg: "Harangi Jaguars • 6 Players",
        runnerUpNames: "Arkavati Lions Squad",
        runnerUpHouseAndReg: "Arkavati Lions • 5 Players",
        winnerRoster: [
          "Reg 25BAI10681",
          "Riya Maheshwari (26BAI11062)",
          "Surya Munda (26BAI10663)",
          "Rehab Hussain (25BSA10162)",
          "Nidhi Bhati (26BAI10735)",
          "Deshna Jain (24BCY10158)",
        ],
        runnerUpRoster: [
          "Reg 24BEY10009",
          "Adrija Panja (25BCY10029)",
          "Sanvi Ghulhane (25BAI11547)",
          "Nandini Basu (25BEC10042)",
          "Doorva Malik (26BHI10012)",
        ],
      },
      {
        id: "p1-21",
        category: "Mini Soccer",
        event: "Mini Soccer Boys",
        winnerNames: "Team Rocket",
        winnerHouseAndReg: "Tons Tigers • 6 Players",
        runnerUpNames: "Shadow Crest",
        runnerUpHouseAndReg: "Tons Tigers • 6 Players",
        winnerRoster: [
          "Samarath Verma (24BEC10034)",
          "Makarand Rajeev Buddhe (24BAC10053)",
          "Shivansh Tewari (24BAI10112)",
          "Meet Prashant Vichare (24BCY10406)",
          "Manan Mukhopadhyay (24BAI10158)",
          "Siddharth Mahapatra (24BME10016)",
        ],
        runnerUpRoster: [
          "Vikalp Joshi (23BAI10316)",
          "Arsh Baktoo (23BCE10430)",
          "Nidhish Jakhar (24BEC10107)",
          "Kumar Hariom (24BAI10615)",
          "Joyjeet (24BCE10622)",
          "Kamal Laxman Balwani (23BAI10635)",
        ],
      },
    ] as PhaseResult[],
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
    bannerImage:
      "https://images.unsplash.com/photo-1518604666860-9ed391f76460?auto=format&fit=crop&w=1800&q=85",
    bannerImageAlt:
      "Athlete preparing under stadium lights for HPL registration banner",
    stats: [
      { value: "14", label: "Days Left [Placeholder]" },
      { value: "07", label: "Houses" },
      { value: "10+", label: "Sports & Esports" },
    ],
  },

  gallery: {
    title: "HPL GALLERY",
    subtitle:
      "Moments from the turf, courts, and esports arena. Click any frame to inspect full screen. [Stock placeholders — swap with /assets]",
    photos: [
      {
        id: "gal-1",
        src: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=1000&q=80",
        alt: "Football match under bright floodlights",
        caption: "Floodlit Football Derby [Placeholder Caption]",
        sport: "Football",
        tall: true,
      },
      {
        id: "gal-2",
        src: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1000&q=80",
        alt: "Packed sports stadium atmosphere",
        caption: "Opening Night Crowd [Placeholder Caption]",
        sport: "Opening Ceremony",
      },
      {
        id: "gal-3",
        src: "https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=1000&q=80",
        alt: "Basketball game action on court",
        caption: "Basketball Semi-Finals [Placeholder Caption]",
        sport: "Basketball",
      },
      {
        id: "gal-4",
        src: "https://images.unsplash.com/photo-1593766827228-8737b4534aa6?auto=format&fit=crop&w=1000&q=80",
        alt: "Cricket batsman playing a drive",
        caption: "Phase 1 Cricket Thriller [Placeholder Caption]",
        sport: "Cricket",
        tall: true,
      },
      {
        id: "gal-5",
        src: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1000&q=80",
        alt: "Competitive gaming tournament setup",
        caption: "Esports LAN Finals [Placeholder Caption]",
        sport: "Esports",
      },
      {
        id: "gal-6",
        src: "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=1000&q=80",
        alt: "Relay track athletes racing",
        caption: "Track & Field Finals [Placeholder Caption]",
        sport: "Athletics",
      },
    ] as GalleryPhoto[],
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
        photo: "/images/leaders/dr-g-viswanathan.jpg",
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
        photo: "/images/leaders/dr-sankar-viswanathan.jpg",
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
        photo: "/images/leaders/ms-kadhambari-viswanathan.jpg",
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
        photo: "/images/leaders/prof-satish-kumar-modh.jpg",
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
        photo: "/images/leaders/prof-t-b-sridharan.jpg",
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
        photo: "/images/leaders/dr-gyaan-prakash.jpg",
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
        photo: "/images/leaders/dr-prabakar-s.jpg",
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
        photo: "/images/leaders/dr-jastin-samuel-r.jpg",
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
        photo: "/images/leaders/dr-neha-choubey.jpg",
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
        photo: "/images/leaders/dr-poonkuntran-s.jpg",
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
        photo: "/images/leaders/dr-anant-kant-shukla.jpg",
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
        photo: "/images/leaders/dr-abhishek-israel.jpg",
      },
    ] as LeaderMember[],
  },

  team: {
    title: "OUR TEAM",
    subtitle:
      "The student organizers, leads, and coordinators powering Hostel Premier League at VIT Bhopal. [Placeholder roster — swap from content.md]",
    members: [
      {
        id: "tm-1",
        name: "[Convener Name]",
        role: "League Convener • [Placeholder]",
        photo:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80",
        alt: "Portrait of HPL League Convener placeholder",
      },
      {
        id: "tm-2",
        name: "[Tech Lead Name]",
        role: "Tech & Web Lead • [Placeholder]",
        photo:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=80",
        alt: "Portrait of HPL Tech Lead placeholder",
      },
      {
        id: "tm-3",
        name: "[Sports Head Name]",
        role: "Sports Operations • [Placeholder]",
        photo:
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=80",
        alt: "Portrait of HPL Sports Operations Lead placeholder",
      },
      {
        id: "tm-4",
        name: "[Media Lead Name]",
        role: "Media & Broadcast • [Placeholder]",
        photo:
          "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=80",
        alt: "Portrait of HPL Media Lead placeholder",
      },
    ] as TeamMember[],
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
        logo: "/images/sponsors/dominos.png",
        alt: "Domino's Pizza official sponsor logo",
      },
      {
        id: "sp-belgian-waffle",
        name: "The Belgian Waffle Co.",
        logo: "/images/sponsors/belgian-waffle.png",
        alt: "The Belgian Waffle Co. official sponsor logo",
      },
      {
        id: "sp-baskin-robbins",
        name: "Baskin Robbins",
        logo: "/images/sponsors/baskin-robbins.png",
        alt: "Baskin Robbins official sponsor logo",
      },
      {
        id: "sp-sanjay-juice",
        name: "Sanjay Juice Centre",
        logo: "/images/sponsors/sanjay-juice.png",
        alt: "Sanjay Juice Centre (SKC Fruit Company) official sponsor logo",
      },
    ],
  },
};
