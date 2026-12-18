export interface SpotlightTeamRecord {
  reg_no: string;
  isCoreLead: boolean;
  lead_reg_no: string | null;
  displayOrder: number;
  name: string;
  role: string;
  wing: string;
  wings: string[];
  photo?: string;
  email?: string;
  phone?: string;
  quote?: string;
  tagline?: string;
  hostel?: string;
  batch?: string;
  socials?: {
    instagram?: string;
    twitter?: string;
  };
}

export const coreLeadsData: SpotlightTeamRecord[] = [
  {
    reg_no: "",
    isCoreLead: true,
    lead_reg_no: null,
    displayOrder: 1,
    name: "Abishek Israel",
    role: "FR Sports",
    wing: "Hostel Administrative",
    wings: ["Hostel Administrative"],
    photo: "/assets/team/FR Sports.webp",
  },
  {
    reg_no: "25BCE11162",
    isCoreLead: true,
    lead_reg_no: null,
    displayOrder: 2,
    name: "Divyansh",
    role: "Hostel Strategic Lead",
    tagline: "Steering hostel house strategy.",
    wing: "Hostel Strategic",
    wings: ["Hostel Strategic"],
    photo: "/assets/team/Divyansh.webp",
    email: "divyansh.25bce11162@vitbhopal.ac.in",
    phone: "9341292949",
    socials: {
      instagram: "https://www.instagram.com/divyansh_sin305?dmpr=aTd0MTN1a2ludzRt",
    },
  },
  {
    reg_no: "24BCE10392",
    isCoreLead: true,
    lead_reg_no: null,
    displayOrder: 3,
    name: "Eshaani Sharma",
    role: "Technical Team Lead",
    tagline: "Powering HPL tech and platform.",
    wing: "Technical",
    wings: ["Technical"],
    photo: "/assets/team/Eshaani Sharma.webp",
    email: "eshaani.24bce10392@vitbhopal.ac.in",
    phone: "9845917154",
    socials: {
      instagram: "https://www.instagram.com/eshaani._sharma._?gwpx=MWo1czMxZW1zeGJkcQ==",
    },
  },
  {
    reg_no: "24BCG10027",
    isCoreLead: true,
    lead_reg_no: null,
    displayOrder: 4,
    name: "Aayush Raj",
    role: "Technical Team Lead",
    tagline: "Running live scoring & streams.",
    wing: "Technical",
    wings: ["Live Scoring", "Live Streaming"],
    photo: "/assets/team/Aayush Raj.webp",
    email: "aayush.24bcg10027@vitbhopal.ac.in",
    phone: "9097211010",
    socials: {
      instagram:
        "https://www.instagram.com/aayush.raj22?avpt=MWxmdmY4cTZnM3NqeQ%3D%3D&utm_source=qr",
    },
  },
  {
    reg_no: "25BAI11493",
    isCoreLead: true,
    lead_reg_no: null,
    displayOrder: 5,
    name: "Pragalbha Padhy",
    role: "Design Team Lead",
    tagline: "Crafting league design identity.",
    wing: "Design",
    wings: ["Design"],
    photo: "/assets/team/Pragalbha Padhy.webp",
    email: "pragalbha.25bai11493@vitbhopal.ac.in",
    phone: "9938972584",
  },
  {
    reg_no: "25BCE10545",
    isCoreLead: true,
    lead_reg_no: null,
    displayOrder: 6,
    name: "Rishabh Kapoor",
    role: "Volunteer Team Lead",
    tagline: "Leading matchday volunteer ops.",
    wing: "Volunteer",
    wings: ["Volunteer"],
    photo: "/assets/team/Rishabh Kapoor.webp",
    email: "rishabh.25bce10545@vitbhopal.ac.in",
    phone: "7058156401",
  },
  {
    reg_no: "24BAI10510",
    isCoreLead: true,
    lead_reg_no: null,
    displayOrder: 7,
    name: "Manvi",
    role: "Coordinator Team Lead",
    tagline: "Managing event flow & fixtures.",
    wing: "Coordinator",
    wings: ["Coordinator"],
    photo: "/assets/team/Manvi.webp",
    email: "manvi.24bai10510@vitbhopal.ac.in",
    phone: "7988072837",
  },
  {
    reg_no: "24MIM10207",
    isCoreLead: true,
    lead_reg_no: null,
    displayOrder: 8,
    name: "Upendra Gupta",
    role: "Coordinator Team Lead",
    tagline: "Coordinating venues & logistics.",
    wing: "Coordinator",
    wings: ["Coordinator"],
    photo: "/assets/team/Upendra Gupta.webp",
    email: "upendra.24mim10207@vitbhopal.ac.in",
    phone: "6267743046",
  },
  {
    reg_no: "26BCE10434",
    isCoreLead: true,
    lead_reg_no: null,
    displayOrder: 9,
    name: "Rohan Tripathy",
    role: "Social Media Team Lead",
    tagline: "Driving HPL social & buzz.",
    wing: "Social Media Team",
    wings: ["Social Media Team"],
    photo: "/assets/team/Rohan Tripathy.webp",
    email: "rohan.26bce10434@vitbhopal.ac.in",
    phone: "8260696176",
  },
  {
    reg_no: "24BEY10163",
    isCoreLead: true,
    lead_reg_no: null,
    displayOrder: 10,
    name: "Abhay Singh",
    role: "Media Team Lead",
    tagline: "Capturing matchday highlights.",
    wing: "Media",
    wings: ["Media"],
    photo: "/assets/team/Abhay Singh.webp",
    email: "abhay.24bey10163@vitbhopal.ac.in",
    phone: "8279628563",
  },
];
