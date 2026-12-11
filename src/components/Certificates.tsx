import { Award } from 'lucide-react';
import { CERTIFICATES } from '../data/portfolio';
import { EditorialReveal } from './Reveal';
import { TiltCard } from './LuxuryEffects';

export function Certificates() {
  return (
    <section
      id="certificates"
      className="relative border-t border-[#D5C4AE]/50 bg-[#FFFDF9] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <EditorialReveal>
          <div className="mb-16 max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#B69A70]">
                05 — Recognition
              </span>
              <span className="h-px w-10 bg-[#D5C4AE]" />
            </div>
            <h2 className="font-serif text-4xl font-normal tracking-[-0.01em] text-[#29231F] sm:text-5xl lg:text-6xl">
              Certifications &amp;{' '}
              <span className="italic font-light text-[#9A7D54]">Participation</span>
            </h2>
          </div>
        </EditorialReveal>

        <div
          className={
            CERTIFICATES.length === 1
              ? 'mx-auto max-w-2xl'
              : 'grid grid-cols-1 gap-8 md:grid-cols-3'
          }
        >
          {CERTIFICATES.map((cert, idx) => (
            <EditorialReveal key={cert.id} delay={0.08 * idx} className="h-full">
              <TiltCard className="h-full">
                <div className="group relative flex h-full flex-col justify-between overflow-hidden border border-[#D5C4AE] bg-[#F8F5EF] p-2.5 transition-all duration-500 hover:border-[#B69A70] hover:shadow-[0_22px_55px_rgba(41,35,31,0.08)]">
                  {/* Subtle gold foil sheen sweep on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#E8DCCB]/45 to-transparent transition-transform duration-1000 group-hover:translate-x-full"
                  />

                  {/* Inner certificate hairline frame */}
                  <div className="relative flex h-full flex-col justify-between border border-[#D5C4AE]/70 bg-[#FFFDF9]/85 px-7 py-9 sm:px-8 sm:py-10">
                    {/* Delicate heritage corner ticks */}
                    <span className="pointer-events-none absolute top-2 left-2 h-2.5 w-2.5 border-t border-l border-[#B69A70]/70" />
                    <span className="pointer-events-none absolute top-2 right-2 h-2.5 w-2.5 border-t border-r border-[#B69A70]/70" />
                    <span className="pointer-events-none absolute bottom-2 left-2 h-2.5 w-2.5 border-b border-l border-[#B69A70]/70" />
                    <span className="pointer-events-none absolute bottom-2 right-2 h-2.5 w-2.5 border-b border-r border-[#B69A70]/70" />

                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B69A70]">
                          No. {cert.index}
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D5C4AE]/80 text-[#B69A70] transition-all duration-500 group-hover:rotate-12 group-hover:border-[#B69A70] group-hover:bg-[#E8DCCB]/45">
                          <Award className="h-4 w-4" strokeWidth={1.35} />
                        </div>
                      </div>

                      <div className="my-7 h-px w-full bg-gradient-to-r from-[#D5C4AE] via-[#B69A70]/60 to-transparent" />

                      <h3 className="font-serif text-2xl font-normal leading-snug text-[#29231F] sm:text-[1.75rem]">
                        {cert.eventTitle}
                      </h3>
                    </div>

                    <div className="mt-10 border-t border-[#D5C4AE]/55 pt-4">
                      <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#29231F]/70">
                        {cert.credentialType}
                      </p>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
