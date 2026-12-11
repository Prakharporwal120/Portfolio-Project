import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Compass,
  Mail,
  Phone,
  Sparkles,
} from 'lucide-react';
import {
  CERTIFICATES,
  CONTACT_INFO,
  CREATIVE_INTERESTS,
  EXPERIENCES,
  EXPERTISE_AREAS,
  TabId,
} from '../data/portfolio';
import { Hero } from './Hero';
import { ExperienceStageMedia } from './ExperienceStageMedia';
import { FoilSweep, Magnetic, TiltCard } from './LuxuryEffects';
import { EDITORIAL_EASE, EditorialReveal, ImageReveal } from './Reveal';

interface HomeFlagshipViewProps {
  onNavigate: (tab: TabId) => void;
}

const CHAPTER_DIRECTORY: Array<{
  id: TabId;
  num: string;
  title: string;
  themeTag: string;
  teaser: string;
  toneClass: string;
}> = [
  {
    id: 'about',
    num: '01',
    title: 'About & Creative Profile',
    themeTag: 'Personal Story',
    teaser: 'AAFT, Noida journey, creative philosophy, and artistic inspirations.',
    toneClass: 'bg-[#FAF3DF] text-[#29231F] border-[#29231F]/20',
  },
  {
    id: 'experience',
    num: '02',
    title: 'Experience & Execution',
    themeTag: 'Work & Events',
    teaser:
      'Infinity Eventz Internship, Weddings, Hariharan Ji’s Live Concert, Halloween: Haunted Hallways, Cultural Conclaves, and Corporate Expos.',
    toneClass: 'bg-[#211C19] text-[#FFFDF9] border-[#B69A70]/50',
  },
  {
    id: 'expertise',
    num: '03',
    title: 'Areas of Expertise',
    themeTag: 'Core Skills',
    teaser: '9 core disciplines across planning, hospitality, coordination, and design.',
    toneClass: 'bg-[#FAF3DF] text-[#29231F] border-[#29231F]/20',
  },
  {
    id: 'certificates',
    num: '04',
    title: 'Certifications & Folios',
    themeTag: 'Credentials',
    teaser:
      'Certificate of Appreciation — Soul India: Hariharan Live in Concert, plus 3 hosted event showcases.',
    toneClass: 'bg-[#FAF3DF] text-[#29231F] border-[#29231F]/20',
  },
];

export function HomeFlagshipView({ onNavigate }: HomeFlagshipViewProps) {
  const [lookbookIndex, setLookbookIndex] = useState(0);
  const currentLook = EXPERIENCES[lookbookIndex];

  const handlePrevLook = () => {
    setLookbookIndex((prev) => (prev === 0 ? EXPERIENCES.length - 1 : prev - 1));
  };

  const handleNextLook = () => {
    setLookbookIndex((prev) => (prev === EXPERIENCES.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="bg-[#F7EED3] text-[#29231F]">
      {/* 1. Flagship Editorial Cover */}
      <Hero onNavigate={onNavigate} />

      {/* 2. Exclusive Home Feature: Curator's Manifesto & Portrait Teaser */}
      <section id="about" className="relative bg-[#F7EED3] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Portrait Vignette */}
            <div className="lg:col-span-5">
              <ImageReveal>
                <TiltCard intensity={4}>
                  <div
                    data-cursor="image"
                    onClick={() => onNavigate('about')}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && onNavigate('about')}
                    className="group relative cursor-pointer overflow-hidden border border-[#29231F]/20 bg-[#FAF3DF] p-3.5 transition-shadow duration-500 hover:shadow-[0_24px_60px_rgba(41,35,31,0.12)]"
                  >
                    <FoilSweep />
                    <div className="aspect-[4/5] overflow-hidden bg-[#29231F]">
                      <img
                        src="/images/bhuvi-porwal.jpg"
                        alt="Bhuvi Porwal — Event Management & Creative Curation"
                        className="h-full w-full object-cover object-[50%_18%] transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="mt-3.5 flex items-center justify-between border-t border-[#29231F]/15 pt-3 text-[11px] uppercase tracking-[0.22em] text-[#29231F]/70">
                      <span>Bhuvi Porwal</span>
                      <span className="inline-flex items-center gap-1.5 text-[#B47A5E] group-hover:translate-x-0.5 transition-transform">
                        View Profile <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </TiltCard>
              </ImageReveal>
            </div>

            {/* Manifesto Editorial Copy */}
            <div className="lg:col-span-7">
              <EditorialReveal>
                <div className="mb-5 flex items-center gap-3">
                  <Sparkles className="h-3.5 w-3.5 text-[#B47A5E]" strokeWidth={1.5} />
                  <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#B47A5E]">
                    Curator&apos;s Manifesto
                  </span>
                </div>

                <h2 className="font-serif text-4xl font-normal leading-[1.15] text-[#29231F] sm:text-5xl lg:text-[3.35rem]">
                  &ldquo;Great events are remembered not just for how they look,{' '}
                  <span className="italic font-light text-[#B47A5E]">
                    but for how they make people feel.&rdquo;
                  </span>
                </h2>

                <p className="mt-7 max-w-2xl text-[15px] font-light leading-[1.9] text-[#29231F]/80 sm:text-base">
                  As an Event Management student at AAFT, Noida, Bhuvi Porwal approaches every
                  occasion as a living story—blending calm behind-the-scenes orchestration with
                  warm hospitality and thoughtful visual detail.
                </p>

                {/* Quick Authentic Pillars Strip */}
                <div className="mt-9 grid grid-cols-1 gap-4 border-y border-[#D5C4AE]/70 py-6 sm:grid-cols-3">
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.22em] text-[#B69A70]">
                      Academic Focus
                    </span>
                    <p className="mt-1 font-serif text-xl text-[#29231F]">AAFT, Noida</p>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.22em] text-[#B69A70]">
                      Core Disciplines
                    </span>
                    <p className="mt-1 font-serif text-xl text-[#29231F]">
                      {EXPERTISE_AREAS.length} Curated Skills
                    </p>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.22em] text-[#B69A70]">
                      Recognition
                    </span>
                    <p className="mt-1 font-serif text-xl text-[#29231F]">
                      {CERTIFICATES.length === 1
                        ? '1 Event Folio'
                        : `${CERTIFICATES.length} Event Folios`}
                    </p>
                  </div>
                </div>

                <div className="mt-8">
                  <Magnetic>
                    <button
                      type="button"
                      onClick={() => onNavigate('about')}
                      className="group relative inline-flex cursor-pointer items-center gap-3 overflow-hidden border border-[#29231F]/35 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#29231F] transition-all duration-300 hover:border-[#29231F] hover:bg-[#E8DCCB]/50"
                    >
                      <FoilSweep />
                      <span className="relative">Read Full Story</span>
                      <ArrowRight
                        className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                        strokeWidth={1.4}
                      />
                    </button>
                  </Magnetic>
                </div>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Exclusive Home Feature: Interactive Lookbook Showcase */}
      <section className="relative overflow-hidden border-t border-[#D5C4AE]/60 bg-[#29231F] py-24 text-[#FFFDF9] sm:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(182,154,112,0.14)_0%,transparent_70%)] blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span className="h-px w-8 bg-[#C9AE82]" />
                <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#C9AE82]">
                  Interactive Lookbook
                </span>
              </div>
              <h2 className="font-serif text-4xl font-normal text-[#FFFDF9] sm:text-5xl lg:text-6xl">
                Six Worlds of{' '}
                <span className="italic font-light text-[#C9AE82]">Execution</span>
              </h2>
            </div>

            {/* Lookbook Controls */}
            <div className="flex items-center gap-4">
              <span className="font-serif text-lg italic text-[#D5C4AE]">
                {String(lookbookIndex + 1).padStart(2, '0')} /{' '}
                {String(EXPERIENCES.length).padStart(2, '0')}
              </span>
              <Magnetic strength={0.2}>
                <button
                  type="button"
                  onClick={handlePrevLook}
                  aria-label="Previous event lookbook"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center border border-[#B69A70]/45 text-[#E8DCCB] transition-colors hover:border-[#C9AE82] hover:bg-[#B69A70]/15"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.4} />
                </button>
              </Magnetic>
              <Magnetic strength={0.2}>
                <button
                  type="button"
                  onClick={handleNextLook}
                  aria-label="Next event lookbook"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center border border-[#B69A70]/45 text-[#E8DCCB] transition-colors hover:border-[#C9AE82] hover:bg-[#B69A70]/15"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.4} />
                </button>
              </Magnetic>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentLook.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              className="grid grid-cols-1 items-center gap-10 border border-[#B69A70]/30 bg-[#211C19] p-5 sm:p-8 lg:grid-cols-12 lg:gap-12"
            >
              <div className="lg:col-span-7">
                <div className="overflow-hidden border border-[#B69A70]/30 bg-[#171310]">
                  <ExperienceStageMedia item={currentLook} aspectClass="aspect-[16/10]" />
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-serif text-4xl italic text-[#C9AE82]">
                    {currentLook.numeral}
                  </span>
                  {currentLook.badge && (
                    <span className="border border-[#C9AE82]/60 bg-[#C9AE82]/15 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-[#C9AE82]">
                      {currentLook.badge}
                    </span>
                  )}
                </div>
                <p className="mt-3 text-[11px] uppercase tracking-[0.24em] text-[#D5C4AE]/75">
                  {currentLook.role}
                </p>
                <h3 className="mt-2 font-serif text-3xl font-normal leading-tight text-[#FFFDF9] sm:text-4xl">
                  {currentLook.title}
                </h3>

                <div className="my-6 h-px w-12 bg-[#C9AE82]/70" />

                <p className="text-sm font-light leading-relaxed text-[#E8DCCB]/80">
                  Focus areas: {currentLook.responsibilities.join(' · ')}
                </p>

                <Magnetic>
                  <button
                    type="button"
                    onClick={() => onNavigate('experience')}
                    className="group relative mt-8 inline-flex cursor-pointer items-center gap-3 overflow-hidden bg-[#FFFDF9] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#29231F] transition-colors hover:bg-[#E8DCCB]"
                  >
                    <FoilSweep />
                    <span className="relative">Enter Experience Archive</span>
                    <ArrowUpRight className="relative h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </Magnetic>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dot / Progress Indicators with Shared Layout Highlight */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {EXPERIENCES.map((exp, idx) => {
              const active = idx === lookbookIndex;
              return (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => setLookbookIndex(idx)}
                  className={`relative cursor-pointer border px-4 py-2 text-[11px] uppercase tracking-[0.18em] transition-colors ${
                    active
                      ? 'border-transparent text-[#FFFDF9]'
                      : 'border-[#B69A70]/25 text-[#D5C4AE]/65 hover:border-[#B69A70]/60 hover:text-[#FFFDF9]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="lookbookPillActive"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 border border-[#C9AE82] bg-[#C9AE82]/15"
                    />
                  )}
                  <span className="relative z-10">
                    {exp.numeral}. {exp.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Exclusive Home Feature: Inside the Portfolio (Themed Chapter Directory) */}
      <section className="border-t border-[#29231F]/15 bg-[#F7EED3] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          <EditorialReveal>
            <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <div className="mb-3 flex items-center gap-3">
                  <Compass className="h-3.5 w-3.5 text-[#B47A5E]" strokeWidth={1.5} />
                  <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#B47A5E]">
                    Curated Chapters
                  </span>
                </div>
                <h2 className="font-serif text-4xl font-normal text-[#29231F] sm:text-5xl lg:text-6xl">
                  Inside the <span className="italic font-light text-[#B47A5E]">Portfolio</span>
                </h2>
              </div>

              <p className="max-w-md text-sm font-light leading-relaxed text-[#29231F]/75">
                Select a chapter below to explore Bhuvi&apos;s story, experience, skills, and
                credentials.
              </p>
            </div>
          </EditorialReveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {CHAPTER_DIRECTORY.map((chapter, idx) => (
              <EditorialReveal key={chapter.id} delay={0.07 * idx}>
                <TiltCard intensity={4} className="h-full">
                  <button
                    type="button"
                    onClick={() => onNavigate(chapter.id)}
                    className={`group relative flex h-full w-full cursor-pointer flex-col justify-between overflow-hidden border p-8 sm:p-10 text-left transition-all duration-500 hover:shadow-[0_22px_50px_rgba(41,35,31,0.12)] ${chapter.toneClass}`}
                  >
                    <FoilSweep light={chapter.id === 'experience'} />
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-serif text-2xl italic text-[#B69A70]">
                          {chapter.num}
                        </span>
                        <span className="border border-current/25 px-3 py-1 text-[10px] uppercase tracking-[0.2em] opacity-80">
                          {chapter.themeTag}
                        </span>
                      </div>

                      <h3 className="mt-7 font-serif text-3xl font-normal leading-snug">
                        {chapter.title}
                      </h3>
                      <p className="mt-3 text-sm font-light leading-relaxed opacity-80">
                        {chapter.teaser}
                      </p>
                    </div>

                    <div className="mt-8 flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.2em] text-[#B69A70]">
                      <span>Enter Chapter</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </div>
                  </button>
                </TiltCard>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Exclusive Home Feature: Visual Triptych ("The Aesthetic Lens") */}
      <section className="border-t border-[#29231F]/15 bg-[#FAF3DF] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#B47A5E]">
                The Aesthetic Lens
              </span>
              <h2 className="mt-2 font-serif text-3xl font-normal text-[#29231F] sm:text-4xl">
                Creative Inspirations
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('certificates')}
              className="inline-flex cursor-pointer items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#B47A5E] hover:text-[#29231F] transition-colors"
            >
              <Award className="h-4 w-4" strokeWidth={1.4} />
              <span>View Certifications</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {CREATIVE_INTERESTS.map((item) => (
              <div
                key={item.id}
                data-cursor="image"
                className="group relative aspect-[4/3] overflow-hidden border border-[#D5C4AE]/70 bg-[#E8DCCB]"
              >
                <FoilSweep light />
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.07]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#29231F]/85 via-[#29231F]/25 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-[#FFFDF9] transition-transform duration-500 group-hover:-translate-y-1">
                  <span className="font-serif text-sm italic text-[#D5C4AE]">{item.index}</span>
                  <p className="mt-1 font-serif text-xl leading-snug">{item.title}</p>
                  <div className="mt-2.5 h-px w-10 bg-[#C9AE82] transition-all duration-500 md:w-0 md:group-hover:w-14" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Flagship Closing Invitation Band */}
      <section className="border-t border-[#29231F]/15 bg-[#F7EED3] py-20 sm:py-24">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-10 px-6 sm:px-10 lg:flex-row lg:items-center lg:px-14">
          <div className="max-w-2xl">
            <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#B47A5E]">
              Private Inquiries
            </span>
            <h2 className="mt-3 font-serif text-4xl font-normal leading-tight text-[#29231F] sm:text-5xl">
              Let&apos;s Create Something{' '}
              <span className="italic font-light text-[#B47A5E]">Unforgettable.</span>
            </h2>
            <div className="mt-6 flex flex-wrap items-center gap-6 text-sm text-[#29231F]/85">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-flex items-center gap-2 hover:text-[#9A7D54] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#B69A70]" strokeWidth={1.4} />
                <span>{CONTACT_INFO.email}</span>
              </a>
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center gap-2 hover:text-[#9A7D54] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#B69A70]" strokeWidth={1.4} />
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <Magnetic>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="group relative inline-flex cursor-pointer items-center gap-3 overflow-hidden bg-[#29231F] px-8 py-4 text-xs font-medium uppercase tracking-[0.22em] text-[#FFFDF9] transition-colors hover:bg-[#3A312C]"
            >
              <FoilSweep light />
              <span className="relative">Get in Touch</span>
              <ArrowUpRight className="relative h-4 w-4 text-[#D5C4AE] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </Magnetic>
        </div>
      </section>
    </div>
  );
}
