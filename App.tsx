import {useCallback, useEffect, useState} from 'react';
import {Navbar} from './components/Navbar';
import {Footer} from './components/Footer';
import {HomePage} from './pages/HomePage';
import {AboutPage} from './pages/AboutPage';
import {ProductsPage} from './pages/ProductsPage';
import {BulkSupplyPage} from './pages/BulkSupplyPage';
import {ContactPage} from './pages/ContactPage';
import {CommodityCategory} from './data/commodities';
import {PAGES, PageId} from './types/navigation';

function resolvePageFromPath(pathname: string): PageId {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const match = PAGES.find((p) => p.path === cleanPath);
  return match ? match.id : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() =>
    resolvePageFromPath(window.location.pathname)
  );
  const [preselectedCommodityId, setPreselectedCommodityId] = useState<
    string | null
  >(null);
  const [selectedProductCategory, setSelectedProductCategory] = useState<
    'All' | CommodityCategory
  >('All');
  const [focusedProductId, setFocusedProductId] = useState<string | null>(null);

  const navigateTo = useCallback((page: PageId, commodityId?: string | null) => {
    const target = PAGES.find((p) => p.id === page) || PAGES[0];
    if (commodityId !== undefined) {
      setPreselectedCommodityId(commodityId);
    }
    setCurrentPage(page);
    if (window.location.pathname !== target.path) {
      window.history.pushState({page}, '', target.path);
    }
    window.scrollTo({top: 0, behavior: 'instant'});
  }, []);

  const handleOpenProductsByCategory = useCallback(
    (category: 'All' | CommodityCategory) => {
      setSelectedProductCategory(category);
      setFocusedProductId(null);
      navigateTo('products');
    },
    [navigateTo]
  );

  const handleOpenProductDetail = useCallback(
    (commodityId: string, category: CommodityCategory) => {
      setSelectedProductCategory(category);
      setFocusedProductId(commodityId);
      navigateTo('products');
    },
    [navigateTo]
  );

  const handleRequestQuoteForCommodity = useCallback(
    (commodityId: string) => {
      navigateTo('contact', commodityId);
    },
    [navigateTo]
  );

  // Sync browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(resolvePageFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update document title and meta description per page for SEO
  useEffect(() => {
    const meta = PAGES.find((p) => p.id === currentPage) || PAGES[0];
    document.title = meta.seoTitle;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.seoDescription);
    }
  }, [currentPage]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#1A241E]">
      <Navbar
        currentPage={currentPage}
        onNavigate={(page) => {
          if (page === 'products') {
            setSelectedProductCategory('All');
            setFocusedProductId(null);
          }
          navigateTo(page);
        }}
        onSelectCategory={handleOpenProductsByCategory}
        onSelectProduct={handleOpenProductDetail}
        onRequestQuote={() => navigateTo('contact')}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={(page) => navigateTo(page)}
            onSelectCommodityQuote={handleRequestQuoteForCommodity}
          />
        )}
        {currentPage === 'about' && (
          <AboutPage onNavigate={(page) => navigateTo(page)} />
        )}
        {currentPage === 'products' && (
          <ProductsPage
            selectedCategory={selectedProductCategory}
            onCategoryChange={(cat) => {
              setSelectedProductCategory(cat);
              setFocusedProductId(null);
            }}
            focusedProductId={focusedProductId}
            onClearFocusedProduct={() => setFocusedProductId(null)}
            onRequestQuoteForCommodity={handleRequestQuoteForCommodity}
          />
        )}
        {currentPage === 'bulk-supply' && (
          <BulkSupplyPage
            onNavigate={(page) => navigateTo(page)}
            onRequestQuoteForCommodity={handleRequestQuoteForCommodity}
          />
        )}
        {currentPage === 'contact' && (
          <ContactPage preselectedCommodityId={preselectedCommodityId} />
        )}
      </main>

      <Footer
        onNavigate={(page) => navigateTo(page)}
        onSelectCommodityQuote={handleRequestQuoteForCommodity}
      />
    </div>
  );
}
