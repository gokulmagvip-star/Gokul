import { Expand } from 'lucide-react';
import { GALLERY_WORKS, type GalleryWork } from '../data/brandData';
import { StudioImage } from './StudioImage';

interface GallerySectionProps {
  onSelectWork: (work: GalleryWork) => void;
}

export function GallerySection({ onSelectWork }: GallerySectionProps) {
  return (
    <section id="gallery" className="border-b border-[#E5E0D6] py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-medium text-[#2B4C3B] mb-2">Gallery</p>
            <h2 className="font-display text-3xl lg:text-4xl leading-[1.15] tracking-tight text-[#1C1B18] [text-wrap:balance]">
              From the studio bench & finished studies.
            </h2>
          </div>
          <p className="text-sm text-[#57534E] max-w-[40ch]">
            Select any photograph to view full studio notes, glaze recipes, and material details.
          </p>
        </div>

        {/* Media-First Bento Grid (6 unique custom-generated works) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_WORKS.map((work, index) => {
            const isHeroTile = index === 0;
            return (
              <button
                key={work.id}
                type="button"
                onClick={() => onSelectWork(work)}
                aria-label={`Open gallery view: ${work.title}`}
                className={`group relative text-left rounded-2xl overflow-hidden border border-[#E5E0D6] bg-[#F2EFE9] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B4C3B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6] ${
                  isHeroTile ? 'md:col-span-2 aspect-[16/10] md:aspect-[16/9]' : 'aspect-[4/3]'
                }`}
              >
                <StudioImage
                  src={work.image}
                  alt={work.alt}
                  title={work.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />

                {/* Measured contrast scrim for WCAG 4.5:1 legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-200" />

                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#FAF9F6]/90 text-[#1C1B18] flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200">
                  <Expand className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-6 text-[#FAF9F6]">
                  <div className="flex items-center gap-2 text-xs text-[#E7E2D8] mb-1">
                    <span>{work.medium}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{work.year}</span>
                  </div>
                  <h3 className="font-display text-lg lg:text-xl font-normal leading-snug">
                    {work.title}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
