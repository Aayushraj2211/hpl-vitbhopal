# Hostel Premier League (HPL) — VIT Bhopal University

Official web platform for **Hostel Premier League (HPL)** at **VIT Bhopal University** — the inter-hostel sports and esports championship uniting seven River Houses across multi-phase athletic, racquet, court, strength, and gaming competitions.

Live Match Center: [hpl-match-center-jc6z.onrender.com](https://hpl-match-center-jc6z.onrender.com/)  
Website: [https://hpl-vitbhopalnew.vercel.app/](https://hpl-vitbhopalnew.vercel.app/)

---

## Key Features

- **Cinematic Hero & Parallax Stage**: Floodlit stadium hero section (`Hero.tsx`) paired with a sticky glass pill navigation bar (`Navbar.tsx`), live Match Center CTA, and responsive mobile drawer.
- **Featured River Houses Carousel**: Interactive horizontal showcase (`HousesCarousel.tsx`) of all 7 houses (**Ken Cheetahs**, **Tons Tigers**, **Harangi Jaguars**, **Shimsha Panthers**, **Kabini Lynx**, **Orsang Leopards**, **Arkavati Lions**) with faculty incharges and captains.
- **About & Championship Metrics**: League overview (`AboutSection.tsx`) highlighting **2** Championship Phases, **30+** Games & Events, **3000+** Participants, and **100K+** Engagement & Audience.
- **Match Center Results & Standings**: Interactive tabs (`ResultsSection.tsx`) for overall River House points standings with house crests alongside a filterable Phase 1 winners, runners-up, and expandable squad roster archive.
- **Announcements & Registration Status**: Phase 2 schedule updates, Closing Ceremony notice, live scoring portal links (`AnnouncementsSection.tsx`), and registration status banner (`RegistrationBanner.tsx`).
- **Interactive Sports & Esports Gallery**: Searchable, category-filtered vertical strip carousel (`SportsPickerSection.tsx`) across **17** events with shared-element `layoutId` floating lightbox transitions and URL hash deep-linking (`#/sport/<id>`).
- **Our Leaders & Core Leads Directory**:
  - **University Leadership & Administration** (`7` authorities) and **Hostel Administrative Council** (`5` officials) in `LeadersSection.tsx`.
  - **Student Organizing Council (`CORE LEADS`)** (`TeamSection.tsx`) with an interactive Lead Detail Modal linking to a dedicated, searchable **`/roster`** directory filtered by wing or lead.
- **Light & Dark Mode Support**: Flicker-free system-aware theme switcher (`ThemeToggle.tsx`) accessible on both desktop headers and mobile navigation bars, persisting user preference in `localStorage`.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 15 (App Router) |
| UI & Language | React 19, TypeScript |
| Styling | Tailwind CSS v4 (`@custom-variant dark`) |
| Animations | Framer Motion 12 |
| Icons | Lucide React |
| Typography | Anton (`font-display`), Inter (`font-sans`) |

---

## Project Structure

```text
hpl-vitbhopal/
├── public/
│   ├── assets/team/          # Core Lead studio portraits
│   ├── images/
│   │   ├── hpl-logo.jpg      # Official HPL crest
│   │   ├── houses/           # 7 River House crests
│   │   └── leaders/          # University Leadership & HAC portraits
│   └── sports/               # Gallery covers & multi-photo collections
├── src/
│   ├── app/
│   │   ├── globals.css       # Tailwind v4 theme tokens & dark variant
│   │   ├── layout.tsx        # Root metadata, fonts & no-flash theme script
│   │   ├── page.tsx          # Main single-page assembly
│   │   └── roster/page.tsx   # Searchable club roster (/roster)
│   ├── components/
│   │   ├── sports-picker/    # Gallery strips, search, filter & lightbox
│   │   ├── AboutSection.tsx
│   │   ├── AnnouncementsSection.tsx
│   │   ├── AutoScrollCarousel.tsx
│   │   ├── Footer.tsx
│   │   ├── GallerySection.tsx
│   │   ├── Hero.tsx
│   │   ├── HousesCarousel.tsx
│   │   ├── LeadersSection.tsx
│   │   ├── Navbar.tsx
│   │   ├── RegistrationBanner.tsx
│   │   ├── ResultsSection.tsx
│   │   ├── TeamSection.tsx
│   │   └── ThemeToggle.tsx
│   ├── data/
│   │   ├── hplData.ts        # Standings, Phase 1 archive, leaders, contact
│   │   ├── sportsPickerData.ts # 17 sport/esport/event gallery items
│   │   └── teamData.ts       # Core Leads & full 180+ club roster
│   └── styles/
│       └── team-spotlight.css # Modal & /roster directory styles
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [https://hpl-vitbhopalnew.vercel.app/) in your browser.

3. **Build for production**:
   ```bash
   npm run build
   npm run start
   ```

---

## Content & Data Management

- **Site copy, standings, announcements, leaders, and contact**: Edit `src/data/hplData.ts`.
- **Gallery categories & multi-photo albums**: Edit `src/data/sportsPickerData.ts` and place images under `public/sports/`.
- **Core Leads & `/roster` members**: Edit `src/data/teamData.ts` and place lead portraits in `public/assets/team/`.

---

## Contact

- **Email**: [hpl@vitbhopal.ac.in](mailto:hpl@vitbhopal.ac.in)
- **Phone**: `7869315910` | `7024240871` | `7024240862`
- **Venue**: VIT Bhopal University, Kothri Kalan, Sehore, MP 466114
