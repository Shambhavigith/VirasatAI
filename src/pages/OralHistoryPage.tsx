import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mic, Play, Pause, Volume2, Globe, ShieldCheck, ArrowRight, Music, User, MapPin, Sparkles, Filter } from 'lucide-react';
import { ORAL_HISTORIES_DATABASE } from '../data/oralHistoriesDatabase';
import { AudioWaveformPlayer } from '../components/common/AudioWaveformPlayer';
import { HeritageImage } from '../components/common/HeritageImage';
import { PAGE_THEMES } from '../utils/themeUtils';
import { useLanguage, getLocalizedState } from '../i18n';

interface OralHistoryPageProps {
  currentLanguage?: string;
}

export const OralHistoryPage: React.FC<OralHistoryPageProps> = () => {
  const { language, t, languageInfo } = useLanguage();
  const [selectedLanguage, setSelectedLanguage] = useState<string>('All');
  const [selectedType, setSelectedType] = useState<string>('All');

  const theme = PAGE_THEMES['oral-history'];
  const languages = ['All', 'Rajasthani', 'Awadhi', 'Maithili', 'Kannada', 'Assamese', 'Punjabi'];
  const types = ['All', 'Oral Folk Tale', 'Village Lore', 'Ritual Narrative', 'Craft Memory'];

  const filtered = ORAL_HISTORIES_DATABASE.filter(item => {
    const matchLang = selectedLanguage === 'All' || item.language.toLowerCase().includes(selectedLanguage.toLowerCase());
    const matchType = selectedType === 'All' || item.recordingType.toLowerCase() === selectedType.toLowerCase();
    return matchLang && matchType;
  });

  return (
    <div className="space-y-8 pb-16">
      {/* Thematic Ambient Banner */}
      <div className={`w-full ${theme.bannerBgClass} border-b border-orange-900/20 py-8`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-950/10 text-orange-950 text-xs font-bold uppercase tracking-wider border border-orange-800/20">
            <Mic className="w-3.5 h-3.5 text-[#8C3B1A]" />
            <span>Living Intangible Heritage Safeguarding</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#1C1917] tracking-tight">
            {language === 'hi' ? 'राष्ट्रीय मौखिक इतिहास एवं स्वर धरोहर' : 'National Oral History Archive'}
          </h1>
          <p className="font-serif-body text-sm sm:text-base text-[#57534E] max-w-3xl mx-auto leading-relaxed">
            {language === 'hi' ? theme.heroTaglineHindi : theme.heroTagline}
          </p>

          {/* Quick Notice about Authentic vs AI Voice */}
          <div className="inline-flex items-center gap-2 bg-[#FAF7F2] border border-[#D4C5B0] px-4 py-2 rounded-xl text-xs text-[#57534E] shadow-2xs">
            <ShieldCheck className="w-4 h-4 text-[#8C3B1A]" />
            <span>All recordings are digitized directly from hereditary oral tradition bearers and village elders with full consent.</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-[#FFFDF9] border border-[#D4C5B0] p-4 rounded-2xl shadow-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-[#57534E] flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-[#8C3B1A]" />
              {t('filters.language', 'Dialect / Language')}:
            </span>
            {languages.map(lang => (
              <button
                key={lang}
                onClick={() => setSelectedLanguage(lang)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  selectedLanguage === lang
                    ? 'bg-[#8C3B1A] text-white shadow-2xs'
                    : 'bg-[#F5EFE6] text-[#57534E] hover:bg-[#EADBCE]'
                }`}
              >
                {lang === 'All' ? t('filters.allCategories', 'All') : lang}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-[#57534E]">Tradition Type:</span>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-3 py-1.5 bg-[#FAF7F2] border border-[#D4C5B0] rounded-xl text-xs font-medium text-[#1C1917] outline-none"
            >
              {types.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        </div>

        {/* Oral Recordings List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map(record => (
            <div
              key={record.id}
              className="bg-[#FFFDF9] border-2 border-[#D4C5B0] rounded-2xl p-6 shadow-xs hover:border-[#8C3B1A] transition-all space-y-4 text-left flex flex-col justify-between"
            >
              <div className="space-y-3.5">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[10px] uppercase font-bold text-[#8C3B1A] bg-orange-950/10 border border-orange-800/20 px-3 py-1 rounded-full">
                    {record.recordingType} • {record.language}
                  </span>
                  <span className="text-xs font-mono font-bold text-[#8C3B1A] bg-[#FAF7F2] border border-[#D4C5B0] px-2.5 py-0.5 rounded-md">
                    {record.duration}
                  </span>
                </div>

                <div>
                  {record.imageUrl && (
                    <div className="mb-3 rounded-xl overflow-hidden border border-[#D4C5B0]/70">
                      <HeritageImage
                        id={record.id}
                        src={record.imageUrl}
                        alt={record.title}
                        category="Oral History"
                        state={record.state}
                        aspectRatioClass="aspect-[21/9]"
                        showCredit={true}
                        credit={record.imageCredit}
                        caption={`${record.location}, ${record.state}`}
                      />
                    </div>
                  )}
                  <h3 className="font-heading text-lg font-bold text-[#1C1917] tracking-tight">
                    {language === 'hi' ? record.titleHindi : record.title}
                  </h3>
                  <p className="text-xs text-[#57534E] flex items-center gap-1.5 mt-1">
                    <User className="w-3.5 h-3.5 text-[#8C3B1A]" />
                    <span>{record.speakerName} ({record.speakerAge} yrs) • {record.speakerRole}</span>
                  </p>
                  <p className="text-xs text-[#57534E] flex items-center gap-1.5 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-[#8C3B1A]" />
                    <span>{record.location}, {getLocalizedState(record.state, language)}</span>
                  </p>
                </div>

                <p className="font-serif-body text-xs text-[#44403C] leading-relaxed line-clamp-2">
                  {record.summary}
                </p>

                {/* Integrated Audio Waveform Player with Authentic Tag */}
                <div className="pt-1">
                  <AudioWaveformPlayer
                    audioUrl={record.audioUrl}
                    title={record.title}
                    speakerOrArtist={record.speakerName}
                    duration={record.duration}
                    isCommunityOriginal={true}
                    provenanceLabel={record.contributor}
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-[#D4C5B0]/60 flex items-center justify-between">
                <span className="text-[11px] font-serif-body italic text-[#57534E]">
                  Preserved by: {record.contributor}
                </span>
                <Link
                  to={`/oral-history/${record.id}`}
                  className="text-xs font-bold text-[#8C3B1A] hover:underline flex items-center gap-1"
                >
                  <span>{t('buttons.viewDetails', 'View Full Transcript & Translation')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Community Contribution Callout */}
        <div className="bg-[#FAF7F2] border-2 border-[#8C3B1A]/30 rounded-2xl p-6 sm:p-8 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#8C3B1A] text-white flex items-center justify-center mx-auto shadow-xs">
            <Mic className="w-6 h-6" />
          </div>
          <h3 className="font-heading text-xl font-bold text-[#1C1917]">
            {language === 'hi' ? 'क्या आपके पास कोई लोक गाथा या मौखिक इतिहास है?' : 'Do You Know a Village Lore or Elder Oral Memory?'}
          </h3>
          <p className="font-serif-body text-xs sm:text-sm text-[#57534E] max-w-xl mx-auto">
            {language === 'hi'
              ? 'अपने क्षेत्र के लोक गीतों, प्राचीन जल प्रणालियों या लुप्तप्राय शिल्प कहानियों को राष्ट्रीय संग्रह में दर्ज कराएं।'
              : 'Contribute voice recordings from your district to ensure indigenous languages and oral histories are digitally preserved for future generations.'}
          </p>
          <div className="pt-2">
            <Link
              to="/contribute"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#8C3B1A] text-white text-xs font-bold hover:bg-[#682B13] transition-all shadow-xs"
            >
              <span>{language === 'hi' ? 'मौखिक कहानी का योगदान करें' : 'Contribute Oral Recording'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
