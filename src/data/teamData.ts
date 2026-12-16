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

export const spotlightTeamData: SpotlightTeamRecord[] = [
  {
    "reg_no": "",
    "isCoreLead": true,
    "lead_reg_no": null,
    "displayOrder": 1,
    "name": "Abishek Israel",
    "role": "FR Sports",
    "wing": "Hostel Administrative",
    "wings": [
      "Hostel Administrative"
    ],
    "photo": "/assets/team/FR Sports.jpg"
  },
  {
    "reg_no": "25BCE11162",
    "isCoreLead": true,
    "lead_reg_no": null,
    "displayOrder": 2,
    "name": "Divyansh",
    "role": "Hostel Strategic Lead",
    "tagline": "Steering hostel house strategy.",
    "wing": "Hostel Strategic",
    "wings": [
      "Hostel Strategic"
    ],
    "photo": "/assets/team/Divyansh.jpg",
    "email": "divyansh.25bce11162@vitbhopal.ac.in",
    "phone": "9341292949",
    "socials": {
      "instagram": "https://www.instagram.com/divyansh_sin305?dmpr=aTd0MTN1a2ludzRt"
    }
  },
  {
    "reg_no": "24BCE10392",
    "isCoreLead": true,
    "lead_reg_no": null,
    "displayOrder": 3,
    "name": "Eshaani Sharma",
    "role": "Technical Team Lead",
    "tagline": "Powering HPL tech and platform.",
    "wing": "Technical",
    "wings": [
      "Technical"
    ],
    "photo": "/assets/team/Eshaani Sharma.png",
    "email": "eshaani.24bce10392@vitbhopal.ac.in",
    "phone": "9845917154",
    "socials": {
      "instagram": "https://www.instagram.com/eshaani._sharma._?gwpx=MWo1czMxZW1zeGJkcQ=="
    }
  },
  {
    "reg_no": "24BCG10027",
    "isCoreLead": true,
    "lead_reg_no": null,
    "displayOrder": 4,
    "name": "Aayush Raj",
    "role": "Technical Team Lead",
    "tagline": "Running live scoring & streams.",
    "wing": "Technical",
    "wings": [
      "Live Scoring",
      "Live Streaming"
    ],
    "photo": "/assets/team/Aayush Raj.jpg",
    "email": "aayush.24bcg10027@vitbhopal.ac.in",
    "phone": "9097211010",
    "socials": {
      "instagram": "https://www.instagram.com/aayush.raj22?avpt=MWxmdmY4cTZnM3NqeQ%3D%3D&utm_source=qr"
    }
  },
  {
    "reg_no": "25BAI11493",
    "isCoreLead": true,
    "lead_reg_no": null,
    "displayOrder": 5,
    "name": "Pragalbha Padhy",
    "role": "Design Team Lead",
    "tagline": "Crafting league design identity.",
    "wing": "Design",
    "wings": [
      "Design"
    ],
    "photo": "/assets/team/Pragalbha Padhy.jpg",
    "email": "pragalbha.25bai11493@vitbhopal.ac.in",
    "phone": "9938972584"
  },
  {
    "reg_no": "25BCE10545",
    "isCoreLead": true,
    "lead_reg_no": null,
    "displayOrder": 6,
    "name": "Rishabh Kapoor",
    "role": "Volunteer Team Lead",
    "tagline": "Leading matchday volunteer ops.",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "photo": "/assets/team/Rishabh Kapoor.jpg",
    "email": "rishabh.25bce10545@vitbhopal.ac.in",
    "phone": "7058156401"
  },
  {
    "reg_no": "24BAI10510",
    "isCoreLead": true,
    "lead_reg_no": null,
    "displayOrder": 7,
    "name": "Manvi",
    "role": "Coordinator Team Lead",
    "tagline": "Managing event flow & fixtures.",
    "wing": "Coordinator",
    "wings": [
      "Coordinator"
    ],
    "photo": "/assets/team/Manvi.jpg",
    "email": "manvi.24bai10510@vitbhopal.ac.in",
    "phone": "7988072837"
  },
  {
    "reg_no": "24MIM10207",
    "isCoreLead": true,
    "lead_reg_no": null,
    "displayOrder": 8,
    "name": "Upendra Gupta",
    "role": "Coordinator Team Lead",
    "tagline": "Coordinating venues & logistics.",
    "wing": "Coordinator",
    "wings": [
      "Coordinator"
    ],
    "photo": "/assets/team/Upendra Gupta.jpg",
    "email": "upendra.24mim10207@vitbhopal.ac.in",
    "phone": "6267743046"
  },
  {
    "reg_no": "26BCE10434",
    "isCoreLead": true,
    "lead_reg_no": null,
    "displayOrder": 9,
    "name": "Rohan Tripathy",
    "role": "Social Media Team Lead",
    "tagline": "Driving HPL social & buzz.",
    "wing": "Social Media Team",
    "wings": [
      "Social Media Team"
    ],
    "photo": "/assets/team/Rohan Tripathy.jpg",
    "email": "rohan.26bce10434@vitbhopal.ac.in",
    "phone": "8260696176"
  },
  {
    "reg_no": "24BEY10163",
    "isCoreLead": true,
    "lead_reg_no": null,
    "displayOrder": 10,
    "name": "Abhay Singh",
    "role": "Media Team Lead",
    "tagline": "Capturing matchday highlights.",
    "wing": "Media",
    "wings": [
      "Media"
    ],
    "photo": "/assets/team/Abhay Singh.png",
    "email": "abhay.24bey10163@vitbhopal.ac.in",
    "phone": "8279628563"
  },
  {
    "reg_no": "24BCG10027",
    "isCoreLead": false,
    "lead_reg_no": "24BCE10392",
    "displayOrder": 101,
    "name": "Aayush Raj",
    "role": "Member",
    "wing": "Technical",
    "wings": [
      "Technical"
    ],
    "email": "aayush.24bcg10027@vitbhopal.ac.in",
    "phone": "9097211010"
  },
  {
    "reg_no": "24BAI10848",
    "isCoreLead": false,
    "lead_reg_no": "24BCE10392",
    "displayOrder": 102,
    "name": "Virat Nigam",
    "role": "Member",
    "wing": "Technical",
    "wings": [
      "Technical"
    ],
    "email": "virat.24bai10848@vitbhopal.ac.in"
  },
  {
    "reg_no": "24BOE10055",
    "isCoreLead": false,
    "lead_reg_no": "24BCE10392",
    "displayOrder": 103,
    "name": "Utkarsh Mathur",
    "role": "Member",
    "wing": "Technical",
    "wings": [
      "Technical"
    ],
    "email": "utkarsh.24boe10055@vitbhopal.ac.in"
  },
  {
    "reg_no": "24BCG10080",
    "isCoreLead": false,
    "lead_reg_no": "24BCE10392",
    "displayOrder": 104,
    "name": "Abhilash Shah",
    "role": "Member",
    "wing": "Technical",
    "wings": [
      "Technical"
    ],
    "email": "abhilash.24bcg10080@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAI10436",
    "isCoreLead": false,
    "lead_reg_no": "24BCE10392",
    "displayOrder": 105,
    "name": "Shaan Agarwal",
    "role": "Member",
    "wing": "Technical",
    "wings": [
      "Technical"
    ],
    "email": "shaan.25bai10436@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAI10608",
    "isCoreLead": false,
    "lead_reg_no": "24BCE10392",
    "displayOrder": 106,
    "name": "Hemanshu M",
    "role": "Member",
    "wing": "Technical",
    "wings": [
      "Technical"
    ],
    "email": "hemanshu.25bai10608@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BSA10112",
    "isCoreLead": false,
    "lead_reg_no": "24BCE10392",
    "displayOrder": 107,
    "name": "Shreya Patel",
    "role": "Member",
    "wing": "Technical",
    "wings": [
      "Technical"
    ],
    "email": "shreya.25bsa10112@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAI10965",
    "isCoreLead": false,
    "lead_reg_no": "24BCE10392",
    "displayOrder": 108,
    "name": "Shivang Kaushal",
    "role": "Member",
    "wing": "Technical",
    "wings": [
      "Technical"
    ],
    "email": "shivang.25bai10965@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAI11514",
    "isCoreLead": false,
    "lead_reg_no": "24BCE10392",
    "displayOrder": 109,
    "name": "Aniket Sahu",
    "role": "Member",
    "wing": "Technical",
    "wings": [
      "Technical"
    ],
    "email": "aniket.25bai11514@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BCY10268",
    "isCoreLead": false,
    "lead_reg_no": "24BCE10392",
    "displayOrder": 110,
    "name": "Jaiyansh Dhaulakhandi",
    "role": "Member",
    "wing": "Technical",
    "wings": [
      "Technical"
    ],
    "email": "jaiyansh.25bcy10268@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAI11028",
    "isCoreLead": false,
    "lead_reg_no": "24BCE10392",
    "displayOrder": 111,
    "name": "Ankit Nag",
    "role": "Member",
    "wing": "Technical",
    "wings": [
      "Technical"
    ],
    "email": "ankit.25bai11028@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAI10986",
    "isCoreLead": false,
    "lead_reg_no": "24BCE10392",
    "displayOrder": 112,
    "name": "Chinmay Mohapatra",
    "role": "Member",
    "wing": "Technical",
    "wings": [
      "Technical"
    ],
    "email": "chinmay.25bai10986@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BCE10357",
    "isCoreLead": false,
    "lead_reg_no": "24BCE10392",
    "displayOrder": 113,
    "name": "Aditya Rajput",
    "role": "Member",
    "wing": "Technical",
    "wings": [
      "Technical"
    ],
    "email": "aditya.25bce10357@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAI11622",
    "isCoreLead": false,
    "lead_reg_no": "24BCE10392",
    "displayOrder": 114,
    "name": "Sandeep Ganesh",
    "role": "Member",
    "wing": "Technical",
    "wings": [
      "Technical"
    ],
    "email": "sandeep.25bai11622@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BCY10179",
    "isCoreLead": false,
    "lead_reg_no": "24BCE10392",
    "displayOrder": 115,
    "name": "Ashutosh Pratap Singh",
    "role": "Member",
    "wing": "Technical",
    "wings": [
      "Technical"
    ],
    "email": "ashutosh.25bcy10179@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BCY10055",
    "isCoreLead": false,
    "lead_reg_no": "24BCE10392",
    "displayOrder": 116,
    "name": "Kovvuri Sri Surya Vignesh Reddy",
    "role": "Member",
    "wing": "Technical",
    "wings": [
      "Technical"
    ],
    "email": "kovvuri.26bcy10055@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BMR10002",
    "isCoreLead": false,
    "lead_reg_no": "24BCE10392",
    "displayOrder": 117,
    "name": "Astitva Anand Srivastava",
    "role": "Member",
    "wing": "Technical",
    "wings": [
      "Technical"
    ],
    "email": "astitva.25bmr10002@vitbhopal.ac.in"
  },
  {
    "reg_no": "25MIM10100",
    "isCoreLead": false,
    "lead_reg_no": "24BCE10392",
    "displayOrder": 118,
    "name": "Kumar Harshvardhan",
    "role": "Member",
    "wing": "Technical",
    "wings": [
      "Technical"
    ],
    "email": "kumar.25mim10100@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BSA10029",
    "isCoreLead": false,
    "lead_reg_no": "24BCE10392",
    "displayOrder": 119,
    "name": "Himanshu Saurabh",
    "role": "Member",
    "wing": "Technical",
    "wings": [
      "Technical"
    ],
    "email": "himanshu.25bsa10029@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BCE10051",
    "isCoreLead": false,
    "lead_reg_no": "24BCE10392",
    "displayOrder": 120,
    "name": "Yash Sahu",
    "role": "Member",
    "wing": "Technical",
    "wings": [
      "Technical"
    ],
    "email": "yash.25bce10051@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BCE10086",
    "isCoreLead": false,
    "lead_reg_no": "24BCE10392",
    "displayOrder": 121,
    "name": "Rudraksh Agrawal",
    "role": "Member",
    "wing": "Technical",
    "wings": [
      "Technical"
    ],
    "email": "rudraksh.25bce10086@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAI10401",
    "isCoreLead": false,
    "lead_reg_no": "25BAI11493",
    "displayOrder": 122,
    "name": "Harsh Vardhan Rai",
    "role": "Member",
    "wing": "Design",
    "wings": [
      "Design"
    ],
    "email": "harsh.25bai10401@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAI10863",
    "isCoreLead": false,
    "lead_reg_no": "25BAI11493",
    "displayOrder": 123,
    "name": "Purva Nadiyana",
    "role": "Member",
    "wing": "Design",
    "wings": [
      "Design"
    ],
    "email": "purva.25bai10863@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAI11343",
    "isCoreLead": false,
    "lead_reg_no": "25BAI11493",
    "displayOrder": 124,
    "name": "Apoorav Raina",
    "role": "Member",
    "wing": "Design",
    "wings": [
      "Design"
    ],
    "email": "apoorav.25bai11343@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BCE10836",
    "isCoreLead": false,
    "lead_reg_no": "25BAI11493",
    "displayOrder": 125,
    "name": "Lakshya Chand Rajwar",
    "role": "Member",
    "wing": "Design",
    "wings": [
      "Design"
    ],
    "email": "lakshya.26bce10836@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAI11261",
    "isCoreLead": false,
    "lead_reg_no": "25BAI11493",
    "displayOrder": 126,
    "name": "Dhurv Gupta",
    "role": "Member",
    "wing": "Design",
    "wings": [
      "Design"
    ],
    "email": "dhurv.25bai11261@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BCE10233",
    "isCoreLead": false,
    "lead_reg_no": "25BAI11493",
    "displayOrder": 127,
    "name": "Divyanshu Kumar",
    "role": "Member",
    "wing": "Design",
    "wings": [
      "Design"
    ],
    "email": "divyanshu.25bce10233@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAS10062",
    "isCoreLead": false,
    "lead_reg_no": "25BAI11493",
    "displayOrder": 128,
    "name": "Anubhab Saha",
    "role": "Member",
    "wing": "Design",
    "wings": [
      "Design"
    ],
    "email": "anubhab.25bas10062@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BCE11372",
    "isCoreLead": false,
    "lead_reg_no": "25BAI11493",
    "displayOrder": 129,
    "name": "Aanya Tandon",
    "role": "Member",
    "wing": "Design",
    "wings": [
      "Design"
    ],
    "email": "aanya.25bce11372@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAI11286",
    "isCoreLead": false,
    "lead_reg_no": "25BAI11493",
    "displayOrder": 130,
    "name": "Sharayu Sunil",
    "role": "Member",
    "wing": "Design",
    "wings": [
      "Design"
    ],
    "email": "sharayu.25bai11286@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BSA10068",
    "isCoreLead": false,
    "lead_reg_no": "25BAI11493",
    "displayOrder": 131,
    "name": "Ashesh Nath Yadav",
    "role": "Member",
    "wing": "Design",
    "wings": [
      "Design"
    ],
    "email": "ashesh.25bsa10068@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BCE11025",
    "isCoreLead": false,
    "lead_reg_no": "25BAI11493",
    "displayOrder": 132,
    "name": "Aditee Singh",
    "role": "Member",
    "wing": "Design",
    "wings": [
      "Design"
    ],
    "email": "aditee.25bce11025@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BCE10498",
    "isCoreLead": false,
    "lead_reg_no": "25BAI11493",
    "displayOrder": 133,
    "name": "Subom Paul",
    "role": "Member",
    "wing": "Design",
    "wings": [
      "Design"
    ],
    "email": "subom.26bce10498@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BOE10095",
    "isCoreLead": false,
    "lead_reg_no": "25BAI11493",
    "displayOrder": 134,
    "name": "Sri Charan C J",
    "role": "Member",
    "wing": "Design",
    "wings": [
      "Design"
    ],
    "email": "sri.25boe10095@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAS10065",
    "isCoreLead": false,
    "lead_reg_no": "25BAI11493",
    "displayOrder": 135,
    "name": "Banka Srihitha Reddy",
    "role": "Member",
    "wing": "Design",
    "wings": [
      "Design"
    ]
  },
  {
    "reg_no": "24BCE10378",
    "isCoreLead": false,
    "lead_reg_no": "25BAI11493",
    "displayOrder": 136,
    "name": "Bhosale Veerashree",
    "role": "Member",
    "wing": "Design",
    "wings": [
      "Design"
    ]
  },
  {
    "reg_no": "25BAI11593",
    "isCoreLead": false,
    "lead_reg_no": "25BAI11493",
    "displayOrder": 137,
    "name": "Anushka Tandon",
    "role": "Member",
    "wing": "Design",
    "wings": [
      "Design"
    ],
    "email": "anushka.25bai11593@vitbhopal.ac.in"
  },
  {
    "reg_no": "25MIP10156",
    "isCoreLead": false,
    "lead_reg_no": null,
    "displayOrder": 138,
    "name": "Devyani H. Bidve",
    "role": "Member",
    "wing": "Sponsorship",
    "wings": [
      "Sponsorship"
    ],
    "email": "devyani.25mip10156@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BCE10768",
    "isCoreLead": false,
    "lead_reg_no": null,
    "displayOrder": 139,
    "name": "Lakshya Agarwal",
    "role": "Member",
    "wing": "Sponsorship",
    "wings": [
      "Sponsorship"
    ],
    "email": "lakshya.25bce10768@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BHI10131",
    "isCoreLead": false,
    "lead_reg_no": null,
    "displayOrder": 140,
    "name": "Nafisa",
    "role": "Member",
    "wing": "Sponsorship",
    "wings": [
      "Sponsorship"
    ],
    "email": "nafisa.25bhi10131@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BHI10002",
    "isCoreLead": false,
    "lead_reg_no": null,
    "displayOrder": 141,
    "name": "Archit Jain",
    "role": "Member",
    "wing": "Sponsorship",
    "wings": [
      "Sponsorship"
    ],
    "email": "archit.26bhi10002@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAI11550",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 142,
    "name": "Pranshu Mittal",
    "role": "Member",
    "wing": "Sponsorship",
    "wings": [
      "Sponsorship",
      "Live Scoring"
    ],
    "email": "pranshu.25bai11550@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAI10692",
    "isCoreLead": false,
    "lead_reg_no": null,
    "displayOrder": 143,
    "name": "Biswarup Das",
    "role": "Member",
    "wing": "Sponsorship",
    "wings": [
      "Sponsorship"
    ],
    "email": "biswarup.25bai10692@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BEC10045",
    "isCoreLead": false,
    "lead_reg_no": null,
    "displayOrder": 144,
    "name": "Jensi Patel",
    "role": "Member",
    "wing": "Sponsorship",
    "wings": [
      "Sponsorship"
    ],
    "email": "jensi.25bec10045@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAI11569",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 145,
    "name": "Akshat Mishra",
    "role": "Member",
    "wing": "Live Streaming",
    "wings": [
      "Live Streaming"
    ],
    "email": "akshat.25bai11569@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BCE11320",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 146,
    "name": "Atharv Singh Raghuvanshi",
    "role": "Member",
    "wing": "Live Streaming",
    "wings": [
      "Live Streaming"
    ],
    "email": "atharv.25bce11320@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BCY10118",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 147,
    "name": "Abhra Banerjee",
    "role": "Member",
    "wing": "Live Streaming",
    "wings": [
      "Live Streaming"
    ],
    "email": "abhra.25bcy10118@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAI10587",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 148,
    "name": "Panchami Chakraborty",
    "role": "Member",
    "wing": "Live Streaming",
    "wings": [
      "Live Streaming"
    ],
    "email": "panchami.25bai10587@vitbhopal.ac.in"
  },
  {
    "reg_no": "25MIP10165",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 149,
    "name": "Rahul Yadav",
    "role": "Member",
    "wing": "Live Streaming",
    "wings": [
      "Live Streaming"
    ],
    "email": "rahul.25mip10165@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BCE11380",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 150,
    "name": "Om Dhanesh Sankhe",
    "role": "Member",
    "wing": "Live Streaming",
    "wings": [
      "Live Streaming"
    ],
    "email": "om.25bce11380@vitbhopal.ac.in"
  },
  {
    "reg_no": "25MEI10094",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 151,
    "name": "Varun Batta",
    "role": "Member",
    "wing": "Live Streaming",
    "wings": [
      "Live Streaming"
    ],
    "email": "varun.25mei10094@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BAI10893",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 152,
    "name": "Harsh Dhakad",
    "role": "Member",
    "wing": "Live Streaming",
    "wings": [
      "Live Streaming"
    ],
    "email": "harsh.26bai10893@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BCE11378",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 153,
    "name": "Gaurav Singh",
    "role": "Member",
    "wing": "Live Streaming",
    "wings": [
      "Live Streaming"
    ],
    "email": "gaurav.26bce11378@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAI10198",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 154,
    "name": "Aman Mukeshkumar Bisen",
    "role": "Member",
    "wing": "Live Streaming",
    "wings": [
      "Live Streaming"
    ],
    "email": "aman.25bai10198@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BCY10081",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 155,
    "name": "Nihar Samanta",
    "role": "Member",
    "wing": "Live Streaming",
    "wings": [
      "Live Streaming"
    ],
    "email": "nihar.25bcy10081@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAI10967",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 156,
    "name": "Aditya Pratap Singh",
    "role": "Member",
    "wing": "Live Streaming",
    "wings": [
      "Live Streaming"
    ],
    "email": "aditya.25bai10967@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BEC10113",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 157,
    "name": "Gyanendra Ray",
    "role": "Member",
    "wing": "Live Streaming",
    "wings": [
      "Live Streaming"
    ],
    "email": "gyanendra.25bec10113@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAI10243",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 158,
    "name": "Tanya Bajpai",
    "role": "Member",
    "wing": "Live Streaming",
    "wings": [
      "Live Streaming"
    ],
    "email": "tanya.25bai10243@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BCY10125",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 159,
    "name": "K R Jithesh",
    "role": "Member",
    "wing": "Live Scoring",
    "wings": [
      "Live Scoring"
    ],
    "email": "k.25bcy10125@vitbhopal.ac.in"
  },
  {
    "reg_no": "26MIB10086",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 160,
    "name": "Anany R Srivastava",
    "role": "Member",
    "wing": "Live Scoring",
    "wings": [
      "Live Scoring"
    ],
    "email": "anany.26mib10086@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BCE11123",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 161,
    "name": "Aadya Sharma",
    "role": "Member",
    "wing": "Live Scoring",
    "wings": [
      "Live Scoring"
    ],
    "email": "aadya.25bce11123@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BCE10565",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 162,
    "name": "Aniket Tiwary",
    "role": "Member",
    "wing": "Live Scoring",
    "wings": [
      "Live Scoring"
    ],
    "email": "aniket.26bce10565@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAI10354",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 163,
    "name": "Anmol Panjwani",
    "role": "Member",
    "wing": "Live Scoring",
    "wings": [
      "Live Scoring"
    ],
    "email": "anmol.25bai10354@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BAI10340",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 164,
    "name": "Atharv Das",
    "role": "Member",
    "wing": "Live Scoring",
    "wings": [
      "Live Scoring"
    ],
    "email": "atharv.26bai10340@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAI10468",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 165,
    "name": "Bhupendra Singh",
    "role": "Member",
    "wing": "Live Scoring",
    "wings": [
      "Live Scoring"
    ],
    "email": "bhupendra.25bai10468@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BEC10003",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 166,
    "name": "Hitarth Vasudeva",
    "role": "Member",
    "wing": "Live Scoring",
    "wings": [
      "Live Scoring"
    ],
    "email": "hitarth.25bec10003@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BCE10523",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 167,
    "name": "Prakhar Paliwal",
    "role": "Member",
    "wing": "Live Scoring",
    "wings": [
      "Live Scoring"
    ],
    "email": "prakhar.25bce10523@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAI11224",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 168,
    "name": "Sharique Ansari",
    "role": "Member",
    "wing": "Live Scoring",
    "wings": [
      "Live Scoring"
    ],
    "email": "sharique.25bai11224@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAI10661",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 169,
    "name": "Anami Yadav",
    "role": "Member",
    "wing": "Live Scoring",
    "wings": [
      "Live Scoring"
    ],
    "email": "anami.25bai10661@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BCE10531",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 170,
    "name": "Aaron Steve R",
    "role": "Member",
    "wing": "Live Scoring",
    "wings": [
      "Live Scoring"
    ],
    "email": "aaron.25bce10531@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BCE10249",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 171,
    "name": "Abhay Pal",
    "role": "Member",
    "wing": "Live Scoring",
    "wings": [
      "Live Scoring"
    ],
    "email": "abhay.26bce10249@vitbhopal.ac.in"
  },
  {
    "reg_no": "25MEI10020",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 172,
    "name": "Ganesh S",
    "role": "Member",
    "wing": "Live Scoring",
    "wings": [
      "Live Scoring"
    ],
    "email": "ganesh.25mei10020@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BEC10043",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 173,
    "name": "Yogyaa Mishra",
    "role": "Member",
    "wing": "Live Scoring",
    "wings": [
      "Live Scoring"
    ],
    "email": "yogyaa.25bec10043@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAI10438",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 174,
    "name": "Uday Chauhan",
    "role": "Member",
    "wing": "Live Scoring",
    "wings": [
      "Live Scoring"
    ],
    "email": "uday.25bai10438@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAI11294",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 175,
    "name": "Ayush Agarwal",
    "role": "Member",
    "wing": "Live Scoring",
    "wings": [
      "Live Scoring"
    ],
    "email": "ayush.25bai11294@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BCE10338",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 176,
    "name": "Divyansh Verma",
    "role": "Member",
    "wing": "Live Scoring",
    "wings": [
      "Live Scoring"
    ],
    "email": "divyansh.25bce10338@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAI10720",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 177,
    "name": "Anshuman Mudgal",
    "role": "Member",
    "wing": "Live Scoring",
    "wings": [
      "Live Scoring"
    ],
    "email": "anshuman.25bai10720@vitbhopal.ac.in"
  },
  {
    "reg_no": "24BEY10011",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 178,
    "name": "Anzal",
    "role": "Member",
    "wing": "Live Scoring",
    "wings": [
      "Live Scoring"
    ],
    "email": "anzal.24bey10011@vitbhopal.ac.in"
  },
  {
    "reg_no": "24BHI10016",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 179,
    "name": "Aadarsh Kumar",
    "role": "Member",
    "wing": "Live Scoring",
    "wings": [
      "Live Scoring"
    ]
  },
  {
    "reg_no": "24BCY10389",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 180,
    "name": "Patel priyansh",
    "role": "Member",
    "wing": "Live Scoring",
    "wings": [
      "Live Scoring"
    ]
  },
  {
    "reg_no": "24BCG10106",
    "isCoreLead": false,
    "lead_reg_no": "24BCG10027",
    "displayOrder": 181,
    "name": "Aaryan aggarwal",
    "role": "Member",
    "wing": "Live Scoring",
    "wings": [
      "Live Scoring"
    ]
  },
  {
    "reg_no": "26BAI10114",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 182,
    "name": "Aditya Kumar",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "aditya.26bai10114@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BCE10025",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 183,
    "name": "Mayank Shrivastava",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "mayank.25bce10025@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BCE10784",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 184,
    "name": "Siddhartha Singh Sikarwar",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "siddhartha.25bce10784@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BCE10166",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 185,
    "name": "Anchal Chauda",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "anchal.26bce10166@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BMR10033",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 186,
    "name": "Karnav Khare",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "karnav.26bmr10033@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BCE11441",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 187,
    "name": "Akshat Chhitarka",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "akshat.26bce11441@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BAI11008",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 188,
    "name": "Anuj Pillai",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "anuj.26bai11008@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BAI10562",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 189,
    "name": "Maink",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "maink.26bai10562@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BAI10806",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 190,
    "name": "Jaivya Patel",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "jaivya.26bai10806@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BCE11026",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 191,
    "name": "Divyansh Singh Chouhan",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "divyansh.25bce11026@vitbhopal.ac.in"
  },
  {
    "reg_no": "26MIM10228",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 192,
    "name": "Aryan Singh",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "aryan.26mim10228@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BCE11636",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 193,
    "name": "Rohit Deore",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "rohit.26bce11636@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BCY10022",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 194,
    "name": "Rishit Jain",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "rishit.26bcy10022@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAI11392",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 195,
    "name": "Sahil Kiran Wadhai",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "sahil.25bai11392@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BCY10095",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 196,
    "name": "Anant Singh",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "anant.25bcy10095@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BCE10783",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 197,
    "name": "Harsh Singh",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "harsh.25bce10783@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BAI10636",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 198,
    "name": "Shubham Raj",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "shubham.26bai10636@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BAI10016",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 199,
    "name": "Elesh Sharma",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "elesh.26bai10016@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BAI10197",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 200,
    "name": "Rachit Jain",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "rachit.26bai10197@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BAI10456",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 201,
    "name": "Adarsh Shastri",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "adarsh.26bai10456@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BCE11215",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 202,
    "name": "Adarsh Kumar Yadav",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "adarsh.26bce11215@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BCE10427",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 203,
    "name": "Aman Kumar",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "aman.26bce10427@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BCE11092",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 204,
    "name": "Shivam Kumar Mehta",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "shivam.26bce11092@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BAI10932",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 205,
    "name": "Antriksh Suryawanshi",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "antriksh.26bai10932@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAI11537",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 206,
    "name": "Krishna Kshwaha",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "krishna.25bai11537@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BSA10126",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 207,
    "name": "Deepak Singh",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "deepak.25bsa10126@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BCE10605",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 208,
    "name": "Yashraj Singh",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "yashraj.26bce10605@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BCE10613",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 209,
    "name": "Aaryan Awasti",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "aaryan.25bce10613@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAI10907",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 210,
    "name": "Kartikeya Srivastava",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "kartikeya.25bai10907@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAI10983",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 211,
    "name": "Adarsh Kumar Yadav",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "adarsh.25bai10983@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAI10716",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 212,
    "name": "Divyansh Jadon",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "divyansh.25bai10716@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAI10100",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 213,
    "name": "Kavish Mishara",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "kavish.25bai10100@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BAI10232",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 214,
    "name": "Chaitanya Agarwal",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "chaitanya.26bai10232@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BCE11009",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 215,
    "name": "Parv Shrivastava",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "parv.26bce11009@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BCE11024",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 216,
    "name": "Ojasvi Tomar",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "ojasvi.26bce11024@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BCE10429",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 217,
    "name": "Gauravi Dadhich",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "gauravi.26bce10429@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BBA10034",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 218,
    "name": "Devangi Gupta",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "devangi.26bba10034@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BAI11062",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 219,
    "name": "Riya Maheshwari",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "riya.26bai11062@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BCE11070",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 220,
    "name": "Nehal Sabharwal",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "nehal.26bce11070@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BCE11161",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 221,
    "name": "Shreya Singh Sengar",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "shreya.26bce11161@vitbhopal.ac.in"
  },
  {
    "reg_no": "26MIP10025",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 222,
    "name": "Shreya Bhardwaj",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "shreya.26mip10025@vitbhopal.ac.in"
  },
  {
    "reg_no": "26MEI10031",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 223,
    "name": "Diya Bhardwaj",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "diya.26mei10031@vitbhopal.ac.in"
  },
  {
    "reg_no": "26MEI10003",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 224,
    "name": "Aastha Singh",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "aastha.26mei10003@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BAI10643",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 225,
    "name": "Janhvi Kapadnis",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "janhvi.26bai10643@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BCE10736",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 226,
    "name": "Gowri Krishna",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "gowri.26bce10736@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BAS10076",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 227,
    "name": "Sandra Praveen",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "sandra.26bas10076@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BCE11730",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 228,
    "name": "Priyadarshini Jaiswal",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "priyadarshini.26bce11730@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BCE11015",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 229,
    "name": "Khushi Tiwary",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "khushi.25bce11015@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BCE10945",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 230,
    "name": "Ridhima Pant",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "ridhima.26bce10945@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BCE11412",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 231,
    "name": "Avanita Pandey",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "avanita.26bce11412@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BCE10614",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 232,
    "name": "Samiksha Bhagat",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "samiksha.26bce10614@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BBA10029",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 233,
    "name": "Bhumi Soni",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "bhumi.26bba10029@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BAI10475",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 234,
    "name": "Naeva Thakur",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "naeva.26bai10475@vitbhopal.ac.in"
  },
  {
    "reg_no": "26BBA10031",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 235,
    "name": "Sanjna Rai",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "sanjna.26bba10031@vitbhopal.ac.in"
  },
  {
    "reg_no": "25BAI10041",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 236,
    "name": "Prithvi sikarwar",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "prithvi.25bai10041@vitbhopal.ac.in",
    "phone": "9650421118"
  },
  {
    "reg_no": "25BAI11370",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 237,
    "name": "Shiven Raj Chaudhary",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "shiven.25bai11370@vitbhopal.ac.in",
    "phone": "8652709298"
  },
  {
    "reg_no": "25BAI10424",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 238,
    "name": "Yuwan",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "yuwan.25bai10424@vitbhopal.ac.in",
    "phone": "9460024964"
  },
  {
    "reg_no": "25MIM10243",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 239,
    "name": "Aditya Meena",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "aditya.25mim10243@vitbhopal.ac.in",
    "phone": "8085240253"
  },
  {
    "reg_no": "25BCG10011",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 240,
    "name": "Shubham sharma",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "shubham.25bcg10011@vitbhopal.ac.in",
    "phone": "9752322709"
  },
  {
    "reg_no": "25BCE10643",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 241,
    "name": "Sanskar Yadav",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "sanskar.25bce10643@vitbhopal.ac.in",
    "phone": "8168663166"
  },
  {
    "reg_no": "25BSA10161",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 242,
    "name": "Pragyan Singh",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "pragyan.25bsa10161@vitbhopal.ac.in",
    "phone": "9509537605"
  },
  {
    "reg_no": "25BCE11021",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 243,
    "name": "Kunwar singh",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "kunwar.25bce11021@vitbhopal.ac.in",
    "phone": "8171656854"
  },
  {
    "reg_no": "25BCE10843",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 244,
    "name": "Aniket Dev",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "aniket.25bce10843@vitbhopal.ac.in",
    "phone": "9258515523"
  },
  {
    "reg_no": "25BCE10582",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 245,
    "name": "Akshit Bhatia",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "akshit.25bce10582@vitbhopal.ac.in",
    "phone": "7011043313"
  },
  {
    "reg_no": "25BME10008",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 246,
    "name": "Heramb sumukh",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "heramb.25bme10008@vitbhopal.ac.in",
    "phone": "9580628112"
  },
  {
    "reg_no": "25BMR10013",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 247,
    "name": "Shekhar Rajput",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "shekhar.25bmr10013@vitbhopal.ac.in",
    "phone": "9302716618"
  },
  {
    "reg_no": "25BCY10074",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 248,
    "name": "Sidharth Basu",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "sidharth.25bcy10074@vitbhopal.ac.in",
    "phone": "7307407101"
  },
  {
    "reg_no": "25BEC10032",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 249,
    "name": "Shaunak Sinha roy",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "shaunak.25bec10032@vitbhopal.ac.in",
    "phone": "6291388460"
  },
  {
    "reg_no": "25BCE10715",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 250,
    "name": "Saurabh kumar",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "saurabh.25bce10715@vitbhopal.ac.in",
    "phone": "9328762651"
  },
  {
    "reg_no": "25BAI10266",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 251,
    "name": "Vaidant chauhan",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "vaidant.25bai10266@vitbhopal.ac.in",
    "phone": "6375839666"
  },
  {
    "reg_no": "25BCE10576",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 252,
    "name": "Hardik",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "hardik.25bce10578@vitbhopal.ac.in",
    "phone": "9311390226"
  },
  {
    "reg_no": "26BAI10358",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 253,
    "name": "Anshul",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "anshul.26bai10358@vitbhopal.ac.in",
    "phone": "8120077086"
  },
  {
    "reg_no": "26BCE10326",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 254,
    "name": "Shivam",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "shivam.26bce10326@vitbhopal.ac.in",
    "phone": "6205188497"
  },
  {
    "reg_no": "26",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 255,
    "name": "Kartik chittora",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "phone": "9926287566"
  },
  {
    "reg_no": "25BAI10037",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 256,
    "name": "Sumedha",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "sumedha.25bai10037@vitbhopal.ac.in",
    "phone": "9958300566"
  },
  {
    "reg_no": "24BEY10179",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 257,
    "name": "Mahima Singhal",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "mahima.24bey10179@vitbhopal.ac.in",
    "phone": "9266734037"
  },
  {
    "reg_no": "24BCE10276",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 258,
    "name": "Ayushi Saroha",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "ayushi.24bce10276@vitbhopal.ac.in",
    "phone": "7678396310"
  },
  {
    "reg_no": "25BAI10106",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 259,
    "name": "Mahi Gadage",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "mahi.25bai10106@vitbhopal.ac.in",
    "phone": "9244029112"
  },
  {
    "reg_no": "25BCE10983",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 260,
    "name": "Manita Kalra",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "manita.25bce10983@vitbhopal.ac.in",
    "phone": "8814830833"
  },
  {
    "reg_no": "25BAI10548",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 261,
    "name": "Dharini Sharma",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "dharini.25bai10548@vitbhopal.ac.in",
    "phone": "8840949026"
  },
  {
    "reg_no": "24BCE10433",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 262,
    "name": "Pragati Kumari",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "pragati.24bce10433@vitbhopal.ac.in",
    "phone": "8002159268"
  },
  {
    "reg_no": "25BAI11053",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 263,
    "name": "Nainika Kumari",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "nainika.25bai11053@vitbhopal.ac.in",
    "phone": "9006201804"
  },
  {
    "reg_no": "25BAI11191",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 264,
    "name": "Saina Alam",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "saina.25bai11191@vitbhopal.ac.in",
    "phone": "6232341800"
  },
  {
    "reg_no": "25BCE10494",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 265,
    "name": "Yeshika Murjani",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "yeshika.25bce10494@vitbhopal.ac.in",
    "phone": "9238661349"
  },
  {
    "reg_no": "26BCE11417",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 266,
    "name": "Divyanshi Patel",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "divyanshi.26bce11417@vitbhopal.ac.in",
    "phone": "6393757867"
  },
  {
    "reg_no": "26BCE10953",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 267,
    "name": "Sakshi Tiwari",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "sakshi.26bce10953@vitbhopal.ac.in",
    "phone": "7440222990"
  },
  {
    "reg_no": "26MIM10029",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 268,
    "name": "Konduri Aishwarya",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "konduri.26mim10029@vitbhopal.ac.in",
    "phone": "9063109003"
  },
  {
    "reg_no": "26BCE10071",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 269,
    "name": "Aashi Shastri",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "aashi.26bce10071@vitbhopal.ac.in",
    "phone": "8982125991"
  },
  {
    "reg_no": "24BET10019",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 270,
    "name": "Vanshika Awasthi",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "vanshika.24bet10019@vitbhopal.ac.in",
    "phone": "9169223797"
  },
  {
    "reg_no": "24BAI10096",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 271,
    "name": "Niharika Sharma",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "niharika.24bai10096@vitbhopal.ac.in",
    "phone": "6301448363"
  },
  {
    "reg_no": "24BAI10102",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 272,
    "name": "Anushka Pundir",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "anushka.24bai10102@vitbhopal.ac.in",
    "phone": "9760243503"
  },
  {
    "reg_no": "24MEI10128",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 273,
    "name": "Ananya Sharma",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "ananya.24mei10128@vitbhopal.ac.in",
    "phone": "9691081331"
  },
  {
    "reg_no": "26BCE10876",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 274,
    "name": "Deepanwita Gera",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "deepanwita.26bce10876@vitbhopal.ac.in",
    "phone": "8860133035"
  },
  {
    "reg_no": "25BCE10703",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 275,
    "name": "Dipika Anand",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "dipika.25bce10703@vitbhopal.ac.in",
    "phone": "8486083235"
  },
  {
    "reg_no": "25MEI10084",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 276,
    "name": "Vanshika Rana",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "vanshika.25mei10084@vitbhopal.ac.in",
    "phone": "9368480810"
  },
  {
    "reg_no": "25BCY10003",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 277,
    "name": "Disha Krishnappa Moolya",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "disha.25bcy10003@vitbhopal.ac.in",
    "phone": "9316237293"
  },
  {
    "reg_no": "25BCY10120",
    "isCoreLead": false,
    "lead_reg_no": "25BCE10545",
    "displayOrder": 278,
    "name": "Tulsi Sharma",
    "role": "Member",
    "wing": "Volunteer",
    "wings": [
      "Volunteer"
    ],
    "email": "tulsi.25bcy10120@vitbhopal.ac.in",
    "phone": "9311552515"
  }
];
