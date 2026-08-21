import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { HERITAGE_DATABASE } from '../data/heritageDatabase';
import { getHeritageMedia } from '../data/heritageMedia';
import { getRegionTheme } from '../utils/themeUtils';
import { HeritageImage } from '../components/common/HeritageImage';
import { HeritageMediaGallery } from '../components/common/HeritageMediaGallery';
import { HeritageNarrator } from '../components/common/HeritageNarrator';
import { ProvenanceBadge } from '../components/common/ProvenanceBadge';
import {
  useLanguage,
  getLocalizedHeritage,
  getLocalizedCategory,
  getLocalizedState,
  getLanguageInfo
} from '../i18n';
import {
  MapPin,
  Calendar,
  Globe,
  Sparkles,
  BookOpen,
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
  Share2,
  Bookmark,
  Building2,
  Landmark,
  Compass,
} from 'lucide-react';

interface HeritageDetailPageProps {
  currentLanguage?: string;
}

export const HeritageDetailPage: React.FC<HeritageDetailPageProps> = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { language, t, languageInfo } = useLanguage();
  const [activeReconstructionTab, setActiveReconstructionTab] = useState<'current' | 'reconstruction'>('current');
  const [copied, setCopied] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const record = HERITAGE_DATABASE.find(r => r.id === id) || HERITAGE_DATABASE[0];
  const localizedData = getLocalizedHeritage(record.id, language);
  const mediaArchive = getHeritageMedia(record.id);
  const regionTheme = getRegionTheme(record.state, record.region);
  const relatedRecords = HERITAGE_DATABASE.filter(r => record.relatedHeritageIds.includes(r.id));

  const displayTitle = localizedData.title || (language === 'hi' ? record.titleHindi : record.title);
  const displaySummary = localizedData.summary || (language === 'hi' ? record.summaryHindi : record.summary);
  const displayContent = localizedData.content || (language === 'hi' ? record.contentHindi : record.content);
  const displaySignificance = localizedData.historicalSignificance || record.historicalSignificance;
  const displayCultural = localizedData.culturalSignificance || record.culturalSignificance;

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Regional Dynamic Ambient Hero Banner */}
      <div className={`w-full bg-gradient-to-b ${regionTheme.bannerBg} border-b ${regionTheme.borderColor} transition-colors duration-500`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-4">
          {/* Top Breadcrumb & Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-[#D4C5B0]/50">
            <Link
              to="/search"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7A1C28] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{t('buttons.backToArchive', 'Back to Heritage Archive')}</span>
            </Link>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsSaved(!isSaved)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors ${
                  isSaved
                    ? 'bg-[#7A1C28] text-white border-[#7A1C28]'
                    : 'bg-[#FFFDF9] border-[#D4C5B0] text-[#57534E] hover:bg-[#EADBCE]'
                }`}
              >
                <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                <span>{isSaved ? 'Saved in Research List' : 'Save Record'}</span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#D4C5B0] bg-[#FFFDF9] text-xs font-semibold text-[#57534E] hover:bg-[#EADBCE] transition-colors"
              >
                <Share2 className="w-3.5 h-3.5 text-[#7A1C28]" />
                <span>{copied ? 'Link Copied!' : 'Share'}</span>
              </button>

              <Link
                to={`/ai-guide?q=${encodeURIComponent(`Explain in detail the cultural and historical importance of ${record.title} in ${record.state}`)}`}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#7A1C28] text-white text-xs font-bold shadow-xs hover:bg-[#5A121D] transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>{t('buttons.askAiGuide', 'Ask AI Heritage Guide')}</span>
              </Link>
            </div>
          </div>

          {/* Regional Identity Indicator & Badges */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className={`text-[11px] font-mono font-bold px-3 py-1 rounded-full border ${regionTheme.accentBadge}`}>
              <Compass className="w-3 h-3 inline mr-1" />
              {language === 'hi' ? regionTheme.regionNameHindi : regionTheme.regionName}
            </span>

            <span className="text-xs font-bold uppercase tracking-wider bg-[#7A1C28]/10 text-[#7A1C28] px-3 py-1 rounded-full border border-[#7A1C28]/20">
              {getLocalizedCategory(record.category, language)}
            </span>

            <span className="text-xs text-[#57534E] flex items-center gap-1 bg-[#FAF7F2] border border-[#D4C5B0] px-3 py-1 rounded-full">
              <MapPin className="w-3.5 h-3.5 text-[#7A1C28]" />
              {record.district}, {getLocalizedState(record.state, language)}
            </span>

            <span className="text-xs text-[#57534E] flex items-center gap-1 bg-[#FAF7F2] border border-[#D4C5B0] px-3 py-1 rounded-full">
              <Calendar className="w-3.5 h-3.5 text-[#7A1C28]" />
              {record.period}
            </span>

            <span className="text-xs font-mono font-bold text-[#7A1C28] bg-[#D4AF37]/20 border border-[#D4AF37]/30 px-3 py-1 rounded-full">
              {languageInfo.nativeName} ({languageInfo.englishName})
            </span>

            {localizedData.isFallback && language !== 'en' && (
              <span className="text-xs text-[#8C3B1A] bg-[#FFF5EB] border border-[#EADBCE] px-3 py-1 rounded-full font-sans font-medium">
                {t('labels.contentInEnglish', 'Content available in English')}
              </span>
            )}
          </div>

          {/* Titles & Provenance Line */}
          <div className="text-left space-y-1">
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1C1917] tracking-tight">
              {displayTitle}
            </h1>
            {language !== 'en' && displayTitle !== record.title && (
              <p className="font-serif-body text-base text-[#7A1C28] font-medium">
                {record.title}
              </p>
            )}
            {language === 'en' && record.titleHindi && (
              <p className="font-serif-body text-base text-[#7A1C28] font-medium">
                {record.titleHindi}
              </p>
            )}
          </div>

          <div className="pt-2">
            <ProvenanceBadge
              status={record.verificationStatus}
              provenance={record.provenance}
              showDetails
              size="md"
            />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Multilingual Voice Narrator Feature */}
        <HeritageNarrator
          title={record.title}
          titleHindi={record.titleHindi}
          textEn={mediaArchive.audioNarrativeEn.script || record.summary}
          textHi={mediaArchive.audioNarrativeHi.script || record.summaryHindi}
          localizedText={displaySummary}
          currentLanguage={language}
        />

        {/* Media Gallery with Curated Authentic Content */}
        <HeritageMediaGallery
          id={record.id}
          images={mediaArchive.galleryImages.length > 0 ? mediaArchive.galleryImages : record.images}
          audioUrl={mediaArchive.authenticFieldAudio?.url || record.audioUrl}
          audioTitle={mediaArchive.authenticFieldAudio?.title || record.audioTitle}
          audioDuration={mediaArchive.authenticFieldAudio?.duration || record.audioDuration}
          videoUrl={mediaArchive.videoEmbed?.url || record.videoUrl}
          videoTitle={mediaArchive.videoEmbed?.title || record.videoTitle}
          title={displayTitle}
          category={record.category}
        />

        {/* Main Dossier Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Deep Historical, Cultural Context & Reconstruction */}
          <div className="lg:col-span-8 space-y-6 text-left">
            {/* Overview Card */}
            <div className="bg-[#FFFDF9] border border-[#D4C5B0] rounded-2xl p-6 sm:p-8 shadow-xs space-y-4">
              <h2 className="font-heading text-lg font-bold text-[#7A1C28] flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                <span>{t('labels.overview', 'Overview & Historical Context')}</span>
              </h2>
              <p className="font-serif-body text-sm sm:text-base text-[#292524] leading-relaxed">
                {displayContent}
              </p>
            </div>

            {/* Why It Matters: Historical Significance */}
            <div className="bg-[#FFFDF9] border border-[#D4C5B0] rounded-2xl p-6 sm:p-8 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-heading text-lg font-bold text-[#7A1C28] flex items-center gap-2">
                  <Landmark className="w-4 h-4" />
                  <span>{t('labels.whyItMatters', 'Historical & Archaeological Significance')}</span>
                </h2>
                <span className="text-[11px] font-mono font-bold text-[#8C3B1A] bg-[#8C3B1A]/10 px-2.5 py-0.5 rounded-full">
                  Why It Matters
                </span>
              </div>
              <p className="font-serif-body text-sm sm:text-base text-[#292524] leading-relaxed">
                {displaySignificance}
              </p>
            </div>

            {/* Cultural Significance & Living Traditions */}
            <div className="bg-[#FFFDF9] border border-[#D4C5B0] rounded-2xl p-6 sm:p-8 shadow-xs space-y-4">
              <h2 className="font-heading text-lg font-bold text-[#7A1C28] flex items-center gap-2">
                <Globe className="w-4 h-4" />
                <span>{t('labels.culturalTraditions', 'Cultural Traditions & Living Communities')}</span>
              </h2>
              <p className="font-serif-body text-sm sm:text-base text-[#292524] leading-relaxed">
                {displayCultural}
              </p>
            </div>

            {/* Architectural Reconstruction Section */}
            <div className="bg-[#FAF7F2] border-2 border-[#7A1C28]/40 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#7A1C28] text-[#D4AF37] flex items-center justify-center font-bold shadow-xs">
                    <Landmark className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-bold text-[#1C1917]">
                      Architectural Analysis & Historical Perspective
                    </h3>
                    <span className="text-[11px] font-mono text-[#57534E]">
                      Spatial survey and archival document alignment
                    </span>
                  </div>
                </div>

                <div className="flex items-center bg-[#EADBCE] p-1 rounded-xl text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setActiveReconstructionTab('current')}
                    className={`px-3 py-1.5 rounded-lg transition-all ${
                      activeReconstructionTab === 'current'
                        ? 'bg-[#7A1C28] text-white shadow-2xs'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    Present Day
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveReconstructionTab('reconstruction')}
                    className={`px-3 py-1.5 rounded-lg transition-all ${
                      activeReconstructionTab === 'reconstruction'
                        ? 'bg-[#7A1C28] text-white shadow-2xs'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    Architectural Detail
                  </button>
                </div>
              </div>

              <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-black shadow-inner">
                <HeritageImage
                  id={record.id}
                  src={
                    activeReconstructionTab === 'current'
                      ? (mediaArchive.galleryImages[0]?.url || record.images[0]?.url)
                      : (mediaArchive.galleryImages[1]?.url || record.images[1]?.url || record.images[0]?.url)
                  }
                  alt="Architectural comparison view"
                  category={record.category}
                  aspectRatioClass="aspect-[16/9]"
                  showCredit={false}
                />
                <div className="absolute bottom-3 inset-x-3 bg-black/80 backdrop-blur-xs p-3.5 rounded-xl text-xs text-[#FAF7F2] border border-white/10 z-10 pointer-events-none">
                  <span className="font-bold text-[#D4AF37] block">
                    {activeReconstructionTab === 'current' ? 'Preserved State' : 'Detailed Structural Composition'}
                  </span>
                  <span className="text-[11px] text-stone-200 mt-0.5 block">
                    {activeReconstructionTab === 'current'
                      ? `Modern documented structure recorded under ${record.provenance}.`
                      : `Architectural analysis cross-referenced with Archaeological Survey of India (ASI) records.`}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Specifications & Sources */}
          <div className="lg:col-span-4 space-y-6 text-left">
            {/* Metadata Card */}
            <div className="bg-[#FFFDF9] border border-[#D4C5B0] rounded-2xl p-6 shadow-xs space-y-4">
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#7A1C28] flex items-center gap-2">
                <Building2 className="w-4 h-4" />
                <span>{t('labels.specifications', 'Heritage Specifications')}</span>
              </h3>
              <dl className="space-y-3 text-xs divide-y divide-[#D4C5B0]/40">
                <div className="pt-2 flex justify-between">
                  <dt className="text-[#57534E]">{t('labels.heritageType', 'Heritage Type')}:</dt>
                  <dd className="font-bold text-[#1C1917]">{getLocalizedCategory(record.category, language)}</dd>
                </div>
                <div className="pt-2 flex justify-between">
                  <dt className="text-[#57534E]">{t('labels.stateTerritory', 'State / Territory')}:</dt>
                  <dd className="font-bold text-[#1C1917]">{getLocalizedState(record.state, language)}</dd>
                </div>
                <div className="pt-2 flex justify-between">
                  <dt className="text-[#57534E]">{t('labels.district', 'District / Circle')}:</dt>
                  <dd className="font-bold text-[#1C1917]">{record.district}</dd>
                </div>
                <div className="pt-2 flex justify-between">
                  <dt className="text-[#57534E]">{t('labels.period', 'Historical Period')}:</dt>
                  <dd className="font-bold text-[#1C1917]">{record.period}</dd>
                </div>
                <div className="pt-2 flex justify-between">
                  <dt className="text-[#57534E]">{t('labels.primaryLanguage', 'Primary Language/Dialect')}:</dt>
                  <dd className="font-bold text-[#1C1917]">{record.language}</dd>
                </div>
                <div className="pt-2 flex justify-between">
                  <dt className="text-[#57534E]">{t('labels.coordinates', 'Coordinates')}:</dt>
                  <dd className="font-mono text-stone-700">
                    {record.coordinates ? `${record.coordinates.lat.toFixed(4)}° N, ${record.coordinates.lng.toFixed(4)}° E` : 'Geotagged'}
                  </dd>
                </div>
              </dl>

              <div className="pt-2">
                <Link
                  to="/explore"
                  className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#FAF7F2] hover:bg-[#EADBCE] border border-[#D4C5B0] text-xs font-bold text-[#7A1C28] rounded-xl transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{t('buttons.viewOnMap', 'Locate on Interactive Map')}</span>
                </Link>
              </div>
            </div>

            {/* Sources & Provenance Table */}
            <div className="bg-[#FFFDF9] border border-[#D4C5B0] rounded-2xl p-6 shadow-xs space-y-3">
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#7A1C28] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>{t('labels.sourcesAndProvenance', 'Sources & Archival References')}</span>
              </h3>
              <div className="space-y-2 text-xs">
                {record.sources.map((src, i) => (
                  <div key={i} className="p-2.5 bg-[#FAF7F2] rounded-xl border border-[#D4C5B0]/70">
                    <span className="font-semibold text-[#1C1917] block">{src.title}</span>
                    <span className="text-[11px] text-[#57534E] block">{src.institution}</span>
                    {src.archiveReference && (
                      <span className="text-[10px] font-mono text-[#8C827A] block mt-0.5">
                        Ref: {src.archiveReference}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related Heritage Records */}
        {relatedRecords.length > 0 && (
          <div className="pt-8 border-t border-[#D4C5B0] space-y-4 text-left">
            <h3 className="font-heading text-xl font-bold text-[#1C1917]">
              {t('labels.relatedHeritage', 'Related Heritage to Explore')}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedRecords.map(rel => {
                const relLoc = getLocalizedHeritage(rel.id, language);
                const relTitle = relLoc.title;
                const relSummary = relLoc.summary;
                const relState = relLoc.state;

                return (
                  <Link
                    key={rel.id}
                    to={`/heritage/${rel.id}`}
                    className="group bg-[#FFFDF9] border border-[#D4C5B0] rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
                  >
                    <div className="h-40 w-full overflow-hidden relative">
                      <HeritageImage
                        id={rel.id}
                        src={rel.images[0]?.url}
                        alt={relTitle}
                        category={rel.category}
                        state={rel.state}
                        aspectRatioClass="h-40"
                      />
                      <span className="absolute top-2 left-2 text-[10px] font-mono bg-black/70 text-white px-2 py-0.5 rounded">
                        {relState}
                      </span>
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-heading text-sm font-bold text-[#1C1917] group-hover:text-[#7A1C28] transition-colors">
                          {relTitle}
                        </h4>
                        <p className="text-xs text-[#57534E] font-serif-body mt-1 line-clamp-2">
                          {relSummary}
                        </p>
                      </div>
                      <span className="text-xs text-[#7A1C28] font-bold mt-3 inline-flex items-center gap-1">
                        {t('buttons.viewDetails', 'View Full Archive')} →
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
