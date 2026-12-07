import { ExperienceItem } from '../data/portfolio';

interface ExperienceStageMediaProps {
  item: ExperienceItem;
  aspectClass?: string;
}

/**
 * Renders either a 3-panel vertical editorial triptych collage (when `item.gallery`
 * is provided) or a single framed experience photograph with ambient portrait fill.
 */
export function ExperienceStageMedia({
  item,
  aspectClass = 'aspect-[4/3]',
}: ExperienceStageMediaProps) {
  if (item.gallery && item.gallery.length > 0) {
    return (
      <div
        data-cursor="image"
        className={`relative ${aspectClass} w-full overflow-hidden bg-[#15110E] p-2 sm:p-2.5`}
      >
        <div className="grid h-full w-full grid-cols-3 gap-2 sm:gap-2.5">
          {item.gallery.map((photo, idx) => (
            <div
              key={photo.src}
              className={`group/panel relative h-full w-full overflow-hidden border border-[#B69A70]/35 bg-[#1B1714] ${
                idx === 1 ? 'ring-1 ring-[#C9AE82]/35' : ''
              }`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover/panel:scale-[1.06]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#15110E]/35 via-transparent to-transparent" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      data-cursor="image"
      className={`relative ${aspectClass} overflow-hidden bg-[#15110E]`}
    >
      {item.isPortrait && (
        <img
          src={item.image}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-2xl"
        />
      )}
      <img
        src={item.image}
        alt={item.imageAlt}
        className={`relative z-10 h-full w-full transition-transform duration-700 hover:scale-[1.03] ${
          item.isPortrait ? 'object-contain' : 'object-cover'
        }`}
      />
    </div>
  );
}
