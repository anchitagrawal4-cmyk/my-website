import {ArrowRight, MessageCircle} from 'lucide-react';
import {COMMODITIES, COMPANY_INFO, buildWhatsAppUrl} from '../data/commodities';
import {PageId} from '../types/navigation';

interface BulkSupplyPageProps {
  onNavigate: (page: PageId) => void;
  onRequestQuoteForCommodity: (commodityId: string) => void;
}

const BUYER_SEGMENTS = [
  {
    title: 'Wholesalers & Regional Mandis',
    detail:
      'Consistent supply of Niger seeds (Ramtil), Kodo millet, Buckwheat (Kuttu), Black rice, and Mahua aligned with seasonal harvest windows.',
  },
  {
    title: 'Food & Beverage Manufacturers',
    detail:
      'Cleaned raw materials including Tamarind (Imli), Butterfly Blue Pea flowers (Aparajita), Chia seeds, and Millets tailored for industrial processing.',
  },
  {
    title: 'Exporters & Merchant Shippers',
    detail:
      'Uniformly graded, moisture-checked commodity lots with custom packaging arranged for domestic or export consolidation.',
  },
  {
    title: 'Distributors & Retail Trial Buyers',
    detail:
      'All order quantities available, supporting regional distributor replenishment as well as trial sample orders prior to bulk commitment.',
  },
];

const TRADE_STEPS = [
  {
    step: '01',
    title: 'Specification & Sample Enquiry',
    detail:
      'Share your required commodity, target quantity, and destination via our quotation form or WhatsApp trade desk.',
  },
  {
    step: '02',
    title: 'Lot Quotation & Terms',
    detail:
      'Receive current wholesale or delivered pricing, available lot details, and dispatch schedule.',
  },
  {
    step: '03',
    title: 'Cleaning, Grading & Packing',
    detail:
      'Material is cleaned, weighed, and packed in custom quantities suited to your transport and storage requirements.',
  },
  {
    step: '04',
    title: 'Logistics & Dispatch',
    detail:
      'Coordinated transport loading for trial parcels, part-load (PTL), or full truckload (FTL) dispatches across India.',
  },
];

export function BulkSupplyPage({
  onNavigate,
  onRequestQuoteForCommodity,
}: BulkSupplyPageProps) {
  const whatsappHref = buildWhatsAppUrl(
    `Hello ${COMPANY_INFO.name}, I would like to discuss supply terms and pricing for agricultural commodities.`
  );

  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-[#DED6C6] bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-2 text-xs font-medium text-[#4E5A52]">
              <span>Bulk Supply & Trading</span>
              <span aria-hidden="true">·</span>
              <span>All Quantities Available</span>
            </div>
            <h1 className="font-display text-[clamp(2.25rem,3.6vw,3.25rem)] leading-[1.12] font-semibold text-[#1A241E] [text-wrap:balance]">
              Bulk & Wholesale Supply
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#4E5A52]">
              Whether you need small trial lots or full truckload commodity
              contracts, {COMPANY_INFO.name} supplies all quantities with
              dependable grading and flexible packaging tailored to your
              business.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#1B4332] hover:bg-[#2D6A4F] text-white rounded-md transition-colors whitespace-nowrap"
              >
                <span>Submit Order Enquiry</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-[#DED6C6] bg-white text-[#1A241E] hover:bg-[#F1ECE1] rounded-md transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#1B4332] shrink-0" />
                <span>WhatsApp Trading Desk</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Supply */}
      <section className="border-b border-[#DED6C6] bg-[#F1ECE1]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="max-w-2xl pb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2D6A4F]">
              Trade Segments
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1A241E] mt-2">
              Who We Supply
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BUYER_SEGMENTS.map((seg) => (
              <div
                key={seg.title}
                className="bg-white border border-[#DED6C6] rounded-lg p-6 space-y-2"
              >
                <h3 className="font-display text-xl font-semibold text-[#1A241E]">
                  {seg.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#4E5A52]">
                  {seg.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trading Workflow */}
      <section className="border-b border-[#DED6C6] bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="max-w-2xl pb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2D6A4F]">
              Trading Workflow
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1A241E] mt-2">
              Order Process
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TRADE_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-[#DED6C6] rounded-lg p-6 space-y-3"
              >
                <span className="font-mono text-xs text-[#2D6A4F]">
                  {item.step}
                </span>
                <h3 className="font-display text-lg font-semibold text-[#1A241E]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#4E5A52]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Commodity Order Selector */}
      <section className="bg-[#1B4332] text-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#A9C7B5]">
                Direct Quotation
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                Request Commodity Pricing
              </h2>
              <p className="text-sm leading-relaxed text-[#D8E2DC]">
                All quantities available. Choose any commodity below to pre-fill
                our quotation form, or reach out directly on WhatsApp for
                mixed-lot enquiries.
              </p>
            </div>

            <div className="lg:col-span-7 flex flex-wrap gap-2.5">
              {COMMODITIES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onRequestQuoteForCommodity(item.id)}
                  className="px-4 py-2.5 text-sm font-medium bg-[#153527] hover:bg-[#FAF8F4] text-[#FAF8F4] hover:text-[#1B4332] border border-[#2C5843] rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
