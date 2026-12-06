import {FormEvent, useEffect, useRef, useState} from 'react';
import {Check, ChevronDown, Copy, MessageCircle, Phone, Send, X} from 'lucide-react';
import {
  COMMODITIES,
  COMMODITY_CATEGORIES,
  COMPANY_INFO,
  buildWhatsAppUrl,
} from '../data/commodities';

interface EnquiryFormProps {
  preselectedCommodityId?: string | null;
}

type BuyerType =
  | 'Wholesaler'
  | 'Food / Botanical Manufacturer'
  | 'Distributor'
  | 'Exporter'
  | 'Retail / Sample Enquiry';

const BUYER_TYPES: BuyerType[] = [
  'Wholesaler',
  'Food / Botanical Manufacturer',
  'Distributor',
  'Exporter',
  'Retail / Sample Enquiry',
];

const QUANTITY_TIERS = [
  'Trial / Sample Order',
  'Retail / Small Quantity',
  'Wholesale Bulk Order',
  'Full Truckload / Ongoing Contract',
];

interface SubmittedEnquiry {
  referenceId: string;
  name: string;
  company: string;
  buyerType: BuyerType;
  email: string;
  phone: string;
  selectedCommodities: string[];
  quantityTier: string;
  packagingNote: string;
  message: string;
}

export function EnquiryForm({preselectedCommodityId}: EnquiryFormProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [buyerType, setBuyerType] = useState<BuyerType>('Wholesaler');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    preselectedCommodityId ? [preselectedCommodityId] : []
  );
  const [quantityTier, setQuantityTier] = useState(QUANTITY_TIERS[2]);
  const [packagingNote, setPackagingNote] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<SubmittedEnquiry | null>(null);
  const [copied, setCopied] = useState(false);
  const [commodityDropdownOpen, setCommodityDropdownOpen] = useState(false);
  const commodityDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        commodityDropdownRef.current &&
        !commodityDropdownRef.current.contains(event.target as Node)
      ) {
        setCommodityDropdownOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setCommodityDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  useEffect(() => {
    if (preselectedCommodityId) {
      setSelectedIds((prev) =>
        prev.includes(preselectedCommodityId) ? prev : [...prev, preselectedCommodityId]
      );
      setSubmitted(null);
    }
  }, [preselectedCommodityId]);

  const toggleCommodity = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    if (errors.commodities) {
      setErrors((prev) => ({...prev, commodities: ''}));
    }
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid business or personal email address.';
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 8) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (selectedIds.length === 0) {
      nextErrors.commodities = 'Please select at least one commodity for your enquiry.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const commodityNames = COMMODITIES.filter((c) => selectedIds.includes(c.id)).map(
      (c) => c.name
    );

    const refId = `RSA-${Date.now().toString().slice(-6)}`;
    setSubmitted({
      referenceId: refId,
      name: name.trim(),
      company: company.trim() || 'Direct Buyer',
      buyerType,
      email: email.trim(),
      phone: phone.trim(),
      selectedCommodities: commodityNames,
      quantityTier,
      packagingNote: packagingNote.trim() || 'Standard Bulk Packaging',
      message: message.trim(),
    });
  };

  const buildSummaryText = (data: SubmittedEnquiry) => {
    return [
      `Commodity Quotation Enquiry (${data.referenceId})`,
      `To: ${COMPANY_INFO.name}, Chhattisgarh`,
      `Buyer: ${data.name} (${data.company})`,
      `Category: ${data.buyerType}`,
      `Email: ${data.email} | Phone/WhatsApp: ${data.phone}`,
      `Commodities: ${data.selectedCommodities.join(', ')}`,
      `Quantity Requirement: ${data.quantityTier}`,
      `Packaging Preference: ${data.packagingNote}`,
      data.message ? `Notes: ${data.message}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleCopySummary = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(buildSummaryText(submitted));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  if (submitted) {
    const summaryText = buildSummaryText(submitted);
    const whatsappUrl = buildWhatsAppUrl(summaryText);

    return (
      <div className="bg-white border border-[#DED6C6] rounded-lg p-6 sm:p-8 space-y-6">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-md bg-[#1B4332] text-white flex items-center justify-center shrink-0">
            <Check className="w-5 h-5" />
          </div>
          <div>
            <p className="font-mono text-xs text-[#4E5A52] tracking-wide">
              REFERENCE · {submitted.referenceId}
            </p>
            <h3 className="font-display text-2xl font-semibold text-[#1A241E] mt-1">
              Quotation Request Prepared
            </h3>
            <p className="text-sm text-[#4E5A52] mt-1">
              Your structured enquiry has been recorded. For immediate response from our
              trading desk, send this summary directly on WhatsApp or via email.
            </p>
          </div>
        </div>

        <div className="bg-[#FAF8F4] border border-[#DED6C6] rounded-md p-4 space-y-2.5 text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div>
              <span className="text-[#4E5A52]">Buyer: </span>
              <span className="font-medium text-[#1A241E]">
                {submitted.name} · {submitted.company}
              </span>
            </div>
            <div>
              <span className="text-[#4E5A52]">Segment: </span>
              <span className="font-medium text-[#1A241E]">{submitted.buyerType}</span>
            </div>
          </div>
          <div>
            <span className="text-[#4E5A52]">Commodities: </span>
            <span className="font-medium text-[#1B4332]">
              {submitted.selectedCommodities.join(', ')}
            </span>
          </div>
          <div>
            <span className="text-[#4E5A52]">Volume & Packing: </span>
            <span className="font-medium text-[#1A241E]">
              {submitted.quantityTier} · {submitted.packagingNote}
            </span>
          </div>
          {submitted.message && (
            <div>
              <span className="text-[#4E5A52]">Notes: </span>
              <span className="text-[#1A241E]">{submitted.message}</span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#1B4332] hover:bg-[#2D6A4F] text-white rounded-md transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>Send Enquiry on WhatsApp</span>
          </a>

          <a
            href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
              `Quotation Request ${submitted.referenceId}: ${submitted.selectedCommodities.join(', ')}`
            )}&body=${encodeURIComponent(summaryText)}`}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium border border-[#1B4332] text-[#1B4332] hover:bg-[#F1ECE1] rounded-md transition-colors whitespace-nowrap"
          >
            <Send className="w-4 h-4 shrink-0" />
            <span>Open in Email</span>
          </a>

          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium border border-[#DED6C6] text-[#1A241E] hover:bg-[#F1ECE1] rounded-md transition-colors whitespace-nowrap"
          >
            <Copy className="w-4 h-4 shrink-0" />
            <span>{copied ? 'Copied' : 'Copy Details'}</span>
          </button>
        </div>

        <div className="pt-2 border-t border-[#DED6C6]">
          <button
            type="button"
            onClick={() => {
              setSubmitted(null);
              setMessage('');
            }}
            className="text-sm font-medium text-[#1B4332] hover:underline"
          >
            Submit another commodity enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-[#DED6C6] rounded-lg p-6 sm:p-8 space-y-6"
    >
      <div>
        <h3 className="font-display text-2xl font-semibold text-[#1A241E]">
          Bulk & Trade Quotation Form
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="enquiry-name"
            className="block text-sm font-medium text-[#1A241E] mb-1.5"
          >
            Your Name <span className="text-[#8B3A2B]">*</span>
          </label>
          <input
            id="enquiry-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({...prev, name: ''}));
            }}
            placeholder="e.g. Rajesh Verma"
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#DED6C6] rounded-md text-[#1A241E] focus:outline-none focus:border-[#1B4332] focus:ring-1 focus:ring-[#1B4332]"
          />
          {errors.name && (
            <p className="text-xs text-[#8B3A2B] mt-1" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-company"
            className="block text-sm font-medium text-[#1A241E] mb-1.5"
          >
            Company / Firm Name
          </label>
          <input
            id="enquiry-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Optional for retail enquiries"
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#DED6C6] rounded-md text-[#1A241E] focus:outline-none focus:border-[#1B4332] focus:ring-1 focus:ring-[#1B4332]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="enquiry-email"
            className="block text-sm font-medium text-[#1A241E] mb-1.5"
          >
            Email Address <span className="text-[#8B3A2B]">*</span>
          </label>
          <input
            id="enquiry-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({...prev, email: ''}));
            }}
            placeholder="procurement@company.com"
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#DED6C6] rounded-md text-[#1A241E] focus:outline-none focus:border-[#1B4332] focus:ring-1 focus:ring-[#1B4332]"
          />
          {errors.email && (
            <p className="text-xs text-[#8B3A2B] mt-1" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-phone"
            className="block text-sm font-medium text-[#1A241E] mb-1.5"
          >
            Phone / WhatsApp Number <span className="text-[#8B3A2B]">*</span>
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((prev) => ({...prev, phone: ''}));
            }}
            placeholder="+91 98XXX XXXXX"
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#DED6C6] rounded-md text-[#1A241E] focus:outline-none focus:border-[#1B4332] focus:ring-1 focus:ring-[#1B4332]"
          />
          {errors.phone && (
            <p className="text-xs text-[#8B3A2B] mt-1" role="alert">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="enquiry-buyer-type"
          className="block text-sm font-medium text-[#1A241E] mb-1.5"
        >
          Buyer Profile
        </label>
        <select
          id="enquiry-buyer-type"
          value={buyerType}
          onChange={(e) => setBuyerType(e.target.value as BuyerType)}
          className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#DED6C6] rounded-md text-[#1A241E] focus:outline-none focus:border-[#1B4332] focus:ring-1 focus:ring-[#1B4332]"
        >
          {BUYER_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      {/* Multi-select Commodities Dropdown */}
      <div ref={commodityDropdownRef} className="relative">
        <label
          htmlFor="enquiry-commodities-trigger"
          className="block text-sm font-medium text-[#1A241E] mb-1.5"
        >
          Select Commodities <span className="text-[#8B3A2B]">*</span>
        </label>

        <button
          id="enquiry-commodities-trigger"
          type="button"
          onClick={() => setCommodityDropdownOpen((prev) => !prev)}
          aria-expanded={commodityDropdownOpen}
          aria-haspopup="listbox"
          className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#DED6C6] rounded-md text-[#1A241E] flex items-center justify-between gap-2 text-left focus:outline-none focus:border-[#1B4332] focus:ring-1 focus:ring-[#1B4332]"
        >
          <span
            className={`truncate ${
              selectedIds.length === 0 ? 'text-[#6E7871]' : 'text-[#1A241E] font-medium'
            }`}
          >
            {selectedIds.length === 0
              ? 'Choose one or more commodities...'
              : COMMODITIES.filter((c) => selectedIds.includes(c.id))
                  .map((c) => c.name)
                  .join(', ')}
          </span>
          <span className="flex items-center gap-2 shrink-0">
            {selectedIds.length > 0 && (
              <span className="text-xs font-mono text-[#1B4332]">
                ({selectedIds.length})
              </span>
            )}
            <ChevronDown
              className={`w-4 h-4 text-[#4E5A52] transition-transform duration-150 ${
                commodityDropdownOpen ? 'rotate-180' : ''
              }`}
            />
          </span>
        </button>

        {commodityDropdownOpen && (
          <div
            role="listbox"
            aria-multiselectable="true"
            className="absolute left-0 right-0 top-full mt-1.5 z-30 bg-white border border-[#DED6C6] rounded-md shadow-lg max-h-72 overflow-y-auto"
          >
            <div className="sticky top-0 bg-[#FAF8F4] border-b border-[#ECE6D8] px-3.5 py-2 flex items-center justify-between text-xs">
              <span className="text-[#4E5A52] font-medium">
                Select multiple commodities ({selectedIds.length} chosen)
              </span>
              <div className="flex items-center gap-3">
                {selectedIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedIds([])}
                    className="text-[#4E5A52] hover:text-[#1A241E]"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setCommodityDropdownOpen(false)}
                  className="font-semibold text-[#1B4332] hover:underline"
                >
                  Done
                </button>
              </div>
            </div>

            <div className="py-1.5">
              {COMMODITY_CATEGORIES.map((category) => {
                const items = COMMODITIES.filter((c) => c.category === category);
                return (
                  <div key={category} className="py-1">
                    <p className="px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#2D6A4F] bg-[#FAF8F4]/70">
                      {category}
                    </p>
                    {items.map((commodity) => {
                      const isSelected = selectedIds.includes(commodity.id);
                      return (
                        <button
                          key={commodity.id}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onClick={() => toggleCommodity(commodity.id)}
                          className={`w-full px-3.5 py-2 text-left text-sm flex items-center justify-between gap-2 transition-colors ${
                            isSelected
                              ? 'bg-[#F1ECE1]/70 text-[#1B4332] font-medium'
                              : 'text-[#1A241E] hover:bg-[#FAF8F4]'
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <span
                              className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                                isSelected
                                  ? 'bg-[#1B4332] border-[#1B4332] text-white'
                                  : 'border-[#C5BDB0] bg-white'
                              }`}
                            >
                              {isSelected && <Check className="w-3 h-3" />}
                            </span>
                            <span>{commodity.name}</span>
                          </span>
                          <span className="text-xs text-[#6E7871]">
                            {commodity.tradeName}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {selectedIds.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-2">
            {COMMODITIES.filter((c) => selectedIds.includes(c.id)).map(
              (commodity) => (
                <button
                  key={commodity.id}
                  type="button"
                  onClick={() => toggleCommodity(commodity.id)}
                  aria-label={`Remove ${commodity.name}`}
                  className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium bg-[#F1ECE1] text-[#1A241E] border border-[#DED6C6] rounded hover:border-[#1B4332] transition-colors"
                >
                  <span>{commodity.name}</span>
                  <X className="w-3 h-3 text-[#4E5A52]" />
                </button>
              )
            )}
          </div>
        )}

        {errors.commodities && (
          <p className="text-xs text-[#8B3A2B] mt-1.5" role="alert">
            {errors.commodities}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="enquiry-quantity"
            className="block text-sm font-medium text-[#1A241E] mb-1.5"
          >
            Estimated Order Volume
          </label>
          <select
            id="enquiry-quantity"
            value={quantityTier}
            onChange={(e) => setQuantityTier(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#DED6C6] rounded-md text-[#1A241E] focus:outline-none focus:border-[#1B4332] focus:ring-1 focus:ring-[#1B4332]"
          >
            {QUANTITY_TIERS.map((tier) => (
              <option key={tier} value={tier}>
                {tier}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="enquiry-packaging"
            className="block text-sm font-medium text-[#1A241E] mb-1.5"
          >
            Preferred Packaging
          </label>
          <input
            id="enquiry-packaging"
            type="text"
            value={packagingNote}
            onChange={(e) => setPackagingNote(e.target.value)}
            placeholder="All quantities available (specify preferred pack format)"
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#DED6C6] rounded-md text-[#1A241E] focus:outline-none focus:border-[#1B4332] focus:ring-1 focus:ring-[#1B4332]"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="enquiry-message"
          className="block text-sm font-medium text-[#1A241E] mb-1.5"
        >
          Delivery Location & Grade Specifications
        </label>
        <textarea
          id="enquiry-message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Mention destination city/port, required quantity, or sample requirements."
          className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#DED6C6] rounded-md text-[#1A241E] focus:outline-none focus:border-[#1B4332] focus:ring-1 focus:ring-[#1B4332]"
        />
      </div>

      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#2D6A4F] rounded-md transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332] focus-visible:ring-offset-2"
        >
          <span>Prepare Quotation Enquiry</span>
        </button>
        <p className="text-xs text-[#4E5A52]">
          Instant WhatsApp & email formatting provided upon submission.
        </p>
      </div>

      <div className="pt-2 border-t border-[#ECE6D8] flex items-center justify-end">
        <a
          href={`tel:${COMPANY_INFO.phoneTel}`}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium text-[#6E7871] hover:text-[#1A241E] border border-[#E6DFD1] rounded transition-colors"
        >
          <Phone className="w-3 h-3 shrink-0" />
          <span>Call {COMPANY_INFO.phoneDisplay}</span>
        </a>
      </div>
    </form>
  );
}
