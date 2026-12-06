import {Clock, Mail, MapPin, MessageCircle, Phone} from 'lucide-react';
import {COMPANY_INFO, buildWhatsAppUrl} from '../data/commodities';
import {EnquiryForm} from '../components/EnquiryForm';

interface ContactPageProps {
  preselectedCommodityId?: string | null;
}

export function ContactPage({preselectedCommodityId}: ContactPageProps) {
  const directWhatsappHref = buildWhatsAppUrl(
    `Hello ${COMPANY_INFO.name}, I would like to connect with your trade desk regarding agricultural commodities.`
  );

  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-[#DED6C6] bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-2 text-xs font-medium text-[#4E5A52]">
              <span>Contact Us</span>
              <span aria-hidden="true">·</span>
              <span>{COMPANY_INFO.cityState}</span>
            </div>
            <h1 className="font-display text-[clamp(2.25rem,3.6vw,3.25rem)] leading-[1.12] font-semibold text-[#1A241E] [text-wrap:balance]">
              Contact Our Trading Desk
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#4E5A52]">
              Reach out for wholesale pricing, seasonal harvest availability,
              bulk packaging specifications, or trial sample dispatches.
            </p>
          </div>
        </div>
      </section>

      {/* Main Two-Column Contact & Enquiry Layout */}
      <section className="bg-[#FAF8F4] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Office Details & WhatsApp Integration */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-[#DED6C6] rounded-lg p-6 sm:p-8 space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#2D6A4F]">
                    Office & Trade Desk
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#1A241E] mt-1.5">
                    {COMPANY_INFO.name}
                  </h2>
                </div>

                <div className="space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#1B4332] mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold text-[#1A241E]">
                        Office Address
                      </p>
                      <p className="text-[#4E5A52] mt-0.5 leading-relaxed">
                        {COMPANY_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#1B4332] mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold text-[#1A241E]">
                        Phone & WhatsApp (India)
                      </p>
                      <a
                        href={`tel:${COMPANY_INFO.phoneTel}`}
                        className="text-[#1B4332] hover:underline mt-0.5 inline-block font-mono tabular-nums"
                      >
                        {COMPANY_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#1B4332] mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold text-[#1A241E]">
                        Trade Desk Email
                      </p>
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="text-[#1B4332] hover:underline mt-0.5 inline-block break-all"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#1B4332] mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold text-[#1A241E]">
                        Business Hours
                      </p>
                      <p className="text-[#4E5A52] mt-0.5">
                        {COMPANY_INFO.hours}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Prominent WhatsApp Option */}
              <div className="bg-[#1B4332] text-[#FAF8F4] rounded-lg p-6 sm:p-8 space-y-4">
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#A9C7B5]">
                    Direct Messaging
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-white">
                    Enquire Instantly via WhatsApp
                  </h3>
                  <p className="text-sm leading-relaxed text-[#D8E2DC]">
                    Message our trading desk directly for rates, availability, or samples.
                  </p>
                </div>

                <a
                  href={directWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-[#FAF8F4] text-[#1B4332] hover:bg-[#E6DFD1] rounded-md transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              {/* Buyer Scope Clarification */}
              <div className="bg-[#F1ECE1] border border-[#DED6C6] rounded-lg p-5 space-y-1.5">
                <h3 className="text-sm font-semibold text-[#1A241E]">
                  B2B Bulk & Trial Enquiries Welcomed
                </h3>
                <p className="text-xs leading-relaxed text-[#4E5A52]">
                  We primarily serve wholesalers, food processors, distributors,
                  and exporters. Trial sample packs and smaller retail enquiries
                  can also be submitted using the quotation form.
                </p>
              </div>
            </div>

            {/* Right Column: Validated Quotation & Enquiry Form */}
            <div className="lg:col-span-7">
              <EnquiryForm preselectedCommodityId={preselectedCommodityId} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
