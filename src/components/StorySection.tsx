import { COLLECTOR_TESTIMONIAL, STORY_CHAPTERS } from '../data/brandData';

export function StorySection() {
  return (
    <section id="story" className="bg-[#F2EFE9] border-b border-[#E5E0D6] py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Narrative & Craft Provenance */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#2B4C3B] mb-2">Our Story</p>

            <h2 className="font-display text-3xl lg:text-4xl leading-[1.15] tracking-tight text-[#1C1B18] [text-wrap:balance] mb-5">
              Why handmade objects hold a different kind of quiet.
            </h2>

            <p className="text-base leading-[1.7] text-[#57534E] mb-8">
              Mass production optimizes for speed and sameness. Handmade work does the opposite: it
              honors the pace of raw clay drying under damp linen, timber seasoning through seasons,
              and wool or flax tensioned by hand. When you invite a crafted object into your home,
              you keep a piece of that time.
            </p>

            {/* Attributable Collector Testimonial (Claim-to-Proof Adjacency) */}
            <figure className="bg-[#FAF9F6] border border-[#E5E0D6] rounded-xl p-6">
              <blockquote className="font-display text-lg leading-relaxed text-[#1C1B18] mb-4">
                “{COLLECTOR_TESTIMONIAL.quote}”
              </blockquote>
              <figcaption className="pt-4 border-t border-[#EFECE4]">
                <div className="text-sm font-semibold text-[#1C1B18]">
                  {COLLECTOR_TESTIMONIAL.author}
                </div>
                <div className="text-xs text-[#57534E] mt-0.5">{COLLECTOR_TESTIMONIAL.role}</div>
                <div className="text-xs text-[#6B665E] mt-1">{COLLECTOR_TESTIMONIAL.context}</div>
              </figcaption>
            </figure>
          </div>

          {/* Right 3-Chapter Process Sequence */}
          <div className="lg:col-span-7 divide-y divide-[#DFD9CE] border-t border-b border-[#DFD9CE]">
            {STORY_CHAPTERS.map((chapter) => (
              <div key={chapter.number} className="py-8 first:pt-6 last:pb-6">
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
                  <span className="font-display text-2xl font-semibold text-[#2B4C3B] tabular-nums shrink-0">
                    {chapter.number}
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#57534E] mb-1">{chapter.subtitle}</p>
                    <h3 className="font-display text-xl lg:text-2xl text-[#1C1B18] mb-2.5">
                      {chapter.title}
                    </h3>
                    <p className="text-sm lg:text-base leading-[1.7] text-[#57534E]">
                      {chapter.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
