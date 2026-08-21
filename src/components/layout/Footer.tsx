import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Compass, Mic, Sparkles, BookOpen, Layers, Globe } from 'lucide-react';
import { useLanguage } from '../../i18n';

interface FooterProps {
  currentLanguage?: string;
}

export const Footer: React.FC<FooterProps> = () => {
  const { t, language, languageInfo } = useLanguage();

  return (
    <footer className="bg-[#1E1718] text-[#FAF7F2] border-t border-[#7A1C28]/40 pt-12 pb-8 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-stone-800">
          {/* Col 1: Brand & SIH Prototype Disclaimer */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#7A1C28] flex items-center justify-center text-[#D4AF37] border border-[#D4AF37]/40">
                <span className="font-heading text-lg font-bold">वि</span>
              </div>
              <span className="font-heading text-xl font-bold tracking-tight text-[#FAF7F2]">
                Virasat AI
              </span>
            </div>
            <p className="text-xs font-serif-body text-stone-300 leading-relaxed">
              {language === 'hi'
                ? 'स्मार्ट इंडिया हैकथॉन (SIH) के अंतर्गत विकसित: भारत की मूर्त एवं अमूर्त सांस्कृतिक धरोहर, प्राचीन कलाओं और मौखिक इतिहास के संरक्षण हेतु बहुभाषी एआई पारिस्थितिकी तंत्र।'
                : language === 'bn'
                ? 'স্মার্ট ইন্ডিয়া হ্যাকাথন (SIH) প্রকল্প: ভারতের ঐতিহাসিক স্মৃতিস্তম্ভ, বস্ত্রশিল্প, লোকগাথা ও সাংস্কৃতিক ঐতিহ্যের সংরক্ষণে উৎসর্গীকৃত বহুভাষিক এআই প্ল্যাটফর্ম।'
                : 'A Smart India Hackathon (SIH) prototype dedicated to the digitization, preservation, provenance verification, and accessible discovery of India\'s tangible and intangible cultural heritage in 13+ Indian languages.'}
            </p>
            <div className="flex items-center gap-2 text-[11px] text-[#D4AF37] font-mono">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
              <span>Grounded Knowledge & Verified Sources</span>
            </div>
          </div>

          {/* Col 2: Digital Heritage Discovery */}
          <div>
            <h4 className="text-xs font-bold font-sans uppercase tracking-widest text-[#D4AF37] mb-4">
              {t('nav.explore', 'Heritage Discovery')}
            </h4>
            <ul className="space-y-2 text-xs text-stone-300">
              <li>
                <Link to="/explore" className="hover:text-[#D4AF37] transition-colors flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{t('nav.explore', 'Interactive Heritage Map')}</span>
                </Link>
              </li>
              <li>
                <Link to="/search" className="hover:text-[#D4AF37] transition-colors flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{t('nav.search', 'Heritage Search')}</span>
                </Link>
              </li>
              <li>
                <Link to="/oral-history" className="hover:text-[#D4AF37] transition-colors flex items-center gap-1.5">
                  <Mic className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{t('nav.oralHistory', 'Oral History')}</span>
                </Link>
              </li>
              <li>
                <Link to="/ai-guide" className="hover:text-[#D4AF37] transition-colors flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{t('nav.aiGuide', 'AI Heritage Guide (Gemini)')}</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Preservation & Community */}
          <div>
            <h4 className="text-xs font-bold font-sans uppercase tracking-widest text-[#D4AF37] mb-4">
              {t('nav.contribute', 'Preservation & Civic')}
            </h4>
            <ul className="space-y-2 text-xs text-stone-300">
              <li>
                <Link to="/contribute" className="hover:text-[#D4AF37] transition-colors flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{t('buttons.contribute', 'Preserve Community Story')}</span>
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-[#D4AF37] transition-colors">
                  {t('nav.dashboard', 'Preservation Analytics & Gaps')}
                </Link>
              </li>
              <li>
                <span className="text-stone-400 italic text-[11px]">
                  GI Tag Registry Cross-Ref
                </span>
              </li>
              <li>
                <span className="text-stone-400 italic text-[11px]">
                  ASI & UNESCO Open Archives
                </span>
              </li>
            </ul>
          </div>

          {/* Col 4: Trust & Methodology */}
          <div>
            <h4 className="text-xs font-bold font-sans uppercase tracking-widest text-[#D4AF37] mb-4">
              Provenance & Multilingual Access
            </h4>
            <p className="text-xs text-stone-400 font-serif-body leading-relaxed mb-3">
              {language === 'hi'
                ? 'विरासत एआई बिना स्रोत के ऐतिहासिक दावे नहीं करता। सभी उत्तर स्थानीय ज्ञानकोष और पुरातात्विक संदर्भों द्वारा प्रमाणित किए जाते हैं।'
                : 'Virasat AI enforces strict source-grounded RAG pipelines across 13 Indian languages. Answers link directly to academic gazetteers, ASI records, and verified oral archives.'}
            </p>
            <div className="p-2.5 rounded-lg bg-stone-900/90 border border-stone-800 text-[11px] font-mono text-stone-400 flex items-center gap-2">
              <Globe className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
              <span>Current Language: <strong className="text-white">{languageInfo.nativeName} ({languageInfo.englishName})</strong></span>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-400 gap-4">
          <p>© 2026 Virasat AI Ecosystem. Smart India Hackathon Prototype Initiative.</p>
          <div className="flex items-center gap-4 text-[11px]">
            <span>Open Public Heritage Infrastructure</span>
            <span>•</span>
            <span>Multilingual Indian NLP (13+ Languages)</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
