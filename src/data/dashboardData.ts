import { HeritageStats } from '../types';

export const HERITAGE_STATS_DATA: HeritageStats = {
  totalRecords: 10420,
  verifiedRecords: 8190,
  communityContributions: 1685,
  oralHistories: 1540,
  statesCovered: 28,
  languagesCovered: 12,
  byState: [
    { state: 'Rajasthan', count: 1840, region: 'North' },
    { state: 'Tamil Nadu', count: 1420, region: 'South' },
    { state: 'Uttar Pradesh', count: 1310, region: 'North' },
    { state: 'Karnataka', count: 1150, region: 'South' },
    { state: 'Maharashtra', count: 980, region: 'West' },
    { state: 'Gujarat', count: 920, region: 'West' },
    { state: 'Odisha', count: 740, region: 'East' },
    { state: 'Madhya Pradesh', count: 690, region: 'Central' },
    { state: 'Assam & NE', count: 520, region: 'Northeast' },
    { state: 'Bihar & Bengal', count: 850, region: 'East' }
  ],
  byCategory: [
    { category: 'Monument', count: 3240 },
    { category: 'Craft', count: 2850 },
    { category: 'Oral History', count: 1540 },
    { category: 'Folk Tradition', count: 980 },
    { category: 'Dance', count: 620 },
    { category: 'Music', count: 510 },
    { category: 'Festival', count: 420 },
    { category: 'Architecture', count: 260 }
  ],
  byVerification: [
    { status: 'ASI & Govt Verified', count: 7350, fill: '#7A1C28' },
    { status: 'Academic / Institution Review', count: 1385, fill: '#C59B27' },
    { status: 'Community Verified', count: 1245, fill: '#C85A32' },
    { status: 'Pending Verification', count: 440, fill: '#A8A29E' }
  ],
  byLanguage: [
    { language: 'Hindi', count: 3200 },
    { language: 'English', count: 2800 },
    { language: 'Tamil', count: 1150 },
    { language: 'Kannada', count: 980 },
    { language: 'Bengali', count: 750 },
    { language: 'Rajasthani', count: 620 },
    { language: 'Assamese', count: 480 },
    { language: 'Gujarati', count: 440 }
  ],
  preservationTimeline: [
    { year: '2021', records: 1800, oralHistories: 210 },
    { year: '2022', records: 3900, oralHistories: 580 },
    { year: '2023', records: 6400, oralHistories: 940 },
    { year: '2024', records: 8200, oralHistories: 1250 },
    { year: '2025', records: 9600, oralHistories: 1410 },
    { year: '2026', records: 10420, oralHistories: 1540 }
  ],
  documentationGaps: [
    {
      region: 'Northeast India',
      state: 'Nagaland, Arunachal Pradesh, Mizoram',
      heritageDensity: 'Very High',
      digitizationStatus: 'Critical Gap',
      priorityFocus: 'Tribal oral epics, indigenous textile patterns, and Morung architectural preservation.',
      recommendedAction: 'Deploy mobile audio archiving units in village councils and translate unwritten dialects into phonetics.'
    },
    {
      region: 'Eastern India',
      state: 'Bihar & Jharkhand (Mithila / Santhal belt)',
      heritageDensity: 'High',
      digitizationStatus: 'Moderate',
      priorityFocus: 'Intangible ritual song repertoires, Godna body art lore, and terracotta pottery clans.',
      recommendedAction: 'Establish women artisan guild registries and link direct audio provenance to GI tag certificates.'
    },
    {
      region: 'Western Desert',
      state: 'Rajasthan & Kutch borderlands',
      heritageDensity: 'Very High',
      digitizationStatus: 'Moderate',
      priorityFocus: 'Hereditary genealogist (Bhat/Charan) manuscripts and nomadic camel pastoral oral cartography.',
      recommendedAction: 'Digitize decaying pothi ledgers with high-resolution scanning and acoustic preservation of Kamaicha bards.'
    },
    {
      region: 'Central India',
      state: 'Bastar (Chhattisgarh) & Gondwana',
      heritageDensity: 'High',
      digitizationStatus: 'Critical Gap',
      priorityFocus: 'Lost-wax metallurgical master clans and Gond sacred forest grove (Devgudi) documentation.',
      recommendedAction: 'Record 3D photogrammetry of indigenous casting kilns and index sacred oral narratives.'
    }
  ]
};
