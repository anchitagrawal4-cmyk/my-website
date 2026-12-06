import prodBluePeaFlowerImg from '../assets/images/prod_blue_pea_flower_1796289147631.jpg';

export type CommodityCategory =
  | 'Grains & Millets'
  | 'Oilseeds & Functional Seeds'
  | 'Botanicals & Forest Produce'
  | 'Agro-Industrial & Co-Products';

export const COMMODITY_CATEGORIES: CommodityCategory[] = [
  'Grains & Millets',
  'Oilseeds & Functional Seeds',
  'Botanicals & Forest Produce',
  'Agro-Industrial & Co-Products',
];

export interface Commodity {
  id: string;
  name: string;
  botanicalName: string;
  tradeName: string;
  category: CommodityCategory;
  origin: string;
  shortSummary: string;
  description: string;
  feature: string;
  benefit: string;
  packagingAndQuantity: string;
  typicalUse: string;
  imagePath: string;
  productsPageOnly?: boolean;
}

export const HERO_WAREHOUSE_IMAGE =
  '/assets/aistudio/Expansive_Warehouse_Sack_Storage_1879205d.png';

export const COMPANY_LOGO_PATH =
  '/assets/aistudio/rsa_globals_logo_clean.png';

export const QUANTITY_AVAILABILITY_TEXT =
  'All quantities available with flexible packaging for retail trials, wholesale & bulk orders';

export const COMMODITIES: Commodity[] = [
  {
    id: 'niger-seeds',
    name: 'Niger Seeds',
    botanicalName: 'Guizotia abyssinica',
    tradeName: 'Ramtil',
    category: 'Oilseeds & Functional Seeds',
    origin: 'Chhattisgarh & Central Indian Belts',
    shortSummary:
      'Machine-cleaned glossy black Niger seeds (Ramtil) delivering high oil crushing yield and clean feed-grade uniformity.',
    description:
      'Sourced directly from rain-fed cultivation belts across Central India, our Niger seeds (Ramtil) undergo multi-stage sieving and gravity cleaning to deliver uniform dark seed lots.',
    feature: 'Uniform, machine-cleaned bold black seeds with minimal foreign matter.',
    benefit: 'Maximizes oil crushing yield and ensures clean, consistent density for feed and food processors.',
    packagingAndQuantity: QUANTITY_AVAILABILITY_TEXT,
    typicalUse: 'Cold-pressed edible oil extraction, bird-feed formulations, regional condiments',
    imagePath: '/assets/aistudio/Screenshot__259__5fdd1817.png',
  },
  {
    id: 'kodo-millet',
    name: 'Kodo Millet',
    botanicalName: 'Paspalum scrobiculatum',
    tradeName: 'Kodo / Kodra',
    category: 'Grains & Millets',
    origin: 'Chhattisgarh Millet Cultivation Zones',
    shortSummary:
      'Traditional dryland Kodo millet (Kodra) with controlled moisture for clean milling and wholesale storage.',
    description:
      'Procured from seasonal harvests across Chhattisgarh, our Kodo millet is graded for consistent grain size for flour millers, cereal brands, and wholesale grain traders.',
    feature: 'Clean, graded millet grains with controlled moisture across single-season lots.',
    benefit: 'Reduces mill-floor processing losses and maintains longer shelf stability during wholesale storage.',
    packagingAndQuantity: QUANTITY_AVAILABILITY_TEXT,
    typicalUse: 'Millet flour milling, packaged health grains, institutional food supply',
    imagePath: '/assets/aistudio/Screenshot__260__58d2c2d4.png',
  },
  {
    id: 'buckwheat',
    name: 'Buckwheat',
    botanicalName: 'Fagopyrum esculentum',
    tradeName: 'Kuttu',
    category: 'Grains & Millets',
    origin: 'Indian Regional Trading Corridors',
    shortSummary:
      'Clean whole Buckwheat (Kuttu) kernels and hulled groats graded for consistent gluten-free flour milling.',
    description:
      'We supply uniform triangular Buckwheat (Kuttu) kernels and dehulled groats sorted to remove dust and immature hulls for food manufacturers and wholesalers.',
    feature: 'Intact triangular kernels and cleanly sorted groats free of immature husk debris.',
    benefit: 'Delivers consistent extraction yield and clean texture for gluten-free flour and bakery production.',
    packagingAndQuantity: QUANTITY_AVAILABILITY_TEXT,
    typicalUse: 'Kuttu flour milling, gluten-free food manufacturing, wholesale grain distribution',
    imagePath: '/assets/aistudio/Screenshot__257__ac97333a.png',
  },
  {
    id: 'tamarind',
    name: 'Tamarind',
    botanicalName: 'Tamarindus indica',
    tradeName: 'Imli',
    category: 'Botanicals & Forest Produce',
    origin: 'Chhattisgarh Forest Produce Belts',
    shortSummary:
      'Mature Tamarind (Imli) pulp slabs and pods sorted for color, moisture, and rich natural tangy yield.',
    description:
      'Collected from established forest-produce networks in Chhattisgarh, our Tamarind (Imli) lots serve sauce makers, condiment processors, and spice wholesalers.',
    feature: 'Fibre-cleaned deseeded compressed slabs and mature pods sorted by color and moisture.',
    benefit: 'Cuts preparation time for food processors while delivering consistent natural tartness and pulp yield.',
    packagingAndQuantity: QUANTITY_AVAILABILITY_TEXT,
    typicalUse: 'Sauce and paste manufacturing, spice blending, culinary foodservice distribution',
    imagePath: '/assets/aistudio/Screenshot__261__28a1c1f1.png',
  },
  {
    id: 'black-rice',
    name: 'Black Rice',
    botanicalName: 'Oryza sativa L.',
    tradeName: 'Kala Chawal',
    category: 'Grains & Millets',
    origin: 'Specialty Paddy Clusters, Chhattisgarh & East India',
    shortSummary:
      'Unpolished heirloom Black Rice (Kala Chawal) preserving its dark bran layer, aroma, and cooking integrity.',
    description:
      'Carefully milled and sortex-cleaned for retail packers, specialty wholesalers, and export houses.',
    feature: 'Unpolished whole grains with an intact, anthocyanin-rich purple-black bran layer.',
    benefit: 'Preserves natural pigment, nutty aroma, and firm grain integrity for specialty packagers and exporters.',
    packagingAndQuantity: QUANTITY_AVAILABILITY_TEXT,
    typicalUse: 'Specialty retail packaging, gourmet foodservice, export commodity consignments',
    imagePath: '/assets/aistudio/Screenshot__256__18603b07.png',
  },
  {
    id: 'chia-seeds',
    name: 'Chia Seeds',
    botanicalName: 'Salvia hispanica',
    tradeName: 'Chia',
    category: 'Oilseeds & Functional Seeds',
    origin: 'Indian Cultivation Clusters',
    shortSummary:
      'Gravity-separated and sortex-cleaned whole Chia Seeds for beverage, bakery, and nutrition blends.',
    description:
      'Processed through precision air-screen and gravity separators to eliminate husk fragments and dust for industrial food formulators and bulk traders.',
    feature: 'Gravity-separated and sortex-cleaned black and mottled seeds free of dust and chaff.',
    benefit: 'Provides predictable hydration performance and clean visual uniformity for food and beverage lines.',
    packagingAndQuantity: QUANTITY_AVAILABILITY_TEXT,
    typicalUse: 'Functional beverage blends, bakery toppings, wholesale health-food packing',
    imagePath: '/assets/aistudio/Screenshot__262__e508cc54.png',
  },
  {
    id: 'butterfly-blue-pea-flower',
    name: 'Butterfly Blue Pea Flower',
    botanicalName: 'Clitoria ternatea',
    tradeName: 'Aparajita',
    category: 'Botanicals & Forest Produce',
    origin: 'Controlled Regional Farms, Central & East India',
    shortSummary:
      'Whole dried Butterfly Blue Pea Flower (Aparajita) blossoms for herbal teas and natural blue colorants.',
    description:
      'Harvested at peak bloom and gently dried for beverage brands, botanical extractors, and herbal tea traders.',
    feature: 'Whole gently dried blossoms with intact calyx structure and deep indigo petal pigment.',
    benefit: 'Delivers vivid natural blue color extraction and premium whole-blossom aesthetics in tea blends.',
    packagingAndQuantity: QUANTITY_AVAILABILITY_TEXT,
    typicalUse: 'Herbal tea infusions, natural food & beverage coloring, botanical extraction',
    imagePath: prodBluePeaFlowerImg,
  },
  {
    id: 'neem-powder',
    name: 'Neem Powder',
    botanicalName: 'Azadirachta indica',
    tradeName: 'Neem Patta & Khali',
    category: 'Botanicals & Forest Produce',
    origin: 'Chhattisgarh & Madhya Pradesh Collection Belts',
    shortSummary:
      'Fine shade-dried Neem Powder milled for herbal, personal care, and agricultural bio-input buyers.',
    description:
      'Processed from clean, mature neem foliage and cold-pressed neem kernels for personal care, herbal, and agricultural buyers.',
    feature: 'Shade-dried leaf milled to uniform fine mesh alongside cold-pressed kernel cake.',
    benefit: 'Retains natural green botanical properties and blends effortlessly in herbal, cosmetic, and agri-input mixes.',
    packagingAndQuantity: QUANTITY_AVAILABILITY_TEXT,
    typicalUse: 'Herbal & cosmetic formulations, agricultural bio-inputs, natural extracts',
    imagePath: '/assets/aistudio/Screenshot__263__f97944a7.png',
  },
  {
    id: 'mahua',
    name: 'Mahua',
    botanicalName: 'Madhuca longifolia',
    tradeName: 'Mahua Phool & Seed',
    category: 'Botanicals & Forest Produce',
    origin: 'Chhattisgarh Forest Mandis & Collector Networks',
    shortSummary:
      'Sun-dried whole Mahua flowers and oil-bearing kernels sourced from Chhattisgarh forest harvests.',
    description:
      'Procured directly through regional forest-produce trading hubs across Chhattisgarh for fermentation, food, and oleochemical buyers.',
    feature: 'Naturally sun-dried whole corollas and decorticated oil-bearing kernels sorted cleanly.',
    benefit: 'Offers high natural sugar content for fermentation and dependable kernel oil yield for industrial buyers.',
    packagingAndQuantity: QUANTITY_AVAILABILITY_TEXT,
    typicalUse: 'Fermentation & distillery inputs, mahua butter/oil crushing, traditional foods',
    imagePath: '/assets/aistudio/Screenshot__264__a9e17f80.png',
  },
  {
    id: 'rice-bran-wax',
    name: 'Rice Bran Wax',
    botanicalName: 'Oryza sativa Bran Wax',
    tradeName: 'Rice Bran Wax / RBW',
    category: 'Agro-Industrial & Co-Products',
    origin: 'Chhattisgarh & Indian Rice Milling Belts',
    shortSummary:
      'High-melting-point natural vegetable wax derived from rice bran oil processing in natural slabs, flakes, and refined grades.',
    description:
      'Sourced from integrated rice bran refining hubs, our Rice Bran Wax provides a hard, non-tacky plant-derived wax tailored for cosmetics, coatings, and industrial buyers.',
    feature: 'High-melting-point natural rice bran wax slabs, flakes, and refined grades with uniform hardness.',
    benefit: 'Serves as a dependable, plant-based structuring agent and gloss binder across industrial and personal care lines.',
    packagingAndQuantity: QUANTITY_AVAILABILITY_TEXT,
    typicalUse: 'Cosmetic sticks & emulsions, fruit & confectionery coatings, polishes, candles',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_12.29.08_AM_ad1ddec1.jpeg',
    productsPageOnly: true,
  },
  {
    id: 'ddgs',
    name: 'DDGS',
    botanicalName: 'Distillers Dried Grains with Solubles',
    tradeName: 'Rice & Maize DDGS',
    category: 'Agro-Industrial & Co-Products',
    origin: 'Chhattisgarh & Central Indian Grain Distilleries',
    shortSummary:
      'Nutrient-dense, high-protein golden DDGS meal dried for cattle, poultry, and aquaculture feed formulators.',
    description:
      'Procured from grain-based fermentation plants across Central India, our DDGS offers a free-flowing, low-moisture protein and energy ingredient for commercial animal nutrition.',
    feature: 'Consistent golden granular meal with high digestible protein and controlled moisture.',
    benefit: 'Provides a cost-effective protein and energy ration that supports feed conversion in livestock and poultry.',
    packagingAndQuantity: QUANTITY_AVAILABILITY_TEXT,
    typicalUse: 'Cattle & dairy rations, poultry feed compounding, aquaculture feed blends',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_12.29.08_AM__1__3b1b1aaa.jpeg',
    productsPageOnly: true,
  },
];

export const HOME_COMMODITIES = COMMODITIES.filter(
  (item) => !item.productsPageOnly
);

export const COMPANY_INFO = {
  name: 'RSA Globals',
  shortName: 'RSA Globals',
  address: 'Behind Chintak Press, Durg, Chhattisgarh, India',
  cityState: 'Chhattisgarh',
  phoneDisplay: '+91 9285551100',
  phoneTel: '+919285551100',
  whatsappNumber: '919285551100',
  email: 'rsaglobals04@gmail.com',
  hours: 'Monday to Saturday · 9:30 AM to 6:30 PM IST',
  logoPath: COMPANY_LOGO_PATH,
};

export function buildWhatsAppUrl(message: string): string {
  return `https://api.whatsapp.com/send?phone=${COMPANY_INFO.whatsappNumber}&text=${encodeURIComponent(message)}`;
}
