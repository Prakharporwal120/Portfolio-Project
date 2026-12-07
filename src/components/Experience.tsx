import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { EXPERIENCES } from '../data/portfolio';
import { EditorialReveal, ImageReveal } from './Reveal';

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 75%'],
  });
  const spineScaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section
      id="experience"
      className="relative border-t border-[#D5C4AE]/50 bg-[#F8F5EF] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        {/* Section Heading */}
        <EditorialReveal>
          <div className="mb-16 max-w-2xl sm:mb-20">
            <div className="mb-4 flex items-center gap-3">
              <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#B69A70]">
                02 — My Journey
              </span>
              <span className="h-px w-10 bg-[#D5C4AE]" />
            </div>
            <h2 className="font-serif text-4xl font-normal tracking-[-0.01em] text-[#29231F] sm:text-5xl lg:text-6xl">
              Experience &amp; <span className="italic font-light text-[#9A7D54]">Execution</span>
            </h2>
            <p className="mt-4 text-[15px] font-light leading-relaxed text-[#29231F]/75 sm:text-base">
              Hands-on coordination across weddings, live concerts, cultural conclaves, and
              corporate exhibitions.
            </p>
          </div>
        </EditorialReveal>

        {/* Editorial Timeline with Scroll-Driven Gold Spine */}
        <div ref={timelineRef} className="relative">
          {/* Base Spine */}
          <div className="pointer-events-none absolute top-0 bottom-0 left-1/2 hidden w-px -translate-x-1/2 bg-[#D5C4AE]/50 lg:block" />
          {/* Animated Gold Progress Spine */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: spineScaleY, transformOrigin: '50% 0%' }}
            className="pointer-events-none absolute top-0 bottom-0 left-1/2 hidden w-[1.5px] -translate-x-1/2 bg-gradient-to-b from-[#B69A70] via-[#9A7D54] to-[#B69A70] lg:block"
          />

          <div className="space-y-20 lg:space-y-28">
            {EXPERIENCES.map((exp, idx) => {
              const isReversed = idx % 2 === 1;

              return (
                <article
                  key={exp.id}
                  className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16"
                >
                  {/* Timeline Center Marker (Desktop) */}
                  <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 lg:flex h-11 w-11 items-center justify-center rounded-full border border-[#B69A70] bg-[#FFFDF9] shadow-[0_6px_18px_rgba(41,35,31,0.06)]">
                    <span className="font-serif text-sm italic text-[#9A7D54]">
                      {exp.numeral}
                    </span>
                  </div>

                  {/* Image Frame */}
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? 'lg:order-2 lg:pl-8' : 'lg:order-1 lg:pr-8'
                    }`}
                  >
                    <ImageReveal>
                      <div
                        data-cursor="image"
                        className="group relative overflow-hidden border border-[#D5C4AE]/70 bg-[#FFFDF9] p-2.5 sm:p-3 transition-shadow duration-500 hover:shadow-[0_22px_50px_rgba(41,35,31,0.08)]"
                      >
                        <div className="relative aspect-[4/3] overflow-hidden bg-[#E8DCCB]">
                          <img
                            src={exp.image}
                            alt={exp.imageAlt}
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#29231F]/25 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-30" />
                        </div>
                      </div>
                    </ImageReveal>
                  </div>

                  {/* Details Card */}
                  <div
                    className={`relative lg:col-span-6 ${
                      isReversed ? 'lg:order-1 lg:pr-10' : 'lg:order-2 lg:pl-10'
                    }`}
                  >
                    <EditorialReveal delay={0.12}>
                      <div className="relative border-t border-[#D5C4AE]/70 pt-6 lg:border-t-0 lg:pt-0">
                        {/* Subtle background watermark numeral */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-6 right-0 font-serif text-7xl italic text-[#D5C4AE]/30 select-none sm:text-8xl"
                        >
                          {exp.numeral}
                        </span>

                        <div className="relative mb-3 flex items-center gap-3">
                          <span className="font-serif text-lg italic text-[#B69A70] lg:hidden">
                            {exp.numeral}.
                          </span>
                          <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#9A7D54]">
                            {exp.role}
                          </span>
                        </div>

                        <h3 className="relative font-serif text-3xl font-normal leading-tight text-[#29231F] sm:text-[2.2rem]">
                          {exp.title}
                        </h3>

                        <div className="my-5 h-px w-12 bg-[#B69A70]/80" />

                        <ul className="space-y-2.5">
                          {exp.responsibilities.map((item, rIdx) => (
                            <li
                              key={rIdx}
                              className="flex items-start gap-3.5 text-[15px] font-light leading-relaxed text-[#29231F]/80"
                            >
                              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#B69A70]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </EditorialReveal>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
