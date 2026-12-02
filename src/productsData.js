const GODAWARI_COMPANY = {
  label: 'Manufactured and Marketed By:',
  name: 'Godawari Agrotech,',
  lines: [
    'Plot No.-4/1 1 P265,Basement Floor,',
    'Ward No.6A,National Highway No.50,',
    'Sindagi Road,Rambhapur Village,',
    'Vijayapura,Vijayapura District,',
    'Karnataka-586104',
    'Phone:9850052375',
    'E-Mail:godawariagrotech95@gmail.com'
  ],
  customerCare: '9850052375'
};

// Product dataset
export const PRODUCTS = [
  {
    brand: 'BHUMI SANJEEVINI',
    displayName: 'BHUMI SANJEEVINI',
    specification: 'Humic acid and Fulvic acid 19.5 % (Liquid)',
    category: 'Humic Acid and Fulvic Acid and their Derivatives',
    crops: ['Chilli', 'Potato', 'Rice', 'Cotton', 'Soybean', 'Cumin', 'Onion'],
    dosage: [
      'Chilli: One foliar application at 1250 ml/ha',
      'Potato: One foliar application at 1250 ml/ha',
      'Rice: One foliar application at 1250 ml/ha',
      'Cotton: One soil application at 1250 ml/ha',
      'Cumin: One foliar application at 1250 ml/ha',
      'Onion: One foliar application at 1250 ml/ha',
      'Soybean: Two foliar applications at 1250 ml/ha'
    ],
    gazette: '13th August, 2025 S.O. 3741(E)',
    composition: [
      '(i) Humic acid (Source: Leonardite) per cent. by weight, minimum 18',
      '(ii) Fulvic acid per cent. by weight, minimum 1.5',
      '(iii) Alkyl phenol ethoxylate per cent. by weight, minimum 10',
      '(iv) Fatty alcohol ethoxylate per cent. by weight, minimum 10',
      '(v) Water per cent. by weight, minimum 60.5',
      '(vi) Total (per cent.) 100'
    ],
    specifications: [
      '(i) Humic acid per cent. by weight, minimum 18',
      '(ii) Fulvic acid per cent. by weight, minimum 1.5',
      '(iii) pH (1% aqueous solution) 4-5.5',
      '(iv) Total organic carbon per cent. by weight, minimum 10',
      '(v) Specific gravity 1.0 -1.30',
      '(vi) Solubility per cent. by weight, minimum 80'
    ],
    company: GODAWARI_COMPANY
  },
  {
    brand: 'BIO-KELP',
    displayName: 'BIO-KELP',
    specification: 'Seaweed (Ascophyllum nodosum) extract 99.52 % (Liquid)',
    category: 'Seaweed Extract',
    crops: ['Grapes', 'Cotton'],
    dosage: [
      'Grapes: Three foliar applications at 300 ml/ha',
      'Cotton: Three foliar applications at 300 ml/ha'
    ],
    gazette: '13th August, 2025 S.O. 3743(E)',
    composition: [
      '(i) Seaweed (Ascophyllum nodosum) extract per cent. by weight, minimum 99.52',
      '(ii) Sodium metabisulphite/ potassium sorbate per cent. by weight, minimum 0.48',
      '(iii) Total (per cent.) 100'
    ],
    specifications: [
      '(i) Mannitol per cent. weight by volume, minimum 2.4',
      '(ii) pH (undiluted) 2.10- 2.60',
      '(iii) Total organic carbon per cent. by weight, minimum 5',
      '(iv) Specific gravity 1.075- 1.145',
      '(v) Total dissolved solids per cent. by weight, minimum 100'
    ],
    company: GODAWARI_COMPANY
  },
  {
    brand: 'KELP-RICH',
    displayName: 'KELP-RICH',
    specification: 'Seaweed (Ascophyllum nodosum) extract 97.52% (Liquid)',
    category: 'Seaweed Extract',
    crops: ['Groundnut', 'Soybean'],
    dosage: [
      'Groundnut: Two foliar applications at 625 ml/ha',
      'Soybean: Two foliar applications at 625 ml/ha'
    ],
    gazette: '13th August, 2025 S.O. 3743(E)',
    composition: [
      '(i) Seaweed (Ascophyllum nodosum) extract per cent. by weight 97.52',
      '(ii) Citric acid/ sodium metabisulfite/ Potassium sorbate per cent. by weight 2.48',
      '(iii) Total (per cent.) 100'
    ],
    specifications: [
      '(i) Mannitol per cent. by weight, minimum 0.4',
      '(ii) pH (undiluted) 2- 4',
      '(iii) Total organic carbon per cent. by weight, minimum 1.0',
      '(iv) Solubility per cent. by weight, minimum 100',
      '(v) Specific gravity 1.01- 1.05',
      '(vi) Total dissolved solids per cent. by weight 100'
    ],
    company: GODAWARI_COMPANY
  }
];

export const SLUG_TO_BRAND = {
  'BHUMI SANJEEVINI': 'BHUMI SANJEEVINI',
  'bhumi sanjeevini': 'BHUMI SANJEEVINI',
  'Bhumi Sanjeevini': 'BHUMI SANJEEVINI',
  'BHUMI-SANJEEVINI': 'BHUMI SANJEEVINI',
  'bhumi-sanjeevini': 'BHUMI SANJEEVINI',
  'Bhumi-Sanjeevini': 'BHUMI SANJEEVINI',
  'BHUMI%20SANJEEVINI': 'BHUMI SANJEEVINI',
  'Bhumi%20Sanjeevini': 'BHUMI SANJEEVINI',
  'BHUMI-SANJEEVINI-new': 'BHUMI SANJEEVINI',
  'bhumi-sanjeevini-new': 'BHUMI SANJEEVINI',
  'BHUMI SANJEEVINI-new': 'BHUMI SANJEEVINI',

  'BIO-KELP': 'BIO-KELP',
  'bio-kelp': 'BIO-KELP',
  'Bio-Kelp': 'BIO-KELP',
  'BIO KELP': 'BIO-KELP',
  'bio kelp': 'BIO-KELP',
  'Bio Kelp': 'BIO-KELP',
  'BIO%20KELP': 'BIO-KELP',
  'BIO-KELP-new': 'BIO-KELP',
  'bio-kelp-new': 'BIO-KELP',

  'KELP-RICH': 'KELP-RICH',
  'kelp-rich': 'KELP-RICH',
  'Kelp-Rich': 'KELP-RICH',
  'KELP RICH': 'KELP-RICH',
  'kelp rich': 'KELP-RICH',
  'Kelp Rich': 'KELP-RICH',
  'KELP%20RICH': 'KELP-RICH',
  'KELP-RICH-new': 'KELP-RICH',
  'kelp-rich-new': 'KELP-RICH'
};

export function normalizeSlug(str) {
  if (!str) return '';
  let s = str;
  try {
    s = decodeURIComponent(str);
  } catch (e) {
    s = str;
  }
  s = s.trim();
  s = s.replace(/^\/+|\/+$/g, '');
  s = s.replace(/[\/\-_ ]+new$/i, '');
  s = s.replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
  return s;
}

export function findProductBySlug(slug) {
  if (!slug) return PRODUCTS[0];
  let decoded = slug;
  try {
    decoded = decodeURIComponent(slug);
  } catch (e) {
    decoded = slug;
  }
  decoded = decoded.trim();
  const rawClean = decoded.replace(/^\/+|\/+$/g, '');

  // 1. Direct alias dictionary lookup
  if (SLUG_TO_BRAND[rawClean]) {
    const brand = SLUG_TO_BRAND[rawClean];
    const match = PRODUCTS.find(p => p && p.brand && p.brand.toUpperCase() === brand.toUpperCase());
    if (match) return match;
  }
  if (SLUG_TO_BRAND[slug]) {
    const brand = SLUG_TO_BRAND[slug];
    const match = PRODUCTS.find(p => p && p.brand && p.brand.toUpperCase() === brand.toUpperCase());
    if (match) return match;
  }

  // 2. Exact match on brand / displayName
  const exact = PRODUCTS.find(p =>
    p && ((p.brand && p.brand.toUpperCase() === rawClean.toUpperCase()) ||
    (p.displayName && p.displayName.toUpperCase() === rawClean.toUpperCase()))
  );
  if (exact) return exact;

  // 3. Normalized match (strips -new, /new, _new, handles hyphens and spaces)
  const norm = normalizeSlug(slug);
  const foundNorm = PRODUCTS.find(p => {
    if (!p) return false;
    const pNorm = p.brand ? normalizeSlug(p.brand) : '';
    const pDisplayNorm = p.displayName ? normalizeSlug(p.displayName) : '';
    return pNorm === norm || pDisplayNorm === norm;
  });
  if (foundNorm) return foundNorm;

  // 4. Default fallback
  return PRODUCTS.find(p => Boolean(p)) || PRODUCTS[0];
}

export function findProductByBrand(brand) {
  if (!brand) return PRODUCTS[0];
  return PRODUCTS.find(p => p.brand === brand) || PRODUCTS[0];
}
