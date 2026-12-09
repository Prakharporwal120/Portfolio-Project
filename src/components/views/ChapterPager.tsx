import { ArrowLeft, ArrowRight } from 'lucide-react';
import { TabId } from '../../data/portfolio';
import { Magnetic } from '../LuxuryEffects';

interface ChapterPagerProps {
  nextTab: TabId;
  nextLabel: string;
  onNavigate: (tab: TabId) => void;
  dark?: boolean;
}

export function ChapterPager({
  nextTab,
  nextLabel,
  onNavigate,
  dark = false,
}: ChapterPagerProps) {
  return (
    <div
      className={`border-t py-10 ${
        dark
          ? 'border-[#B69A70]/25 bg-[#1B1714] text-[#FFFDF9]'
          : 'border-[#29231F]/15 bg-[#F7EED3] text-[#29231F]'
      }`}
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-6 sm:flex-row sm:px-10 lg:px-14">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className={`group inline-flex cursor-pointer items-center gap-3 text-xs uppercase tracking-[0.22em] transition-colors ${
            dark
              ? 'text-[#D5C4AE] hover:text-[#FFFDF9]'
              : 'text-[#29231F]/70 hover:text-[#29231F]'
          }`}
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
            strokeWidth={1.4}
          />
          <span>Back to Full Portfolio</span>
        </button>

        <Magnetic strength={0.18}>
          <button
            type="button"
            onClick={() => onNavigate(nextTab)}
            className={`group inline-flex cursor-pointer items-center gap-3 border px-6 py-3.5 text-xs uppercase tracking-[0.22em] transition-all duration-300 ${
              dark
                ? 'border-[#B69A70]/60 text-[#E8DCCB] hover:border-[#B69A70] hover:bg-[#B69A70]/15'
                : 'border-[#29231F]/30 text-[#29231F] hover:border-[#29231F] hover:bg-[#E8DCCB]/45'
            }`}
          >
            <span>Next: {nextLabel}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.4}
            />
          </button>
        </Magnetic>
      </div>
    </div>
  );
}
