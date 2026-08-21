/**
 * Virasat AI Dynamic Page Theming and Regional Heritage Stylers
 */

export type PageThemeKey = 'home' | 'explore' | 'ai-guide' | 'oral-history' | 'contribute' | 'dashboard' | 'search';

export interface PageThemeConfig {
  key: PageThemeKey;
  name: string;
  nameHindi: string;
  heroTagline: string;
  heroTaglineHindi: string;
  bannerBgClass: string;
  accentColor: string;
  secondaryColor: string;
  badgeClass: string;
  cardBorderClass: string;
  iconBgClass: string;
  watermarkPattern: string;
}

export const PAGE_THEMES: Record<PageThemeKey, PageThemeConfig> = {
  home: {
    key: 'home',
    name: 'India & Living Civilization',
    nameHindi: 'भारत एवं जीवंत सभ्यता',
    heroTagline: 'Preserving, Digitizing, and Democratizing 5,000 Years of Indian Heritage',
    heroTaglineHindi: 'भारतीय सांस्कृतिक धरोहर का संरक्षण, डिजिटलीकरण एवं संवर्धन',
    bannerBgClass: 'bg-gradient-to-b from-[#FAF7F2] via-[#F6ECE0] to-[#FAF7F2]',
    accentColor: '#7A1C28',
    secondaryColor: '#D4AF37',
    badgeClass: 'bg-[#7A1C28]/10 text-[#7A1C28] border-[#7A1C28]/20',
    cardBorderClass: 'border-[#D4C5B0] hover:border-[#7A1C28]',
    iconBgClass: 'bg-[#7A1C28] text-[#D4AF37]',
    watermarkPattern: 'bg-jali-pattern'
  },
  explore: {
    key: 'explore',
    name: 'Geographic Journey & Cartography',
    nameHindi: 'भौगोलिक यात्रा एवं मानचित्र',
    heroTagline: 'Traverse monuments, arts, and traditions across all States and Union Territories',
    heroTaglineHindi: 'सभी राज्यों और केंद्र शासित प्रदेशों में स्मारकों, कलाओं और परंपराओं का अन्वेषण',
    bannerBgClass: 'bg-gradient-to-b from-[#F7F4EE] via-[#EFE8DA] to-[#FAF7F2]',
    accentColor: '#2D5A43',
    secondaryColor: '#C59B27',
    badgeClass: 'bg-emerald-950/10 text-emerald-900 border-emerald-800/20',
    cardBorderClass: 'border-[#C8BEAF] hover:border-emerald-800',
    iconBgClass: 'bg-[#2D5A43] text-[#FAF7F2]',
    watermarkPattern: 'bg-topo-pattern'
  },
  'ai-guide': {
    key: 'ai-guide',
    name: 'Knowledge, Manuscripts & AI Wisdom',
    nameHindi: 'ज्ञान, पांडुलिपि एवं एआई विमर्श',
    heroTagline: 'Deep semantic retrieval grounded in ASI records and UNESCO registries',
    heroTaglineHindi: 'पुरातत्व विभाग एवं यूनेस्को रिकॉर्ड्स पर आधारित प्रामाणिक एआई परामर्श',
    bannerBgClass: 'bg-gradient-to-b from-[#F5EFE6] via-[#EAE1D2] to-[#FAF7F2]',
    accentColor: '#7A1C28',
    secondaryColor: '#9C6212',
    badgeClass: 'bg-amber-950/10 text-amber-900 border-amber-800/20',
    cardBorderClass: 'border-[#D4C5B0] hover:border-[#7A1C28]',
    iconBgClass: 'bg-[#7A1C28] text-[#D4AF37]',
    watermarkPattern: 'bg-manuscript-pattern'
  },
  'oral-history': {
    key: 'oral-history',
    name: 'Living Heritage & Acoustic Memory',
    nameHindi: 'जीवंत मौखिक इतिहास एवं स्वर धरोहर',
    heroTagline: 'Unwritten village lore, elder ballads, and craft wisdom preserved in authentic voices',
    heroTaglineHindi: 'ग्राम्य गाथाएं, बुजुर्गों के अनुभव और लोक कथाएं वास्तविक आवाजों में संरक्षित',
    bannerBgClass: 'bg-gradient-to-b from-[#FAF4ED] via-[#F4E6D6] to-[#FAF7F2]',
    accentColor: '#8C3B1A',
    secondaryColor: '#D4AF37',
    badgeClass: 'bg-orange-950/10 text-orange-900 border-orange-800/20',
    cardBorderClass: 'border-[#DEC8B2] hover:border-orange-800',
    iconBgClass: 'bg-[#8C3B1A] text-[#FAF7F2]',
    watermarkPattern: 'bg-waveform-pattern'
  },
  contribute: {
    key: 'contribute',
    name: 'Preservation & Citizen Archiving',
    nameHindi: 'सामुदायिक योगदान एवं संरक्षण',
    heroTagline: 'Empowering local custodians to document and digitize community heritage',
    heroTaglineHindi: 'स्थानीय समुदायों द्वारा अपनी धरोहर के डिजिटलीकरण में सीधा योगदान',
    bannerBgClass: 'bg-gradient-to-b from-[#F7F2EB] via-[#EFE6DA] to-[#FAF7F2]',
    accentColor: '#5C3826',
    secondaryColor: '#9C6212',
    badgeClass: 'bg-stone-900/10 text-stone-900 border-stone-400/40',
    cardBorderClass: 'border-[#D4C5B0] hover:border-stone-700',
    iconBgClass: 'bg-[#5C3826] text-[#FAF7F2]',
    watermarkPattern: 'bg-terracotta-pattern'
  },
  dashboard: {
    key: 'dashboard',
    name: 'Institutional Governance & Analytics',
    nameHindi: 'संस्थागत निगरानी एवं विश्लेषण',
    heroTagline: 'National preservation metrics, categorization, and documentation gap index',
    heroTaglineHindi: 'राष्ट्रीय संरक्षण सांख्यिकी, डिजिटलीकरण प्रगति एवं पुरातात्विक स्थिति',
    bannerBgClass: 'bg-gradient-to-b from-[#F2F4F7] via-[#E4E8EE] to-[#FAF7F2]',
    accentColor: '#1E293B',
    secondaryColor: '#C59B27',
    badgeClass: 'bg-slate-900/10 text-slate-900 border-slate-700/20',
    cardBorderClass: 'border-slate-300 hover:border-slate-800',
    iconBgClass: 'bg-[#1E293B] text-[#D4AF37]',
    watermarkPattern: 'bg-grid-pattern'
  },
  search: {
    key: 'search',
    name: 'National Heritage Catalog',
    nameHindi: 'राष्ट्रीय धरोहर संचिका',
    heroTagline: 'Multilingual exploration across periods, states, categories, and verified records',
    heroTaglineHindi: 'कालखंडों, राज्यों, श्रेणियों और सत्यापित अभिलेखों की बहुभाषी खोज',
    bannerBgClass: 'bg-gradient-to-b from-[#FAF7F2] via-[#F4EDE2] to-[#FAF7F2]',
    accentColor: '#7A1C28',
    secondaryColor: '#D4AF37',
    badgeClass: 'bg-[#7A1C28]/10 text-[#7A1C28] border-[#7A1C28]/20',
    cardBorderClass: 'border-[#D4C5B0] hover:border-[#7A1C28]',
    iconBgClass: 'bg-[#7A1C28] text-[#FAF7F2]',
    watermarkPattern: 'bg-jali-pattern'
  }
};

/**
 * Regional Theme determination based on state and region
 */
export interface RegionTheme {
  regionName: string;
  regionNameHindi: string;
  bannerBg: string;
  accentBadge: string;
  borderColor: string;
  textureLabel: string;
}

export function getRegionTheme(state: string, region: string): RegionTheme {
  const s = (state || '').toLowerCase();
  const r = (region || '').toLowerCase();

  if (s.includes('rajasthan') || s.includes('gujarat')) {
    return {
      regionName: 'Western Desert & Sandstone Heritage',
      regionNameHindi: 'पश्चिमी मरुस्थल एवं बलुआ पत्थर धरोहर',
      bannerBg: 'from-amber-950/15 via-[#FAF7F2] to-[#FAF7F2]',
      accentBadge: 'bg-amber-900/10 text-amber-900 border-amber-900/20',
      borderColor: 'border-amber-800/30',
      textureLabel: 'Jharokha & Red Sandstone'
    };
  }

  if (s.includes('kerala') || s.includes('tamil') || s.includes('karnataka') || s.includes('andhra') || s.includes('telangana') || r.includes('south')) {
    return {
      regionName: 'Dravidian Granite & Coastal Heritage',
      regionNameHindi: 'द्रविड़ ग्रेनाइट एवं तटीय धरोहर',
      bannerBg: 'from-emerald-950/15 via-[#FAF7F2] to-[#FAF7F2]',
      accentBadge: 'bg-emerald-900/10 text-emerald-900 border-emerald-900/20',
      borderColor: 'border-emerald-800/30',
      textureLabel: 'Temple Granite & Teakwood'
    };
  }

  if (s.includes('assam') || s.includes('nagaland') || s.includes('manipur') || s.includes('meghalaya') || s.includes('mizoram') || s.includes('tripura') || s.includes('arunachal') || s.includes('sikkim') || r.includes('northeast')) {
    return {
      regionName: 'Northeastern Bamboo & Silk Tradition',
      regionNameHindi: 'पूर्वोत्तर बांस एवं रेशम परंपरा',
      bannerBg: 'from-yellow-950/15 via-[#FAF7F2] to-[#FAF7F2]',
      accentBadge: 'bg-amber-800/10 text-amber-900 border-amber-700/30',
      borderColor: 'border-amber-700/30',
      textureLabel: 'Muga Golden Silk & Bamboo Cane'
    };
  }

  if (s.includes('odisha') || s.includes('bihar') || s.includes('bengal') || s.includes('jharkhand') || r.includes('east')) {
    return {
      regionName: 'Eastern Terracotta & Palm-Leaf Arts',
      regionNameHindi: 'पूर्वी टेराकोटा एवं ताड़पत्र कला',
      bannerBg: 'from-rose-950/15 via-[#FAF7F2] to-[#FAF7F2]',
      accentBadge: 'bg-rose-900/10 text-rose-900 border-rose-900/20',
      borderColor: 'border-rose-800/30',
      textureLabel: 'Tala Pattachitra & Terracotta'
    };
  }

  if (s.includes('kashmir') || s.includes('ladakh') || s.includes('himachal') || s.includes('uttarakhand') || s.includes('punjab') || s.includes('delhi') || s.includes('uttar')) {
    return {
      regionName: 'Northern Indo-Islamic & Himalayan Art',
      regionNameHindi: 'उत्तरी भारत-इस्लामिक एवं हिमालयी विरासत',
      bannerBg: 'from-red-950/15 via-[#FAF7F2] to-[#FAF7F2]',
      accentBadge: 'bg-[#7A1C28]/10 text-[#7A1C28] border-[#7A1C28]/20',
      borderColor: 'border-[#7A1C28]/30',
      textureLabel: 'Chinar Wood, Marble & Zari'
    };
  }

  return {
    regionName: 'Pan-Indian National Heritage',
    regionNameHindi: 'अखिल भारतीय सांस्कृतिक धरोहर',
    bannerBg: 'from-[#7A1C28]/10 via-[#FAF7F2] to-[#FAF7F2]',
    accentBadge: 'bg-[#7A1C28]/10 text-[#7A1C28] border-[#7A1C28]/20',
    borderColor: 'border-[#D4C5B0]',
    textureLabel: 'National Heritage Repository'
  };
}
