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
    { src: `/sports/${id}.jpg`, alt: `${title} photo 1` },
    { src: `/sports/${id}-2.jpg`, alt: `${title} photo 2` },
    { src: `/sports/${id}-3.jpg`, alt: `${title} photo 3` },
    { src: `/sports/${id}-4.jpg`, alt: `${title} photo 4` },
  ];
}

export const sportsPickerItems: SportPickerItem[] = [
  {
    id: "hpl-auction",
    title: "HPL AUCTION [2nd Dec]",
    category: "Event",
    image: "/sports/hpl-auction.jpg",
    galleryImages: [
      {
        src: "/sports/hpl-auction.jpg",
        alt: "HPL Auction organizing team and captains at VIT Bhopal",
      },
      {
        src: "/sports/hpl-auction-2.jpg",
        alt: "HPL Auction hall moment 2",
      },
      {
        src: "/sports/hpl-auction-3.jpg",
        alt: "HPL Auction hall moment 3",
      },
      {
        src: "/sports/hpl-auction-4.jpg",
        alt: "HPL Auction hall overview with all seven River House tables and banners",
      },
      {
        src: "/sports/hpl-auction-5.jpg",
        alt: "Ken Cheetahs captains raising their bidding paddle during HPL Auction",
      },
      {
        src: "/sports/hpl-auction-6.jpg",
        alt: "Shimsha Panthers table strategizing with laptops during HPL Auction",
      },
    ],
  },
  {
    id: "badminton",
    title: "Badminton",
    category: "Sports",
    image: "/sports/badminton.jpg",
    galleryImages: [
      {
        src: "/sports/badminton.jpg",
        alt: "Badminton player preparing to serve",
      },
      {
        src: "/sports/badminton-2.jpg",
        alt: "Badminton indoor court action",
      },
      {
        src: "/sports/badminton-3.jpg",
        alt: "Badminton sportsmanship handshake at the net",
      },
    ],
  },
  {
    id: "basketball",
    title: "Basketball",
    category: "Sports",
    image: "/sports/basketball.jpg",
    galleryImages: [
      { src: "/sports/basketball.jpg", alt: "Basketball match action 1" },
      { src: "/sports/basketball-2.jpg", alt: "Basketball match action 2" },
      { src: "/sports/basketball-3.jpg", alt: "Basketball match action 3" },
      { src: "/sports/basketball-4.jpg", alt: "Basketball tip-off battle" },
      {
        src: "/sports/basketball-5.jpg",
        alt: "Basketball drive past Harangi Jaguars and Kabini Lynx banners",
      },
      { src: "/sports/basketball-6.jpg", alt: "Basketball shot at the rim" },
      { src: "/sports/basketball-7.jpg", alt: "Basketball contested layup finish" },
    ],
  },
  {
    id: "football",
    title: "Football",
    category: "Sports",
    image: "/sports/football.jpg",
    galleryImages: [
      {
        src: "/sports/football.jpg",
        alt: "HPL Football night match dribble under floodlights",
      },
      {
        src: "/sports/football-2.jpg",
        alt: "HPL Football teams holding Hostel Premier League banner under night floodlights",
      },
      {
        src: "/sports/football-3.jpg",
        alt: "HPL Football striker framed beneath glowing stadium floodlights",
      },
      {
        src: "/sports/football-4.jpg",
        alt: "HPL Football sprint duel down the wing under floodlights",
      },
      {
        src: "/sports/football-5.jpg",
        alt: "HPL Football midfielder tracking the play during night match",
      },
    ],
  },
  {
    id: "football-trials",
    title: "Football Trials",
    category: "Sports",
    image: "/sports/football-trials.jpg",
    galleryImages: [
      {
        src: "/sports/football-trials.jpg",
        alt: "Football Trials pitch action 1",
      },
      {
        src: "/sports/football-trials-2.jpg",
        alt: "Football Trials pitch action 2",
      },
      {
        src: "/sports/football-trials-3.jpg",
        alt: "Football Trials pitch action 3",
      },
    ],
  },
  {
    id: "volleyball-trials",
    title: "Volleyball Trials",
    category: "Sports",
    image: "/sports/volleyball-trials.jpg",
    galleryImages: [
      {
        src: "/sports/volleyball-trials.jpg",
        alt: "Volleyball Trials dig and rally action",
      },
      {
        src: "/sports/volleyball-trials-2.jpg",
        alt: "Volleyball Trials set in front of HPL banners",
      },
      {
        src: "/sports/volleyball-trials-3.jpg",
        alt: "Volleyball Trials spike and double block at the net",
      },
    ],
  },
  {
    id: "lawn-tennis-trials",
    title: "Lawn Tennis Trials",
    category: "Sports",
    image: "/sports/lawn-tennis-trials.jpg",
    galleryImages: [
      {
        src: "/sports/lawn-tennis-trials.jpg",
        alt: "Lawn Tennis Trials forehand lunge under floodlights",
      },
      {
        src: "/sports/lawn-tennis-trials-2.jpg",
        alt: "Lawn Tennis Trials jump serve at night",
      },
      {
        src: "/sports/lawn-tennis-trials-3.jpg",
        alt: "Lawn Tennis Trials ball toss and serve preparation",
      },
    ],
  },
  {
    id: "pickleball-trials",
    title: "Pickleball",
    category: "Sports",
    image: "/sports/pickleball-trials.jpg",
    galleryImages: [
      {
        src: "/sports/pickleball-trials.jpg",
        alt: "Pickleball forehand swing under court lights",
      },
      {
        src: "/sports/pickleball-trials-2.jpg",
        alt: "Pickleball handshake at the net",
      },
      {
        src: "/sports/pickleball-trials-3.jpg",
        alt: "Pickleball backhand lunge return",
      },
    ],
  },
  {
    id: "gully-cricket",
    title: "Gully Cricket",
    category: "Sports",
    image: "/sports/gully-cricket.jpg",
    galleryImages: [
      {
        src: "/sports/gully-cricket.jpg",
        alt: "Gully Cricket batsman ready at the crease with HPL banner",
      },
      {
        src: "/sports/gully-cricket-2.jpg",
        alt: "Gully Cricket bowler mid-air delivery at VIT Bhopal",
      },
      {
        src: "/sports/gully-cricket-3.jpg",
        alt: "Gully Cricket clean bowled wicket action",
      },
    ],
  },
  {
    id: "cube-solving",
    title: "Cube Solving",
    category: "Sports",
    image: "/sports/cube-solving.jpg",
    galleryImages: [
      {
        src: "/sports/cube-solving.jpg",
        alt: "Cube Solving competitor mid-solve at timer station",
      },
      {
        src: "/sports/cube-solving-2.jpg",
        alt: "Cube Solving close-up in front of HPL Cube banner",
      },
      {
        src: "/sports/cube-solving-3.jpg",
        alt: "Cube Solving speedcuber with live timer",
      },
    ],
  },
  {
    id: "fitness",
    title: "Fitness",
    category: "Sports",
    image: "/sports/fitness-3.jpg",
    galleryImages: [
      {
        src: "/sports/fitness.jpg",
        alt: "HPL Fitness weighted squat competition under the tent with spotters",
      },
      {
        src: "/sports/fitness-2.jpg",
        alt: "HPL Fitness barbell squat lift preparation",
      },
      {
        src: "/sports/fitness-3.jpg",
        alt: "HPL Fitness barbell bench press attempt with spotter",
      },
      {
        src: "/sports/fitness-4.jpg",
        alt: "HPL Fitness girls arm wrestling match with spectators",
      },
      {
        src: "/sports/fitness-5.jpg",
        alt: "HPL Fitness boys arm wrestling showdown surrounded by crowd",
      },
    ],
  },
  {
    id: "bgmi",
    title: "BGMI",
    category: "Esports",
    image: "/sports/bgmi.jpg",
    galleryImages: [
      { src: "/sports/bgmi.jpg", alt: "BGMI tournament action 1" },
      { src: "/sports/bgmi-2.jpg", alt: "BGMI tournament action 2" },
      { src: "/sports/bgmi-3.jpg", alt: "BGMI tournament action 3" },
      { src: "/sports/bgmi-4.jpg", alt: "BGMI tournament action 4" },
    ],
  },
  {
    id: "free-fire",
    title: "Free Fire",
    category: "Esports",
    image: "/sports/free-fire.jpg",
    galleryImages: [
      { src: "/sports/free-fire.jpg", alt: "Free Fire tournament action 1" },
      { src: "/sports/free-fire-2.jpg", alt: "Free Fire tournament action 2" },
      { src: "/sports/free-fire-3.jpg", alt: "Free Fire tournament action 3" },
    ],
  },
  {
    id: "valorant",
    title: "Valorant",
    category: "Esports",
    image: "/sports/valorant.jpg",
    galleryImages: [
      {
        src: "/sports/valorant.jpg",
        alt: "Valorant Ken Cheetahs vs Kabini Lynx OpTic map veto broadcast",
      },
      {
        src: "/sports/valorant-2.jpg",
        alt: "Valorant LAN hall squad lineup",
      },
      {
        src: "/sports/valorant-3.jpg",
        alt: "Valorant live match action on gaming laptops",
      },
    ],
  },
  {
    id: "call-of-duty",
    title: "Call of Duty [Esports]",
    category: "Esports",
    image: "/sports/call-of-duty.jpg",
    galleryImages: [
      {
        src: "/sports/call-of-duty.jpg",
        alt: "Call of Duty Mobile squad competing in esports hall",
      },
      {
        src: "/sports/call-of-duty-2.jpg",
        alt: "Call of Duty Mobile players during match round",
      },
      {
        src: "/sports/call-of-duty-3.jpg",
        alt: "Call of Duty Mobile Multiplayer lobby screen",
      },
    ],
  },
  {
    id: "fifa",
    title: "FIFA",
    category: "Esports",
    image: "/sports/fifa.jpg",
    galleryImages: [
      {
        src: "/sports/fifa.jpg",
        alt: "FIFA penalty shootout match action",
      },
      {
        src: "/sports/fifa-2.jpg",
        alt: "FIFA player focused during tournament round",
      },
      {
        src: "/sports/fifa-3.jpg",
        alt: "EA Sports FC Mobile tournament match screen",
      },
      {
        src: "/sports/fifa-4.jpg",
        alt: "FIFA competitor playing EA Sports FC Mobile",
      },
    ],
  },
  {
    id: "tekken-trials",
    title: "Tekken Trials [Esports]",
    category: "Esports",
    image: "/sports/tekken-trials.jpg",
    galleryImages: [
      {
        src: "/sports/tekken-trials.jpg",
        alt: "Tekken Trials match projected on hall screen",
      },
      {
        src: "/sports/tekken-trials-2.jpg",
        alt: "Tekken Trials character select with controller",
      },
      {
        src: "/sports/tekken-trials-3.jpg",
        alt: "Tekken Trials competitors at gaming stations",
      },
    ],
  },
];
