import {useEffect, useRef, useState} from 'react';
import {ChevronDown, Menu, X} from 'lucide-react';
import {PAGES, PageId} from '../types/navigation';
import {
  COMMODITIES,
  COMMODITY_CATEGORIES,
  COMPANY_INFO,
  CommodityCategory,
} from '../data/commodities';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onSelectCategory: (category: 'All' | CommodityCategory) => void;
  onSelectProduct: (commodityId: string, category: CommodityCategory) => void;
  onRequestQuote: () => void;
}

export function Navbar({
  currentPage,
  onNavigate,
  onSelectCategory,
  onSelectProduct,
  onRequestQuote,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const [mobileProductsExpanded, setMobileProductsExpanded] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setProductsDropdownOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setProductsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleSelect = (page: PageId) => {
    setMobileMenuOpen(false);
    setProductsDropdownOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#DED6C6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 sm:h-24 flex items-center justify-between gap-8">
        {/* Zone 1: Uploaded Company Logo */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          aria-label={`${COMPANY_INFO.name} Home`}
          className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332] rounded py-1"
        >
          <img
            src={COMPANY_INFO.logoPath}
            alt={COMPANY_INFO.name}
            className="h-14 sm:h-16 w-auto object-contain"
          />
        </button>

        {/* Zone 2: 5 clean single-line navigation links with categorized Our Products dropdown */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium"
        >
          {PAGES.map((page) => {
            const isActive = currentPage === page.id;

            if (page.id === 'products') {
              return (
                <div
                  key={page.id}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setProductsDropdownOpen(true)}
                  onMouseLeave={() => setProductsDropdownOpen(false)}
                >
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleSelect('products')}
                      aria-current={isActive ? 'page' : undefined}
                      className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332] rounded ${
                        isActive
                          ? 'text-[#1B4332] font-semibold'
                          : 'text-[#4E5A52] hover:text-[#1A241E]'
                      }`}
                    >
                      {page.label}
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#1B4332] transition-opacity duration-150 ${
                          isActive ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => setProductsDropdownOpen((prev) => !prev)}
                      aria-expanded={productsDropdownOpen}
                      aria-label="Toggle product categories menu"
                      className="p-1 text-[#4E5A52] hover:text-[#1B4332] rounded transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332]"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-150 ${
                          productsDropdownOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {productsDropdownOpen && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[680px] z-50">
                      <div className="bg-white border border-[#DED6C6] rounded-lg shadow-xl p-5 space-y-4">
                        <div className="flex items-center justify-between pb-3 border-b border-[#ECE6D8]">
                          <span className="text-xs font-semibold uppercase tracking-wider text-[#2D6A4F]">
                            Browse by Category & Product
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setProductsDropdownOpen(false);
                              onSelectCategory('All');
                            }}
                            className="text-xs font-semibold text-[#1B4332] hover:underline whitespace-nowrap"
                          >
                            View All Products ({COMMODITIES.length})
                          </button>
                        </div>

                        <div className="grid grid-cols-2 gap-5">
                          {COMMODITY_CATEGORIES.map((category) => {
                            const items = COMMODITIES.filter(
                              (c) => c.category === category
                            );
                            return (
                              <div key={category} className="space-y-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setProductsDropdownOpen(false);
                                    onSelectCategory(category);
                                  }}
                                  className="text-left text-xs font-semibold uppercase tracking-wide text-[#1B4332] hover:underline block"
                                >
                                  {category}
                                </button>
                                <ul className="space-y-1">
                                  {items.map((item) => (
                                    <li key={item.id}>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setProductsDropdownOpen(false);
                                          onSelectProduct(item.id, category);
                                        }}
                                        className="w-full text-left text-sm text-[#4E5A52] hover:text-[#1B4332] hover:bg-[#FAF8F4] px-2 py-1 rounded transition-colors"
                                      >
                                        {item.name}
                                      </button>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <button
                key={page.id}
                type="button"
                onClick={() => handleSelect(page.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332] rounded ${
                  isActive
                    ? 'text-[#1B4332] font-semibold'
                    : 'text-[#4E5A52] hover:text-[#1A241E]'
                }`}
              >
                {page.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#1B4332] transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA button + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onRequestQuote();
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#2D6A4F] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332] focus-visible:ring-offset-2"
          >
            Request Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#1A241E] hover:bg-[#F1ECE1] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#DED6C6] bg-[#FAF8F4] max-h-[80vh] overflow-y-auto">
          <nav
            aria-label="Mobile Navigation"
            className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1"
          >
            {PAGES.map((page) => {
              const isActive = currentPage === page.id;

              if (page.id === 'products') {
                return (
                  <div key={page.id} className="space-y-1">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleSelect('products')}
                        aria-current={isActive ? 'page' : undefined}
                        className={`flex-1 text-left px-3 py-3 rounded-md text-base font-medium transition-colors ${
                          isActive
                            ? 'bg-[#1B4332] text-white'
                            : 'text-[#1A241E] hover:bg-[#F1ECE1]'
                        }`}
                      >
                        {page.label}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setMobileProductsExpanded((prev) => !prev)
                        }
                        aria-expanded={mobileProductsExpanded}
                        aria-label="Toggle product categories"
                        className="p-3 rounded-md text-[#1A241E] hover:bg-[#F1ECE1]"
                      >
                        <ChevronDown
                          className={`w-5 h-5 transition-transform ${
                            mobileProductsExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>

                    {mobileProductsExpanded && (
                      <div className="pl-3 pr-2 py-2 space-y-3 bg-[#F1ECE1]/60 rounded-md border border-[#DED6C6]">
                        <button
                          type="button"
                          onClick={() => {
                            setMobileMenuOpen(false);
                            onSelectCategory('All');
                          }}
                          className="block w-full text-left px-2 py-1.5 text-xs font-semibold text-[#1B4332]"
                        >
                          All Categories ({COMMODITIES.length})
                        </button>
                        {COMMODITY_CATEGORIES.map((category) => (
                          <div key={category} className="space-y-1">
                            <button
                              type="button"
                              onClick={() => {
                                setMobileMenuOpen(false);
                                onSelectCategory(category);
                              }}
                              className="block w-full text-left px-2 py-1 text-xs font-semibold uppercase tracking-wide text-[#2D6A4F]"
                            >
                              {category}
                            </button>
                            <div className="pl-2 space-y-0.5">
                              {COMMODITIES.filter(
                                (c) => c.category === category
                              ).map((item) => (
                                <button
                                  key={item.id}
                                  type="button"
                                  onClick={() => {
                                    setMobileMenuOpen(false);
                                    onSelectProduct(item.id, category);
                                  }}
                                  className="block w-full text-left px-2 py-1.5 text-sm text-[#4E5A52] hover:text-[#1B4332]"
                                >
                                  {item.name}
                                </button>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={page.id}
                  type="button"
                  onClick={() => handleSelect(page.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full text-left px-3 py-3 rounded-md text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#1B4332] text-white'
                      : 'text-[#1A241E] hover:bg-[#F1ECE1]'
                  }`}
                >
                  {page.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onRequestQuote();
              }}
              className="mt-2 w-full px-4 py-3 text-center text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#2D6A4F] rounded-md transition-colors"
            >
              Request Quote
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
