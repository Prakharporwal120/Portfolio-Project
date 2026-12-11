import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { CERTIFICATES, TabId } from '../../data/portfolio';
import { EDITORIAL_EASE } from '../Reveal';
import { FoilSweep, TiltCard } from '../LuxuryEffects';
import { ChapterPager } from './ChapterPager';

interface CertificatesChapterViewProps {
  onNavigate: (tab: TabId) => void;
}

/**
 * Dedicated CERTIFICATES interface: Heritage Sand & Parchment Folio Vault Theme
 */
export function CertificatesChapterView({ onNavigate }: CertificatesChapterViewProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedCert = CERTIFICATES[selectedIndex];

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
      </section>

      <ChapterPager nextTab="contact" nextLabel="Contact & Inquiries" onNavigate={onNavigate} />
    </div>
  );
}
