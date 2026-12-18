export type SportCategory = "Sports" | "Esports" | "Event";

export interface SportGalleryPhoto {
  src: string;
  alt: string;
}

export interface SportPickerItem {
  id: string;
  title: string;
  category: SportCategory;
  image: string;
  galleryImages: SportGalleryPhoto[];
}

function buildGalleryPhotos(id: string, title: string): SportGalleryPhoto[] {
  return [
    { src: `/sports/${id}.webp`, alt: `${title} photo 1` },
    { src: `/sports/${id}-2.webp`, alt: `${title} photo 2` },
    { src: `/sports/${id}-3.webp`, alt: `${title} photo 3` },
    { src: `/sports/${id}-4.webp`, alt: `${title} photo 4` },
  ];
}

export const sportsPickerItems: SportPickerItem[] = [
  {
    id: "hpl-auction",
    title: "HPL AUCTION [2nd Dec]",
    category: "Event",
    image: "/sports/hpl-auction.webp",
    galleryImages: [
      {
        src: "/sports/hpl-auction.webp",
        alt: "HPL Auction organizing team and captains at VIT Bhopal",
      },
      {
        src: "/sports/hpl-auction-2.webp",
        alt: "HPL Auction hall moment 2",
      },
      {
        src: "/sports/hpl-auction-3.webp",
        alt: "HPL Auction hall moment 3",
      },
      {
        src: "/sports/hpl-auction-4.webp",
        alt: "HPL Auction hall overview with all seven River House tables and banners",
      },
      {
        src: "/sports/hpl-auction-5.webp",
        alt: "Ken Cheetahs captains raising their bidding paddle during HPL Auction",
      },
      {
        src: "/sports/hpl-auction-6.webp",
        alt: "Shimsha Panthers table strategizing with laptops during HPL Auction",
      },
    ],
  },
  {
    id: "badminton",
    title: "Badminton",
    category: "Sports",
    image: "/sports/badminton.webp",
    galleryImages: [
      {
        src: "/sports/badminton.webp",
        alt: "Badminton player preparing to serve",
      },
      {
        src: "/sports/badminton-2.webp",
        alt: "Badminton indoor court action",
      },
      {
        src: "/sports/badminton-3.webp",
        alt: "Badminton sportsmanship handshake at the net",
      },
    ],
  },
  {
    id: "basketball",
    title: "Basketball",
    category: "Sports",
    image: "/sports/basketball.webp",
    galleryImages: [
      { src: "/sports/basketball.webp", alt: "Basketball match action 1" },
      { src: "/sports/basketball-2.webp", alt: "Basketball match action 2" },
      { src: "/sports/basketball-3.webp", alt: "Basketball match action 3" },
      { src: "/sports/basketball-4.webp", alt: "Basketball tip-off battle" },
      {
        src: "/sports/basketball-5.webp",
        alt: "Basketball drive past Harangi Jaguars and Kabini Lynx banners",
      },
      { src: "/sports/basketball-6.webp", alt: "Basketball shot at the rim" },
      { src: "/sports/basketball-7.webp", alt: "Basketball contested layup finish" },
    ],
  },
  {
    id: "football",
    title: "Football",
    category: "Sports",
    image: "/sports/football.webp",
    galleryImages: [
      {
        src: "/sports/football.webp",
        alt: "HPL Football night match dribble under floodlights",
      },
      {
        src: "/sports/football-2.webp",
        alt: "HPL Football teams holding Hostel Premier League banner under night floodlights",
      },
      {
        src: "/sports/football-3.webp",
        alt: "HPL Football striker framed beneath glowing stadium floodlights",
      },
      {
        src: "/sports/football-4.webp",
        alt: "HPL Football sprint duel down the wing under floodlights",
      },
      {
        src: "/sports/football-5.webp",
        alt: "HPL Football midfielder tracking the play during night match",
      },
    ],
  },
  {
    id: "football-trials",
    title: "Football Trials",
    category: "Sports",
    image: "/sports/football-trials.webp",
    galleryImages: [
      {
        src: "/sports/football-trials.webp",
        alt: "Football Trials pitch action 1",
      },
      {
        src: "/sports/football-trials-2.webp",
        alt: "Football Trials pitch action 2",
      },
      {
        src: "/sports/football-trials-3.webp",
        alt: "Football Trials pitch action 3",
      },
    ],
  },
  {
    id: "volleyball-trials",
    title: "Volleyball Trials",
    category: "Sports",
    image: "/sports/volleyball-trials.webp",
    galleryImages: [
      {
        src: "/sports/volleyball-trials.webp",
        alt: "Volleyball Trials dig and rally action",
      },
      {
        src: "/sports/volleyball-trials-2.webp",
        alt: "Volleyball Trials set in front of HPL banners",
      },
      {
        src: "/sports/volleyball-trials-3.webp",
        alt: "Volleyball Trials spike and double block at the net",
      },
    ],
  },
  {
    id: "lawn-tennis-trials",
    title: "Lawn Tennis Trials",
    category: "Sports",
    image: "/sports/lawn-tennis-trials.webp",
    galleryImages: [
      {
        src: "/sports/lawn-tennis-trials.webp",
        alt: "Lawn Tennis Trials forehand lunge under floodlights",
      },
      {
        src: "/sports/lawn-tennis-trials-2.webp",
        alt: "Lawn Tennis Trials jump serve at night",
      },
      {
        src: "/sports/lawn-tennis-trials-3.webp",
        alt: "Lawn Tennis Trials ball toss and serve preparation",
      },
    ],
  },
  {
    id: "pickleball-trials",
    title: "Pickleball",
    category: "Sports",
    image: "/sports/pickleball-trials.webp",
    galleryImages: [
      {
        src: "/sports/pickleball-trials.webp",
        alt: "Pickleball forehand swing under court lights",
      },
      {
        src: "/sports/pickleball-trials-2.webp",
        alt: "Pickleball handshake at the net",
      },
      {
        src: "/sports/pickleball-trials-3.webp",
        alt: "Pickleball backhand lunge return",
      },
    ],
  },
  {
    id: "gully-cricket",
    title: "Gully Cricket",
    category: "Sports",
    image: "/sports/gully-cricket.webp",
    galleryImages: [
      {
        src: "/sports/gully-cricket.webp",
        alt: "Gully Cricket batsman ready at the crease with HPL banner",
      },
      {
        src: "/sports/gully-cricket-2.webp",
        alt: "Gully Cricket bowler mid-air delivery at VIT Bhopal",
      },
      {
        src: "/sports/gully-cricket-3.webp",
        alt: "Gully Cricket clean bowled wicket action",
      },
    ],
  },
  {
    id: "cube-solving",
    title: "Cube Solving",
    category: "Sports",
    image: "/sports/cube-solving.webp",
    galleryImages: [
      {
        src: "/sports/cube-solving.webp",
        alt: "Cube Solving competitor mid-solve at timer station",
      },
      {
        src: "/sports/cube-solving-2.webp",
        alt: "Cube Solving close-up in front of HPL Cube banner",
      },
      {
        src: "/sports/cube-solving-3.webp",
        alt: "Cube Solving speedcuber with live timer",
      },
    ],
  },
  {
    id: "fitness",
    title: "Fitness",
    category: "Sports",
    image: "/sports/fitness-3.webp",
    galleryImages: [
      {
        src: "/sports/fitness.webp",
        alt: "HPL Fitness weighted squat competition under the tent with spotters",
      },
      {
        src: "/sports/fitness-2.webp",
        alt: "HPL Fitness barbell squat lift preparation",
      },
      {
        src: "/sports/fitness-3.webp",
        alt: "HPL Fitness barbell bench press attempt with spotter",
      },
      {
        src: "/sports/fitness-4.webp",
        alt: "HPL Fitness girls arm wrestling match with spectators",
      },
      {
        src: "/sports/fitness-5.webp",
        alt: "HPL Fitness boys arm wrestling showdown surrounded by crowd",
      },
    ],
  },
  {
    id: "bgmi",
    title: "BGMI",
    category: "Esports",
    image: "/sports/bgmi.webp",
    galleryImages: [
      { src: "/sports/bgmi.webp", alt: "BGMI tournament action 1" },
      { src: "/sports/bgmi-2.webp", alt: "BGMI tournament action 2" },
      { src: "/sports/bgmi-3.webp", alt: "BGMI tournament action 3" },
      { src: "/sports/bgmi-4.webp", alt: "BGMI tournament action 4" },
    ],
  },
  {
    id: "free-fire",
    title: "Free Fire",
    category: "Esports",
    image: "/sports/free-fire.webp",
    galleryImages: [
      { src: "/sports/free-fire.webp", alt: "Free Fire tournament action 1" },
      { src: "/sports/free-fire-2.webp", alt: "Free Fire tournament action 2" },
      { src: "/sports/free-fire-3.webp", alt: "Free Fire tournament action 3" },
    ],
  },
  {
    id: "valorant",
    title: "Valorant",
    category: "Esports",
    image: "/sports/valorant.webp",
    galleryImages: [
      {
        src: "/sports/valorant.webp",
        alt: "Valorant Ken Cheetahs vs Kabini Lynx OpTic map veto broadcast",
      },
      {
        src: "/sports/valorant-2.webp",
        alt: "Valorant LAN hall squad lineup",
      },
      {
        src: "/sports/valorant-3.webp",
        alt: "Valorant live match action on gaming laptops",
      },
    ],
  },
  {
    id: "call-of-duty",
    title: "Call of Duty [Esports]",
    category: "Esports",
    image: "/sports/call-of-duty.webp",
    galleryImages: [
      {
        src: "/sports/call-of-duty.webp",
        alt: "Call of Duty Mobile squad competing in esports hall",
      },
      {
        src: "/sports/call-of-duty-2.webp",
        alt: "Call of Duty Mobile players during match round",
      },
      {
        src: "/sports/call-of-duty-3.webp",
        alt: "Call of Duty Mobile Multiplayer lobby screen",
      },
    ],
  },
  {
    id: "fifa",
    title: "FIFA",
    category: "Esports",
    image: "/sports/fifa.webp",
    galleryImages: [
      {
        src: "/sports/fifa.webp",
        alt: "FIFA penalty shootout match action",
      },
      {
        src: "/sports/fifa-2.webp",
        alt: "FIFA player focused during tournament round",
      },
      {
        src: "/sports/fifa-3.webp",
        alt: "EA Sports FC Mobile tournament match screen",
      },
      {
        src: "/sports/fifa-4.webp",
        alt: "FIFA competitor playing EA Sports FC Mobile",
      },
    ],
  },
  {
    id: "tekken-trials",
    title: "Tekken Trials [Esports]",
    category: "Esports",
    image: "/sports/tekken-trials.webp",
    galleryImages: [
      {
        src: "/sports/tekken-trials.webp",
        alt: "Tekken Trials match projected on hall screen",
      },
      {
        src: "/sports/tekken-trials-2.webp",
        alt: "Tekken Trials character select with controller",
      },
      {
        src: "/sports/tekken-trials-3.webp",
        alt: "Tekken Trials competitors at gaming stations",
      },
    ],
  },
];
