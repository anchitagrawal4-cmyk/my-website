import {useEffect, useRef, useState} from 'react';
import {ArrowRight, MessageCircle, Play} from 'lucide-react';
import {
  HOME_COMMODITIES,
  COMPANY_INFO,
  buildWhatsAppUrl,
} from '../data/commodities';
import {CommodityVisual} from '../components/CommodityVisual';
import {PageId} from '../types/navigation';

const HOME_SHOWCASE_IMAGE =
  '/assets/aistudio/WhatsApp_Image_2026-12-04_at_12.06.57_AM_c8fc042d.jpeg';
const HOME_SHOWCASE_VIDEO =
  '/assets/aistudio/WhatsApp_Video_2026-12-04_at_12.06.59_AM_d810d2a3.mp4';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onSelectCommodityQuote: (commodityId: string) => void;
}

const VALUE_PILLARS = [
  {
    title: 'Direct Regional Sourcing',
    body: 'Procured from primary agricultural mandis, millet clusters, and forest-produce belts across Chhattisgarh and Central India.',
  },
  {
    title: 'Lot-Wise Cleaning & Grading',
    body: 'Commodities undergo physical inspection, sieving, gravity cleaning, and moisture checks prior to packing and dispatch.',
  },
  {
    title: 'All Quantities Available',
    body: 'Flexible packaging tailored to your requirement, supporting trial samples, retail enquiries, wholesale orders, and bulk consignments.',
  },
  {
    title: 'Transparent Trade Execution',
    body: 'Clear commercial terms, representative lot samples, and direct coordination for wholesalers, manufacturers, and exporters.',
  },
];

export function HomePage({onNavigate, onSelectCommodityQuote}: HomePageProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    let active = true;
    let objectUrl: string | null = null;

    async function loadVideoAsBlob() {
      try {
        const res = await fetch(HOME_SHOWCASE_VIDEO, {
          credentials: 'same-origin',
        });
        const contentType = (res.headers.get('content-type') || '').toLowerCase();
        if (!res.ok || contentType.includes('text/html')) {
          if (active) setVideoSrc(HOME_SHOWCASE_VIDEO);
          return;
        }
        const rawBlob = await res.blob();
        const mp4Blob = new Blob([rawBlob], {type: 'video/mp4'});
        objectUrl = URL.createObjectURL(mp4Blob);
        if (active) {
          setVideoSrc(objectUrl);
        } else {
          URL.revokeObjectURL(objectUrl);
        }
      } catch {
        if (active) setVideoSrc(HOME_SHOWCASE_VIDEO);
      }
    }

    loadVideoAsBlob();

    return () => {
      active = false;
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !videoSrc) return;
    el.defaultMuted = true;
    el.muted = true;
    el.playsInline = true;
    el.setAttribute('playsinline', 'true');
    el.setAttribute('webkit-playsinline', 'true');
    el.load();
    const playPromise = el.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        setIsPlaying(false);
      });
    }
  }, [videoSrc]);

  const handleManualPlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (!videoSrc) {
      setVideoSrc(HOME_SHOWCASE_VIDEO);
    }
    el.defaultMuted = true;
    el.muted = true;
    el.playsInline = true;
    el.play().catch(() => {});
  };

  const whatsappHref = buildWhatsAppUrl(
    `Hello ${COMPANY_INFO.name}, I would like to request current commodity availability and bulk pricing.`
  );

  return (
    <div>
      {/* Section 1: Hero Split */}
      <section className="border-b border-[#DED6C6] bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#4E5A52] tracking-wide">
                <span>Chhattisgarh</span>
                <span aria-hidden="true">·</span>
                <span>Wholesale & Bulk Agricultural Commodity Supplier</span>
              </div>

              <h1 className="font-display text-[clamp(2.25rem,3.8vw,3.5rem)] leading-[1.1] font-semibold tracking-tight text-[#1A241E] [text-wrap:balance]">
                RSA Globals Trading
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#4E5A52] max-w-xl">
                {COMPANY_INFO.name} is a wholesale supplier and trader of Niger
                seeds, Kodo millet, Buckwheat, Tamarind, Black rice, Chia seeds,
                Butterfly Blue Pea flower, Neem powder, and Mahua, available in all
                quantities for B2B buyers and retail enquiries.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#2D6A4F] rounded-md transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332] focus-visible:ring-offset-2"
                >
                  <span>Explore Commodities</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#1B4332] bg-[#F1ECE1] hover:bg-[#E6DFD1] border border-[#DED6C6] rounded-md transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332]"
                >
                  Request Bulk Quote
                </button>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#1A241E] hover:text-[#1B4332] transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4 text-[#1B4332] shrink-0" />
                  <span>WhatsApp Trade Desk</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] sm:min-h-[360px] lg:min-h-[440px] rounded-lg overflow-hidden border border-[#DED6C6] bg-[#EDE7DA]">
                <img
                  src={HOME_SHOWCASE_IMAGE}
                  alt="RSA Globals nine agricultural commodities arranged in wooden bowls: Niger seeds, Kodo millet, Buckwheat, Tamarind, Black rice, Chia seeds, Butterfly Blue Pea flower, Neem powder, and Mahua"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Business Overview & Commodity Showcase Video */}
      <section className="border-b border-[#DED6C6] bg-[#F1ECE1]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#2D6A4F]">
                  Business Overview
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1A241E] mt-2 [text-wrap:balance]">
                  Direct From Harvest Belts
                </h2>
              </div>

              <div className="space-y-4 text-base leading-relaxed text-[#4E5A52]">
                <p>
                  Headquartered in Chhattisgarh, {COMPANY_INFO.name} operates
                  at the heart of Central India’s millet, oilseed, and minor
                  forest-produce corridor. We manage origin-level procurement,
                  cleaning, sorting, and flexible packing so wholesalers, food
                  manufacturers, distributors, and exporters receive consistent
                  material ready for processing or trade.
                </p>
                <p>
                  Whether you are sourcing Niger seeds (Ramtil), Kodo millet,
                  Buckwheat (Kuttu), Tamarind (Imli), Black rice (Kala Chawal), Chia
                  seeds, Butterfly Blue Pea flower (Aparajita), Neem powder, or
                  Mahua, all order quantities are available with prompt quotations
                  and dispatch coordination.
                </p>
              </div>

              <div className="pt-1 flex flex-wrap gap-6 text-sm font-medium">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="text-[#1B4332] hover:underline inline-flex items-center gap-1.5"
                >
                  <span>Read About Our Sourcing</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('bulk-supply')}
                  className="text-[#1B4332] hover:underline inline-flex items-center gap-1.5"
                >
                  <span>View Bulk Supply Options</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-lg overflow-hidden border border-[#DED6C6] bg-[#15281F] aspect-video">
                <video
                  ref={videoRef}
                  src={videoSrc ?? undefined}
                  poster={HOME_SHOWCASE_IMAGE}
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onError={() => {
                    if (videoSrc !== HOME_SHOWCASE_VIDEO) {
                      setVideoSrc(HOME_SHOWCASE_VIDEO);
                    }
                  }}
                  aria-label="RSA Globals agricultural commodities showcase video"
                  className="w-full h-full object-cover"
                />

                {!isPlaying && (
                  <button
                    type="button"
                    onClick={handleManualPlay}
                    aria-label="Play agricultural commodities showcase video"
                    className="absolute inset-0 flex items-center justify-center bg-black/25 hover:bg-black/35 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span className="w-14 h-14 rounded-full bg-[#1B4332]/90 text-white flex items-center justify-center shadow-lg border border-white/30">
                      <Play className="w-6 h-6 ml-0.5 fill-current" />
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Key Commodities Portfolio (All 9) */}
      <section className="border-b border-[#DED6C6] bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-[#DED6C6]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#2D6A4F]">
                Commodity Portfolio
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1A241E] mt-2">
                Our Traded Commodities
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#1B4332] border border-[#1B4332] hover:bg-[#1B4332] hover:text-white rounded-md transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <span>Full Catalog & Specifications</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-10">
            {HOME_COMMODITIES.map((item) => (
              <article
                key={item.id}
                className="group bg-white border border-[#DED6C6] rounded-lg overflow-hidden flex flex-col transition-shadow duration-200 hover:shadow-md"
              >
                <CommodityVisual commodity={item} className="aspect-[4/3] w-full" />

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2 text-xs text-[#4E5A52]">
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="italic">{item.botanicalName}</span>
                    </div>

                    <h3 className="font-display text-xl font-semibold text-[#1A241E]">
                      {item.name}
                    </h3>

                    <p className="text-sm leading-relaxed text-[#4E5A52]">
                      {item.shortSummary}
                    </p>

                    <div className="pt-2 space-y-1 text-xs leading-relaxed text-[#4E5A52]">
                      <p>
                        <span className="font-semibold text-[#1A241E]">Feature: </span>
                        {item.feature}
                      </p>
                      <p>
                        <span className="font-semibold text-[#1A241E]">Benefit: </span>
                        {item.benefit}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#ECE6D8] flex items-center justify-between gap-3">
                    <span className="text-xs text-[#4E5A52] truncate">
                      All quantities available
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectCommodityQuote(item.id)}
                      className="text-sm font-semibold text-[#1B4332] hover:text-[#2D6A4F] whitespace-nowrap shrink-0 inline-flex items-center gap-1"
                    >
                      <span>Enquire</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Reasons to Choose Us (Dark Forest Structural Band) */}
      <section className="bg-[#1B4332] text-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="max-w-2xl pb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#A9C7B5]">
              Why Choose Us
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mt-2 [text-wrap:balance]">
              Built For Reliable Supply
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUE_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="bg-[#153527] border border-[#2C5843] rounded-lg p-6 space-y-3"
              >
                <h3 className="font-display text-xl font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#D8E2DC]">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-[#2C5843] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#D8E2DC]">
              Looking for current harvest availability, lot samples, or wholesale freight rates?
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-5 py-2.5 text-sm font-semibold bg-[#FAF8F4] text-[#1B4332] hover:bg-[#E6DFD1] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                Request Bulk Quotation
              </button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-[#A9C7B5] text-white hover:bg-[#2C5843] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
