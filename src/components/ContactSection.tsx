import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_DETAILS } from '../data/brandData';

export interface BagSummaryItem {
  bagKey: string;
  name: string;
  quantity: number;
  price: number;
  customName?: string;
  cordColor?: string;
  wristSize?: string;
}

interface ContactSectionProps {
  bagItems: BagSummaryItem[];
  prefilledSubject?: string;
}

const ENQUIRY_TYPES = [
  'Custom Name Bracelet Order',
  'Matching Family / Gift Set',
  'General Question',
  'Event & Bridal Party Orders',
];

export function ContactSection({ bagItems, prefilledSubject }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [enquiryType, setEnquiryType] = useState(ENQUIRY_TYPES[0]);
  const [includeBag, setIncludeBag] = useState(true);
  const [message, setMessage] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (prefilledSubject) {
      setEnquiryType(
        prefilledSubject.includes('Bag')
          ? 'Custom Name Bracelet Order'
          : 'Matching Family / Gift Set'
      );
      setMessage((prev) =>
        prev.trim().length > 0 ? prev : `I would love to order: ${prefilledSubject}.`
      );
    }
  }, [prefilledSubject]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Please complete your name, email address, and message before sending.');
      return;
    }

    const referenceCode = `HWL-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setSubmittedRef(referenceCode);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setName('');
    setEmail('');
    setMessage('');
    setErrorMsg(null);
  };

  return (
    <>
      <section id="contact" className="bg-[#F2EFE9] py-20 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Studio Contact Information */}
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-[#2B4C3B] mb-2">Contact Us</p>

              <h2 className="font-display text-3xl lg:text-4xl leading-[1.15] tracking-tight text-[#1C1B18] [text-wrap:balance] mb-5">
                Order a custom name bracelet or ask a question.
              </h2>

              <p className="text-base leading-[1.7] text-[#57534E] mb-8">
                Whether you are ordering one personalized bracelet, pairing names for a family gift,
                or checking wrist sizing, we craft and reply personally from our workbench.
              </p>

              <div className="divide-y divide-[#DFD9CE] border-t border-b border-[#DFD9CE]">
                <div className="py-4 flex items-start gap-3.5">
                  <MapPin
                    className="w-4 h-4 text-[#2B4C3B] mt-1 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs font-medium text-[#57534E]">Workshop & Showroom</div>
                    <div className="text-sm font-medium text-[#1C1B18] mt-0.5">
                      {CONTACT_DETAILS.address}
                    </div>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <Clock
                    className="w-4 h-4 text-[#2B4C3B] mt-1 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs font-medium text-[#57534E]">Open Studio Hours</div>
                    <div className="text-sm font-medium text-[#1C1B18] mt-0.5">
                      {CONTACT_DETAILS.hours}
                    </div>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <Mail
                    className="w-4 h-4 text-[#2B4C3B] mt-1 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs font-medium text-[#57534E]">Direct Email</div>
                    <a
                      href={`mailto:${CONTACT_DETAILS.email}`}
                      className="text-sm font-medium text-[#1C1B18] hover:text-[#2B4C3B] underline-offset-4 hover:underline mt-0.5 inline-block"
                    >
                      {CONTACT_DETAILS.email}
                    </a>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <Phone
                    className="w-4 h-4 text-[#2B4C3B] mt-1 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs font-medium text-[#57534E]">Studio Phone</div>
                    <a
                      href="tel:+15035550194"
                      className="text-sm font-medium text-[#1C1B18] hover:text-[#2B4C3B] tabular-nums mt-0.5 inline-block"
                    >
                      {CONTACT_DETAILS.phone}
                    </a>
                  </div>
                </div>
              </div>

              <p className="text-xs text-[#57534E] mt-5 leading-relaxed">
                {CONTACT_DETAILS.commissionsNote}
              </p>
            </div>

            {/* Right Interactive Enquiry Form */}
            <div className="lg:col-span-7 bg-[#FAF9F6] border border-[#E5E0D6] rounded-2xl p-6 sm:p-8">
              {submittedRef ? (
                <div className="py-8 text-center max-w-md mx-auto">
                  <CheckCircle2
                    className="w-10 h-10 text-[#2B4C3B] mx-auto mb-4"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-2xl text-[#1C1B18] mb-2">
                    Thank you, {name}.
                  </h3>
                  <p className="text-sm text-[#57534E] leading-relaxed mb-4">
                    Your inquiry ({enquiryType}) has been logged under reference{' '}
                    <span className="font-medium text-[#1C1B18] tabular-nums">{submittedRef}</span>.
                    We respond personally within one business day at{' '}
                    <span className="text-[#1C1B18]">{email}</span>.
                  </p>
                  {includeBag && bagItems.length > 0 && (
                    <div className="text-xs text-[#57534E] bg-[#F2EFE9] border border-[#E5E0D6] rounded-lg p-3 mb-6 text-left">
                      <div className="font-medium text-[#1C1B18] mb-1">
                        Attached Custom Bracelet Selections:
                      </div>
                      <ul className="space-y-1 tabular-nums">
                        {bagItems.map((item) => (
                          <li key={item.bagKey}>
                            {item.quantity} × {item.name}
                            {item.customName ? ` · Name: “${item.customName}”` : ''}
                            {item.cordColor ? ` · ${item.cordColor}` : ''}
                            {item.wristSize ? ` · ${item.wristSize}` : ''} (${item.price * item.quantity})
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-5 py-2.5 min-h-[42px] text-sm font-medium text-[#FAF9F6] bg-[#2B4C3B] hover:bg-[#1F382B] rounded-lg transition-colors cursor-pointer"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-2xl text-[#1C1B18] mb-1">
                      Send a Custom Bracelet Inquiry
                    </h3>
                    <p className="text-sm text-[#57534E]">
                      Share the name(s), cord colors, or wrist sizes you have in mind and we will
                      reply within one business day.
                    </p>
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="text-sm text-[#8B2626] bg-[#FAF0F0] border border-[#E6CACA] rounded-lg px-4 py-3"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#1C1B18] mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Clara Bennett"
                        className="w-full px-3.5 py-2.5 min-h-[44px] text-sm text-[#1C1B18] bg-[#FAF9F6] border border-[#D8D2C6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2B4C3B] focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#1C1B18] mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="clara@example.com"
                        className="w-full px-3.5 py-2.5 min-h-[44px] text-sm text-[#1C1B18] bg-[#FAF9F6] border border-[#D8D2C6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2B4C3B] focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-type"
                      className="block text-xs font-medium text-[#1C1B18] mb-1.5"
                    >
                      Enquiry Topic
                    </label>
                    <select
                      id="contact-type"
                      value={enquiryType}
                      onChange={(e) => setEnquiryType(e.target.value)}
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-sm text-[#1C1B18] bg-[#FAF9F6] border border-[#D8D2C6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2B4C3B] focus:border-transparent"
                    >
                      {ENQUIRY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  {bagItems.length > 0 && (
                    <label className="flex items-start gap-3 p-3.5 bg-[#F2EFE9] border border-[#E5E0D6] rounded-lg cursor-pointer">
                      <input
                        type="checkbox"
                        checked={includeBag}
                        onChange={(e) => setIncludeBag(e.target.checked)}
                        className="mt-0.5 w-4 h-4 accent-[#2B4C3B] rounded"
                      />
                      <span className="text-xs text-[#1C1B18] leading-relaxed">
                        Include the{' '}
                        <span className="font-semibold tabular-nums">
                          {bagItems.reduce((sum, i) => sum + i.quantity, 0)}
                        </span>{' '}
                        bracelet(s) currently in my Studio Bag with this message.
                      </span>
                    </label>
                  )}

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#1C1B18] mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us the name(s) you want on your bracelet, preferred cord colors, or gift note requests..."
                      className="w-full px-3.5 py-2.5 text-sm text-[#1C1B18] bg-[#FAF9F6] border border-[#D8D2C6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2B4C3B] focus:border-transparent resize-y"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <span className="text-xs text-[#57534E]">
                      Direct response from our makers—never automated.
                    </span>
                    <button
                      type="submit"
                      className="px-6 py-3 min-h-[44px] text-sm font-medium text-[#FAF9F6] bg-[#2B4C3B] hover:bg-[#1F382B] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B4C3B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6]"
                    >
                      Send Enquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Clean Editorial Footer */}
      <footer className="bg-[#FAF9F6] border-t border-[#E5E0D6] py-10">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <a href="#home" className="font-display text-lg font-semibold text-[#1C1B18]">
              Handmade with Love
            </a>
            <p className="text-xs text-[#57534E] mt-1">
              Custom handmade name bracelets crafted in Portland, Oregon · Beaded, hand-stamped &
              knotted to order.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#57534E]">
            <a href="#about" className="hover:text-[#1C1B18] transition-colors">
              About Us
            </a>
            <a href="#collection" className="hover:text-[#1C1B18] transition-colors">
              Our Collection
            </a>
            <a href="#story" className="hover:text-[#1C1B18] transition-colors">
              Our Story
            </a>
            <a href="#gallery" className="hover:text-[#1C1B18] transition-colors">
              Gallery
            </a>
            <a href="#contact" className="hover:text-[#1C1B18] transition-colors">
              Contact Us
            </a>
          </div>

          <p className="text-xs text-[#6B665E] tabular-nums">
            © 2026 Handmade with Love. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
