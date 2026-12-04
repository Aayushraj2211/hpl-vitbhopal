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
    galleryImages: buildGalleryPhotos("hpl-auction", "HPL AUCTION [2nd Dec]"),
  },
  {
    id: "badminton",
    title: "Badminton",
    category: "Sports",
    image: "/sports/badminton.jpg",
    galleryImages: buildGalleryPhotos("badminton", "Badminton"),
  },
  {
    id: "badminton-trials",
    title: "Badminton Trials",
    category: "Sports",
    image: "/sports/badminton-trials.jpg",
    galleryImages: [
      {
        src: "/sports/badminton-trials.jpg",
        alt: "Badminton Trials player preparing to serve",
      },
      {
        src: "/sports/badminton-trials-2.jpg",
        alt: "Badminton Trials indoor court action",
      },
      {
        src: "/sports/badminton-trials-3.jpg",
        alt: "Badminton Trials sportsmanship handshake at the net",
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
    galleryImages: buildGalleryPhotos("volleyball-trials", "Volleyball Trials"),
  },
  {
    id: "lawn-tennis-trials",
    title: "Lawn Tennis Trials",
    category: "Sports",
    image: "/sports/lawn-tennis-trials.jpg",
    galleryImages: buildGalleryPhotos("lawn-tennis-trials", "Lawn Tennis Trials"),
  },
  {
    id: "pickleball-trials",
    title: "Pickleball Trials",
    category: "Sports",
    image: "/sports/pickleball-trials.jpg",
    galleryImages: buildGalleryPhotos("pickleball-trials", "Pickleball Trials"),
  },
  {
    id: "gully-cricket",
    title: "Gully Cricket",
    category: "Sports",
    image: "/sports/gully-cricket.jpg",
    galleryImages: buildGalleryPhotos("gully-cricket", "Gully Cricket"),
  },
  {
    id: "cube-solving",
    title: "Cube Solving",
    category: "Sports",
    image: "/sports/cube-solving.jpg",
    galleryImages: buildGalleryPhotos("cube-solving", "Cube Solving"),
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
    galleryImages: buildGalleryPhotos("valorant", "Valorant"),
  },
  {
    id: "call-of-duty",
    title: "Call of Duty [Esports]",
    category: "Esports",
    image: "/sports/call-of-duty.jpg",
    galleryImages: buildGalleryPhotos("call-of-duty", "Call of Duty [Esports]"),
  },
  {
    id: "fifa",
    title: "FIFA",
    category: "Esports",
    image: "/sports/fifa.jpg",
    galleryImages: buildGalleryPhotos("fifa", "FIFA"),
  },
  {
    id: "tekken-trials",
    title: "Tekken Trials [Esports]",
    category: "Esports",
    image: "/sports/tekken-trials.jpg",
    galleryImages: buildGalleryPhotos("tekken-trials", "Tekken Trials [Esports]"),
  },
];
