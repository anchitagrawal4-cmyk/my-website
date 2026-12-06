import {useEffect, useState} from 'react';
import {ArrowRight, MessageCircle, X} from 'lucide-react';
import {
  COMMODITIES,
  COMMODITY_CATEGORIES,
  COMPANY_INFO,
  Commodity,
  CommodityCategory,
  buildWhatsAppUrl,
} from '../data/commodities';
import {CommodityVisual} from '../components/CommodityVisual';

interface ProductsPageProps {
  selectedCategory: 'All' | CommodityCategory;
  onCategoryChange: (category: 'All' | CommodityCategory) => void;
  focusedProductId: string | null;
  onClearFocusedProduct: () => void;
  onRequestQuoteForCommodity: (commodityId: string) => void;
}

export function ProductsPage({
  selectedCategory,
  onCategoryChange,
  focusedProductId,
  onClearFocusedProduct,
  onRequestQuoteForCommodity,
}: ProductsPageProps) {
  const [activeCommodity, setActiveCommodity] = useState<Commodity | null>(null);
  const [selectedProductDropdown, setSelectedProductDropdown] = useState<string>('');

  useEffect(() => {
    if (focusedProductId) {
      const match = COMMODITIES.find((c) => c.id === focusedProductId) || null;
      if (match) {
        setActiveCommodity(match);
        setSelectedProductDropdown(match.id);
      }
    } else {
      setSelectedProductDropdown('');
    }
  }, [focusedProductId]);

  const categoriesToDisplay =
    selectedCategory === 'All'
      ? COMMODITY_CATEGORIES
      : COMMODITY_CATEGORIES.filter((cat) => cat === selectedCategory);

  const handleProductJump = (productId: string) => {
    setSelectedProductDropdown(productId);
    if (!productId) {
      setActiveCommodity(null);
      return;
    }
    const found = COMMODITIES.find((c) => c.id === productId);
    if (found) {
      onCategoryChange(found.category);
      setActiveCommodity(found);
    }
  };

  return (
    <div>
      {/* Page Header & Category-Wise Dropdown Controls */}
      <section className="border-b border-[#DED6C6] bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <div className="flex items-center gap-2 text-xs font-medium text-[#4E5A52]">
                <span>Our Products</span>
                <span aria-hidden="true">·</span>
                <span>Wholesale & Bulk Commodity Catalog</span>
              </div>
              <h1 className="font-display text-[clamp(2.25rem,3.6vw,3.25rem)] leading-[1.12] font-semibold text-[#1A241E] [text-wrap:balance]">
                Our Commodity Catalog
              </h1>
              <p className="text-base leading-relaxed text-[#4E5A52]">
                Browse our agricultural commodities, millets, oilseeds,
                botanicals, and agro-industrial co-products organized by category.
                All quantities are available with flexible packaging.
              </p>
            </div>

            {/* Dual Category & Categorized Product Dropdowns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full lg:w-auto lg:min-w-[460px]">
              <div>
                <label
                  htmlFor="product-category-select"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#4E5A52] mb-1.5"
                >
                  Product Category
                </label>
                <select
                  id="product-category-select"
                  value={selectedCategory}
                  onChange={(e) => {
                    const nextCat = e.target.value as 'All' | CommodityCategory;
                    onCategoryChange(nextCat);
                    setSelectedProductDropdown('');
                  }}
                  className="w-full px-3.5 py-2.5 text-sm font-medium bg-white border border-[#DED6C6] rounded-md text-[#1A241E] focus:outline-none focus:border-[#1B4332] focus:ring-1 focus:ring-[#1B4332]"
                >
                  <option value="All">
                    All Categories ({COMMODITIES.length})
                  </option>
                  {COMMODITY_CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category} (
                      {COMMODITIES.filter((c) => c.category === category).length})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="product-item-select"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#4E5A52] mb-1.5"
                >
                  Select Product (By Category)
                </label>
                <select
                  id="product-item-select"
                  value={selectedProductDropdown}
                  onChange={(e) => handleProductJump(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm font-medium bg-white border border-[#DED6C6] rounded-md text-[#1A241E] focus:outline-none focus:border-[#1B4332] focus:ring-1 focus:ring-[#1B4332]"
                >
                  <option value="">Choose a product...</option>
                  {COMMODITY_CATEGORIES.map((category) => (
                    <optgroup key={category} label={category}>
                      {COMMODITIES.filter((c) => c.category === category).map(
                        (item) => (
                          <option key={item.id} value={item.id}>
                            {item.name}
                          </option>
                        )
                      )}
                    </optgroup>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category-Wise Product Sections */}
      <section className="bg-[#FAF8F4] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {categoriesToDisplay.map((category) => {
            const categoryProducts = COMMODITIES.filter(
              (c) => c.category === category
            );

            return (
              <div key={category} className="space-y-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#DED6C6]">
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1A241E]">
                    {category}
                  </h2>
                  <span className="text-xs font-medium text-[#4E5A52]">
                    {categoryProducts.length}{' '}
                    {categoryProducts.length === 1 ? 'Product' : 'Products'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categoryProducts.map((commodity) => {
                    const whatsappUrl = buildWhatsAppUrl(
                      `Hello ${COMPANY_INFO.name}, I would like to request a quote for ${commodity.name} (${commodity.botanicalName}).`
                    );

                    return (
                      <article
                        key={commodity.id}
                        className="group bg-white border border-[#DED6C6] rounded-lg overflow-hidden flex flex-col transition-shadow duration-200 hover:shadow-md"
                      >
                        <CommodityVisual
                          commodity={commodity}
                          className="aspect-[4/3] w-full"
                        />

                        <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                          <div className="space-y-3">
                            <div className="flex flex-wrap items-center gap-2 text-xs text-[#4E5A52]">
                              <span>{commodity.category}</span>
                              <span aria-hidden="true">·</span>
                              <span>{commodity.tradeName}</span>
                            </div>

                            <div>
                              <h3 className="font-display text-2xl font-semibold text-[#1A241E]">
                                {commodity.name}
                              </h3>
                              <p className="text-xs italic text-[#4E5A52] mt-0.5">
                                {commodity.botanicalName}
                              </p>
                            </div>

                            <p className="text-sm leading-relaxed text-[#4E5A52]">
                              {commodity.description}
                            </p>

                            <div className="pt-2 space-y-2 border-t border-[#ECE6D8] text-xs leading-relaxed">
                              <div>
                                <span className="font-semibold text-[#1A241E]">
                                  Feature:{' '}
                                </span>
                                <span className="text-[#4E5A52]">
                                  {commodity.feature}
                                </span>
                              </div>
                              <div>
                                <span className="font-semibold text-[#1A241E]">
                                  Benefit:{' '}
                                </span>
                                <span className="text-[#4E5A52]">
                                  {commodity.benefit}
                                </span>
                              </div>
                              <div>
                                <span className="font-semibold text-[#1A241E]">
                                  Packaging & Quantity:{' '}
                                </span>
                                <span className="text-[#4E5A52]">
                                  {commodity.packagingAndQuantity}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="pt-3 border-t border-[#ECE6D8] flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                onRequestQuoteForCommodity(commodity.id)
                              }
                              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold bg-[#1B4332] hover:bg-[#2D6A4F] text-white rounded-md transition-colors whitespace-nowrap shrink-0"
                            >
                              <span>Request Quote</span>
                              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                            </button>

                            <a
                              href={whatsappUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Enquire about ${commodity.name} on WhatsApp`}
                              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-medium border border-[#DED6C6] text-[#1A241E] hover:bg-[#F1ECE1] rounded-md transition-colors whitespace-nowrap shrink-0"
                            >
                              <MessageCircle className="w-3.5 h-3.5 text-[#1B4332] shrink-0" />
                              <span>WhatsApp</span>
                            </a>

                            <button
                              type="button"
                              onClick={() => setActiveCommodity(commodity)}
                              className="w-full py-2 text-xs font-medium text-[#4E5A52] hover:text-[#1B4332] transition-colors text-center"
                            >
                              View Trade Specifications
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Commodity Specification Modal */}
      {activeCommodity && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="commodity-modal-title"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[1px] flex items-center justify-center p-4"
          onClick={() => {
            setActiveCommodity(null);
            onClearFocusedProduct();
          }}
        >
          <div
            className="bg-[#FAF8F4] border border-[#DED6C6] rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 p-5 sm:p-6 border-b border-[#DED6C6] bg-white">
              <div>
                <p className="text-xs text-[#4E5A52]">
                  {activeCommodity.category} · {activeCommodity.tradeName}
                </p>
                <h2
                  id="commodity-modal-title"
                  className="font-display text-2xl font-semibold text-[#1A241E] mt-1"
                >
                  {activeCommodity.name}
                </h2>
                <p className="text-xs italic text-[#4E5A52]">
                  {activeCommodity.botanicalName}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveCommodity(null);
                  onClearFocusedProduct();
                }}
                aria-label="Close specifications"
                className="p-2 rounded-md text-[#4E5A52] hover:text-[#1A241E] hover:bg-[#F1ECE1] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              <CommodityVisual
                commodity={activeCommodity}
                className="aspect-[16/9] w-full rounded-md border border-[#DED6C6]"
              />

              <p className="text-sm leading-relaxed text-[#4E5A52]">
                {activeCommodity.description}
              </p>

              <dl className="divide-y divide-[#DED6C6] border-t border-b border-[#DED6C6] text-sm">
                <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                  <dt className="font-semibold text-[#1A241E]">Key Feature</dt>
                  <dd className="sm:col-span-2 text-[#4E5A52]">
                    {activeCommodity.feature}
                  </dd>
                </div>
                <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                  <dt className="font-semibold text-[#1A241E]">Buyer Benefit</dt>
                  <dd className="sm:col-span-2 text-[#4E5A52]">
                    {activeCommodity.benefit}
                  </dd>
                </div>
                <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                  <dt className="font-semibold text-[#1A241E]">Origin Belt</dt>
                  <dd className="sm:col-span-2 text-[#4E5A52]">
                    {activeCommodity.origin}
                  </dd>
                </div>
                <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                  <dt className="font-semibold text-[#1A241E]">
                    Packaging & Quantity
                  </dt>
                  <dd className="sm:col-span-2 text-[#4E5A52]">
                    {activeCommodity.packagingAndQuantity}
                  </dd>
                </div>
                <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                  <dt className="font-semibold text-[#1A241E]">
                    Commercial Use
                  </dt>
                  <dd className="sm:col-span-2 text-[#4E5A52]">
                    {activeCommodity.typicalUse}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    const id = activeCommodity.id;
                    setActiveCommodity(null);
                    onClearFocusedProduct();
                    onRequestQuoteForCommodity(id);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#1B4332] hover:bg-[#2D6A4F] text-white rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Request Bulk Quotation</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${COMPANY_INFO.name}, please share specifications and pricing for ${activeCommodity.name}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium border border-[#DED6C6] bg-white text-[#1A241E] hover:bg-[#F1ECE1] rounded-md transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#1B4332] shrink-0" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
