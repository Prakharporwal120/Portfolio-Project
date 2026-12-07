import {
  CalendarCheck,
  Clock,
  Compass,
  Handshake,
  Layers,
  MessageSquare,
  Palette,
  Users,
  Utensils,
} from 'lucide-react';
import { EXPERTISE_AREAS, ExpertiseItem } from '../data/portfolio';
import { EditorialReveal } from './Reveal';
import { SpotlightCard } from './LuxuryEffects';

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

export function Expertise() {
  return (
    <section
      id="expertise"
      className="relative border-t border-[#D5C4AE]/50 bg-[#FFFDF9] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <EditorialReveal>
          <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#B69A70]">
                  03 — Capabilities
                </span>
                <span className="h-px w-10 bg-[#D5C4AE]" />
              </div>
              <h2 className="font-serif text-4xl font-normal tracking-[-0.01em] text-[#29231F] sm:text-5xl lg:text-6xl">
                Areas of <span className="italic font-light text-[#9A7D54]">Expertise</span>
              </h2>
            </div>

            <p className="max-w-md text-[15px] font-light leading-relaxed text-[#29231F]/75">
              A balanced blend of operational precision, calm execution, and creative sensibility.
            </p>
          </div>
        </EditorialReveal>

        {/* Architectural 3x3 Spotlight Grid */}
        <div className="grid grid-cols-1 border-t border-l border-[#D5C4AE]/60 sm:grid-cols-2 lg:grid-cols-3">
          {EXPERTISE_AREAS.map((area, index) => {
            const Icon = ICON_MAP[area.iconName];
            return (
              <EditorialReveal
                key={area.id}
                delay={0.04 * index}
                className="border-r border-b border-[#D5C4AE]/60 bg-[#FFFDF9]"
              >
                <SpotlightCard className="h-full p-8 sm:p-10 transition-colors duration-500 hover:bg-[#F8F5EF]/70">
                  <div className="flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center border border-[#D5C4AE]/70 bg-[#F8F5EF] text-[#9A7D54] transition-all duration-500 group-hover:scale-105 group-hover:border-[#B69A70] group-hover:bg-[#FFFDF9]">
                      <Icon className="h-5 w-5" strokeWidth={1.3} />
                    </div>
                    <span className="font-serif text-sm italic text-[#B69A70]/85 transition-transform duration-300 group-hover:translate-x-0.5">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-8 font-serif text-2xl font-normal leading-snug text-[#29231F] transition-transform duration-300 group-hover:translate-x-1">
                    {area.title}
                  </h3>

                  <div className="mt-5 h-px w-8 bg-[#D5C4AE] transition-all duration-500 group-hover:w-20 group-hover:bg-[#B69A70]" />
                </SpotlightCard>
              </EditorialReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
