import { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import {
  COLLECTION_CATEGORIES,
  COLLECTION_PIECES,
  CORD_PALETTES,
  WRIST_SIZES,
  type CollectionPiece,
  type CraftCategory,
} from '../data/brandData';
import { StudioImage } from './StudioImage';

export interface CustomBraceletSpec {
  customName: string;
  cordColor: string;
  wristSize: string;
}

interface CollectionSectionProps {
  onSelectPiece: (piece: CollectionPiece) => void;
  onAddToBag: (piece: CollectionPiece, spec?: CustomBraceletSpec) => void;
}

export function CollectionSection({ onSelectPiece, onAddToBag }: CollectionSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CraftCategory>('All');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  // Live Custom Name Bracelet Builder state
  const [customName, setCustomName] = useState('CLARA');
  const [selectedPieceId, setSelectedPieceId] = useState(COLLECTION_PIECES[0].id);
  const [selectedPaletteId, setSelectedPaletteId] = useState(CORD_PALETTES[0].id);
  const [selectedSize, setSelectedSize] = useState(WRIST_SIZES[1]);
  const [customAddedFeedback, setCustomAddedFeedback] = useState(false);

  const visiblePieces =
    activeCategory === 'All'
      ? COLLECTION_PIECES
      : COLLECTION_PIECES.filter((item) => item.category === activeCategory);

  const builderPiece =
    COLLECTION_PIECES.find((item) => item.id === selectedPieceId) ?? COLLECTION_PIECES[0];
  const builderPalette =
    CORD_PALETTES.find((palette) => palette.id === selectedPaletteId) ?? CORD_PALETTES[0];

  const cleanedName = customName.trim().slice(0, 12);
  const displayLetters = (cleanedName || 'NAME').toUpperCase().split('');

  const handleQuickAdd = (piece: CollectionPiece) => {
    onAddToBag(piece);
    setRecentlyAddedId(piece.id);
    window.setTimeout(() => {
      setRecentlyAddedId((current) => (current === piece.id ? null : current));
    }, 1500);
  };

  const handleAddCustomToBag = () => {
    const finalName = cleanedName || 'CUSTOM';
    onAddToBag(builderPiece, {
      customName: finalName,
      cordColor: builderPalette.label,
      wristSize: selectedSize,
    });
    setCustomAddedFeedback(true);
    window.setTimeout(() => setCustomAddedFeedback(false), 1800);
  };

  return (
    <section id="collection" className="border-b border-[#E5E0D6] py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header + Interactive Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-medium text-[#2B4C3B] mb-2">Our Collection</p>
            <h2 className="font-display text-3xl lg:text-4xl leading-[1.15] tracking-tight text-[#1C1B18] [text-wrap:balance]">
              Three signature ways to wear a name.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter bracelets by craft style"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F2EFE9] border border-[#E5E0D6] rounded-lg self-start md:self-auto"
          >
            {COLLECTION_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 min-h-[36px] text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B4C3B] ${
                    isSelected
                      ? 'bg-[#FAF9F6] text-[#1C1B18] shadow-xs border border-[#E5E0D6]'
                      : 'text-[#57534E] hover:text-[#1C1B18]'
                  }`}
                >
                  {category === 'All' ? 'All Bracelets' : category}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Desktop Grid when All is selected */}
        {activeCategory === 'All' ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {visiblePieces.map((piece) => {
              const isAdded = recentlyAddedId === piece.id;
              return (
                <article
                  key={piece.id}
                  className="group flex flex-col justify-between bg-[#FAF9F6] border border-[#E5E0D6] rounded-xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-sm"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectPiece(piece)}
                      aria-label={`Inspect and personalize ${piece.name}`}
                      className="block w-full aspect-[4/3] bg-[#F2EFE9] overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2B4C3B]"
                    >
                      <StudioImage
                        src={piece.image}
                        alt={piece.alt}
                        title={piece.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </button>

                    <div className="p-5 pb-3">
                      <div className="flex items-center gap-1.5 text-xs text-[#57534E] mb-1.5">
                        <span>{piece.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{piece.editionNote}</span>
                      </div>

                      <h3 className="text-base font-semibold leading-snug text-[#1C1B18] mb-2">
                        <button
                          type="button"
                          onClick={() => onSelectPiece(piece)}
                          className="text-left hover:text-[#2B4C3B] transition-colors cursor-pointer focus-visible:outline-none focus-visible:underline"
                        >
                          {piece.name}
                        </button>
                      </h3>

                      <p className="text-sm text-[#57534E] line-clamp-2 leading-relaxed">
                        {piece.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-3 mt-2 border-t border-[#EFECE4] flex items-center justify-between gap-3">
                    <span className="text-[15px] font-semibold text-[#1C1B18] tabular-nums">
                      ${piece.price}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectPiece(piece)}
                        className="px-3 py-2 min-h-[36px] text-xs font-medium text-[#57534E] hover:text-[#1C1B18] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B4C3B] rounded-md"
                      >
                        Personalize
                      </button>

                      <button
                        type="button"
                        onClick={() => handleQuickAdd(piece)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[36px] text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B4C3B] ${
                          isAdded
                            ? 'bg-[#1F382B] text-[#FAF9F6]'
                            : 'bg-[#2B4C3B] hover:bg-[#1F382B] text-[#FAF9F6]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                            <span>Add</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* Single Category Spotlight Layout */
          <div className="space-y-8">
            {visiblePieces.map((piece) => {
              const isAdded = recentlyAddedId === piece.id;
              return (
                <article
                  key={piece.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#F2EFE9] border border-[#E5E0D6] rounded-2xl p-6 lg:p-8"
                >
                  <div className="lg:col-span-6 aspect-[4/3] rounded-xl overflow-hidden border border-[#E0DBD0] bg-[#FAF9F6]">
                    <StudioImage
                      src={piece.image}
                      alt={piece.alt}
                      title={piece.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="lg:col-span-6 flex flex-col justify-center">
                    <div className="flex items-center gap-2 text-xs text-[#57534E] mb-2">
                      <span>{piece.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{piece.material}</span>
                      <span aria-hidden="true">·</span>
                      <span>{piece.editionNote}</span>
                    </div>

                    <h3 className="font-display text-2xl lg:text-3xl text-[#1C1B18] leading-tight mb-3">
                      {piece.name}
                    </h3>

                    <p className="text-base text-[#57534E] leading-relaxed mb-4">
                      {piece.summary}
                    </p>

                    <p className="text-sm text-[#57534E] leading-relaxed mb-6">
                      {piece.craftDetails}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#57534E] pb-6 mb-6 border-b border-[#DFD9CE]">
                      <span>Sizing: {piece.dimensions}</span>
                      <span>{piece.leadTime}</span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <span className="font-display text-2xl font-semibold text-[#1C1B18] tabular-nums">
                        ${piece.price}
                      </span>

                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => onSelectPiece(piece)}
                          className="px-4 py-2.5 min-h-[42px] text-sm font-medium text-[#1C1B18] border border-[#D4CEC2] hover:bg-[#FAF9F6] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Add Your Name
                        </button>

                        <button
                          type="button"
                          onClick={() => handleQuickAdd(piece)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] text-sm font-medium text-[#FAF9F6] bg-[#2B4C3B] hover:bg-[#1F382B] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                              <span>Added to Bag</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                              <span>Add to Studio Bag</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Live Custom Name Bracelet Studio Workbench */}
        <div
          id="personalize"
          className="mt-16 bg-[#F2EFE9] border border-[#E5E0D6] rounded-2xl p-6 sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Live Visual Preview */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 text-xs font-medium text-[#2B4C3B] mb-2">
                <span>Live Name Preview</span>
                <span aria-hidden="true">·</span>
                <span>{builderPiece.category}</span>
              </div>
              <h3 className="font-display text-2xl text-[#1C1B18] mb-2">
                Preview your custom name bracelet
              </h3>
              <p className="text-sm text-[#57534E] mb-6">
                Type any name, initials, or date up to 12 characters to preview how it sits on the
                wrist before we make it on the bench.
              </p>

              {/* Tactile Travertine Preview Surface */}
              <div className="bg-[#FAF9F6] border border-[#E0DBD0] rounded-xl px-4 py-12 sm:py-16 flex flex-col items-center justify-center overflow-hidden">
                <div className="w-full flex items-center justify-center relative">
                  {/* Left & Right Braided Cord Lines */}
                  <div
                    className="flex-1 h-2 rounded-l-full opacity-90 transition-colors duration-200"
                    style={{ backgroundColor: builderPalette.hex }}
                  />

                  {/* Style-Specific Centerpiece */}
                  {builderPiece.styleId === 'beaded' && (
                    <div className="flex items-center gap-1 px-2 py-1">
                      <span
                        className="w-3 h-3 rounded-full shrink-0 border border-black/10"
                        style={{ backgroundColor: builderPalette.beadHex }}
                      />
                      <span
                        className="w-3 h-3 rounded-full shrink-0 border border-black/10"
                        style={{ backgroundColor: builderPalette.beadHex }}
                      />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#F5F1E6] border border-[#D4CEC2] shrink-0" />
                      <div className="flex items-center gap-0.5 mx-0.5">
                        {displayLetters.map((char, idx) => (
                          <span
                            key={`${char}-${idx}`}
                            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#F6F2E7] border border-[#D6CFC2] shadow-xs flex items-center justify-center text-xs sm:text-sm font-semibold text-[#1C1B18] select-none"
                          >
                            {char === ' ' ? '·' : char}
                          </span>
                        ))}
                      </div>
                      <span className="w-2.5 h-2.5 rounded-full bg-[#F5F1E6] border border-[#D4CEC2] shrink-0" />
                      <span
                        className="w-3 h-3 rounded-full shrink-0 border border-black/10"
                        style={{ backgroundColor: builderPalette.beadHex }}
                      />
                      <span
                        className="w-3 h-3 rounded-full shrink-0 border border-black/10"
                        style={{ backgroundColor: builderPalette.beadHex }}
                      />
                    </div>
                  )}

                  {builderPiece.styleId === 'stamped' && (
                    <div className="px-1">
                      <div className="px-6 py-2.5 min-w-[170px] rounded-md bg-gradient-to-b from-[#DFCA8A] via-[#D2B76E] to-[#C2A458] border border-[#AA8D44] shadow-xs flex items-center justify-center">
                        <span className="font-display text-base sm:text-lg tracking-[0.22em] text-[#2A2212] lowercase select-none">
                          {cleanedName ? cleanedName.toLowerCase() : 'your name'}
                        </span>
                      </div>
                    </div>
                  )}

                  {builderPiece.styleId === 'macrame' && (
                    <div className="flex items-center">
                      {/* Macrame knot texture left */}
                      <div className="flex items-center gap-0.5 px-1">
                        {[0, 1, 2, 3].map((k) => (
                          <span
                            key={k}
                            className="w-2.5 h-4 rounded-xs border border-black/15"
                            style={{ backgroundColor: builderPalette.hex }}
                          />
                        ))}
                      </div>

                      {/* Engraved Wooden/Brass Center Tag */}
                      <div className="mx-1 px-4 py-2 rounded-full bg-[#9B724B] border border-[#755333] shadow-xs flex items-center justify-center">
                        <span className="text-xs sm:text-sm font-semibold tracking-[0.18em] text-[#FAF3E6] uppercase select-none">
                          {cleanedName ? cleanedName.toUpperCase() : 'NAME'}
                        </span>
                      </div>

                      {/* Macrame knot texture right */}
                      <div className="flex items-center gap-0.5 px-1">
                        {[0, 1, 2, 3].map((k) => (
                          <span
                            key={k}
                            className="w-2.5 h-4 rounded-xs border border-black/15"
                            style={{ backgroundColor: builderPalette.hex }}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  <div
                    className="flex-1 h-2 rounded-r-full opacity-90 transition-colors duration-200"
                    style={{ backgroundColor: builderPalette.hex }}
                  />
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-xs text-[#57534E]">
                  <span>{builderPiece.name}</span>
                  <span aria-hidden="true">·</span>
                  <span>{builderPalette.label}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{selectedSize}</span>
                </div>
              </div>
            </div>

            {/* Right Personalization Controls */}
            <div className="lg:col-span-6 space-y-5">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="custom-bracelet-name"
                    className="text-xs font-medium text-[#1C1B18]"
                  >
                    Name or Word on Bracelet
                  </label>
                  <span className="text-xs text-[#57534E] tabular-nums">
                    {cleanedName.length} / 12 characters
                  </span>
                </div>
                <input
                  id="custom-bracelet-name"
                  type="text"
                  maxLength={12}
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder="Enter a name (e.g., Clara, Leo, Mama)"
                  className="w-full px-4 py-3 min-h-[44px] text-sm font-medium text-[#1C1B18] bg-[#FAF9F6] border border-[#D4CEC2] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2B4C3B]"
                />
              </div>

              <div>
                <span className="block text-xs font-medium text-[#1C1B18] mb-2">
                  Bracelet Style
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {COLLECTION_PIECES.map((piece) => {
                    const active = piece.id === builderPiece.id;
                    return (
                      <button
                        key={piece.id}
                        type="button"
                        onClick={() => setSelectedPieceId(piece.id)}
                        className={`px-3 py-2.5 text-left rounded-lg border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#FAF9F6] border-[#2B4C3B] text-[#1C1B18]'
                            : 'bg-[#FAF9F6]/60 border-[#DFD9CE] text-[#57534E] hover:text-[#1C1B18]'
                        }`}
                      >
                        <div className="text-xs font-semibold">{piece.category}</div>
                        <div className="text-xs text-[#57534E] tabular-nums mt-0.5">
                          ${piece.price}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium text-[#1C1B18] mb-2">
                  Cord & Bead Tone — <span className="text-[#57534E]">{builderPalette.label}</span>
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  {CORD_PALETTES.map((palette) => {
                    const active = palette.id === builderPalette.id;
                    return (
                      <button
                        key={palette.id}
                        type="button"
                        onClick={() => setSelectedPaletteId(palette.id)}
                        className={`inline-flex items-center gap-2 px-3 py-2 min-h-[38px] rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#FAF9F6] border-[#2B4C3B] text-[#1C1B18]'
                            : 'bg-[#FAF9F6]/60 border-[#DFD9CE] text-[#57534E] hover:text-[#1C1B18]'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                          style={{ backgroundColor: palette.hex }}
                          aria-hidden="true"
                        />
                        <span>{palette.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="custom-bracelet-size"
                  className="block text-xs font-medium text-[#1C1B18] mb-1.5"
                >
                  Wrist Size
                </label>
                <select
                  id="custom-bracelet-size"
                  value={selectedSize}
                  onChange={(e) => setSelectedSize(e.target.value)}
                  className="w-full px-3.5 py-2.5 min-h-[44px] text-sm text-[#1C1B18] bg-[#FAF9F6] border border-[#D4CEC2] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2B4C3B]"
                >
                  {WRIST_SIZES.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#DFD9CE]">
                <div>
                  <span className="font-display text-2xl font-semibold text-[#1C1B18] tabular-nums">
                    ${builderPiece.price}
                  </span>
                  <span className="text-xs text-[#57534E] ml-2">{builderPiece.leadTime}</span>
                </div>

                <button
                  type="button"
                  onClick={handleAddCustomToBag}
                  className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium text-[#FAF9F6] bg-[#2B4C3B] hover:bg-[#1F382B] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B4C3B]"
                >
                  {customAddedFeedback ? (
                    <>
                      <Check className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                      <span>Added “{cleanedName || 'CUSTOM'}” to Bag</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                      <span>Add Custom Bracelet to Bag</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
