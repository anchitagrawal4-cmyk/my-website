export type PageId = 'home' | 'about' | 'products' | 'bulk-supply' | 'contact';

export interface PageMeta {
  id: PageId;
  label: string;
  path: string;
  seoTitle: string;
  seoDescription: string;
}

export const PAGES: PageMeta[] = [
  {
    id: 'home',
    label: 'Home',
    path: '/',
    seoTitle: 'RSA Globals | Wholesale Agro Commodities Supplier in India',
    seoDescription:
      'RSA Globals in Chhattisgarh supplies Niger seeds, Kodo millet, Buckwheat, Tamarind, Black Rice, Chia seeds, Butterfly Blue Pea Flower, Neem Powder, and Mahua in all quantities.',
  },
  {
    id: 'about',
    label: 'About Us',
    path: '/about',
    seoTitle: 'About RSA Globals | Agricultural Commodity Sourcing, Chhattisgarh',
    seoDescription:
      'Learn about RSA Globals in Chhattisgarh for direct regional procurement of millets, oilseeds, tamarind, black rice, and forest botanicals for B2B and retail buyers.',
  },
  {
    id: 'products',
    label: 'Our Products',
    path: '/products',
    seoTitle: 'Niger Seeds, Kodo Millet, Black Rice, Rice Bran Wax & DDGS | RSA Globals',
    seoDescription:
      'Buy Niger seeds (Ramtil), Kodo millet, Buckwheat (Kuttu), Tamarind (Imli), Black rice, Chia seeds, Butterfly blue pea flower, Neem powder, Mahua, Rice Bran Wax, and DDGS in all quantities from RSA Globals.',
  },
  {
    id: 'bulk-supply',
    label: 'Bulk Supply',
    path: '/bulk-supply',
    seoTitle: 'Bulk & Wholesale Agro Commodity Supply | RSA Globals',
    seoDescription:
      'Wholesale and bulk supply of agricultural grains, oilseeds, and botanicals in all quantities for manufacturers, distributors, exporters, and retail buyers in Chhattisgarh.',
  },
  {
    id: 'contact',
    label: 'Contact Us',
    path: '/contact',
    seoTitle: 'Contact RSA Globals | Request Agro Commodity Quote',
    seoDescription:
      'Contact RSA Globals in Chhattisgarh for bulk quotes on Niger seeds, Kodo millet, Buckwheat, Tamarind, Black rice, Chia seeds, Blue pea flower, Neem powder, and Mahua.',
  },
];
