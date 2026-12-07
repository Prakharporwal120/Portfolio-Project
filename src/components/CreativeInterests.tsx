import { CREATIVE_INTERESTS } from '../data/portfolio';
import { EditorialReveal, ImageReveal } from './Reveal';

export function CreativeInterests() {
  return (
    <section
      id="interests"
      className="relative border-t border-[#D5C4AE]/50 bg-[#F8F5EF] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <EditorialReveal>
          <div className="mb-16 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#B69A70]">
                  04 — Creative Pursuits
                </span>
                <span className="h-px w-10 bg-[#D5C4AE]" />
              </div>
              <h2 className="font-serif text-4xl font-normal tracking-[-0.01em] text-[#29231F] sm:text-5xl lg:text-6xl">
                Beyond the <span className="italic font-light text-[#9A7D54]">Events</span>
              </h2>
            </div>

            <p className="max-w-md text-[15px] font-light leading-relaxed text-[#29231F]/75">
              Personal creative practices that shape my sense of hospitality, aesthetics, and
              atmosphere.
            </p>
          </div>
        </EditorialReveal>

        {/* Staggered Three-Column Exhibition Gallery */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-12 md:pt-4">
          {CREATIVE_INTERESTS.map((interest, idx) => (
            <figure
              key={interest.id}
              className={`group flex flex-col ${
                idx === 1 ? 'md:-translate-y-6' : ''
              }`}
            >
              <ImageReveal delay={0.08 * idx}>
                <div
                  data-cursor="image"
                  className="relative overflow-hidden border border-[#D5C4AE]/70 bg-[#FFFDF9] p-2.5 transition-all duration-500 group-hover:border-[#B69A70] group-hover:shadow-[0_22px_50px_rgba(41,35,31,0.08)]"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#E8DCCB]">
                    <img
                      src={interest.image}
                      alt={interest.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#29231F]/35 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-25" />

                    {/* Floating corner index inside gallery frame */}
                    <span className="pointer-events-none absolute top-3 left-3 border border-[#D5C4AE]/80 bg-[#FFFDF9]/90 px-2.5 py-1 font-serif text-xs italic text-[#29231F] backdrop-blur-sm">
                      No. {interest.index}
                    </span>
                  </div>
                </div>
              </ImageReveal>

              <EditorialReveal delay={0.14 + 0.06 * idx}>
                <figcaption className="mt-5 flex items-baseline gap-4 border-t border-[#D5C4AE]/70 pt-4 transition-colors duration-300 group-hover:border-[#B69A70]">
                  <span className="font-serif text-lg italic text-[#B69A70]">
                    {interest.index}
                  </span>
                  <p className="font-serif text-xl font-normal leading-snug text-[#29231F] sm:text-2xl">
                    {interest.title}
                  </p>
                </figcaption>
              </EditorialReveal>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
