import { motion } from 'framer-motion';
import { ExperienceItem } from '../data/portfolio';

interface ExperienceStageMediaProps {
  item: ExperienceItem;
  aspectClass?: string;
}

/**
 * Renders either an interactive 3-panel vertical editorial triptych collage (when
 * `item.gallery` is provided) or a single framed experience photograph with
 * ambient portrait fill and subtle zoom-settle transition.
 */
export function ExperienceStageMedia({
  item,
  aspectClass = 'aspect-[4/3]',
}: ExperienceStageMediaProps) {
  if (item.gallery && item.gallery.length > 0) {
    const gridColsClass =
      item.gallery.length === 1
        ? 'grid-cols-1'
        : item.gallery.length === 2
          ? 'grid-cols-2'
          : 'grid-cols-3';

    return (
      <div
        data-cursor="image"
        className={`relative ${aspectClass} w-full overflow-hidden bg-[#15110E] p-2 sm:p-2.5`}
      >
        <div className={`group/grid grid h-full w-full ${gridColsClass} gap-2 sm:gap-2.5`}>
          {item.gallery.map((photo, idx) => {
            const isContain = photo.fit === 'contain';
            return (
              <motion.div
                key={photo.src}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className={`group/panel relative h-full w-full overflow-hidden border border-[#B69A70]/35 bg-[#1B1714] transition-all duration-500 group-hover/grid:opacity-70 hover:!opacity-100 hover:border-[#C9AE82] active:border-[#C9AE82] hover:shadow-[0_10px_30px_rgba(0,0,0,0.45)] ${
                  item.gallery!.length === 3 && idx === 1 ? 'ring-1 ring-[#C9AE82]/35' : ''
                }`}
              >
                {isContain && (
                  <img
                    src={photo.src}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-2xl"
                  />
                )}
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className={`relative z-10 h-full w-full object-center transition-transform duration-700 ease-out group-hover/panel:scale-[1.05] ${
                    isContain ? 'object-contain' : 'object-cover'
                  }`}
                />
                <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#15110E]/35 via-transparent to-transparent transition-opacity duration-300 group-hover/panel:opacity-10" />
              </motion.div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div
      data-cursor="image"
      className={`group/media relative ${aspectClass} overflow-hidden bg-[#15110E]`}
    >
      {item.isPortrait && (
        <img
          src={item.image}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-2xl"
        />
      )}
      <motion.img
        initial={{ scale: 1.04 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        src={item.image}
        alt={item.imageAlt}
        className={`relative z-10 h-full w-full transition-transform duration-700 group-hover/media:scale-[1.03] ${
          item.isPortrait ? 'object-contain' : 'object-cover'
        }`}
      />
    </div>
  );
}
