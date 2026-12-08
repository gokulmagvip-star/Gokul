import { ABOUT_PILLARS, BRAND_IMAGES } from '../data/brandData';
import { StudioImage } from './StudioImage';

export function AboutSection() {
  return (
    <section id="about" className="bg-[#F2EFE9] border-b border-[#E5E0D6] py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Studio Portrait */}
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#E0DBD0] bg-[#FAF9F6]">
              <StudioImage
                src={BRAND_IMAGES.makerHands}
                alt="Artisan hands threading matte letter beads and brushed gold spacers onto a hand-braided charcoal cotton bracelet at a sunlit wooden workbench"
                title="Hand-Threading Custom Letters"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs text-[#57534E]">
              <span>Bench Craft</span>
              <span aria-hidden="true">·</span>
              <span>Braiding cotton cord & placing each letter bead by hand</span>
            </div>
          </div>

          {/* Right Editorial Narrative */}
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-[#2B4C3B] mb-3">About Us</p>

            <h2 className="font-display text-3xl lg:text-4xl leading-[1.15] tracking-tight text-[#1C1B18] [text-wrap:balance] mb-5">
              A personal name turns a simple cord into something unforgettable.
            </h2>

            <p className="text-base leading-[1.7] text-[#57534E] mb-4">
              Handmade with Love started with braided friendship bands and hand-stamped name
              keepsakes crafted for close family. Seeing how deeply people treasure wearing a child’s
              name, a partner’s initials, or a grounding word inspired us to build a dedicated studio
              for personalized bracelets.
            </p>

            <p className="text-base leading-[1.7] text-[#57534E] mb-8">
              Rather than machine-printed plastic or hollow chains, every bracelet leaves our wooden
              workbench knotted by hand, fitted to your wrist size, and crafted from materials that
              feel warm and effortless all day.
            </p>

            <div className="divide-y divide-[#DFD9CE] border-t border-b border-[#DFD9CE]">
              {ABOUT_PILLARS.map((pillar) => (
                <div key={pillar.index} className="py-4 first:pt-4 last:pb-4">
                  <div className="flex items-baseline gap-3 mb-1">
                    <span className="text-xs font-medium text-[#2B4C3B] tabular-nums">
                      {pillar.index}
                    </span>
                    <h3 className="text-base font-semibold text-[#1C1B18]">{pillar.title}</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[#57534E] pl-7">{pillar.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
