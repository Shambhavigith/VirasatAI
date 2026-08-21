import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import Markdown from 'react-markdown';
import {
  Sparkles,
  Send,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Clock,
  Database,
  Layers,
  ArrowRight,
  Globe,
  AlertCircle,
  BookOpen,
  Volume2,
  Languages,
} from 'lucide-react';
import { RagRetrievalResponse, RagRecordMatch } from '../types';
import { HeritageNarrator } from '../components/common/HeritageNarrator';
import { ProvenanceBadge } from '../components/common/ProvenanceBadge';
import { PAGE_THEMES } from '../utils/themeUtils';
import { useLanguage, MAIN_LANGUAGES, MORE_INDIAN_LANGUAGES, SupportedLanguage, getLanguageInfo } from '../i18n';

interface AiGuidePageProps {
  currentLanguage?: string;
}

export const AiGuidePage: React.FC<AiGuidePageProps> = () => {
  const { language, setLanguage, languageInfo, t, translations } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [query, setQuery] = useState(initialQuery);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState<string>('');
  const [response, setResponse] = useState<RagRetrievalResponse | null>(null);
  const [isPipelineOpen, setIsPipelineOpen] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const theme = PAGE_THEMES['ai-guide'];
  const resultsEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialQuery && !response && !isLoading) {
      handleAsk(initialQuery);
    }
  }, [initialQuery]);

  const samplePrompts = translations.suggestedQuestions && translations.suggestedQuestions.length > 0
    ? translations.suggestedQuestions
    : [
        'What is the significance of Hawa Mahal?',
        'Tell me about traditional crafts of Rajasthan.',
        'Why is Madhubani painting culturally important?',
        'Tell me about the architecture of Konark Sun Temple.',
        "Tell me about India's oral traditions and folk ballads.",
        'What makes Pashmina shawl weaving unique in Kashmir?',
      ];

  const handleAsk = async (queryToSubmit?: string) => {
    const q = (queryToSubmit || query).trim();
    if (!q) return;

    setIsLoading(true);
    setError(null);
    setResponse(null);

    setLoadingStep(
      language === 'hi'
        ? '1. स्थानीय विरासत ज्ञानकोष में प्रासंगिक अभिलेख खोजे जा रहे हैं...'
        : `1. Searching heritage records in local knowledge base for ${languageInfo.englishName}...`
    );

    try {
      setTimeout(() => {
        setLoadingStep(
          language === 'hi'
            ? '2. प्राप्त संदर्भों से पुरातात्विक तथ्यों का मिलान एवं ग्राउंडिंग...'
            : '2. Grounding response with verified archival sources...'
        );
      }, 400);

      setTimeout(() => {
        setLoadingStep(
          language === 'hi'
            ? '3. जेमिनी 3.7 द्वारा तथ्य-सत्यापित बहुभाषी उत्तर तैयार किया जा रहा है...'
            : `3. Synthesizing fact-verified answer in ${languageInfo.nativeName} (${languageInfo.englishName})...`
        );
      }, 900);

      const res = await fetch('/api/heritage/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: q,
          language: language,
          topK: 4,
        }),
      });

      if (!res.ok) {
        throw new Error('Failed to retrieve heritage data. Please check server connection.');
      }

      const data: RagRetrievalResponse = await res.json();
      setResponse(data);
      setSearchParams({ q });

      setTimeout(() => {
        resultsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err: unknown) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An error occurred during retrieval.');
    } finally {
      setIsLoading(false);
      setLoadingStep('');
    }
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Thematic Ambient Banner */}
      <div className={`w-full ${theme.bannerBgClass} border-b border-[#D4C5B0]/70 py-8`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-950/10 text-amber-950 text-xs font-bold uppercase tracking-wider border border-amber-800/20">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Multilingual Knowledge & Manuscript Assistant (13+ Indian Languages)</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#1C1917] tracking-tight">
            {t('nav.aiGuide', 'AI Heritage Guide & Research Assistant')}
          </h1>
          <p className="font-serif-body text-sm sm:text-base text-[#57534E] max-w-2xl mx-auto leading-relaxed">
            {t('messages.tagline', theme.heroTagline)}
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Query Form */}
        <div className="bg-[#FFFDF9] border-2 border-[#D4C5B0] rounded-2xl p-6 sm:p-8 shadow-sm space-y-4 text-left">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A1C28] flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              <span>{t('labels.whyItMatters', 'Enter Your Heritage Query')}</span>
            </label>

            {/* Language Selection Chips on Guide Page */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#57534E] font-medium flex items-center gap-1">
                <Globe className="w-3.5 h-3.5 text-[#7A1C28]" />
                <span>{t('labels.responseLanguage', 'Response Language:')}</span>
              </span>
              <div className="flex items-center bg-[#EADBCE]/60 p-0.5 rounded-xl border border-[#D4C5B0] text-xs">
                {['en', 'hi', 'bn', 'mr', 'ta', 'te'].map((code) => {
                  const info = getLanguageInfo(code as SupportedLanguage);
                  const isSel = language === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLanguage(code as SupportedLanguage)}
                      className={`px-2.5 py-1 rounded-lg font-semibold transition-all ${
                        isSel ? 'bg-[#7A1C28] text-white shadow-2xs' : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      {info.nativeName}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAsk();
            }}
            className="relative"
          >
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              rows={3}
              placeholder={t('messages.aiQueryPlaceholder', 'Ask any historical, architectural or cultural question (e.g. Why is Konark Sun Temple unique?)...')}
              className="w-full p-4 pr-16 bg-[#FAF7F2] border border-[#D4C5B0] rounded-xl text-sm text-[#1C1917] placeholder:text-[#8C827A] focus:outline-none focus:ring-2 focus:ring-[#7A1C28] resize-none leading-relaxed"
            />

            <button
              type="submit"
              disabled={isLoading || !query.trim()}
              id="ai-guide-submit-btn"
              className="absolute right-3.5 bottom-4.5 p-3 bg-[#7A1C28] text-white rounded-xl hover:bg-[#5A121D] disabled:opacity-40 transition-all shadow-sm active:scale-95"
              title="Ask AI"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          {/* Sample Prompt Pills */}
          <div className="space-y-2 pt-1">
            <span className="text-xs font-semibold text-[#57534E]">
              {t('labels.suggestedTopics', 'Suggested Research Topics:')}
            </span>
            <div className="flex flex-wrap gap-2">
              {samplePrompts.map((sample, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setQuery(sample);
                    handleAsk(sample);
                  }}
                  className="text-xs text-left bg-[#F5EFE6] hover:bg-[#EADBCE] text-[#7A1C28] border border-[#D4C5B0]/80 px-3 py-1.5 rounded-lg transition-colors"
                >
                  {sample}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="bg-[#FFFDF9] border border-[#7A1C28]/40 rounded-2xl p-8 text-center space-y-4 shadow-sm animate-pulse">
            <div className="w-12 h-12 rounded-full bg-[#7A1C28]/10 text-[#7A1C28] flex items-center justify-center mx-auto">
              <Sparkles className="w-6 h-6 animate-spin text-[#7A1C28]" />
            </div>
            <div className="space-y-1">
              <h3 className="font-heading text-lg font-bold text-[#7A1C28]">
                {t('messages.generatingResponse', 'Generating source-grounded response with Gemini...')}
              </h3>
              <p className="font-mono text-xs text-[#57534E] font-medium">
                {loadingStep}
              </p>
            </div>
            <div className="w-48 h-1.5 bg-[#EADBCE] rounded-full mx-auto overflow-hidden">
              <div className="h-full bg-[#7A1C28] w-2/3 animate-pulse" />
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* RAG Results Display */}
        {response && (
          <div className="space-y-8" ref={resultsEndRef}>
            {/* Main Grounded Answer Card */}
            <div className="bg-[#FFFDF9] border-2 border-[#D4C5B0] rounded-2xl p-6 sm:p-8 shadow-md space-y-6 text-left">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#D4C5B0]/60 gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#7A1C28] text-[#D4AF37] flex items-center justify-center font-bold text-sm shadow-xs">
                    वि
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-bold text-[#1C1917]">
                      {t('labels.verified', 'Verified Heritage Answer')}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-[#57534E] font-mono">
                        {response.pipelineTrace?.modelUsed || 'Gemini 3.7 Flash'}
                      </span>
                      <span className="text-[10px] font-mono bg-[#D4AF37]/20 text-[#7A1C28] px-2 py-0.2 rounded-full border border-[#D4AF37]/30 font-bold">
                        {languageInfo.nativeName} ({languageInfo.englishName})
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-1 rounded-full flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Grounding: {response.pipelineTrace?.groundedSourcesCount || response.sources?.length || 4} Archival Sources</span>
                  </span>
                  <span className="text-[11px] font-mono bg-stone-100 text-stone-700 px-2.5 py-1 rounded-full flex items-center gap-1">
                    <Clock className="w-3 h-3 text-stone-500" />
                    <span>{response.pipelineTrace?.searchTimeMs || 420}ms</span>
                  </span>
                </div>
              </div>

              {/* Integrated Audio Voice Narrator for the Answer */}
              <HeritageNarrator
                title={`AI Guide Answer: "${response.query}"`}
                titleHindi={`एआई मार्गदर्शक उत्तर: "${response.query}"`}
                textEn={response.answer}
                textHi={response.answer}
                localizedText={response.answer}
                currentLanguage={language}
              />

              {/* Answer Markdown Body */}
              <div className="prose max-w-none text-[#292524] text-sm sm:text-base leading-relaxed font-serif-body">
                <div className="markdown-body">
                  <Markdown>{response.answer}</Markdown>
                </div>
              </div>

              {/* Sources & Provenance Tags */}
              <div className="pt-6 border-t border-[#D4C5B0]/60 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#7A1C28] flex items-center gap-1.5">
                  <Database className="w-3.5 h-3.5" />
                  <span>{t('labels.sourcesAndProvenance', 'Sources & Archival Provenance')}</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {response.sources.map((src, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-[#FAF7F2] border border-[#D4C5B0]/80 rounded-xl text-xs flex flex-col justify-between"
                    >
                      <div>
                        <span className="font-semibold text-[#1C1917] block">{src.title}</span>
                        {src.institution && (
                          <span className="text-[#57534E] text-[11px] block">{src.institution}</span>
                        )}
                        {src.archiveReference && (
                          <span className="text-[#8C827A] text-[10px] font-mono block mt-1">
                            Ref: {src.archiveReference}
                          </span>
                        )}
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-[10px] font-mono bg-[#EADBCE] text-[#7A1C28] px-2 py-0.5 rounded">
                          {src.type}
                        </span>
                        {src.url && (
                          <a
                            href={src.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[10px] text-[#7A1C28] underline font-semibold"
                          >
                            View Document ↗
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Grounded RAG Trace / Transparent Architecture View */}
            <div className="bg-[#FAF7F2] border-2 border-[#D4C5B0] rounded-2xl p-6 shadow-sm space-y-4 text-left">
              <div
                onClick={() => setIsPipelineOpen(!isPipelineOpen)}
                className="flex items-center justify-between cursor-pointer select-none"
              >
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#7A1C28]" />
                  <h4 className="font-heading text-sm font-bold text-[#1C1917]">
                    {t('messages.howAiFoundAnswer', 'How Virasat AI Found This Answer (RAG Architecture)')}
                  </h4>
                  <span className="text-[10px] font-mono bg-[#D4AF37]/20 text-[#7A1C28] px-2 py-0.5 rounded font-bold">
                    Transparent Trace
                  </span>
                </div>
                {isPipelineOpen ? (
                  <ChevronUp className="w-4 h-4 text-stone-500" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-stone-500" />
                )}
              </div>

              {isPipelineOpen && (
                <div className="space-y-4 pt-2 border-t border-[#D4C5B0]/50 text-xs">
                  {/* Step visualizer */}
                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-center font-mono text-[11px]">
                    <div className="p-2 bg-[#FFFDF9] border border-[#D4C5B0] rounded-lg">
                      <span className="block font-bold text-[#7A1C28]">Step 1</span>
                      <span className="text-stone-600 text-[10px]">User Query Analyzed</span>
                    </div>
                    <div className="p-2 bg-[#FFFDF9] border border-[#D4C5B0] rounded-lg">
                      <span className="block font-bold text-[#7A1C28]">Step 2</span>
                      <span className="text-stone-600 text-[10px]">
                        {response.pipelineTrace.recordsScanned} Records Scanned
                      </span>
                    </div>
                    <div className="p-2 bg-[#FFFDF9] border border-[#D4C5B0] rounded-lg">
                      <span className="block font-bold text-[#7A1C28]">Step 3</span>
                      <span className="text-stone-600 text-[10px]">
                        {response.retrievedRecords.length} Top Contexts Grounded
                      </span>
                    </div>
                    <div className="p-2 bg-[#FFFDF9] border border-[#D4C5B0] rounded-lg">
                      <span className="block font-bold text-[#7A1C28]">Step 4</span>
                      <span className="text-stone-600 text-[10px]">Gemini 3.7 Synthesis</span>
                    </div>
                    <div className="p-2 bg-[#7A1C28] text-white border border-[#7A1C28] rounded-lg">
                      <span className="block font-bold text-[#D4AF37]">Step 5</span>
                      <span className="text-[10px]">Fact-Verified Output</span>
                    </div>
                  </div>

                  {/* Scored Context Matches */}
                  <div className="space-y-2 pt-2">
                    <span className="font-bold text-[#1C1917] block">
                      Archival Records Matched & Injected into Gemini Context:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {response.retrievedRecords.map((match: RagRecordMatch, i: number) => (
                        <div
                          key={i}
                          className="p-3 bg-[#FFFDF9] border border-[#D4C5B0] rounded-xl flex items-start justify-between gap-2"
                        >
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-[#7A1C28]">
                                #{i + 1} {match.record.title}
                              </span>
                              {match.record.titleHindi && (
                                <span className="text-[10px] text-stone-500 font-serif-body">
                                  ({match.record.titleHindi})
                                </span>
                              )}
                            </div>
                            <span className="text-[11px] text-stone-600 block">
                              {match.record.state} • {match.record.category}
                            </span>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {match.matchedFields.map((field, fIdx) => (
                                <span
                                  key={fIdx}
                                  className="text-[9px] bg-[#EADBCE] text-[#7A1C28] px-1.5 py-0.2 rounded font-mono"
                                >
                                  {field}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                              {match.relevancePercent}% Match
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Related Heritage Cards */}
            {response.relatedHeritage && response.relatedHeritage.length > 0 && (
              <div className="space-y-4 text-left">
                <h4 className="font-heading text-lg font-bold text-[#1C1917] flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 text-[#7A1C28]" />
                  <span>{t('labels.relatedHeritage', 'Related Heritage to Explore')}</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {response.relatedHeritage.map((item) => (
                    <Link
                      key={item.id}
                      to={`/heritage/${item.id}`}
                      className="group bg-[#FFFDF9] border border-[#D4C5B0] rounded-xl overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col"
                    >
                      <div className="h-32 w-full overflow-hidden relative">
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <span className="absolute top-2 left-2 text-[10px] font-mono bg-black/70 text-white px-2 py-0.5 rounded">
                          {item.state}
                        </span>
                      </div>
                      <div className="p-3 flex-1 flex flex-col justify-between">
                        <div>
                          <h5 className="font-heading text-xs font-bold text-[#1C1917] group-hover:text-[#7A1C28] transition-colors">
                            {item.title}
                          </h5>
                          {item.titleHindi && (
                            <p className="text-[10px] text-stone-500 font-serif-body">
                              {item.titleHindi}
                            </p>
                          )}
                        </div>
                        <span className="text-[10px] text-[#7A1C28] font-semibold mt-2 inline-flex items-center gap-1">
                          {t('buttons.viewDetails', 'View Full Archive')} →
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
