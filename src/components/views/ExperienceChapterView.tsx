import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EXPERIENCES, TabId } from '../../data/portfolio';
import { EDITORIAL_EASE } from '../Reveal';
import { ChapterPager } from './ChapterPager';

interface ExperienceChapterViewProps {
  onNavigate: (tab: TabId) => void;
}

/**
 * Dedicated EXPERIENCE interface: Midnight Espresso & Candlelit Gold Dark Luxury Theme
 */
export function ExperienceChapterView({ onNavigate }: ExperienceChapterViewProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = EXPERIENCES[selectedIndex];

  return (
    <div className="min-h-screen bg-[#211C19] text-[#FFFDF9] pt-28 sm:pt-32">
      {/* Warm atmospheric candlelight glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-20 right-[-10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(182,154,112,0.14)_0%,transparent_70%)] blur-3xl"
      />

      <section className="relative mx-auto max-w-7xl px-6 pb-20 sm:px-10 lg:px-14">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
          className="mb-12 border-b border-[#B69A70]/30 pb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-8 bg-[#B69A70]" />
              <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#C9AE82]">
                Chapter 02 · Candlelit Archive
              </span>
            </div>
            <h1 className="font-serif text-5xl font-normal tracking-[-0.015em] text-[#FFFDF9] sm:text-6xl lg:text-7xl">
              My <span className="italic font-light text-[#C9AE82]">Journey</span>
            </h1>
          </div>

          <p className="max-w-md text-sm font-light leading-relaxed text-[#E8DCCB]/75">
            Select a chapter below to explore each event environment in spotlight view.
          </p>
        </motion.div>

        {/* Interactive Chapter Selector Tabs */}
        <div className="mb-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {EXPERIENCES.map((exp, idx) => {
            const active = idx === selectedIndex;
            return (
              <button
                key={exp.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`group cursor-pointer border p-5 text-left transition-all duration-300 ${
                  active
                    ? 'border-[#C9AE82] bg-[#2D2520] shadow-[0_14px_40px_rgba(0,0,0,0.28)]'
                    : 'border-[#B69A70]/25 bg-[#26201C]/70 hover:border-[#B69A70]/60 hover:bg-[#2B241F]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif text-lg italic text-[#C9AE82]">{exp.numeral}</span>
                  {exp.badge ? (
                    <span className="border border-[#C9AE82]/50 bg-[#C9AE82]/10 px-2 py-0.5 text-[9px] uppercase tracking-[0.18em] text-[#C9AE82]">
                      {exp.badge}
                    </span>
                  ) : (
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-colors ${
                        active ? 'bg-[#C9AE82]' : 'bg-[#B69A70]/30 group-hover:bg-[#B69A70]/70'
                      }`}
                    />
                  )}
                </div>
                <p className="mt-3 font-serif text-xl leading-snug text-[#FFFDF9]">{exp.title}</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#D5C4AE]/70">
                  {exp.role}
                </p>
              </button>
            );
          })}
        </div>

        {/* Interactive Widescreen Spotlight Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="grid grid-cols-1 items-center gap-10 border border-[#B69A70]/35 bg-[#29231F] p-6 sm:p-10 lg:grid-cols-12 lg:gap-14"
          >
            <div className="lg:col-span-7">
              <div
                data-cursor="image"
                className="overflow-hidden border border-[#B69A70]/40 bg-[#1B1714] p-2.5"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#15110E]">
                  {current.isPortrait && (
                    <img
                      src={current.image}
                      alt=""
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-2xl"
                    />
                  )}
                  <img
                    src={current.image}
                    alt={current.imageAlt}
                    className={`relative z-10 h-full w-full transition-transform duration-700 hover:scale-[1.03] ${
                      current.isPortrait ? 'object-contain' : 'object-cover'
                    }`}
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-serif text-3xl italic text-[#C9AE82]">
                  Chapter {current.numeral}
                </span>
                {current.badge && (
                  <span className="border border-[#C9AE82]/60 bg-[#C9AE82]/15 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-[#C9AE82]">
                    {current.badge}
                  </span>
                )}
              </div>
              <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.26em] text-[#D5C4AE]/80">
                {current.role}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-normal leading-tight text-[#FFFDF9] sm:text-4xl">
                {current.title}
              </h2>

              <div className="my-6 h-px w-14 bg-[#C9AE82]/70" />

              <p className="mb-4 text-[11px] uppercase tracking-[0.22em] text-[#C9AE82]">
                Key Responsibilities
              </p>

              <ul className="space-y-3">
                {current.responsibilities.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3.5 text-[15px] font-light leading-relaxed text-[#F8F5EF]/85"
                  >
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#C9AE82]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      <ChapterPager
        nextTab="expertise"
        nextLabel="Areas of Expertise"
        onNavigate={onNavigate}
        dark
      />
    </div>
  );
}
