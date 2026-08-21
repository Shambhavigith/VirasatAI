import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ORAL_HISTORIES_DATABASE } from '../data/oralHistoriesDatabase';
import { AudioWaveformPlayer } from '../components/common/AudioWaveformPlayer';
import { HeritageNarrator } from '../components/common/HeritageNarrator';
import { HeritageImage } from '../components/common/HeritageImage';
import { ProvenanceBadge } from '../components/common/ProvenanceBadge';
import { useLanguage, getLocalizedState } from '../i18n';
import {
  ArrowLeft,
  Mic,
  User,
  MapPin,
  Calendar,
  Globe,
  Sparkles,
  BookOpen,
  ShieldCheck,
  Share2,
  Bookmark,
  Volume2,
  FileText
} from 'lucide-react';

interface OralHistoryDetailPageProps {
  currentLanguage?: string;
}

export const OralHistoryDetailPage: React.FC<OralHistoryDetailPageProps> = () => {
  const { id } = useParams<{ id: string }>();
  const { language, t, languageInfo } = useLanguage();
  const [activeTab, setActiveTab] = useState<'original' | 'hindi' | 'english'>('original');
  const [copied, setCopied] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const oralRecord = ORAL_HISTORIES_DATABASE.find(o => o.id === id) || ORAL_HISTORIES_DATABASE[0];

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Dynamic Oral History Top Banner */}
      <div className="w-full bg-gradient-to-b from-orange-950/15 via-[#FAF7F2] to-[#FAF7F2] border-b border-orange-900/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-4">
          {/* Top Bar */}
          <div className="flex items-center justify-between pb-2 border-b border-[#D4C5B0]/50">
            <Link
              to="/oral-history"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8C3B1A] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{language === 'hi' ? 'मौखिक अभिलेखागार पर वापस' : 'Back to Oral History Archive'}</span>
            </Link>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsSaved(!isSaved)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors ${
                  isSaved
                    ? 'bg-[#8C3B1A] text-white border-[#8C3B1A]'
                    : 'bg-[#FFFDF9] border-[#D4C5B0] text-[#57534E] hover:bg-[#EADBCE]'
                }`}
              >
                <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                <span>{isSaved ? 'Saved' : 'Save Voice Tape'}</span>
              </button>

              <button
                onClick={handleShare}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#D4C5B0] bg-[#FFFDF9] text-xs font-semibold text-[#57534E] hover:bg-[#EADBCE] transition-colors"
              >
                <Share2 className="w-3.5 h-3.5 text-[#8C3B1A]" />
                <span>{copied ? 'Link Copied!' : 'Share'}</span>
              </button>
            </div>
          </div>

          {/* Metadata Badges */}
          <div className="flex flex-wrap items-center gap-2 text-left">
            <span className="text-[11px] font-mono font-bold bg-orange-950/10 text-orange-950 border border-orange-800/20 px-3 py-1 rounded-full flex items-center gap-1.5">
              <Mic className="w-3.5 h-3.5 text-[#8C3B1A]" />
              {oralRecord.recordingType}
            </span>

            <span className="text-xs bg-[#FAF7F2] border border-[#D4C5B0] text-[#57534E] px-3 py-1 rounded-full flex items-center gap-1">
              <Globe className="w-3.5 h-3.5 text-[#8C3B1A]" />
              {oralRecord.language} ({oralRecord.dialect})
            </span>

            <span className="text-xs bg-[#FAF7F2] border border-[#D4C5B0] text-[#57534E] px-3 py-1 rounded-full flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#8C3B1A]" />
              {oralRecord.location}, {getLocalizedState(oralRecord.state, language)}
            </span>
          </div>

          {/* Titles */}
          <div className="text-left space-y-1">
            <h1 className="font-heading text-2xl sm:text-4xl font-extrabold text-[#1C1917] tracking-tight">
              {language === 'hi' ? oralRecord.titleHindi : oralRecord.title}
            </h1>
            {language !== 'hi' && oralRecord.titleHindi && (
              <p className="font-serif-body text-base text-[#8C3B1A] font-medium">
                {oralRecord.titleHindi}
              </p>
            )}
          </div>

          <div className="pt-2 text-left flex flex-wrap items-center justify-between gap-3">
            <ProvenanceBadge status={oralRecord.verificationStatus} size="sm" showDetails />
            {oralRecord.heritageIdReference && (
              <Link
                to={`/heritage/${oralRecord.heritageIdReference}`}
                className="text-xs font-bold text-[#8C3B1A] bg-[#FFFDF9] border border-[#D4C5B0] px-3 py-1 rounded-xl hover:bg-[#EADBCE] transition-colors inline-flex items-center gap-1"
              >
                <span>View Related Monument / Craft Record</span>
                <ArrowLeft className="w-3.5 h-3.5 rotate-180" />
              </Link>
            )}
          </div>

          {/* Hero Visual for the Oral History */}
          {oralRecord.imageUrl && (
            <div className="rounded-2xl overflow-hidden border-2 border-[#D4C5B0] shadow-sm mt-4">
              <HeritageImage
                id={oralRecord.id}
                src={oralRecord.imageUrl}
                alt={oralRecord.title}
                category="Oral History"
                state={oralRecord.state}
                aspectRatioClass="aspect-[21/9]"
                showCredit={true}
                credit={oralRecord.imageCredit}
                caption={`${oralRecord.location}, ${oralRecord.state} — ${oralRecord.speakerRole}`}
              />
            </div>
          )}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section 1: Authentic Field Acoustic Recording Player */}
        <div className="space-y-2 text-left">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-base font-bold text-[#1C1917] flex items-center gap-2">
              <Mic className="w-4 h-4 text-[#8C3B1A]" />
              <span>1. Authentic Field Recording (Indigenous Acoustic Archive)</span>
            </h2>
            <span className="text-[11px] font-mono text-stone-500">
              Digitized in 96kHz / 24-bit
            </span>
          </div>

          <AudioWaveformPlayer
            audioUrl={oralRecord.audioUrl}
            title={oralRecord.title}
            speakerOrArtist={`${oralRecord.speakerName} (${oralRecord.speakerRole})`}
            duration={oralRecord.duration}
            isCommunityOriginal={true}
            provenanceLabel={oralRecord.contributor}
          />
        </div>

        {/* Section 2: AI Digital Heritage Narrator Reading Translation */}
        <div className="space-y-2 text-left">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-base font-bold text-[#1C1917] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              <span>2. AI Digital Voice Narrator (Multilingual Translation Reading)</span>
            </h2>
            <span className="text-[11px] font-mono text-stone-500">
              Text-to-Speech Engine
            </span>
          </div>

          <HeritageNarrator
            title={`Translation Narration: ${oralRecord.title}`}
            titleHindi={`अनुवाद वाचन: ${oralRecord.titleHindi}`}
            textEn={oralRecord.translationEn || oralRecord.summary}
            textHi={oralRecord.transcriptHindi || oralRecord.summary}
            currentLanguage={language}
          />
        </div>

        {/* Speaker Dossier Card */}
        <div className="bg-[#FFFDF9] border border-[#D4C5B0] rounded-2xl p-6 shadow-xs text-left grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="space-y-1">
            <span className="text-[#57534E] font-medium flex items-center gap-1">
              <User className="w-3.5 h-3.5 text-[#8C3B1A]" />
              Speaker / Tradition Bearer:
            </span>
            <p className="font-bold text-[#1C1917] text-sm">{oralRecord.speakerName} ({oralRecord.speakerAge} years)</p>
            <p className="text-[#8C3B1A] font-serif-body">{oralRecord.speakerRole}</p>
          </div>
          <div className="space-y-1">
            <span className="text-[#57534E] font-medium flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#8C3B1A]" />
              Preservation Provenance:
            </span>
            <p className="font-bold text-[#1C1917]">{oralRecord.contributor}</p>
            <p className="text-stone-500 font-mono text-[11px]">Recorded: {oralRecord.recordedDate} • Archived: {oralRecord.preservationDate}</p>
          </div>
        </div>

        {/* Dual Language Transcript & Translation Tabs */}
        <div className="bg-[#FFFDF9] border border-[#D4C5B0] rounded-2xl p-6 sm:p-8 shadow-sm space-y-6 text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#D4C5B0]/60 pb-3 gap-3">
            <h3 className="font-heading text-base font-bold text-[#1C1917] flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#8C3B1A]" />
              <span>{language === 'hi' ? 'मौखिक आख्यान प्रतिलेख एवं अनुवाद' : 'Oral Narrative Transcript & Translation'}</span>
            </h3>
            <div className="flex items-center bg-[#EADBCE]/70 p-1 rounded-xl text-xs font-semibold">
              <button
                onClick={() => setActiveTab('original')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  activeTab === 'original' ? 'bg-[#8C3B1A] text-white shadow-2xs' : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                Original ({oralRecord.language})
              </button>
              <button
                onClick={() => setActiveTab('hindi')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  activeTab === 'hindi' ? 'bg-[#8C3B1A] text-white shadow-2xs' : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                हिन्दी अनुवाद
              </button>
              <button
                onClick={() => setActiveTab('english')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  activeTab === 'english' ? 'bg-[#8C3B1A] text-white shadow-2xs' : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                English
              </button>
            </div>
          </div>

          {/* Transcript Content Box */}
          <div className="p-6 bg-[#FAF7F2] border border-[#D4C5B0]/70 rounded-2xl">
            {activeTab === 'original' && (
              <div className="space-y-3">
                <span className="text-[11px] font-mono text-[#8C3B1A] uppercase tracking-wider font-bold block">
                  Original Native Dialect Script
                </span>
                <p className="font-serif-body text-base text-[#1C1917] leading-relaxed whitespace-pre-line">
                  {oralRecord.transcript}
                </p>
              </div>
            )}

            {activeTab === 'hindi' && (
              <div className="space-y-3">
                <span className="text-[11px] font-mono text-[#8C3B1A] uppercase tracking-wider font-bold block">
                  मानक हिन्दी रूपांतरण
                </span>
                <p className="font-serif-body text-base text-[#1C1917] leading-relaxed whitespace-pre-line">
                  {oralRecord.transcriptHindi || oralRecord.summary}
                </p>
              </div>
            )}

            {activeTab === 'english' && (
              <div className="space-y-3">
                <span className="text-[11px] font-mono text-[#8C3B1A] uppercase tracking-wider font-bold block">
                  Academic English Translation
                </span>
                <p className="font-serif-body text-base text-[#1C1917] leading-relaxed whitespace-pre-line">
                  {oralRecord.translationEn}
                </p>
              </div>
            )}
          </div>

          {/* Narrative Summary */}
          <div className="space-y-2 pt-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#8C3B1A]">
              Scholarly Context & Ethno-Historical Analysis
            </h4>
            <p className="font-serif-body text-xs sm:text-sm text-[#44403C] leading-relaxed">
              {oralRecord.summary}
            </p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#D4C5B0]/40">
            {oralRecord.tags.map((t, i) => (
              <span key={i} className="text-[10px] font-mono bg-[#EADBCE]/50 text-[#5A121D] px-2.5 py-1 rounded-md">
                #{t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
