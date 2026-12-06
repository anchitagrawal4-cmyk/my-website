import {ArrowRight, MessageCircle} from 'lucide-react';
import {
  COMPANY_INFO,
  HERO_WAREHOUSE_IMAGE,
  buildWhatsAppUrl,
} from '../data/commodities';
import {PageId} from '../types/navigation';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

const BUSINESS_VALUES = [
  {
    title: 'Honest Lot Representation',
    description:
      'Quotations and pre-dispatch samples strictly match the physical lot held in stock, including transparent discussion of grain size, moisture, and seasonal harvest variations.',
  },
  {
    title: 'Origin-Level Accountability',
    description:
      'Operating from Chhattisgarh places our procurement team close to regional mandis, rural oilseed belts, and forest-produce collection hubs.',
  },
  {
    title: 'Clear Commercial Terms',
    description:
      'Straightforward pricing, documented weight verification, and practical dispatch timelines tailored for wholesalers, processors, and export buyers.',
  },
  {
    title: 'Responsive Trade Desk',
    description:
      'Dedicated WhatsApp and email coordination so procurement managers and business owners receive timely updates from enquiry through dispatch.',
  },
];

const QUALITY_PRACTICES = [
  {
    step: 'Raw Arrival Inspection',
    detail:
      'Incoming agricultural and forest produce lots are visually examined for foreign matter, husk proportion, insect damage, and off-color material before acceptance.',
  },
  {
    step: 'Sieving & Gravity Cleaning',
    detail:
      'Seeds, millets, and grains pass through mechanical sieving and cleaning stages to separate dust, stones, and immature kernels.',
  },
  {
    step: 'Moisture & Drying Control',
    detail:
      'Botanicals such as Butterfly Blue Pea Flower, Mahua, and Tamarind are verified for proper sun or shade dryness prior to sealed packaging.',
  },
  {
    step: 'Clean Storage & Flexible Packing',
    detail:
      'Graded lots are held on raised pallets in dry, ventilated storage and packed to order across all requested quantities.',
  },
];

export function AboutPage({onNavigate}: AboutPageProps) {
  const whatsappHref = buildWhatsAppUrl(
    `Hello ${COMPANY_INFO.name}, I would like to learn more about your sourcing capabilities in Chhattisgarh.`
  );

  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-[#DED6C6] bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-2 text-xs font-medium text-[#4E5A52]">
              <span>About Us</span>
              <span aria-hidden="true">·</span>
              <span>{COMPANY_INFO.cityState}</span>
            </div>
            <h1 className="font-display text-[clamp(2.25rem,3.6vw,3.25rem)] leading-[1.12] font-semibold text-[#1A241E] [text-wrap:balance]">
              Direct Regional Commodity Sourcing
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#4E5A52]">
              {COMPANY_INFO.name} is an agricultural commodity sourcing and
              trading enterprise situated in Chhattisgarh. We bridge primary
              rural production belts with domestic and international commercial
              buyers.
            </p>
          </div>
        </div>
      </section>

      {/* Company Profile & Sourcing Approach */}
      <section className="border-b border-[#DED6C6] bg-[#F1ECE1]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] rounded-lg overflow-hidden border border-[#DED6C6] bg-[#EDE7DA]">
                <img
                  src={HERO_WAREHOUSE_IMAGE}
                  alt="RSA Globals warehouse storage hall with palletized agricultural commodity sacks in Chhattisgarh"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#2D6A4F]">
                  Company Profile & Sourcing Approach
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1A241E] mt-2">
                  Rooted In Regional Harvests
                </h2>
              </div>

              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#4E5A52]">
                <p>
                  Chhattisgarh and surrounding Central Indian districts are natural
                  growing regions for traditional millets, Niger oilseeds,
                  specialty black paddy, Tamarind, and Mahua. By operating
                  directly from Chhattisgarh, we eliminate unnecessary brokerage layers
                  and maintain direct visibility over crop seasonality and arrival
                  quality.
                </p>
                <p>
                  Our trading portfolio spans focused commodities including Niger Seeds,
                  Kodo Millet, Buckwheat, Tamarind, Black Rice, Chia Seeds,
                  Butterfly Blue Pea Flower, Neem Powder, and Mahua, enabling food
                  manufacturers, spice processors, herbal formulators, and
                  wholesalers to consolidate procurement with a single dependable
                  partner.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#1B4332] text-white hover:bg-[#2D6A4F] rounded-md transition-colors whitespace-nowrap"
                >
                  <span>View Traded Commodities</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-[#DED6C6] bg-white text-[#1A241E] hover:bg-[#FAF8F4] rounded-md transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#1B4332] shrink-0" />
                  <span>Contact Trade Desk</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Business Values */}
      <section className="border-b border-[#DED6C6] bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="max-w-2xl pb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2D6A4F]">
              Business Values
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1A241E] mt-2">
              Our Business Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BUSINESS_VALUES.map((val) => (
              <div
                key={val.title}
                className="bg-white border border-[#DED6C6] rounded-lg p-6 space-y-2.5"
              >
                <h3 className="font-display text-xl font-semibold text-[#1A241E]">
                  {val.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#4E5A52]">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment to Quality */}
      <section className="bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#2D6A4F]">
                Commitment to Quality
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1A241E]">
                Quality At Every Stage
              </h2>
              <p className="text-sm leading-relaxed text-[#4E5A52]">
                Agricultural commodities vary by harvest window and growing zone.
                Our handling workflow emphasizes physical cleanliness, proper
                drying, and packaging suited to each product’s moisture profile.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#DED6C6] border-t border-b border-[#DED6C6]">
              {QUALITY_PRACTICES.map((item, idx) => (
                <div
                  key={item.step}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start"
                >
                  <div className="sm:col-span-4 flex items-center gap-3">
                    <span className="font-mono text-xs text-[#4E5A52]">
                      0{idx + 1}
                    </span>
                    <h3 className="font-semibold text-base text-[#1A241E]">
                      {item.step}
                    </h3>
                  </div>
                  <p className="sm:col-span-8 text-sm leading-relaxed text-[#4E5A52]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
