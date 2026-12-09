import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Clock,
  Compass,
  Handshake,
  Layers,
  MessageSquare,
  Palette,
  Users,
  Utensils,
  X,
} from 'lucide-react';
import { EXPERTISE_AREAS, ExpertiseItem, TabId } from '../../data/portfolio';
import { EDITORIAL_EASE } from '../Reveal';
import { FoilSweep, Magnetic, SpotlightCard } from '../LuxuryEffects';
import { ChapterPager } from './ChapterPager';

const ICON_MAP: Record<ExpertiseItem['iconName'], typeof CalendarCheck> = {
  calendar: CalendarCheck,
  users: Users,
  handshake: Handshake,
  clock: Clock,
  layers: Layers,
  message: MessageSquare,
  palette: Palette,
  utensils: Utensils,
  compass: Compass,
};

interface ExpertiseChapterViewProps {
  onNavigate: (tab: TabId) => void;
}

/**
 * Dedicated EXPERTISE interface: Architectural Bento Blueprint + Interactive Explanation Pop-up
 */
export function ExpertiseChapterView({ onNavigate }: ExpertiseChapterViewProps) {
  const [modalItemIndex, setModalItemIndex] = useState<number | null>(null);

  const featured = EXPERTISE_AREAS[0];
  const topRightPair = EXPERTISE_AREAS.slice(1, 3);
  const midRightTrio = EXPERTISE_AREAS.slice(3, 6);
  const bottomTrio = EXPERTISE_AREAS.slice(6, 9);

  const activeModalItem =
    modalItemIndex !== null ? EXPERTISE_AREAS[modalItemIndex] : null;
  const ActiveModalIcon = activeModalItem ? ICON_MAP[activeModalItem.iconName] : null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalItemIndex(null);
      } else if (e.key === 'ArrowRight' && modalItemIndex !== null) {
        setModalItemIndex((prev) =>
          prev === null ? null : (prev + 1) % EXPERTISE_AREAS.length
        );
      } else if (e.key === 'ArrowLeft' && modalItemIndex !== null) {
        setModalItemIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + EXPERTISE_AREAS.length) % EXPERTISE_AREAS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalItemIndex]);

  const FeaturedIcon = ICON_MAP[featured.iconName];

  return (
    <div className="min-h-screen bg-[#F7EED3] text-[#29231F] pt-28 sm:pt-32">
      <section className="mx-auto max-w-7xl px-6 pb-24 sm:px-10 lg:px-14">
        {/* Top Editorial Header matching About Cream & Espresso Theme */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
          className="mb-12 border-b border-[#29231F]/20 pb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-8 bg-[#B47A5E]" />
              <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#B47A5E]">
                Chapter 03 · Studio Blueprint
              </span>
            </div>
            <h1 className="font-serif text-5xl font-normal tracking-[-0.015em] text-[#29231F] sm:text-6xl lg:text-7xl">
              Areas of <span className="italic font-light text-[#B47A5E]">Expertise</span>
            </h1>
          </div>

          <div className="max-w-xs md:text-right">
            <p className="text-sm font-light leading-relaxed text-[#29231F]/75">
              Nine core disciplines uniting artistic sensibility with composed on-ground execution.
            </p>
            <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.22em] text-[#B47A5E]">
              Click any discipline to explore details
            </p>
          </div>
        </motion.div>

        {/* Architectural Bento Grid (01 Tall Left + 02/03 Top Right + 04/05/06 Mid Right + 07/08/09 Bottom Row) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1, ease: EDITORIAL_EASE }}
          className="border-t border-l border-[#29231F]/20"
        >
          {/* Upper Bento Mosaic */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Tall Featured Left Card (01) */}
            <div className="lg:col-span-5 border-r border-b border-[#29231F]/20 bg-[#EFE2BE]">
              <SpotlightCard className="flex h-full flex-col justify-between p-8 sm:p-11">
                <div>
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center bg-[#29231F] text-[#F7EED3] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                      <FeaturedIcon className="h-5 w-5" strokeWidth={1.35} />
                    </div>
                    <span className="font-serif text-sm italic text-[#B47A5E]">
                      {featured.index}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setModalItemIndex(0)}
                    className="mt-10 block w-full cursor-pointer text-left focus:outline-none"
                  >
                    <h2 className="font-serif text-3xl font-normal leading-tight text-[#29231F] transition-colors hover:text-[#B47A5E] sm:text-[2.3rem]">
                      {featured.title}
                    </h2>
                    <p className="mt-5 text-[15px] font-light leading-[1.8] text-[#29231F]/80">
                      {featured.summary}
                    </p>
                  </button>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-3 pt-4">
                  <Magnetic>
                    <button
                      type="button"
                      onClick={() => setModalItemIndex(0)}
                      className="group/btn relative inline-flex cursor-pointer items-center gap-2 overflow-hidden border border-[#29231F]/40 bg-[#FAF3DF] px-5 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#29231F] transition-all duration-300 hover:border-[#29231F] hover:bg-[#29231F] hover:text-[#F7EED3]"
                    >
                      <FoilSweep />
                      <span className="relative">Explore Details</span>
                      <ArrowUpRight className="relative h-3.5 w-3.5" />
                    </button>
                  </Magnetic>

                  <button
                    type="button"
                    onClick={() => onNavigate('experience')}
                    className="inline-flex cursor-pointer items-center gap-1.5 px-3 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#B47A5E] transition-colors hover:text-[#29231F]"
                  >
                    <span>See in Experience</span>
                  </button>
                </div>
              </SpotlightCard>
            </div>

            {/* Right Mosaic Column (02-03 on top, 04-06 below) */}
            <div className="lg:col-span-7 flex flex-col">
              {/* Row A: 2 Cards (02, 03) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 flex-1">
                {topRightPair.map((area, idx) => {
                  const Icon = ICON_MAP[area.iconName];
                  const globalIndex = idx + 1;
                  return (
                    <button
                      key={area.id}
                      type="button"
                      onClick={() => setModalItemIndex(globalIndex)}
                      className="cursor-pointer border-r border-b border-[#29231F]/20 bg-[#FAF3DF] text-left focus:outline-none"
                    >
                      <SpotlightCard className="flex h-full flex-col justify-between p-8 sm:p-9 transition-colors duration-300 hover:bg-[#FFFDF7]">
                        <div className="flex items-start justify-between">
                          <div className="flex h-11 w-11 items-center justify-center border border-[#29231F]/20 bg-[#F7EED3] text-[#B47A5E] transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:border-[#B47A5E]">
                            <Icon className="h-5 w-5" strokeWidth={1.3} />
                          </div>
                          <span className="font-serif text-sm italic text-[#B47A5E]">
                            {area.index}
                          </span>
                        </div>

                        <div className="mt-10">
                          <h3 className="font-serif text-2xl font-normal leading-snug text-[#29231F] sm:text-[1.65rem]">
                            {area.title}
                          </h3>
                          <span className="mt-4 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#B47A5E] opacity-80 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                            <span>View Detail</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </span>
                        </div>
                      </SpotlightCard>
                    </button>
                  );
                })}
              </div>

              {/* Row B: 3 Cards (04, 05, 06) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 flex-1">
                {midRightTrio.map((area, idx) => {
                  const Icon = ICON_MAP[area.iconName];
                  const globalIndex = idx + 3;
                  return (
                    <button
                      key={area.id}
                      type="button"
                      onClick={() => setModalItemIndex(globalIndex)}
                      className="cursor-pointer border-r border-b border-[#29231F]/20 bg-[#FAF3DF] text-left focus:outline-none"
                    >
                      <SpotlightCard className="flex h-full flex-col justify-between p-7 sm:p-8 transition-colors duration-300 hover:bg-[#FFFDF7]">
                        <div className="flex items-start justify-between">
                          <div className="flex h-10 w-10 items-center justify-center border border-[#29231F]/20 bg-[#F7EED3] text-[#B47A5E] transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:border-[#B47A5E]">
                            <Icon className="h-4 w-4" strokeWidth={1.3} />
                          </div>
                          <span className="font-serif text-sm italic text-[#B47A5E]">
                            {area.index}
                          </span>
                        </div>

                        <div className="mt-9">
                          <h3 className="font-serif text-[1.4rem] font-normal leading-snug text-[#29231F]">
                            {area.title}
                          </h3>
                          <span className="mt-3.5 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#B47A5E] opacity-80 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                            <span>View Detail</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </span>
                        </div>
                      </SpotlightCard>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Full-Width Architectural Trio (07, 08, 09) */}
          <div className="grid grid-cols-1 sm:grid-cols-3">
            {bottomTrio.map((area, idx) => {
              const Icon = ICON_MAP[area.iconName];
              const globalIndex = idx + 6;
              return (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => setModalItemIndex(globalIndex)}
                  className="cursor-pointer border-r border-b border-[#29231F]/20 bg-[#FAF3DF] text-left focus:outline-none"
                >
                  <SpotlightCard className="flex h-full flex-col justify-between p-8 sm:p-9 transition-colors duration-300 hover:bg-[#FFFDF7]">
                    <div className="flex items-start justify-between">
                      <div className="flex h-11 w-11 items-center justify-center border border-[#29231F]/20 bg-[#F7EED3] text-[#B47A5E] transition-colors group-hover:border-[#B47A5E]">
                        <Icon className="h-5 w-5" strokeWidth={1.3} />
                      </div>
                      <span className="font-serif text-sm italic text-[#B47A5E]">
                        {area.index}
                      </span>
                    </div>

                    <div className="mt-8">
                      <h3 className="font-serif text-2xl font-normal leading-snug text-[#29231F]">
                        {area.title}
                      </h3>
                      <span className="mt-3.5 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#B47A5E] opacity-80 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                        <span>View Detail</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </span>
                    </div>
                  </SpotlightCard>
                </button>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* Interactive Expertise Explanation Pop-Up Modal */}
      <AnimatePresence>
        {activeModalItem && ActiveModalIcon && modalItemIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            onClick={() => setModalItemIndex(null)}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-[#29231F]/55 px-4 py-6 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="expertise-modal-title"
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl border border-[#29231F]/25 bg-[#FAF3DF] p-7 sm:p-10 shadow-[0_30px_80px_rgba(41,35,31,0.28)]"
            >
              {/* Delicate rose-copper corner hairlines */}
              <span className="pointer-events-none absolute top-3 left-3 h-3.5 w-3.5 border-t border-l border-[#B47A5E]" />
              <span className="pointer-events-none absolute top-3 right-3 h-3.5 w-3.5 border-t border-r border-[#B47A5E]" />
              <span className="pointer-events-none absolute bottom-3 left-3 h-3.5 w-3.5 border-b border-l border-[#B47A5E]" />
              <span className="pointer-events-none absolute bottom-3 right-3 h-3.5 w-3.5 border-b border-r border-[#B47A5E]" />

              {/* Top Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-[#29231F]/15 pb-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#29231F] text-[#F7EED3]">
                    <ActiveModalIcon className="h-5 w-5" strokeWidth={1.35} />
                  </div>
                  <div>
                    <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#B47A5E]">
                      Discipline {activeModalItem.index} of 09
                    </span>
                    <h2
                      id="expertise-modal-title"
                      className="mt-1 font-serif text-2xl sm:text-3xl font-normal text-[#29231F]"
                    >
                      {activeModalItem.title}
                    </h2>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setModalItemIndex(null)}
                  aria-label="Close expertise explanation"
                  className="cursor-pointer p-1.5 text-[#29231F]/65 transition-colors hover:text-[#29231F]"
                >
                  <X className="h-5 w-5" strokeWidth={1.4} />
                </button>
              </div>

              {/* Explanation Body */}
              <div className="mt-6 space-y-6">
                <p className="text-[15px] sm:text-base font-light leading-[1.85] text-[#29231F]/85">
                  {activeModalItem.summary}
                </p>

                <div className="border border-[#29231F]/15 bg-[#F7EED3] p-5">
                  <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#B47A5E]">
                    Key Focus Areas
                  </span>
                  <ul className="mt-3 space-y-2.5">
                    {activeModalItem.focusPoints.map((point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm font-light leading-relaxed text-[#29231F]/85"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#B47A5E]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <span className="block text-[10px] font-medium uppercase tracking-[0.24em] text-[#B47A5E]">
                    Applied Across
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {activeModalItem.appliedIn.map((tag) => (
                      <span
                        key={tag}
                        className="border border-[#29231F]/20 bg-[#F7EED3] px-3 py-1 text-xs font-light text-[#29231F]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Modal Navigation */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#29231F]/15 pt-5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setModalItemIndex(
                        (modalItemIndex - 1 + EXPERTISE_AREAS.length) %
                          EXPERTISE_AREAS.length
                      )
                    }
                    aria-label="Previous expertise"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[#29231F]/25 text-[#29231F] transition-colors hover:border-[#29231F] hover:bg-[#F7EED3]"
                  >
                    <ArrowLeft className="h-4 w-4" strokeWidth={1.4} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setModalItemIndex((modalItemIndex + 1) % EXPERTISE_AREAS.length)
                    }
                    aria-label="Next expertise"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[#29231F]/25 text-[#29231F] transition-colors hover:border-[#29231F] hover:bg-[#F7EED3]"
                  >
                    <ArrowRight className="h-4 w-4" strokeWidth={1.4} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setModalItemIndex(null);
                    onNavigate('experience');
                  }}
                  className="inline-flex cursor-pointer items-center gap-2 bg-[#29231F] px-5 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F7EED3] transition-colors hover:bg-[#3A312C]"
                >
                  <span>View in Experience</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#C9AE82]" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ChapterPager
        nextTab="certificates"
        nextLabel="Certifications & Participation"
        onNavigate={onNavigate}
      />
    </div>
  );
}
