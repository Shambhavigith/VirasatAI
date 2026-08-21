import React, { useState, useRef, useEffect } from 'react';
import { Globe, Check, ChevronDown, Sparkles, ChevronRight, Info } from 'lucide-react';
import { useLanguage, MAIN_LANGUAGES, MORE_INDIAN_LANGUAGES, ALL_LANGUAGES, SupportedLanguage } from '../../i18n';

interface LanguageSelectorProps {
  compact?: boolean;
  variant?: 'navbar' | 'inline' | 'floating';
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  compact = false,
  variant = 'navbar',
}) => {
  const { language, setLanguage, languageInfo } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleSelectLanguage = (code: string) => {
    setLanguage(code as SupportedLanguage);
    setIsOpen(false);
  };

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        type="button"
        id="language-switcher-btn"
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#D4C5B0] bg-[#FFFDF9] hover:bg-[#EADBCE]/80 transition-all text-xs font-semibold text-[#1C1917] shadow-2xs hover:shadow-xs active:scale-95 ${
          isOpen ? 'ring-2 ring-[#7A1C28]/40 border-[#7A1C28]' : ''
        }`}
        aria-haspopup="true"
        aria-expanded={isOpen}
        title="Choose Language (भाषा चुनें)"
      >
        <Globe className="w-3.5 h-3.5 text-[#7A1C28]" />
        <span className="font-bold tracking-wide">
          {language === 'en' ? 'EN' : languageInfo.nativeName}
        </span>
        <ChevronDown className={`w-3 h-3 text-stone-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown Menu Popover */}
      {isOpen && (
        <div
          id="language-dropdown-menu"
          className="absolute right-0 mt-2 w-72 sm:w-80 rounded-2xl bg-[#FFFDF9] border-2 border-[#D4C5B0] shadow-xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-150 text-left"
        >
          {/* Header */}
          <div className="p-3.5 bg-gradient-to-r from-[#7A1C28]/10 via-[#FAF7F2] to-[#FAF7F2] border-b border-[#D4C5B0]/70 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-[#7A1C28] text-white flex items-center justify-center">
                <Globe className="w-3.5 h-3.5 text-[#D4AF37]" />
              </div>
              <div>
                <h4 className="font-heading text-xs font-bold text-[#1C1917]">
                  Choose Language • भाषा चुनें
                </h4>
                <p className="text-[10px] text-[#57534E]">
                  Accessible in Indian regional scripts
                </p>
              </div>
            </div>
            <span className="text-[10px] font-mono font-bold bg-[#D4AF37]/20 text-[#7A1C28] px-2 py-0.5 rounded-full border border-[#D4AF37]/30">
              13 Languages
            </span>
          </div>

          {/* Languages List */}
          <div className="max-h-84 overflow-y-auto p-2 space-y-1">
            {/* Primary Indian Languages */}
            <div className="text-[10px] uppercase font-bold text-stone-400 px-2.5 py-1 tracking-wider">
              Main Indian Languages
            </div>

            {MAIN_LANGUAGES.map((lang) => {
              const isSelected = language === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => handleSelectLanguage(lang.code)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-all ${
                    isSelected
                      ? 'bg-[#7A1C28] text-white font-bold shadow-xs'
                      : 'text-[#292524] hover:bg-[#EADBCE]/70 hover:text-[#7A1C28]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-sm tracking-wide font-medium">
                      {lang.nativeName}
                    </span>
                    <span className={`text-[11px] ${isSelected ? 'text-white/80' : 'text-stone-400'}`}>
                      — {lang.englishName}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {lang.tier === 'fully_supported' && (
                      <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
                        isSelected ? 'bg-white/20 text-white' : 'bg-emerald-100 text-emerald-800'
                      }`}>
                        Full UI & Data
                      </span>
                    )}
                    {lang.tier === 'ai_prototype' && (
                      <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
                        isSelected ? 'bg-white/20 text-white' : 'bg-amber-100 text-amber-800'
                      }`}>
                        AI-Enabled
                      </span>
                    )}
                    {isSelected && <Check className="w-4 h-4 text-[#D4AF37] stroke-[3]" />}
                  </div>
                </button>
              );
            })}

            {/* Expandable More Indian Languages Section */}
            <div className="pt-2 border-t border-[#D4C5B0]/50 mt-2">
              <button
                type="button"
                onClick={() => setShowMore(!showMore)}
                className="w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-semibold text-[#7A1C28] hover:bg-[#EADBCE]/50 transition-colors"
              >
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                  More Indian Languages ({MORE_INDIAN_LANGUAGES.length})
                </span>
                <ChevronRight className={`w-3.5 h-3.5 transition-transform duration-200 ${showMore ? 'rotate-90' : ''}`} />
              </button>

              {showMore && (
                <div className="space-y-1 pt-1.5 pl-1">
                  {MORE_INDIAN_LANGUAGES.map((lang) => {
                    const isSelected = language === lang.code;
                    return (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={() => handleSelectLanguage(lang.code)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-all ${
                          isSelected
                            ? 'bg-[#7A1C28] text-white font-bold shadow-xs'
                            : 'text-[#292524] hover:bg-[#EADBCE]/70 hover:text-[#7A1C28]'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">{lang.nativeName}</span>
                          <span className={`text-[11px] ${isSelected ? 'text-white/80' : 'text-stone-400'}`}>
                            — {lang.englishName}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
                            isSelected ? 'bg-white/20 text-white' : 'bg-stone-100 text-stone-600'
                          }`}>
                            AI Interactive
                          </span>
                          {isSelected && <Check className="w-4 h-4 text-[#D4AF37] stroke-[3]" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Footer Note on Multilingual Architecture */}
          <div className="p-2.5 bg-[#FAF7F2] border-t border-[#D4C5B0]/70 flex items-start gap-1.5 text-[10px] text-[#57534E]">
            <Info className="w-3.5 h-3.5 text-[#7A1C28] shrink-0 mt-0.5" />
            <span>
              Selected language applies to navigation, AI Heritage Guide, voice narration and search queries.
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
