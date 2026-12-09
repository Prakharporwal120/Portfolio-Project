import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Compass, GraduationCap, Palette, Sparkles } from 'lucide-react';
import {
  ABOUT_PARAGRAPHS,
  CREATIVE_INTERESTS,
  EXPERTISE_AREAS,
  TabId,
} from '../../data/portfolio';
import { EDITORIAL_EASE, EditorialReveal, ImageReveal } from '../Reveal';
import { FoilSweep, Magnetic, SpotlightCard, TiltCard } from '../LuxuryEffects';
import { ChapterPager } from './ChapterPager';

interface AboutChapterViewProps {
  onNavigate: (tab: TabId) => void;
}

const RESUME_HIGHLIGHTS = [
  {
    icon: GraduationCap,
    label: 'Education',
    title: 'AAFT, Noida',
    detail: 'Event Management Student',
  },
  {
    icon: Compass,
    label: 'Internship & Events',
    title: 'Infinity Eventz & Live Events',
    detail: 'Event Manager Intern · Weddings · Live Concerts · Corporate & Expo Events',
  },
  {
    icon: Sparkles,
    label: 'Core Strengths',
    title: 'Behind-the-Scenes Execution',
    detail: 'Décor Planning · Guest Hospitality · Vendor & Technical Coordination',
  },
  {
    icon: Palette,
    label: 'Creative Pursuits',
    title: 'Artistry & Craft',
    detail: 'Culinary Exploration · Painting & Art Forms · Venue Aesthetics',
  },
];

/**
 * Dedicated ABOUT interface: Signature Poster Showcase + Resume Dossier
 */
export function AboutChapterView({ onNavigate }: AboutChapterViewProps) {
  const posterRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: posterRef,
    offset: ['start start', 'end start'],
  });
  const scrollBgY = useTransform(scrollYProgress, [0, 1], ['0px', '36px']);
  const scrollPortraitY = useTransform(scrollYProgress, [0, 1], ['0px', '-22px']);

  const bgShiftX = useSpring(0, { stiffness: 120, damping: 24 });
  const bgShiftY = useSpring(0, { stiffness: 120, damping: 24 });
  const fgShiftX = useSpring(0, { stiffness: 140, damping: 22 });
  const fgShiftY = useSpring(0, { stiffness: 140, damping: 22 });

  const handlePosterMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = posterRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    bgShiftX.set(-nx * 14);
    bgShiftY.set(-ny * 10);
    fgShiftX.set(nx * 12);
    fgShiftY.set(ny * 8);
  };

  const handlePosterLeave = () => {
    bgShiftX.set(0);
    bgShiftY.set(0);
    fgShiftX.set(0);
    fgShiftY.set(0);
  };

  return (
    <div className="min-h-screen bg-[#F7EED3] text-[#29231F] pt-20 sm:pt-24">
      {/* 1. Signature Poster Cover with Interactive Depth Parallax */}
      <section
        ref={posterRef}
        onMouseMove={handlePosterMove}
        onMouseLeave={handlePosterLeave}
        className="relative overflow-hidden bg-[#F7EED3] pt-10 sm:pt-14"
      >
        {/* Subtle breathing halo behind arched portrait */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.55, 0.9, 0.55], scale: [1, 1.07, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute bottom-12 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(180,122,94,0.22)_0%,transparent_72%)] blur-2xl"
        />

        <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 sm:px-8">
          {/* Top Centered Name */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
            className="text-center font-sans text-base font-light tracking-[0.22em] uppercase text-[#29231F]/85 sm:text-xl"
          >
            Bhuvi Porwal
          </motion.p>

          {/* Monumental Display Headline + Flowing Script Overlay */}
          <motion.div
            style={{ y: scrollBgY }}
            className="relative mt-2 flex w-full flex-col items-center justify-center select-none"
          >
            <motion.h1
              style={{ x: bgShiftX, y: bgShiftY }}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.08, ease: EDITORIAL_EASE }}
              className="text-center font-display text-[20vw] leading-[0.86] tracking-[0.015em] uppercase text-[#29231F] sm:text-[18vw] lg:text-[11.5rem] xl:text-[13rem]"
            >
              ABOUT ME
            </motion.h1>

            {/* Flowing Signature Script Across Headline */}
            <motion.div
              style={{ x: fgShiftX, y: fgShiftY }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.25, ease: EDITORIAL_EASE }}
              className="pointer-events-none absolute top-[52%] left-1/2 z-10 flex w-full -translate-x-1/2 -translate-y-1/2 items-center justify-center"
            >
              <span
                className="font-script text-[13vw] leading-none text-[#B47A5E] sm:text-[10vw] lg:text-[6.8rem] xl:text-[7.5rem]"
                style={{
                  textShadow: '0 2px 14px rgba(247, 238, 211, 0.45)',
                }}
              >
                Event Curator
              </span>
            </motion.div>

            {/* Delicate Pen Flourish SVG (Mobile + Desktop) */}
            <motion.svg
              initial={{ opacity: 0, pathLength: 0 }}
              animate={{ opacity: 0.9, pathLength: 1 }}
              transition={{ duration: 1.2, delay: 0.4, ease: EDITORIAL_EASE }}
              viewBox="0 0 180 60"
              className="pointer-events-none absolute right-[1%] top-[46%] z-10 h-10 w-20 text-[#B47A5E] sm:right-[4%] sm:top-[44%] sm:h-14 sm:w-32 lg:right-[7%]"
              fill="none"
            >
              <path
                d="M10 42 C 50 42, 85 26, 128 32 C 148 35, 160 22, 168 12"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path d="M162 10 L 172 8 L 169 18 Z" fill="currentColor" opacity="0.85" />
            </motion.svg>
          </motion.div>

          {/* Center Arched Portrait Rising Over Espresso Curves */}
          <motion.div
            style={{ x: fgShiftX, y: scrollPortraitY }}
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.22, ease: EDITORIAL_EASE }}
            className="relative z-20 -mt-5 sm:-mt-10 lg:-mt-14"
          >
            <div
              data-cursor="image"
              className="group relative mx-auto w-56 sm:w-68 md:w-76 overflow-hidden rounded-t-full border-[5px] border-[#F7EED3] bg-[#29231F] shadow-[0_26px_65px_rgba(41,35,31,0.22)] ring-1 ring-[#B69A70]/65"
            >
              <FoilSweep light />
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src="/images/bhuvi-porwal.jpg"
                  alt="Bhuvi Porwal — Event Management & Creative Curation"
                  className="h-full w-full object-cover object-[50%_14%] transition-transform duration-700 group-hover:scale-[1.05]"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Sweeping Organic Espresso Wave Ribbons at Bottom */}
        <div className="pointer-events-none relative z-10 -mt-24 sm:-mt-32 lg:-mt-36 w-full overflow-hidden">
          <svg
            viewBox="0 0 1440 210"
            preserveAspectRatio="none"
            className="block h-28 w-full sm:h-40 lg:h-48"
          >
            <path
              d="M0,42 C240,125 470,185 720,185 C980,185 1210,120 1440,55 L1440,86 C1210,145 975,198 720,198 C465,198 235,148 0,74 Z"
              fill="#29231F"
            />
            <path
              d="M0,104 C280,175 510,205 720,205 C930,205 1170,170 1440,96 L1440,210 L0,210 Z"
              fill="#29231F"
            />
          </svg>
        </div>
      </section>

      {/* 2. Dark Espresso Identity Strip Immediately Below Waves */}
      <section className="bg-[#29231F] pb-16 pt-4 text-[#FFFDF9]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 text-center sm:flex-row sm:px-10 sm:text-left">
          <div>
            <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#C9AE82]">
              Event Management · AAFT, Noida
            </span>
            <p className="mt-1.5 font-serif text-2xl italic text-[#F8F5EF] sm:text-3xl">
              &ldquo;Great events are remembered not just for how they look, but for how they make
              people feel.&rdquo;
            </p>
          </div>

          <Magnetic>
            <button
              type="button"
              onClick={() => onNavigate('experience')}
              className="group relative inline-flex shrink-0 cursor-pointer items-center gap-2.5 overflow-hidden border border-[#C9AE82]/60 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#F8F5EF] transition-colors hover:border-[#C9AE82] hover:bg-[#C9AE82]/15"
            >
              <FoilSweep light />
              <span className="relative">Explore Experience</span>
              <ArrowUpRight className="relative h-4 w-4 text-[#C9AE82] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </Magnetic>
        </div>
      </section>

      {/* 3. Resume-Based Narrative & Profile Snapshot (Balanced Cream & Espresso Theme) */}
      <section className="bg-[#F7EED3] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Left Column: Balanced Editorial Story Card */}
            <div className="lg:col-span-6 flex">
              <EditorialReveal className="flex w-full">
                <SpotlightCard className="flex w-full border border-[#29231F]/20 bg-[#FAF3DF] p-8 sm:p-10 shadow-[0_18px_45px_rgba(41,35,31,0.05)]">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="mb-4 flex items-center gap-3">
                        <span className="h-px w-8 bg-[#B47A5E]" />
                        <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#B47A5E]">
                          Personal Story
                        </span>
                      </div>

                      <h2 className="font-serif text-4xl font-normal text-[#29231F] sm:text-5xl">
                        Behind Every{' '}
                        <span className="italic font-light text-[#B47A5E]">Experience</span>
                      </h2>

                      <div className="mt-7 space-y-5">
                        {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                          <p
                            key={index}
                            className={`leading-[1.85] text-[#29231F]/85 ${
                              index === 0
                                ? 'font-serif text-2xl sm:text-[1.65rem] leading-[1.5] text-[#29231F]'
                                : 'text-[15px] font-light'
                            }`}
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </div>

                    {/* Signature Anchor matching Poster Script */}
                    <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-[#29231F]/15 pt-6">
                      <span className="font-script text-4xl leading-none text-[#B47A5E]">
                        Bhuvi Porwal
                      </span>
                      <span className="text-[11px] uppercase tracking-[0.22em] text-[#29231F]/65">
                        AAFT, Noida · Event Management
                      </span>
                    </div>
                  </div>
                </SpotlightCard>
              </EditorialReveal>
            </div>

            {/* Right Column: 2x2 Resume Highlights + Espresso Skillset Card */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {RESUME_HIGHLIGHTS.map((card, idx) => {
                  const Icon = card.icon;
                  return (
                    <EditorialReveal key={card.label} delay={0.06 * idx} className="flex">
                      <SpotlightCard className="w-full border border-[#29231F]/20 bg-[#FAF3DF] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B47A5E] hover:bg-[#FFFDF7]">
                        <div className="flex h-full flex-col justify-between">
                          <div>
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#B47A5E]">
                                {card.label}
                              </span>
                              <Icon
                                className="h-4 w-4 text-[#B47A5E] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                                strokeWidth={1.5}
                              />
                            </div>
                            <h3 className="mt-3 font-serif text-2xl leading-snug text-[#29231F]">
                              {card.title}
                            </h3>
                          </div>
                          <p className="mt-3 text-xs sm:text-[13px] font-light leading-relaxed text-[#29231F]/75">
                            {card.detail}
                          </p>
                        </div>
                      </SpotlightCard>
                    </EditorialReveal>
                  );
                })}
              </div>

              {/* Espresso Contrast Skillset Card */}
              <EditorialReveal delay={0.28}>
                <div className="border border-[#29231F] bg-[#29231F] p-6 sm:p-7 text-[#F7EED3]">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#C9AE82]">
                      Skillset Summary
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate('expertise')}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#F7EED3]/80 underline-offset-4 transition-colors hover:text-[#C9AE82] hover:underline"
                    >
                      <span>Full Grid</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </button>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {EXPERTISE_AREAS.map((skill) => (
                      <motion.span
                        key={skill.id}
                        whileHover={{ y: -2, scale: 1.03 }}
                        transition={{ duration: 0.2 }}
                        onClick={() => onNavigate('expertise')}
                        className="cursor-pointer border border-[#C9AE82]/35 bg-[#211C19]/70 px-3 py-1.5 text-[11px] font-light text-[#F7EED3]/90 transition-colors hover:border-[#C9AE82] hover:bg-[#C9AE82]/15 hover:text-[#FFFDF9]"
                      >
                        {skill.title}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Beyond the Events Gallery (Matching Dark Espresso & Cream Contrast) */}
      <section className="border-t border-[#C9AE82]/25 bg-[#29231F] py-20 text-[#F7EED3] sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          <EditorialReveal>
            <div className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#C9AE82]">
                  Personal Creative Palette
                </span>
                <h2 className="mt-2 font-serif text-3xl font-normal text-[#F7EED3] sm:text-5xl">
                  Beyond the <span className="italic font-light text-[#C9AE82]">Events</span>
                </h2>
              </div>
              <p className="text-sm font-light text-[#F7EED3]/75">
                Creative practices beyond event coordination.
              </p>
            </div>
          </EditorialReveal>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {CREATIVE_INTERESTS.map((interest, idx) => (
              <figure key={interest.id} className="group">
                <ImageReveal delay={0.08 * idx}>
                  <TiltCard intensity={4}>
                    <div
                      data-cursor="image"
                      className="relative overflow-hidden border border-[#C9AE82]/35 bg-[#211C19] p-2.5 transition-all duration-500 group-hover:border-[#C9AE82]"
                    >
                      <FoilSweep light />
                      <div className="aspect-[3/4] overflow-hidden bg-[#1A1613]">
                        <img
                          src={interest.image}
                          alt={interest.imageAlt}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                        />
                      </div>
                    </div>
                  </TiltCard>
                </ImageReveal>
                <figcaption className="mt-4 flex items-baseline gap-3 border-t border-[#C9AE82]/30 pt-3 transition-colors group-hover:border-[#C9AE82]">
                  <span className="font-serif text-base italic text-[#C9AE82]">
                    {interest.index}
                  </span>
                  <span className="font-serif text-xl text-[#F7EED3]">{interest.title}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <ChapterPager
        nextTab="experience"
        nextLabel="Experience & Execution"
        onNavigate={onNavigate}
        dark
      />
    </div>
  );
}
