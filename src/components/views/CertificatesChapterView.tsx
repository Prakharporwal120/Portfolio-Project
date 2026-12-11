import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Calendar,
  MapPin,
  Maximize2,
  Mic2,
  Sparkles,
  X,
} from 'lucide-react';
import { CERTIFICATES, HOSTED_EVENTS, TabId } from '../../data/portfolio';
import { EDITORIAL_EASE } from '../Reveal';
import { FoilSweep, Magnetic, TiltCard } from '../LuxuryEffects';
import { ChapterPager } from './ChapterPager';

interface CertificatesChapterViewProps {
  onNavigate: (tab: TabId) => void;
}

/**
 * Dedicated CERTIFICATES interface: Heritage Sand & Parchment Folio Vault Theme
 */
export function CertificatesChapterView({ onNavigate }: CertificatesChapterViewProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [hostedIndex, setHostedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const selectedCert = CERTIFICATES[selectedIndex];
  const selectedHosted = HOSTED_EVENTS[hostedIndex];

  const handlePrevHosted = () => {
    setHostedIndex((prev) => (prev === 0 ? HOSTED_EVENTS.length - 1 : prev - 1));
  };

  const handleNextHosted = () => {
    setHostedIndex((prev) => (prev === HOSTED_EVENTS.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
      } else if (e.key === 'ArrowLeft') {
        setHostedIndex((prev) => (prev === 0 ? HOSTED_EVENTS.length - 1 : prev - 1));
      } else if (e.key === 'ArrowRight') {
        setHostedIndex((prev) => (prev === HOSTED_EVENTS.length - 1 ? 0 : prev + 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  return (
    <div className="min-h-screen bg-[#F7EED3] text-[#29231F] pt-28 sm:pt-32">
      <section className="mx-auto max-w-7xl px-6 pb-20 sm:px-10 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
          className="mb-12 border-b border-[#29231F]/20 pb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-8 bg-[#B47A5E]" />
              <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#B47A5E]">
                Chapter 04 · Recognition
              </span>
            </div>
            <h1 className="font-serif text-5xl font-normal tracking-[-0.015em] text-[#29231F] sm:text-6xl lg:text-7xl">
              Certifications &amp;{' '}
              <span className="italic font-light text-[#B47A5E]">Participation</span>
            </h1>
          </div>

          <p className="text-xs uppercase tracking-[0.22em] text-[#29231F]/65">
            {CERTIFICATES.length > 1
              ? 'Select a credential to inspect folio'
              : 'Official Event Credential'}
          </p>
        </motion.div>

        {/* Grand Centerpiece Certificate Folio */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCert.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="group relative mb-12 overflow-hidden border border-[#29231F]/20 bg-[#FAF3DF] p-3 sm:p-5 shadow-[0_28px_70px_rgba(41,35,31,0.09)]"
          >
            <FoilSweep />
            <div className="relative border border-[#29231F]/15 bg-[#F7EED3]/65 px-6 py-10 sm:px-12 sm:py-14">
              {/* Filigree Corner Brackets */}
              <span className="pointer-events-none absolute top-4 left-4 h-6 w-6 border-t border-l border-[#B47A5E]" />
              <span className="pointer-events-none absolute top-4 right-4 h-6 w-6 border-t border-r border-[#B47A5E]" />
              <span className="pointer-events-none absolute bottom-4 left-4 h-6 w-6 border-b border-l border-[#B47A5E]" />
              <span className="pointer-events-none absolute bottom-4 right-4 h-6 w-6 border-b border-r border-[#B47A5E]" />

              {selectedCert.image ? (
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                  <div className="lg:col-span-6">
                    <div
                      data-cursor="image"
                      className="overflow-hidden border border-[#29231F]/20 bg-[#FFFDF9] p-2.5 sm:p-3.5 shadow-[0_18px_45px_rgba(41,35,31,0.12)]"
                    >
                      <img
                        src={selectedCert.image}
                        alt={selectedCert.imageAlt || selectedCert.eventTitle}
                        className="mx-auto max-h-[540px] w-full object-contain"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col items-start text-left lg:col-span-6">
                    <motion.div
                      initial={{ rotate: -15, scale: 0.9 }}
                      animate={{ rotate: 0, scale: 1 }}
                      transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
                      className="mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#29231F]/20 bg-[#29231F] text-[#F7EED3] transition-transform duration-500 group-hover:scale-110"
                    >
                      <Award className="h-5 w-5" strokeWidth={1.3} />
                    </motion.div>

                    <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#B47A5E]">
                      Folio No. {selectedCert.index} · {selectedCert.credentialType}
                    </span>

                    <h2 className="mt-3 font-serif text-3xl font-normal leading-tight text-[#29231F] sm:text-4xl lg:text-[2.65rem]">
                      {selectedCert.eventTitle}
                    </h2>

                    <div className="my-6 h-px w-20 bg-[#B47A5E]/70" />

                    <dl className="w-full space-y-3 border-b border-[#29231F]/15 pb-6 text-sm">
                      {selectedCert.role && (
                        <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                          <dt className="text-[11px] uppercase tracking-[0.2em] text-[#29231F]/60">
                            Role
                          </dt>
                          <dd className="font-medium text-[#29231F] sm:text-right">
                            {selectedCert.role}
                          </dd>
                        </div>
                      )}
                      {selectedCert.organizer && (
                        <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                          <dt className="text-[11px] uppercase tracking-[0.2em] text-[#29231F]/60">
                            Organized By
                          </dt>
                          <dd className="font-medium text-[#29231F] sm:text-right">
                            {selectedCert.organizer}
                          </dd>
                        </div>
                      )}
                      {selectedCert.association && (
                        <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                          <dt className="text-[11px] uppercase tracking-[0.2em] text-[#29231F]/60">
                            In Association With
                          </dt>
                          <dd className="font-medium text-[#29231F] sm:text-right">
                            {selectedCert.association}
                          </dd>
                        </div>
                      )}
                      {selectedCert.venue && (
                        <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                          <dt className="text-[11px] uppercase tracking-[0.2em] text-[#29231F]/60">
                            Venue
                          </dt>
                          <dd className="font-medium text-[#29231F] sm:text-right">
                            {selectedCert.venue}
                          </dd>
                        </div>
                      )}
                      {selectedCert.date && (
                        <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                          <dt className="text-[11px] uppercase tracking-[0.2em] text-[#29231F]/60">
                            Date
                          </dt>
                          <dd className="font-medium text-[#29231F] sm:text-right">
                            {selectedCert.date}
                          </dd>
                        </div>
                      )}
                    </dl>

                    <span className="mt-6 font-script text-3xl text-[#B47A5E]">
                      Bhuvi Porwal
                    </span>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-6 text-center">
                  <motion.div
                    initial={{ rotate: -15, scale: 0.9 }}
                    animate={{ rotate: 0, scale: 1 }}
                    transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
                    className="mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-[#29231F]/20 bg-[#29231F] text-[#F7EED3] transition-transform duration-500 group-hover:scale-110"
                  >
                    <Award className="h-6 w-6" strokeWidth={1.3} />
                  </motion.div>

                  <span className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#B47A5E]">
                    Folio No. {selectedCert.index} · Bhuvi Porwal
                  </span>

                  <h2 className="mt-4 font-serif text-4xl font-normal text-[#29231F] sm:text-5xl">
                    {selectedCert.eventTitle}
                  </h2>

                  <div className="my-6 h-px w-24 bg-[#B47A5E]/70" />

                  <p className="text-xs font-medium uppercase tracking-[0.26em] text-[#29231F]/75 sm:text-sm">
                    {selectedCert.credentialType}
                  </p>

                  <span className="mt-6 font-script text-3xl text-[#B47A5E]">
                    Bhuvi Porwal
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Interactive Selector Cards (shown when multiple credentials exist) */}
        {CERTIFICATES.length > 1 && (
          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {CERTIFICATES.map((cert, idx) => {
              const active = idx === selectedIndex;
              return (
                <TiltCard key={cert.id} className="h-full">
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    className={`group relative flex h-full w-full cursor-pointer flex-col justify-between overflow-hidden border p-2.5 text-left transition-all duration-300 ${
                      active
                        ? 'border-[#29231F] bg-[#29231F] text-[#F7EED3] shadow-[0_18px_45px_rgba(41,35,31,0.16)]'
                        : 'border-[#29231F]/20 bg-[#FAF3DF] text-[#29231F] hover:border-[#B47A5E]'
                    }`}
                  >
                    <div
                      className={`relative flex h-full w-full flex-col justify-between overflow-hidden border px-6 py-8 ${
                        active
                          ? 'border-[#C9AE82]/35 bg-[#29231F]'
                          : 'border-[#29231F]/12 bg-[#FAF3DF]'
                      }`}
                    >
                      <FoilSweep light={active} />
                      <div>
                        <div className="flex items-center justify-between">
                          <span
                            className={`text-[11px] font-medium uppercase tracking-[0.24em] ${
                              active ? 'text-[#C9AE82]' : 'text-[#B47A5E]'
                            }`}
                          >
                            No. {cert.index}
                          </span>
                          <Award
                            className={`h-4 w-4 transition-colors ${
                              active ? 'text-[#C9AE82]' : 'text-[#B47A5E]'
                            }`}
                            strokeWidth={1.35}
                          />
                        </div>

                        <div
                          className={`my-5 h-px w-full ${
                            active ? 'bg-[#C9AE82]/30' : 'bg-[#29231F]/15'
                          }`}
                        />

                        <h3 className="font-serif text-2xl font-normal">
                          {cert.eventTitle}
                        </h3>
                      </div>

                      <p
                        className={`mt-8 text-[11px] font-medium uppercase tracking-[0.18em] ${
                          active ? 'text-[#F7EED3]/80' : 'text-[#29231F]/70'
                        }`}
                      >
                        {cert.credentialType}
                      </p>
                    </div>
                  </button>
                </TiltCard>
              );
            })}
          </div>
        )}

        {/* Interactive Events Hosted & Conducted Showcase */}
        <div className="mt-20 border-t border-[#29231F]/20 pt-16 sm:mt-24 sm:pt-20">
          <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <Mic2 className="h-3.5 w-3.5 text-[#B47A5E]" strokeWidth={1.5} />
                <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#B47A5E]">
                  Stage &amp; Direction · {HOSTED_EVENTS.length} Events
                </span>
              </div>
              <h2 className="font-serif text-4xl font-normal tracking-[-0.015em] text-[#29231F] sm:text-5xl">
                Events Hosted &amp;{' '}
                <span className="italic font-light text-[#B47A5E]">Conducted</span>
              </h2>
              <p className="mt-3 max-w-xl text-sm font-light leading-relaxed text-[#29231F]/75">
                Select any event poster below to explore event highlights, or click the featured
                poster to inspect it full-screen.
              </p>
            </div>

            {/* Interactive Controls */}
            <div className="flex items-center gap-3">
              <span className="font-serif text-lg italic text-[#B47A5E]">
                0{hostedIndex + 1} / 0{HOSTED_EVENTS.length}
              </span>
              <Magnetic strength={0.2}>
                <button
                  type="button"
                  onClick={handlePrevHosted}
                  aria-label="Previous hosted event"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center border border-[#29231F]/25 bg-[#FAF3DF] text-[#29231F] transition-colors hover:border-[#29231F] hover:bg-[#29231F] hover:text-[#F7EED3]"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.4} />
                </button>
              </Magnetic>
              <Magnetic strength={0.2}>
                <button
                  type="button"
                  onClick={handleNextHosted}
                  aria-label="Next hosted event"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center border border-[#29231F]/25 bg-[#FAF3DF] text-[#29231F] transition-colors hover:border-[#29231F] hover:bg-[#29231F] hover:text-[#F7EED3]"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.4} />
                </button>
              </Magnetic>
            </div>
          </div>

          {/* 3 Interactive Poster Selector Cards */}
          <div className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {HOSTED_EVENTS.map((event, idx) => {
              const active = idx === hostedIndex;
              return (
                <TiltCard key={event.id} intensity={5} className="h-full">
                  <button
                    type="button"
                    onClick={() => setHostedIndex(idx)}
                    className={`group relative flex h-full w-full cursor-pointer flex-col overflow-hidden border p-2.5 text-left transition-all duration-300 ${
                      active
                        ? 'border-[#29231F] bg-[#29231F] text-[#F7EED3] shadow-[0_22px_50px_rgba(41,35,31,0.18)]'
                        : 'border-[#29231F]/20 bg-[#FAF3DF] text-[#29231F] hover:border-[#B47A5E]'
                    }`}
                  >
                    <FoilSweep light={active} />
                    <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#C9AE82]/25 bg-[#1B1714]">
                      <img
                        src={event.poster}
                        alt={event.posterAlt}
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B1714]/70 via-transparent to-transparent" />
                      <span
                        className={`absolute top-3 left-3 border px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.22em] backdrop-blur-sm ${
                          active
                            ? 'border-[#C9AE82] bg-[#29231F]/85 text-[#C9AE82]'
                            : 'border-[#FFFDF9]/30 bg-[#1B1714]/75 text-[#FFFDF9]'
                        }`}
                      >
                        No. {event.index}
                      </span>
                    </div>

                    <div className="relative z-10 flex flex-1 flex-col justify-between px-2.5 pt-4 pb-2">
                      <div>
                        <p
                          className={`text-[10px] font-medium uppercase tracking-[0.22em] ${
                            active ? 'text-[#C9AE82]' : 'text-[#B47A5E]'
                          }`}
                        >
                          {event.role}
                        </p>
                        <h3 className="mt-1.5 font-serif text-2xl font-normal leading-snug">
                          {event.title}
                        </h3>
                      </div>

                      <div
                        className={`mt-4 flex items-center justify-between border-t pt-3 text-[11px] ${
                          active
                            ? 'border-[#C9AE82]/25 text-[#F7EED3]/80'
                            : 'border-[#29231F]/12 text-[#29231F]/70'
                        }`}
                      >
                        <span>{event.date}</span>
                        <span className="uppercase tracking-[0.18em] text-[#B47A5E]">
                          {active ? 'Viewing' : 'Inspect'}
                        </span>
                      </div>
                    </div>
                  </button>
                </TiltCard>
              );
            })}
          </div>

          {/* Interactive Spotlight Panel for Selected Hosted Event */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedHosted.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              className="relative overflow-hidden border border-[#29231F]/20 bg-[#FAF3DF] p-3 sm:p-5 shadow-[0_24px_60px_rgba(41,35,31,0.08)]"
            >
              <div className="relative grid grid-cols-1 items-center gap-8 border border-[#29231F]/15 bg-[#F7EED3]/70 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
                {/* Clickable Poster Frame */}
                <div className="lg:col-span-5">
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    data-cursor="image"
                    className="group/poster relative block w-full cursor-pointer overflow-hidden border border-[#29231F]/20 bg-[#1B1714] p-2.5 text-left shadow-[0_18px_45px_rgba(41,35,31,0.14)]"
                  >
                    <div className="relative aspect-[3/4] overflow-hidden bg-[#15110E]">
                      <img
                        src={selectedHosted.poster}
                        alt={selectedHosted.posterAlt}
                        className="h-full w-full object-contain transition-transform duration-700 group-hover/poster:scale-[1.03]"
                      />
                      <div className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-[#15110E]/60 via-transparent to-transparent p-4 opacity-90 transition-opacity group-hover/poster:opacity-100">
                        <span className="inline-flex items-center gap-2 border border-[#C9AE82]/60 bg-[#29231F]/90 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#FFFDF9]">
                          <Maximize2 className="h-3.5 w-3.5 text-[#C9AE82]" strokeWidth={1.5} />
                          Inspect Full Poster
                        </span>
                      </div>
                    </div>
                  </button>
                </div>

                {/* Event Details & Highlights */}
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 border border-[#B47A5E]/40 bg-[#FAF3DF] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-[#B47A5E]">
                      <Sparkles className="h-3 w-3" strokeWidth={1.5} />
                      {selectedHosted.role}
                    </span>
                    <span className="font-serif text-lg italic text-[#B47A5E]">
                      Event {selectedHosted.index}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-3xl font-normal leading-tight text-[#29231F] sm:text-4xl lg:text-[2.75rem]">
                    {selectedHosted.title}
                  </h3>

                  <p className="mt-3 text-sm font-light leading-relaxed text-[#29231F]/75">
                    Presented by <span className="font-medium text-[#29231F]">{selectedHosted.presenter}</span>
                  </p>

                  <div className="my-6 h-px w-20 bg-[#B47A5E]/70" />

                  <div className="grid grid-cols-1 gap-4 border-b border-[#29231F]/15 pb-6 sm:grid-cols-2">
                    <div className="flex items-start gap-3">
                      <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#B47A5E]" strokeWidth={1.5} />
                      <div>
                        <span className="block text-[10px] uppercase tracking-[0.2em] text-[#29231F]/60">
                          Date &amp; Schedule
                        </span>
                        <span className="mt-0.5 block text-sm font-medium text-[#29231F]">
                          {selectedHosted.date}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B47A5E]" strokeWidth={1.5} />
                      <div>
                        <span className="block text-[10px] uppercase tracking-[0.2em] text-[#29231F]/60">
                          Venue
                        </span>
                        <span className="mt-0.5 block text-sm font-medium text-[#29231F]">
                          {selectedHosted.venue}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#B47A5E]">
                      Event Highlights &amp; Activities
                    </span>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      {selectedHosted.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="border border-[#29231F]/20 bg-[#FAF3DF] px-3.5 py-1.5 text-xs font-medium text-[#29231F]/85 transition-colors hover:border-[#B47A5E]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Full-Screen Poster Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#15110E]/90 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-4xl flex-col border border-[#C9AE82]/40 bg-[#211C19] p-3 text-[#FFFDF9] shadow-[0_30px_90px_rgba(0,0,0,0.6)] sm:p-5"
            >
              <div className="mb-3 flex items-center justify-between gap-4 border-b border-[#B69A70]/25 pb-3">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-[#C9AE82]">
                    {selectedHosted.role} · Event {selectedHosted.index}
                  </span>
                  <h3 className="font-serif text-xl text-[#FFFDF9] sm:text-2xl">
                    {selectedHosted.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrevHosted}
                    aria-label="Previous poster"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[#B69A70]/40 text-[#E8DCCB] transition-colors hover:border-[#C9AE82] hover:bg-[#B69A70]/15"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextHosted}
                    aria-label="Next poster"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[#B69A70]/40 text-[#E8DCCB] transition-colors hover:border-[#C9AE82] hover:bg-[#B69A70]/15"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(false)}
                    aria-label="Close poster preview"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[#B69A70]/40 text-[#E8DCCB] transition-colors hover:border-[#C9AE82] hover:bg-[#C9AE82] hover:text-[#211C19]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[#15110E] p-2">
                <img
                  src={selectedHosted.poster}
                  alt={selectedHosted.posterAlt}
                  className="max-h-[75vh] w-auto max-w-full object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ChapterPager nextTab="contact" nextLabel="Contact & Inquiries" onNavigate={onNavigate} />
    </div>
  );
}
