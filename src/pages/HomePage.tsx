import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Compass,
  ShieldCheck,
  Mic,
  ArrowRight,
  BookOpen,
  Layers,
  Play,
  Globe,
  MapPin,
  Building2,
  Languages,
} from 'lucide-react';
import { HERITAGE_DATABASE } from '../data/heritageDatabase';
import { ORAL_HISTORIES_DATABASE } from '../data/oralHistoriesDatabase';
import { getHeritageMedia } from '../data/heritageMedia';
import { ProvenanceBadge } from '../components/common/ProvenanceBadge';
import { HeritageImage } from '../components/common/HeritageImage';
import { PAGE_THEMES } from '../utils/themeUtils';
import { useLanguage, getLocalizedHeritage } from '../i18n';

interface HomePageProps {
  currentLanguage?: string;
}

export const HomePage: React.FC<HomePageProps> = () => {
  const navigate = useNavigate();
  const { language, t, languageInfo, translations } = useLanguage();
  const [quickQuery, setQuickQuery] = useState('');

  const theme = PAGE_THEMES['home'];
  const featuredRecords = HERITAGE_DATABASE.slice(0, 6);
  const featuredOral = ORAL_HISTORIES_DATABASE[0];

  const handleQuickAsk = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickQuery.trim()) {
      navigate(`/ai-guide?q=${encodeURIComponent(quickQuery.trim())}`);
    }
  };

  const samplePrompts = translations.suggestedQuestions && translations.suggestedQuestions.length > 0
    ? translations.suggestedQuestions
    : [
        'What is the significance of Hawa Mahal?',
        'What traditional crafts are associated with Rajasthan?',
        'Why is Madhubani painting culturally important?',
        'Tell me about the architecture of Konark Sun Temple.',
      ];

  return (
    <div className="space-y-16 sm:space-y-24 bg-jali-pattern pb-16">
      {/* 1. Hero Section */}
      <section className={`relative pt-8 sm:pt-14 pb-12 sm:pb-20 overflow-hidden border-b border-[#D4C5B0]/60 ${theme.bannerBgClass}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#7A1C28]/10 border border-[#7A1C28]/25 text-[#7A1C28] text-xs font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Smart India Hackathon Prototype</span>
                <span className="text-[#C2671A]">•</span>
                <span className="text-[#57534E]">13+ Indian Languages Supported</span>
              </div>

              <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#1C1917] tracking-tight leading-[1.15]">
                {language === 'hi' ? (
                  <>
                    भारत को जानें। <br />
                    <span className="text-[#7A1C28]">इसकी कहानियों को संजोएं।</span>
                  </>
                ) : language === 'bn' ? (
                  <>
                    ভারতকে আবিষ্কার করুন। <br />
                    <span className="text-[#7A1C28]">ঐতিহ্যের গল্প সংরক্ষণ করুন।</span>
                  </>
                ) : language === 'mr' ? (
                  <>
                    भारताचा समृद्ध वारसा जाणा। <br />
                    <span className="text-[#7A1C28]">इतिहासाच्या कथा जतन करा।</span>
                  </>
                ) : (
                  <>
                    Discover India. <br />
                    <span className="text-[#7A1C28]">Preserve Its Stories.</span>
                  </>
                )}
              </h1>

              <p className="font-serif-body text-base sm:text-lg text-[#44403C] leading-relaxed max-w-2xl">
                {t('messages.tagline', 'An AI-powered digital heritage platform connecting India\'s monuments, traditions, crafts, oral histories and communities through trusted, verifiable and multilingual technology.')}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <Link
                  to="/explore"
                  id="hero-explore-btn"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#7A1C28] text-[#FAF7F2] font-semibold text-sm shadow-md hover:bg-[#5A121D] border border-[#D4AF37]/30 transition-all hover:shadow-lg active:scale-95"
                >
                  <Compass className="w-4 h-4 text-[#D4AF37]" />
                  <span>{t('buttons.exploreHeritage', "Explore India's Heritage")}</span>
                </Link>

                <Link
                  to="/ai-guide"
                  id="hero-ask-ai-btn"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#FAF7F2] text-[#7A1C28] font-semibold text-sm border-2 border-[#7A1C28] hover:bg-[#7A1C28]/5 transition-all shadow-xs active:scale-95"
                >
                  <Sparkles className="w-4 h-4 text-[#7A1C28]" />
                  <span>{t('buttons.askAiGuide', 'Ask AI Heritage Guide')} ({languageInfo.nativeName})</span>
                </Link>
              </div>

              {/* Quick AI Search Prompt Bar */}
              <form onSubmit={handleQuickAsk} className="pt-2 max-w-xl">
                <div className="relative flex items-center">
                  <input
                    type="text"
                    value={quickQuery}
                    onChange={(e) => setQuickQuery(e.target.value)}
                    placeholder={t('messages.aiQueryPlaceholder', 'Ask about any monument, craft, or oral tradition...')}
                    className="w-full pl-10 pr-28 py-3 bg-[#FFFDF9] border border-[#D4C5B0] rounded-xl text-sm text-[#1C1917] placeholder:text-[#8C827A] focus:outline-none focus:ring-2 focus:ring-[#7A1C28] focus:border-transparent shadow-xs"
                  />
                  <Sparkles className="w-4 h-4 text-[#7A1C28] absolute left-3.5" />
                  <button
                    type="submit"
                    className="absolute right-1.5 px-4 py-1.5 bg-[#7A1C28] text-white text-xs font-semibold rounded-lg hover:bg-[#5A121D] transition-colors"
                  >
                    {t('buttons.ask', 'Ask AI')}
                  </button>
                </div>

                {/* Quick Prompts */}
                <div className="flex flex-wrap gap-1.5 mt-2.5">
                  <span className="text-[11px] text-[#57534E] font-medium self-center mr-1">
                    {t('labels.suggestedTopics', 'Try:')}
                  </span>
                  {samplePrompts.slice(0, 2).map((prompt, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => navigate(`/ai-guide?q=${encodeURIComponent(prompt)}`)}
                      className="text-[11px] bg-[#EADBCE]/60 hover:bg-[#EADBCE] text-[#5A121D] px-2.5 py-1 rounded-md transition-colors truncate max-w-[260px]"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </form>
            </div>

            {/* Right Hero Visual Composition */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden bg-[#1E1718] border-2 border-[#D4C5B0] shadow-xl aspect-[4/3] group">
                <HeritageImage
                  id="hawa-mahal"
                  src="https://images.unsplash.com/photo-1603288967390-e37a7b8e5c1d?q=80&w=1000&auto=format&fit=crop"
                  alt="Hawa Mahal Jaipur Heritage Facade"
                  category="Monument"
                  state="Rajasthan"
                  aspectRatioClass="aspect-[4/3]"
                  className="transition-transform duration-700 group-hover:scale-105"
                  showCredit={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917] via-transparent to-black/20 pointer-events-none" />

                {/* Floating Heritage Badge */}
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-lg border border-[#D4AF37] shadow-md flex items-center gap-2 z-10 pointer-events-none">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#7A1C28] animate-pulse" />
                  <span className="text-xs font-heading font-bold text-[#7A1C28]">
                    Hawa Mahal • Jaipur
                  </span>
                </div>

                {/* Floating RAG Provenance Card */}
                <div className="absolute bottom-4 inset-x-4 bg-[#FAF7F2]/95 backdrop-blur-md p-3.5 rounded-xl border border-[#D4C5B0] shadow-lg text-left z-10 pointer-events-none">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-semibold text-[#7A1C28] flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Grounded Heritage Archive
                    </span>
                    <span className="text-[10px] font-mono bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded">
                      Verified 953 Jharokhas
                    </span>
                  </div>
                  <p className="text-[11px] font-serif-body text-[#44403C] line-clamp-2">
                    Aerodynamic Venturi cooling with 18th-century Rajput-Mughal jali architecture.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Impact Statistics */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FFFDF9] border border-[#D4C5B0] rounded-2xl p-6 sm:p-8 shadow-xs">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-y sm:divide-y-0 sm:divide-x divide-[#D4C5B0]/60">
            <div className="pt-3 sm:pt-0">
              <span className="block font-heading text-3xl sm:text-4xl font-extrabold text-[#7A1C28]">
                10,000+
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#57534E] mt-1 block">
                {language === 'hi' ? 'धरोहर अभिलेख' : 'Heritage Records'}
              </span>
              <span className="text-[10px] font-mono text-stone-400 italic">Reference Dataset</span>
            </div>

            <div className="pt-3 sm:pt-0 sm:pl-6">
              <span className="block font-heading text-3xl sm:text-4xl font-extrabold text-[#C2671A]">
                28+
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#57534E] mt-1 block">
                {language === 'hi' ? 'राज्य एवं केंद्र शासित प्रदेश' : 'States & Regions'}
              </span>
              <span className="text-[10px] font-mono text-stone-400 italic">Pan-India Coverage</span>
            </div>

            <div className="pt-3 sm:pt-0 sm:pl-6">
              <span className="block font-heading text-3xl sm:text-4xl font-extrabold text-[#7A1C28]">
                Multiple
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#57534E] mt-1 block">
                {language === 'hi' ? 'मौखिक इतिहास एवं लोक गीत' : 'Oral Histories'}
              </span>
              <span className="text-[10px] font-mono text-stone-400 italic">Audio & Transcripts</span>
            </div>

            <div className="pt-3 sm:pt-0 sm:pl-6">
              <span className="block font-heading text-3xl sm:text-4xl font-extrabold text-[#C2671A]">
                13+
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#57534E] mt-1 block">
                {languageInfo.nativeName} ({languageInfo.englishName})
              </span>
              <span className="text-[10px] font-mono text-stone-400 italic">Native Indian Languages</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. The Four Core Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#7A1C28]/10 text-[#7A1C28] text-xs font-bold uppercase tracking-wider mb-2">
            <span>Philosophy & Framework</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-[#1C1917]">
            {language === 'hi' ? 'भारत की धरोहर, एक साझा मंच' : 'India\'s Heritage, Accessible Everywhere'}
          </h2>
          <p className="font-serif-body text-sm sm:text-base text-[#57534E] max-w-2xl mx-auto mt-2">
            DISCOVER → UNDERSTAND → VERIFY → PRESERVE → CONTRIBUTE
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {/* Pillar 1: Discover */}
          <div className="bg-[#FFFDF9] border border-[#D4C5B0] rounded-2xl p-6 shadow-xs hover:border-[#7A1C28] transition-all hover:shadow-md space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#7A1C28]/10 flex items-center justify-center text-[#7A1C28]">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="font-heading text-lg font-bold text-[#1C1917]">
              {t('nav.explore', 'Discover')}
            </h3>
            <p className="font-serif-body text-xs text-[#57534E] leading-relaxed">
              Explore monuments, living crafts, textiles, and sacred architecture across India with interactive maps and 3D perspectives.
            </p>
          </div>

          {/* Pillar 2: Preserve */}
          <div className="bg-[#FFFDF9] border border-[#D4C5B0] rounded-2xl p-6 shadow-xs hover:border-[#7A1C28] transition-all hover:shadow-md space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#C2671A]/10 flex items-center justify-center text-[#C2671A]">
              <Mic className="w-5 h-5" />
            </div>
            <h3 className="font-heading text-lg font-bold text-[#1C1917]">
              {t('nav.oralHistory', 'Preserve')}
            </h3>
            <p className="font-serif-body text-xs text-[#57534E] leading-relaxed">
              Digitize oral histories, folk ballads, and endangered intangible cultural heritage with authentic audio recordings.
            </p>
          </div>

          {/* Pillar 3: Connect */}
          <div className="bg-[#FFFDF9] border border-[#D4C5B0] rounded-2xl p-6 shadow-xs hover:border-[#7A1C28] transition-all hover:shadow-md space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#7A1C28]/10 flex items-center justify-center text-[#7A1C28]">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="font-heading text-lg font-bold text-[#1C1917]">
              {t('nav.contribute', 'Connect')}
            </h3>
            <p className="font-serif-body text-xs text-[#57534E] leading-relaxed">
              Enable communities, artisans, and researchers to contribute local folklore and archival memories.
            </p>
          </div>

          {/* Pillar 4: Trust */}
          <div className="bg-[#FFFDF9] border border-[#D4C5B0] rounded-2xl p-6 shadow-xs hover:border-[#7A1C28] transition-all hover:shadow-md space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#C2671A]/10 flex items-center justify-center text-[#C2671A]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-heading text-lg font-bold text-[#1C1917]">
              Trust & Provenance
            </h3>
            <p className="font-serif-body text-xs text-[#57534E] leading-relaxed">
              Provide transparent source provenance, academic verification, and anti-hallucination RAG grounding.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Featured Heritage Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="text-left">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#1C1917]">
              {t('labels.featuredSpotlight', 'Featured Heritage Spotlight')}
            </h2>
            <p className="font-serif-body text-xs sm:text-sm text-[#57534E]">
              Curated monuments, living crafts, and textile legacies from across India
            </p>
          </div>
          <Link
            to="/search"
            className="text-xs font-bold text-[#7A1C28] hover:text-[#5A121D] flex items-center gap-1 self-start sm:self-auto"
          >
            <span>{t('labels.viewAllRecords', 'View all 30+ records')}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredRecords.map(record => {
            const media = getHeritageMedia(record.id);
            const localized = getLocalizedHeritage(record.id, language);
            const title = localized.title;
            const summary = localized.summary;
            const displayState = localized.state;
            const displayCategory = localized.category;

            return (
              <Link
                key={record.id}
                to={`/heritage/${record.id}`}
                className="bg-[#FFFDF9] border border-[#D4C5B0] rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-[#7A1C28] transition-all group flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-stone-900">
                  <HeritageImage
                    id={record.id}
                    src={media.primaryImage?.url || record.images[0]?.url}
                    alt={title}
                    category={record.category}
                    state={record.state}
                    aspectRatioClass="aspect-[16/10]"
                    className="transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-[#1C1917]/80 backdrop-blur-xs text-[#FAF7F2] text-[11px] font-mono px-2.5 py-0.5 rounded-md z-10 pointer-events-none">
                    {displayState}
                  </div>
                  <div className="absolute top-3 right-3 z-10 pointer-events-none flex items-center gap-1.5">
                    {localized.isFallback && language !== 'en' && (
                      <span className="text-[9px] font-mono font-bold bg-[#1C1917]/80 text-[#D4AF37] px-2 py-0.5 rounded-full backdrop-blur-xs">
                        En
                      </span>
                    )}
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-[#FAF7F2] text-[#7A1C28] px-2.5 py-0.5 rounded-full shadow-xs">
                      {displayCategory}
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-3 text-left">
                  <div className="space-y-1.5">
                    <h3 className="font-heading text-base font-bold text-[#1C1917] group-hover:text-[#7A1C28] transition-colors">
                      {title}
                    </h3>
                    <p className="font-serif-body text-xs text-[#57534E] line-clamp-2 leading-relaxed">
                      {summary}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#D4C5B0]/40 flex items-center justify-between">
                    <ProvenanceBadge status={record.verificationStatus} size="sm" />
                    <span className="text-xs font-bold text-[#7A1C28] group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                      <span>{t('buttons.explore', 'Explore')}</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 5. Living Oral History Spotlight */}
      {featuredOral && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#1E1718] to-[#2B1B1D] text-[#FAF7F2] rounded-2xl p-6 sm:p-10 border border-[#D4AF37]/30 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4 text-left">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-[#D4AF37] uppercase tracking-wider">
                  <Mic className="w-4 h-4 text-[#D4AF37]" />
                  <span>Oral History Archive Spotlight</span>
                </div>

                <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#FAF7F2]">
                  {language === 'hi' ? featuredOral.titleHindi : featuredOral.title}
                </h3>

                <p className="text-xs sm:text-sm font-serif-body text-stone-300 leading-relaxed italic">
                  "{featuredOral.translationEn.slice(0, 180)}..."
                </p>

                <div className="flex flex-wrap items-center gap-4 text-xs text-stone-400 pt-2">
                  <span>Speaker: <strong className="text-white">{featuredOral.speakerName} ({featuredOral.speakerAge} yrs)</strong></span>
                  <span>•</span>
                  <span>Dialect: <strong className="text-[#D4AF37]">{featuredOral.language}</strong></span>
                  <span>•</span>
                  <span>Location: <strong className="text-white">{featuredOral.location}</strong></span>
                </div>

                <div className="pt-3">
                  <Link
                    to={`/oral-history/${featuredOral.id}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D4AF37] text-[#1C1917] font-bold text-xs hover:bg-[#E5C158] transition-colors"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>{t('buttons.listen', 'Listen to Original Voice')}</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 bg-black/40 p-5 rounded-xl border border-stone-800 space-y-3 text-left">
                <div className="flex items-center justify-between text-xs text-[#D4AF37] font-mono">
                  <span>Original Transcript ({featuredOral.language})</span>
                  <span>{featuredOral.duration}</span>
                </div>
                <p className="text-xs font-serif-body text-stone-300 line-clamp-4 leading-relaxed">
                  {featuredOral.transcript}
                </p>
                <div className="pt-2 border-t border-stone-800 text-[11px] text-stone-400">
                  Preserved by: {featuredOral.contributor}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 6. AI Heritage Guide Call to Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-[#FAF7F2] border-2 border-[#7A1C28] rounded-2xl p-6 sm:p-10 text-center space-y-4 shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-[#7A1C28] text-[#D4AF37] flex items-center justify-center mx-auto shadow-sm">
            <Sparkles className="w-6 h-6" />
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#1C1917]">
            {t('nav.aiGuide', 'Ask the AI Heritage Guide')}
          </h2>
          <p className="font-serif-body text-xs sm:text-sm text-[#57534E] max-w-xl mx-auto leading-relaxed">
            {t('messages.askPrompt', 'Ask questions in English or Hindi about architecture, lost crafts, and cultural significance with transparent source grounding.')}
          </p>
          <div className="pt-2">
            <Link
              to="/ai-guide"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#7A1C28] text-white font-bold text-xs sm:text-sm shadow hover:bg-[#5A121D] transition-colors"
            >
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              <span>{t('buttons.askAiGuide', 'Launch AI Heritage Guide')} ({languageInfo.nativeName})</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
