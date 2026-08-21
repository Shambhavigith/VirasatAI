export interface LanguageInfo {
  code: string;
  nativeName: string;
  englishName: string;
  script: string;
  bcp47: string;
  tier: 'fully_supported' | 'ai_prototype' | 'additional';
  flagLabel?: string;
  direction?: 'ltr' | 'rtl';
}

export const MAIN_LANGUAGES: LanguageInfo[] = [
  {
    code: 'en',
    nativeName: 'English',
    englishName: 'English',
    script: 'Latin',
    bcp47: 'en-IN',
    tier: 'fully_supported',
  },
  {
    code: 'hi',
    nativeName: 'हिन्दी',
    englishName: 'Hindi',
    script: 'Devanagari',
    bcp47: 'hi-IN',
    tier: 'fully_supported',
  },
  {
    code: 'bn',
    nativeName: 'বাংলা',
    englishName: 'Bengali',
    script: 'Bengali',
    bcp47: 'bn-IN',
    tier: 'ai_prototype',
  },
  {
    code: 'mr',
    nativeName: 'मराठी',
    englishName: 'Marathi',
    script: 'Devanagari',
    bcp47: 'mr-IN',
    tier: 'ai_prototype',
  },
  {
    code: 'te',
    nativeName: 'తెలుగు',
    englishName: 'Telugu',
    script: 'Telugu',
    bcp47: 'te-IN',
    tier: 'ai_prototype',
  },
  {
    code: 'ta',
    nativeName: 'தமிழ்',
    englishName: 'Tamil',
    script: 'Tamil',
    bcp47: 'ta-IN',
    tier: 'ai_prototype',
  },
  {
    code: 'gu',
    nativeName: 'ગુજરાતી',
    englishName: 'Gujarati',
    script: 'Gujarati',
    bcp47: 'gu-IN',
    tier: 'ai_prototype',
  },
  {
    code: 'kn',
    nativeName: 'ಕನ್ನಡ',
    englishName: 'Kannada',
    script: 'Kannada',
    bcp47: 'kn-IN',
    tier: 'ai_prototype',
  },
  {
    code: 'ml',
    nativeName: 'മലയാളം',
    englishName: 'Malayalam',
    script: 'Malayalam',
    bcp47: 'ml-IN',
    tier: 'ai_prototype',
  },
  {
    code: 'pa',
    nativeName: 'ਪੰਜਾਬੀ',
    englishName: 'Punjabi',
    script: 'Gurmukhi',
    bcp47: 'pa-IN',
    tier: 'ai_prototype',
  },
];

export const MORE_INDIAN_LANGUAGES: LanguageInfo[] = [
  {
    code: 'or',
    nativeName: 'ଓଡ଼ିଆ',
    englishName: 'Odia',
    script: 'Odia',
    bcp47: 'or-IN',
    tier: 'additional',
  },
  {
    code: 'as',
    nativeName: 'অসমীয়া',
    englishName: 'Assamese',
    script: 'Bengali-Assamese',
    bcp47: 'as-IN',
    tier: 'additional',
  },
  {
    code: 'sa',
    nativeName: 'संस्कृतम्',
    englishName: 'Sanskrit',
    script: 'Devanagari',
    bcp47: 'sa-IN',
    tier: 'additional',
  },
];

export const ALL_LANGUAGES: LanguageInfo[] = [
  ...MAIN_LANGUAGES,
  ...MORE_INDIAN_LANGUAGES,
];

export type SupportedLanguage =
  | 'en'
  | 'hi'
  | 'bn'
  | 'mr'
  | 'te'
  | 'ta'
  | 'gu'
  | 'kn'
  | 'ml'
  | 'pa'
  | 'or'
  | 'as'
  | 'sa';

export function getLanguageInfo(code: string): LanguageInfo {
  return (
    ALL_LANGUAGES.find((lang) => lang.code === code) || MAIN_LANGUAGES[0]
  );
}
