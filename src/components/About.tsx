import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ABOUT_PARAGRAPHS } from '../data/portfolio';
import { EditorialReveal, ImageReveal } from './Reveal';

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const portraitOffset = useTransform(scrollYProgress, [0, 1], ['18px', '-18px']);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#FFFDF9] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <EditorialReveal>
          <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#B69A70]">
                  01 — The Curator
                </span>
                <span className="h-px w-10 bg-[#D5C4AE]" />
              </div>
              <h2 className="font-serif text-4xl font-normal tracking-[-0.01em] text-[#29231F] sm:text-5xl lg:text-6xl">
                A Little About <span className="italic font-light text-[#9A7D54]">Me</span>
              </h2>
            </div>

            <p className="text-xs uppercase tracking-[0.22em] text-[#29231F]/60">
              AAFT, Noida · Event Management
            </p>
          </div>
        </EditorialReveal>

        {/* Editorial Asymmetric Split */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Column with Offset Champagne Layer & Subtle Parallax */}
          <motion.div style={{ y: portraitOffset }} className="lg:col-span-5">
            <ImageReveal className="relative overflow-visible">
              <div className="relative">
                {/* Architectural offset champagne layer */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 left-4 -right-3 -bottom-3 border border-[#D5C4AE]/60 bg-[#E8DCCB]/35 sm:top-5 sm:left-5 sm:-right-4 sm:-bottom-4"
                />

                <div
                  data-cursor="image"
                  className="group relative border border-[#D5C4AE]/80 bg-[#F8F5EF] p-3 sm:p-4 shadow-[0_20px_50px_rgba(41,35,31,0.06)]"
                >
                  {/* Editorial crop corner accents */}
                  <span className="pointer-events-none absolute top-2 left-2 z-10 h-3 w-3 border-t border-l border-[#B69A70]" />
                  <span className="pointer-events-none absolute top-2 right-2 z-10 h-3 w-3 border-t border-r border-[#B69A70]" />

                  <div className="relative aspect-[3/4] overflow-hidden bg-[#E8DCCB]">
                    <img
                      src="/images/bhuvi-porwal.jpg"
                      alt="Portrait of Bhuvi Porwal, Event Management student and aspiring event curator"
                      className="h-full w-full object-cover object-[50%_18%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#29231F]/18 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-40" />
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#D5C4AE]/60 pt-3 text-[11px] uppercase tracking-[0.2em] text-[#29231F]/70">
                    <span>Bhuvi Porwal</span>
                    <span className="text-[#9A7D54]">Event Curator</span>
                  </div>
                </div>
              </div>
            </ImageReveal>
          </motion.div>

          {/* Narrative Column */}
          <div className="lg:col-span-7 lg:pl-6">
            <div className="space-y-6">
              {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                <EditorialReveal key={index} delay={0.08 * index}>
                  <p
                    className={`leading-[1.9] text-[#29231F]/85 ${
                      index === 0
                        ? 'font-serif text-2xl sm:text-[1.75rem] leading-[1.55] font-normal text-[#29231F]'
                        : 'text-[15px] sm:text-base font-light'
                    }`}
                  >
                    {paragraph}
                  </p>
                </EditorialReveal>
              ))}
            </div>

            {/* Decorative Editorial Pull Quote */}
            <EditorialReveal delay={0.32}>
              <blockquote className="relative mt-12 border-l-2 border-[#B69A70] bg-[#F8F5EF] px-7 py-7 sm:px-9 sm:py-8 shadow-[0_14px_35px_rgba(41,35,31,0.03)]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 right-6 font-serif text-6xl leading-none text-[#D5C4AE]/55 select-none"
                >
                  &rdquo;
                </span>
                <p className="relative font-serif text-xl italic leading-relaxed text-[#29231F] sm:text-2xl">
                  &ldquo;Great events are remembered not just for how they look, but for how they
                  make people feel.&rdquo;
                </p>
                <footer className="mt-4 flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#9A7D54]">
                  <span className="h-px w-6 bg-[#B69A70]" />
                  <span>Creative Philosophy</span>
                </footer>
              </blockquote>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
