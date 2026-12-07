# Bhuvi Porwal — Event Management & Creative Curation Portfolio

An editorial personal brand and portfolio website for **Bhuvi Porwal** (Event Management student at AAFT, Noida), built with React, TypeScript, Tailwind CSS v4, Framer Motion, and Lucide React.

## Highlights

- **Multi-Chapter Navigation**: Clicking any item in the navigation bar (`Home`, `About`, `Experience`, `Expertise`, `Certificates`, `Contact`) transitions smoothly into a dedicated chapter view synced with URL hashes (`#home`–`#contact`).
- **Cohesive Editorial Visual System**:
  - **Butter-Cream, Deep Espresso & Rose-Copper Theme** (`#F7EED3`, `#FAF3DF`, `#29231F`, `#B47A5E`) across Home, About, Expertise, Certificates, and Contact.
  - **Midnight Espresso & Candlelit Gold Theme** (`#211C19`, `#C9AE82`) for the Experience archive.
  - **Typography**: `Cormorant Garamond`, `Manrope`, `Anton`, and `Allura`.
- **Interactive Views**:
  - **Home (`HomeFlagshipView`)**: Split Hero cover with rotating editorial seal, scrolling discipline marquee, Curator's Manifesto, interactive 5-slide *Five Worlds of Execution* lookbook, themed Chapter Directory, and Aesthetic Lens triptych.
  - **About (`AboutChapterView`)**: Poster-style typographic header (`ABOUT ME` + `Event Curator` script over sweeping espresso waves), arched portrait frame, resume highlights, skillset summary, and *Beyond the Events* gallery.
  - **Experience (`ExperienceChapterView`)**: Interactive 5-chapter selector and spotlight stage covering the Infinity Eventz Internship (Event Manager Intern), Wedding Events, Hariharan Ji's Live Concert, Concerts/Conclaves & Cultural Events, and Corporate/Expo Events.
  - **Expertise (`ExpertiseChapterView`)**: Architectural Bento grid of 9 core competencies where clicking any card opens an explanation pop-up modal with keyboard navigation (`Esc`, `Left`/`Right` arrows).
  - **Certificates (`CertificatesChapterView`)**: Interactive centerpiece folio viewer and 3D-tilt credential cards.
  - **Contact (`ContactChapterView`)**: Two-tone concierge salon with clickable email (`bhuviporwal@gmail.com`), one-click copy, clickable phone (`6399100020`), and an embedded `mailto:` inquiry draft composer.

## Tech Stack

- **Framework**: React 19 + TypeScript (`~5.7.2`)
- **Bundler**: Vite (`^6.4.6`)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Motion & Icons**: Framer Motion (`^12.0.0`), Lucide React (`^0.475.0`)

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and build production bundle
npm run build

# Preview production build locally
npm run preview
```

## Project Structure

```text
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── public/
│   └── images/                  # Portfolio & editorial photography assets
└── src/
    ├── App.tsx                  # Hash-synced multi-chapter router & transitions
    ├── index.css                # Tailwind v4 theme tokens & keyframes
    ├── data/
    │   └── portfolio.ts         # Structured resume copy, experiences, skills & credentials
    └── components/
        ├── Navbar.tsx
        ├── Hero.tsx
        ├── HomeFlagshipView.tsx
        ├── LuxuryEffects.tsx    # Scroll progress bar, custom cursor, marquee, spotlight & tilt cards
        ├── Reveal.tsx           # Framer Motion reveal primitives
        ├── Footer.tsx
        └── views/
            ├── AboutChapterView.tsx
            ├── ExperienceChapterView.tsx
            ├── ExpertiseChapterView.tsx
            ├── CertificatesChapterView.tsx
            ├── ContactChapterView.tsx
            └── ChapterPager.tsx
```

## License

© 2026 Bhuvi Porwal. All Rights Reserved.
