import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { EDITORIAL_EASE } from './Reveal';
import {
  EditorialMarquee,
  FoilSweep,
  Magnetic,
  TiltCard,
} from './LuxuryEffects';
import { TabId } from '../data/portfolio';

const HERO_LINES = [
  { plain: 'Creating', italic: 'Moments.' },
  { plain: 'Curating', italic: 'Experiences.' },
  { plain: 'Making', italic: 'Memories.' },
];

interface HeroProps {
  onNavigate?: (tab: TabId) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden bg-[#F7EED3] pt-28 lg:pt-32 flex flex-col justify-between"
    >
      {/* Subtle architectural hairlines & breathing ambient candlelight glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D5C4AE]/50 to-transparent" />
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.65, 1, 0.65], scale: [1, 1.06, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 right-[-10%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(182,154,112,0.2)_0%,rgba(232,220,203,0.09)_45%,transparent_75%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-20 left-[-8%] h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(213,196,174,0.18)_0%,transparent_70%)] blur-2xl"
      />

      <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-12 px-6 pb-12 sm:px-10 lg:grid-cols-12 lg:gap-14 lg:px-14 lg:pb-16">
        {/* Left Editorial Column */}
        <motion.div
          style={{ y: textY }}
          className="lg:col-span-6 xl:col-span-6 flex flex-col justify-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
            className="mb-7 flex items-center gap-3.5"
          >
            <span className="h-px w-8 bg-[#B47A5E]" />
            <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#B47A5E]">
              Event Management | Creative Curation
            </span>
          </motion.div>

          {/* Masked Line-by-Line Editorial Reveal */}
          <h1 className="font-serif text-[2.85rem] leading-[1.07] font-normal tracking-[-0.015em] text-[#29231F] sm:text-6xl lg:text-[4.25rem] xl:text-[4.75rem]">
            {HERO_LINES.map((line, index) => (
              <span key={line.plain} className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.9,
                    delay: 0.1 + index * 0.12,
                    ease: EDITORIAL_EASE,
                  }}
                  className="block"
                >
                  {line.plain}{' '}
                  <span className="italic font-light text-[#B47A5E]">{line.italic}</span>
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.42, ease: EDITORIAL_EASE }}
            className="mt-7 max-w-lg text-[15px] leading-[1.85] font-light text-[#29231F]/80 sm:text-base"
          >
            I believe every event tells a story. From intimate celebrations to grand-scale
            experiences, I love bringing ideas to life through creativity, coordination, and
            thoughtful execution.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.54, ease: EDITORIAL_EASE }}
            className="mt-10 flex flex-wrap items-center gap-4 sm:gap-5"
          >
            <Magnetic>
              <a
                href="#experience"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate('experience');
                  }
                }}
                className="group relative inline-flex items-center gap-3 overflow-hidden bg-[#29231F] px-7 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#FFFDF9] transition-all duration-300 hover:bg-[#3A312C]"
              >
                {/* Subtle champagne sheen sweep */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#B69A70]/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />
                <span className="relative">Explore My Journey</span>
                <ArrowUpRight
                  className="relative h-4 w-4 text-[#D5C4AE] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                />
              </a>
            </Magnetic>

            <Magnetic strength={0.18}>
              <a
                href="#contact"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate('contact');
                  }
                }}
                className="inline-flex items-center justify-center border border-[#29231F]/30 bg-transparent px-7 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#29231F] transition-all duration-300 hover:border-[#29231F] hover:bg-[#E8DCCB]/50"
              >
                Let&apos;s Connect
              </a>
            </Magnetic>
          </motion.div>

          {/* Subtle Editorial Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.85 }}
            className="mt-12 lg:mt-14"
          >
            <a
              href="#about"
              className="group inline-flex items-center gap-3.5 text-[11px] uppercase tracking-[0.24em] text-[#29231F]/65 transition-colors hover:text-[#29231F]"
            >
              <span className="flex h-8 w-8 items-center justify-center border border-[#D5C4AE] transition-colors group-hover:border-[#B69A70]">
                <ArrowDown className="h-3.5 w-3.5 animate-bounce" strokeWidth={1.35} />
              </span>
              <span>Scroll to explore</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Right Editorial Image Column */}
        <motion.div
          initial={{ opacity: 0, clipPath: 'inset(6% 0% 0% 0%)', scale: 1.03 }}
          animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
          transition={{ duration: 1.2, delay: 0.18, ease: EDITORIAL_EASE }}
          className="relative lg:col-span-6 xl:col-span-6"
        >
          <div className="relative mx-auto max-w-xl lg:max-w-none">
            {/* Rotating Editorial Seal Badge (Mobile + Desktop) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-6 -right-2 z-20 flex h-18 w-18 items-center justify-center rounded-full border border-[#29231F]/20 bg-[#FAF3DF]/95 backdrop-blur-sm shadow-[0_10px_30px_rgba(41,35,31,0.07)] sm:-top-9 sm:-right-7 sm:h-24 sm:w-24"
            >
              <svg viewBox="0 0 100 100" className="animate-slow-spin h-16 w-16 text-[#B47A5E] sm:h-20 sm:w-20">
                <defs>
                  <path
                    id="sealCircle"
                    d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <text className="fill-current text-[8.3px] font-medium uppercase tracking-[2.4px]">
                  <textPath href="#sealCircle">
                    CURATED EXPERIENCES · BHUVI PORWAL ·
                  </textPath>
                </text>
              </svg>
              <span className="absolute text-xs text-[#B69A70]">✦</span>
            </div>

            {/* Subtle outer champagne frame accent */}
            <div className="pointer-events-none absolute -inset-3 border border-[#29231F]/20 sm:-inset-4" />

            <TiltCard intensity={3.5}>
              <div
                data-cursor="image"
                className="group relative aspect-[4/5] w-full overflow-hidden bg-[#29231F] sm:aspect-[3/4] lg:aspect-[4/5] xl:max-h-[75vh] shadow-[0_24px_65px_rgba(41,35,31,0.14)]"
              >
                <FoilSweep light />
                <motion.img
                  style={{ y: imageY, scale: imageScale }}
                  src="/images/hero-wedding.jpg"
                  alt="Candlelit luxury wedding reception tablescape with white roses, crystal glassware, and glowing taper candles"
                  className="h-full w-full object-cover object-center transition-transform duration-1000 group-hover:scale-[1.03]"
                />
                {/* Warm editorial vignette */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#29231F]/35 via-transparent to-transparent" />
              </div>
            </TiltCard>

            {/* Subtle Floating Editorial Typography */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.9, delay: 0.65, ease: EDITORIAL_EASE }}
              className="relative mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-8 z-20 max-w-xs border border-[#29231F]/25 bg-[#FAF3DF]/95 px-6 py-4 backdrop-blur-md shadow-[0_18px_40px_rgba(41,35,31,0.1)]"
            >
              <p className="font-serif text-lg italic leading-snug text-[#29231F] sm:text-xl">
                &ldquo;Where every detail tells a story.&rdquo;
              </p>
              <div className="mt-2 h-px w-10 bg-[#B47A5E]" />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Couture Editorial Marquee Ribbon */}
      <EditorialMarquee />
    </section>
  );
}
