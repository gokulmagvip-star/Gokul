import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_IMAGES, STUDIO_METRICS } from '../data/brandData';
import { StudioImage } from './StudioImage';

export function HeroSection() {
  return (
    <section id="home" className="border-b border-[#E5E0D6]">
      <div className="max-w-[1200px] mx-auto px-6 pt-12 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Typographic Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            <div className="flex items-center gap-2 text-xs font-medium text-[#57534E] mb-4">
              <span>Custom Name Bracelets</span>
              <span aria-hidden="true">·</span>
              <span>Crafted to Order</span>
            </div>

            <h1 className="font-display text-[clamp(2.35rem,4vw,3.65rem)] leading-[1.08] tracking-tight text-[#1C1B18] [text-wrap:balance] mb-6">
              Handmade bracelets braided and stamped with your name.
            </h1>

            <p className="text-base leading-[1.7] text-[#57534E] max-w-[48ch] mb-8">
              Welcome to Handmade with Love. Every bracelet is braided, beaded, or hand-stamped one
              letter at a time—turning a loved one’s name, a meaningful word, or your own initials
              into a keepsake worn close every day.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#personalize"
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] text-sm font-medium text-[#FAF9F6] bg-[#2B4C3B] hover:bg-[#1F382B] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B4C3B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6]"
              >
                <span>Personalize a Bracelet</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </a>

              <a
                href="#collection"
                className="inline-flex items-center px-5 py-3 min-h-[44px] text-sm font-medium text-[#1C1B18] border border-[#D8D2C6] hover:bg-[#F2EFE9] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B4C3B]"
              >
                Browse Styles
              </a>
            </div>
          </motion.div>

          {/* Right Feature Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="h-full min-h-[280px] lg:min-h-[460px] rounded-2xl overflow-hidden border border-[#E5E0D6] bg-[#F2EFE9]">
              <StudioImage
                src={BRAND_IMAGES.heroStudio}
                alt="Sunlit jewelry maker workbench with handmade braided name bracelets reading Isla, Oliver, Freya, and Mama beside spools of thread and brass punches"
                title="Handmade with Love Bracelet Bench"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Craftsmanship Strip below split hero */}
        <div className="mt-12 pt-8 border-t border-[#E5E0D6] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {STUDIO_METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col">
              <span className="font-display text-2xl lg:text-3xl font-semibold text-[#1C1B18] tabular-nums tracking-tight">
                {metric.value}
              </span>
              <span className="text-sm text-[#57534E] mt-1 leading-snug">{metric.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
