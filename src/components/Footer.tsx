import {MessageCircle, Mail, MapPin, Phone} from 'lucide-react';
import {COMMODITIES, COMPANY_INFO, buildWhatsAppUrl} from '../data/commodities';
import {PAGES, PageId} from '../types/navigation';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onSelectCommodityQuote: (commodityId: string) => void;
}

export function Footer({onNavigate, onSelectCommodityQuote}: FooterProps) {
  const whatsappHref = buildWhatsAppUrl(
    `Hello ${COMPANY_INFO.name}, I would like to enquire about agricultural commodity supply and bulk pricing.`
  );

  return (
    <footer className="bg-[#15281F] text-[#E6DFD1] border-t border-[#264234]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#264234]">
          {/* Company Summary */}
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex items-center bg-white px-4 py-2.5 rounded-md">
              <img
                src={COMPANY_INFO.logoPath}
                alt={COMPANY_INFO.name}
                className="h-12 sm:h-14 w-auto object-contain"
              />
            </div>
            <p className="text-sm leading-relaxed text-[#C7C2B6] max-w-sm">
              Agricultural commodity sourcing and B2B trading house supplying
              millets, oilseeds, tamarind, specialty rice, botanical produce,
              Rice Bran Wax, and DDGS from Chhattisgarh to wholesalers,
              manufacturers, distributors, and exporters.
            </p>
            <div className="pt-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium bg-[#2D6A4F] hover:bg-[#3A7D5E] text-white rounded-md transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp Trade Desk</span>
              </a>
            </div>
          </div>

          {/* 5-Page Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#9FB3A6]">
              Pages
            </h3>
            <ul className="space-y-2.5 text-sm">
              {PAGES.map((page) => (
                <li key={page.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(page.id)}
                    className="text-[#E6DFD1] hover:text-white transition-colors text-left"
                  >
                    {page.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Traded Commodities */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#9FB3A6]">
              Traded Commodities
            </h3>
            <div className="grid grid-cols-2 gap-x-4 md:grid-cols-1 text-sm">
              <ul className="space-y-2 md:space-y-1.5">
                {COMMODITIES.slice(0, Math.ceil(COMMODITIES.length / 2)).map(
                  (item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => onSelectCommodityQuote(item.id)}
                        className="text-[#C7C2B6] hover:text-white transition-colors text-left"
                      >
                        {item.name}
                      </button>
                    </li>
                  )
                )}
              </ul>
              <ul className="space-y-2 md:space-y-1.5 md:mt-1.5">
                {COMMODITIES.slice(Math.ceil(COMMODITIES.length / 2)).map(
                  (item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => onSelectCommodityQuote(item.id)}
                        className="text-[#C7C2B6] hover:text-white transition-colors text-left"
                      >
                        {item.name}
                      </button>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>

          {/* Office Address & Direct Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#9FB3A6]">
              Office & Trade Desk
            </h3>
            <div className="space-y-3 text-sm text-[#C7C2B6]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#9FB3A6] mt-0.5 shrink-0" />
                <span>{COMPANY_INFO.address}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#9FB3A6] mt-0.5 shrink-0" />
                <a
                  href={`tel:${COMPANY_INFO.phoneTel}`}
                  className="hover:text-white transition-colors font-mono tabular-nums"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#9FB3A6] mt-0.5 shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
              <p className="text-xs text-[#9FB3A6] pt-1">{COMPANY_INFO.hours}</p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9FB3A6]">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY_INFO.name}.
            Chhattisgarh, India.
          </p>
          <p>B2B Wholesale · Institutional Supply · Sample Enquiries</p>
        </div>
      </div>
    </footer>
  );
}
