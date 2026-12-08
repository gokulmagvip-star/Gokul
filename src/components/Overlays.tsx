import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  CORD_PALETTES,
  WRIST_SIZES,
  type CollectionPiece,
  type GalleryWork,
} from '../data/brandData';
import type { CustomBraceletSpec } from './CollectionSection';
import { StudioImage } from './StudioImage';

export interface BagItem {
  bagKey: string;
  piece: CollectionPiece;
  quantity: number;
  customName?: string;
  cordColor?: string;
  wristSize?: string;
}

interface ProductDetailModalProps {
  piece: CollectionPiece | null;
  onClose: () => void;
  onAddToBag: (piece: CollectionPiece, spec?: CustomBraceletSpec) => void;
  onInquireCustom: (pieceName: string) => void;
}

export function ProductDetailModal({
  piece,
  onClose,
  onAddToBag,
  onInquireCustom,
}: ProductDetailModalProps) {
  const [customName, setCustomName] = useState('CLARA');
  const [cordColor, setCordColor] = useState(CORD_PALETTES[0].label);
  const [wristSize, setWristSize] = useState(WRIST_SIZES[1]);

  useEffect(() => {
    if (!piece) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [piece, onClose]);

  if (!piece) return null;

  const trimmedName = customName.trim().slice(0, 12);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#FAF9F6] border border-[#E5E0D6] rounded-2xl overflow-hidden shadow-xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close bracelet details"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#FAF9F6] border border-[#E5E0D6] text-[#1C1B18] flex items-center justify-center hover:bg-[#F2EFE9] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-6 bg-[#F2EFE9] aspect-[4/3] md:aspect-auto md:min-h-[460px]">
            <StudioImage
              src={piece.image}
              alt={piece.alt}
              title={piece.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#57534E] mb-2">
                <span>{piece.category}</span>
                <span aria-hidden="true">·</span>
                <span>{piece.editionNote}</span>
              </div>

              <h3
                id="product-modal-title"
                className="font-display text-2xl sm:text-3xl text-[#1C1B18] leading-tight mb-2"
              >
                {piece.name}
              </h3>

              <div className="font-display text-xl font-semibold text-[#1C1B18] tabular-nums mb-4">
                ${piece.price}
              </div>

              <p className="text-sm leading-relaxed text-[#57534E] mb-5">{piece.summary}</p>

              {/* Inline Personalization Inputs */}
              <div className="space-y-3 bg-[#F2EFE9] border border-[#E5E0D6] rounded-xl p-4 mb-5">
                <div>
                  <label
                    htmlFor="modal-custom-name"
                    className="block text-xs font-medium text-[#1C1B18] mb-1"
                  >
                    Name for Bracelet (up to 12 characters)
                  </label>
                  <input
                    id="modal-custom-name"
                    type="text"
                    maxLength={12}
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value)}
                    placeholder="e.g., Maya"
                    className="w-full px-3 py-2 min-h-[40px] text-sm text-[#1C1B18] bg-[#FAF9F6] border border-[#D4CEC2] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2B4C3B]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="modal-cord-color"
                      className="block text-xs font-medium text-[#1C1B18] mb-1"
                    >
                      Cord Tone
                    </label>
                    <select
                      id="modal-cord-color"
                      value={cordColor}
                      onChange={(e) => setCordColor(e.target.value)}
                      className="w-full px-2.5 py-2 min-h-[40px] text-xs text-[#1C1B18] bg-[#FAF9F6] border border-[#D4CEC2] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2B4C3B]"
                    >
                      {CORD_PALETTES.map((p) => (
                        <option key={p.id} value={p.label}>
                          {p.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="modal-wrist-size"
                      className="block text-xs font-medium text-[#1C1B18] mb-1"
                    >
                      Wrist Fit
                    </label>
                    <select
                      id="modal-wrist-size"
                      value={wristSize}
                      onChange={(e) => setWristSize(e.target.value)}
                      className="w-full px-2.5 py-2 min-h-[40px] text-xs text-[#1C1B18] bg-[#FAF9F6] border border-[#D4CEC2] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2B4C3B]"
                    >
                      {WRIST_SIZES.map((size) => (
                        <option key={size} value={size}>
                          {size}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <dl className="space-y-2 text-xs border-t border-b border-[#E5E0D6] py-3 mb-5">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#57534E]">Material</dt>
                  <dd className="font-medium text-[#1C1B18] text-right">{piece.material}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#57534E]">Care</dt>
                  <dd className="font-medium text-[#1C1B18] text-right max-w-[28ch]">
                    {piece.careNote}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => {
                  onAddToBag(piece, {
                    customName: trimmedName || 'CUSTOM',
                    cordColor,
                    wristSize,
                  });
                  onClose();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium text-[#FAF9F6] bg-[#2B4C3B] hover:bg-[#1F382B] rounded-lg transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Add “{trimmedName || 'Custom'}” to Bag</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onInquireCustom(
                    `${piece.name}${trimmedName ? ` (Name: ${trimmedName})` : ''}`
                  );
                  onClose();
                }}
                className="px-5 py-3 min-h-[44px] text-sm font-medium text-[#1C1B18] border border-[#D8D2C6] hover:bg-[#F2EFE9] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                Group Gift Order
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface GalleryLightboxProps {
  work: GalleryWork | null;
  works: GalleryWork[];
  onSelectWork: (work: GalleryWork) => void;
  onClose: () => void;
  onInspectLinkedProduct: (productId: string) => void;
}

export function GalleryLightbox({
  work,
  works,
  onSelectWork,
  onClose,
  onInspectLinkedProduct,
}: GalleryLightboxProps) {
  const currentIndex = work ? works.findIndex((item) => item.id === work.id) : -1;

  useEffect(() => {
    if (!work) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && currentIndex >= 0) {
        onSelectWork(works[(currentIndex + 1) % works.length]);
      }
      if (e.key === 'ArrowLeft' && currentIndex >= 0) {
        onSelectWork(works[(currentIndex - 1 + works.length) % works.length]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [work, currentIndex, works, onSelectWork, onClose]);

  if (!work) return null;

  const prevWork = works[(currentIndex - 1 + works.length) % works.length];
  const nextWork = works[(currentIndex + 1) % works.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/80 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-[#FAF9F6] border border-[#E5E0D6] rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E0D6]">
          <div className="flex items-center gap-2 text-xs text-[#57534E]">
            <span>{work.medium}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{work.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery lightbox"
            className="w-9 h-9 rounded-full border border-[#E5E0D6] text-[#1C1B18] flex items-center justify-center hover:bg-[#F2EFE9] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-8 bg-[#1C1B18] aspect-[4/3] lg:aspect-auto lg:h-[520px]">
            <StudioImage
              src={work.image}
              alt={work.alt}
              title={work.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-4 p-6 flex flex-col justify-between bg-[#FAF9F6]">
            <div>
              <h3 id="lightbox-title" className="font-display text-2xl text-[#1C1B18] mb-3">
                {work.title}
              </h3>
              <p className="text-sm font-medium text-[#1C1B18] mb-3">{work.caption}</p>
              <p className="text-sm leading-relaxed text-[#57534E] mb-6">{work.storyNote}</p>

              {work.linkedProductId && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onInspectLinkedProduct(work.linkedProductId!);
                  }}
                  className="w-full px-4 py-2.5 min-h-[42px] text-sm font-medium text-[#FAF9F6] bg-[#2B4C3B] hover:bg-[#1F382B] rounded-lg transition-colors cursor-pointer"
                >
                  Personalize This Style
                </button>
              )}
            </div>

            <div className="flex items-center justify-between pt-6 mt-6 border-t border-[#E5E0D6]">
              <button
                type="button"
                onClick={() => onSelectWork(prevWork)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#1C1B18] hover:bg-[#F2EFE9] rounded-md transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Previous</span>
              </button>

              <span className="text-xs text-[#57534E] tabular-nums">
                {currentIndex + 1} / {works.length}
              </span>

              <button
                type="button"
                onClick={() => onSelectWork(nextWork)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#1C1B18] hover:bg-[#F2EFE9] rounded-md transition-colors cursor-pointer"
              >
                <span>Next</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface StudioBagDrawerProps {
  open: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQuantity: (bagKey: string, delta: number) => void;
  onRemoveItem: (bagKey: string) => void;
  onProceedToInquiry: () => void;
}

export function StudioBagDrawer({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToInquiry,
}: StudioBagDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.piece.price * item.quantity, 0);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="bag-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#FAF9F6] h-full border-l border-[#E5E0D6] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#E5E0D6] flex items-center justify-between">
          <div>
            <h2 id="bag-drawer-title" className="font-display text-xl text-[#1C1B18]">
              Studio Bag
            </h2>
            <p className="text-xs text-[#57534E] mt-0.5">
              Handmade name bracelets queued for your order
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close studio bag"
            className="w-9 h-9 rounded-full border border-[#E5E0D6] flex items-center justify-center text-[#1C1B18] hover:bg-[#F2EFE9] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag
                className="w-8 h-8 text-[#8C857B] mb-3"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <p className="font-display text-lg text-[#1C1B18] mb-1">Your Studio Bag is empty</p>
              <p className="text-sm text-[#57534E] max-w-[28ch] mb-6">
                Personalize a beaded, stamped brass, or macramé bracelet with any name to get
                started.
              </p>
              <a
                href="#personalize"
                onClick={onClose}
                className="px-5 py-2.5 min-h-[40px] text-sm font-medium text-[#FAF9F6] bg-[#2B4C3B] hover:bg-[#1F382B] rounded-lg transition-colors"
              >
                Personalize a Bracelet
              </a>
            </div>
          ) : (
            <ul className="divide-y divide-[#E5E0D6]">
              {items.map(({ bagKey, piece, quantity, customName, cordColor, wristSize }) => (
                <li key={bagKey} className="py-5 first:pt-0 flex gap-4">
                  <div className="w-20 h-20 rounded-lg overflow-hidden border border-[#E5E0D6] bg-[#F2EFE9] shrink-0">
                    <StudioImage
                      src={piece.image}
                      alt={piece.alt}
                      title={piece.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[#1C1B18] leading-snug">
                        {piece.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(bagKey)}
                        aria-label={`Remove ${piece.name}`}
                        className="text-[#6B665E] hover:text-[#8B2626] p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="text-xs text-[#57534E] mt-1 space-y-0.5">
                      <div>
                        Name:{' '}
                        <span className="font-medium text-[#1C1B18]">
                          {customName || 'To be confirmed'}
                        </span>
                      </div>
                      {(cordColor || wristSize) && (
                        <div>
                          {[cordColor, wristSize].filter(Boolean).join(' · ')}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-[#D8D2C6] rounded-md bg-[#FAF9F6]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(bagKey, -1)}
                          aria-label={`Decrease quantity of ${piece.name}`}
                          className="w-8 h-8 flex items-center justify-center text-[#1C1B18] hover:bg-[#F2EFE9] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-medium tabular-nums text-[#1C1B18]">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(bagKey, 1)}
                          aria-label={`Increase quantity of ${piece.name}`}
                          className="w-8 h-8 flex items-center justify-center text-[#1C1B18] hover:bg-[#F2EFE9] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold text-[#1C1B18] tabular-nums">
                        ${piece.price * quantity}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-[#E5E0D6] bg-[#F2EFE9]">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-[#57534E]">Estimated Subtotal</span>
              <span className="font-display text-xl font-semibold text-[#1C1B18] tabular-nums">
                ${subtotal}
              </span>
            </div>
            <p className="text-xs text-[#57534E] mb-4 flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-[#2B4C3B]" aria-hidden="true" />
              <span>Includes gift cardstock & cotton drawstring pouch</span>
            </p>
            <button
              type="button"
              onClick={onProceedToInquiry}
              className="w-full px-5 py-3 min-h-[44px] text-sm font-medium text-[#FAF9F6] bg-[#2B4C3B] hover:bg-[#1F382B] rounded-lg transition-colors cursor-pointer"
            >
              Confirm Names & Send Order Inquiry
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
