import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CollectionSection, type CustomBraceletSpec } from './components/CollectionSection';
import { ContactSection } from './components/ContactSection';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import {
  GalleryLightbox,
  ProductDetailModal,
  StudioBagDrawer,
  type BagItem,
} from './components/Overlays';
import { StorySection } from './components/StorySection';
import {
  COLLECTION_PIECES,
  GALLERY_WORKS,
  type CollectionPiece,
  type GalleryWork,
} from './data/brandData';

export default function App() {
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [selectedPiece, setSelectedPiece] = useState<CollectionPiece | null>(null);
  const [selectedWork, setSelectedWork] = useState<GalleryWork | null>(null);
  const [inquirySubject, setInquirySubject] = useState<string | undefined>(undefined);

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToBag = (piece: CollectionPiece, spec?: CustomBraceletSpec) => {
    const customName = spec?.customName;
    const cordColor = spec?.cordColor;
    const wristSize = spec?.wristSize;
    const bagKey = [piece.id, customName || '', cordColor || '', wristSize || ''].join('|');

    setBagItems((prev) => {
      const existing = prev.find((item) => item.bagKey === bagKey);
      if (existing) {
        return prev.map((item) =>
          item.bagKey === bagKey ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { bagKey, piece, quantity: 1, customName, cordColor, wristSize }];
    });
  };

  const handleUpdateQuantity = (bagKey: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.bagKey === bagKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (bagKey: string) => {
    setBagItems((prev) => prev.filter((item) => item.bagKey !== bagKey));
  };

  const scrollToContactWithSubject = (subject: string) => {
    setInquirySubject(subject);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleProceedFromBag = () => {
    setBagOpen(false);
    scrollToContactWithSubject('Studio Bag custom bracelet order');
  };

  const handleInspectLinkedProduct = (productId: string) => {
    const found = COLLECTION_PIECES.find((p) => p.id === productId);
    if (found) {
      setSelectedPiece(found);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1C1B18]">
      <Navbar bagCount={totalBagCount} onOpenBag={() => setBagOpen(true)} />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <CollectionSection
          onSelectPiece={setSelectedPiece}
          onAddToBag={handleAddToBag}
        />
        <StorySection />
        <GallerySection onSelectWork={setSelectedWork} />
        <ContactSection
          bagItems={bagItems.map((i) => ({
            bagKey: i.bagKey,
            name: i.piece.name,
            quantity: i.quantity,
            price: i.piece.price,
            customName: i.customName,
            cordColor: i.cordColor,
            wristSize: i.wristSize,
          }))}
          prefilledSubject={inquirySubject}
        />
      </main>

      <ProductDetailModal
        piece={selectedPiece}
        onClose={() => setSelectedPiece(null)}
        onAddToBag={handleAddToBag}
        onInquireCustom={(pieceName) =>
          scrollToContactWithSubject(`Group gift set based on ${pieceName}`)
        }
      />

      <GalleryLightbox
        work={selectedWork}
        works={GALLERY_WORKS}
        onSelectWork={setSelectedWork}
        onClose={() => setSelectedWork(null)}
        onInspectLinkedProduct={handleInspectLinkedProduct}
      />

      <StudioBagDrawer
        open={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToInquiry={handleProceedFromBag}
      />
    </div>
  );
}
