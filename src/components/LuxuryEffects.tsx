import { ReactNode, useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';

/**
 * Wafer-thin champagne gold reading progress bar along the top viewport edge.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed top-0 left-0 right-0 z-[80] h-[2px] bg-gradient-to-r from-[#B47A5E] via-[#C9AE82] to-[#29231F]"
    />
  );
}

/**
 * Subtle fine-pointer custom cursor ring that expands softly over interactive targets.
 */
export function LuxuryCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoverMode, setHoverMode] = useState<'default' | 'link' | 'image'>('default');

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const smoothX = useSpring(rawX, { stiffness: 320, damping: 28, mass: 0.45 });
  const smoothY = useSpring(rawY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('[data-cursor="image"]')) {
        setHoverMode('image');
      } else if (target.closest('a, button, [role="button"]')) {
        setHoverMode('link');
      } else {
        setHoverMode('default');
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;

  const size = hoverMode === 'image' ? 68 : hoverMode === 'link' ? 44 : 26;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: size,
        height: size,
        opacity: visible ? 1 : 0,
      }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className={`pointer-events-none fixed top-0 left-0 z-[90] hidden md:flex items-center justify-center rounded-full border transition-colors duration-200 ${
        hoverMode === 'image'
          ? 'border-[#B69A70]/90 bg-[#FFFDF9]/15 backdrop-blur-[1px]'
          : hoverMode === 'link'
            ? 'border-[#B69A70] bg-[#B69A70]/10'
            : 'border-[#B69A70]/55 bg-transparent'
      }`}
    >
      {hoverMode === 'image' && (
        <span className="text-[9px] font-medium uppercase tracking-[0.22em] text-[#29231F] bg-[#FFFDF9]/85 px-2 py-0.5">
          View
        </span>
      )}
    </motion.div>
  );
}

/**
 * Delicate floating ambient candlelit bokeh motes across the viewport.
 */
const DUST_MOTES = [
  { left: '8%', top: '18%', size: 5, duration: 14, delay: 0 },
  { left: '22%', top: '65%', size: 4, duration: 18, delay: 2 },
  { left: '38%', top: '32%', size: 6, duration: 16, delay: 4 },
  { left: '54%', top: '78%', size: 4, duration: 15, delay: 1 },
  { left: '68%', top: '24%', size: 5, duration: 19, delay: 3 },
  { left: '82%', top: '58%', size: 6, duration: 17, delay: 5 },
  { left: '91%', top: '16%', size: 4, duration: 13, delay: 2.5 },
  { left: '14%', top: '86%', size: 5, duration: 20, delay: 1.5 },
];

export function AmbientGoldDust({ isDarkTheme = false }: { isDarkTheme?: boolean }) {
  const reduced = useReducedMotion();
  if (reduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden"
    >
      {DUST_MOTES.map((mote, i) => (
        <motion.span
          key={i}
          style={{
            left: mote.left,
            top: mote.top,
            width: mote.size,
            height: mote.size,
          }}
          animate={{
            y: [0, -28, 12, 0],
            x: [0, 14, -10, 0],
            opacity: isDarkTheme ? [0.18, 0.48, 0.22, 0.18] : [0.14, 0.36, 0.18, 0.14],
            scale: [1, 1.35, 0.9, 1],
          }}
          transition={{
            duration: mote.duration,
            delay: mote.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className={`absolute rounded-full blur-[1px] ${
            isDarkTheme ? 'bg-[#C9AE82]' : 'bg-[#B47A5E]'
          }`}
        />
      ))}
    </div>
  );
}

/**
 * Magnetic pointer pull wrapper for buttons and primary editorial links.
 */
interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export function Magnetic({ children, className = '', strength = 0.24 }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const x = useSpring(0, { stiffness: 260, damping: 20 });
  const y = useSpring(0, { stiffness: 260, damping: 20 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x, y }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Diagonal champagne foil shimmer sweep inside any `group` relative container.
 */
export function FoilSweep({ light = false }: { light?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-20 -translate-x-full bg-gradient-to-r from-transparent ${
        light ? 'via-[#FFFDF9]/25' : 'via-[#E8DCCB]/35'
      } to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full`}
    />
  );
}

/**
 * Whisper-quiet couture editorial ribbon between Hero and About.
 */
const MARQUEE_TOPICS = [
  'Weddings',
  'Live Concerts',
  'Cultural Conclaves',
  'Corporate Expos',
  'Guest Hospitality',
  'Creative Curation',
  'Décor & Execution',
];

export function EditorialMarquee() {
  const repeated = [...MARQUEE_TOPICS, ...MARQUEE_TOPICS];

  return (
    <div className="marquee-wrap relative overflow-hidden border-y border-[#29231F] bg-[#29231F] py-4 select-none">
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {repeated.map((topic, index) => (
          <div key={`${topic}-${index}`} className="flex items-center gap-8">
            <span className="font-serif text-lg italic tracking-[0.06em] text-[#F7EED3]/90 sm:text-xl">
              {topic}
            </span>
            <span className="text-[10px] text-[#B47A5E]" aria-hidden="true">
              ◆
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Cursor-following radial champagne spotlight card with animated corner hairlines.
 */
interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

export function SpotlightCard({ children, className = '' }: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const background = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, rgba(180, 122, 94, 0.14), transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        mouseX.set(-200);
        mouseY.set(-200);
      }}
      className={`group relative overflow-hidden ${className}`}
    >
      <motion.div
        aria-hidden="true"
        style={{ background }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      {/* Delicate corner brackets on hover */}
      <span className="pointer-events-none absolute top-2.5 left-2.5 h-3 w-3 border-t border-l border-[#B47A5E] opacity-0 transition-all duration-500 group-hover:opacity-100" />
      <span className="pointer-events-none absolute bottom-2.5 right-2.5 h-3 w-3 border-b border-r border-[#B47A5E] opacity-0 transition-all duration-500 group-hover:opacity-100" />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/**
 * Subtle 3D interactive micro-tilt wrapper for certificate/editorial cards.
 */
interface TiltCardProps {
  children: ReactNode;
  className?: string;
  intensity?: number;
}

export function TiltCard({ children, className = '', intensity = 5.5 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const rotateX = useSpring(0, { stiffness: 180, damping: 22 });
  const rotateY = useSpring(0, { stiffness: 180, damping: 22 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(-py * intensity);
    rotateY.set(px * intensity);
  };

  const onLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div style={{ perspective: 950 }} className={className}>
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}
