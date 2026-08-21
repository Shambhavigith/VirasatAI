import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, Filter, Grid, List, ArrowRight, ShieldCheck, MapPin, Sparkles, X, Globe } from 'lucide-react';
import { HERITAGE_DATABASE } from '../data/heritageDatabase';
import { HeritageRecord } from '../types';
import { getHeritageMedia } from '../data/heritageMedia';
import { ProvenanceBadge } from '../components/common/ProvenanceBadge';
import { HeritageImage } from '../components/common/HeritageImage';
import {
  useLanguage,
  getLocalizedHeritage,
  getLocalizedCategory,
  getLocalizedState,
  getLocalizedVerification
} from '../i18n';

interface SearchPageProps {
  currentLanguage?: string;
}

export const SearchPage: React.FC<SearchPageProps> = () => {
  const { language, t, languageInfo } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('cat') || 'All');
  const [selectedState, setSelectedState] = useState(searchParams.get('state') || 'All');
  const [selectedVerification, setSelectedVerification] = useState(searchParams.get('ver') || 'All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categories = ['All', 'Monument', 'Craft', 'Folk Tradition', 'Music', 'Dance', 'Festival', 'Architecture'];
  const states = [
    'All',
    'Rajasthan',
    'Madhya Pradesh',
    'Odisha',
    'Bihar',
    'Karnataka',
    'Jammu & Kashmir',
    'Maharashtra',
    'Gujarat',
    'Kerala',
    'Uttar Pradesh',
    'Assam',
    'Nagaland',
  ];

  const filteredRecords = HERITAGE_DATABASE.filter(r => {
    const localized = getLocalizedHeritage(r.id, language);
    const locTitle = localized.title || '';
    const locSummary = localized.summary || '';

    const matchCat = selectedCategory === 'All' || r.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchState = selectedState === 'All' || r.state.toLowerCase() === selectedState.toLowerCase();
    const matchVer = selectedVerification === 'All' || r.verificationStatus === selectedVerification;
    const matchQuery =
      !query.trim() ||
      r.title.toLowerCase().includes(query.toLowerCase()) ||
      r.titleHindi.includes(query) ||
      locTitle.toLowerCase().includes(query.toLowerCase()) ||
      locSummary.toLowerCase().includes(query.toLowerCase()) ||
      r.tags.some(t => t.toLowerCase().includes(query.toLowerCase())) ||
      r.state.toLowerCase().includes(query.toLowerCase()) ||
      r.district.toLowerCase().includes(query.toLowerCase()) ||
      r.summary.toLowerCase().includes(query.toLowerCase()) ||
      r.content.toLowerCase().includes(query.toLowerCase());

    return matchCat && matchState && matchVer && matchQuery;
  });

  const clearFilters = () => {
    setQuery('');
    setSelectedCategory('All');
    setSelectedState('All');
    setSelectedVerification('All');
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 pb-16 text-left">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-mono font-bold bg-[#D4AF37]/20 text-[#7A1C28] px-2.5 py-0.5 rounded-full border border-[#D4AF37]/30">
            {languageInfo.nativeName} ({languageInfo.englishName})
          </span>
        </div>
        <h1 className="font-heading text-2xl sm:text-4xl font-extrabold text-[#1C1917]">
          {t('nav.search', "Search India's Heritage Knowledge Base")}
        </h1>
        <p className="font-serif-body text-xs sm:text-sm text-[#57534E] mt-1">
          {t('messages.tagline', 'Faceted search across monuments, handlooms, living crafts, performing arts, and oral traditions.')}
        </p>
      </div>

      {/* Search Bar & Primary Filters */}
      <div className="bg-[#FFFDF9] border-2 border-[#D4C5B0] rounded-2xl p-4 sm:p-6 shadow-xs space-y-4">
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              language === 'hi'
                ? 'कीवर्ड, स्मारक का नाम, राज्य या शिल्प खोजें (उदा: हवा महल, मधुबनी, पश्मीना)...'
                : `Search in ${languageInfo.nativeName} or English (e.g., Konark, Hawa Mahal, Madhubani, Pashmina)...`
            }
            className="w-full pl-11 pr-24 py-3 bg-[#FAF7F2] border border-[#D4C5B0] rounded-xl text-sm text-[#1C1917] placeholder:text-[#8C827A] focus:outline-none focus:ring-2 focus:ring-[#7A1C28]"
          />
          <Search className="w-5 h-5 text-[#7A1C28] absolute left-3.5 top-3.5" />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-3 top-3.5 p-1 rounded-full hover:bg-stone-200 text-stone-500"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Filter Rows */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-[#57534E] flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" />
              {t('filters.category', 'Category')}:
            </span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-1.5 bg-[#FAF7F2] border border-[#D4C5B0] rounded-lg text-xs font-medium text-[#1C1917]"
            >
              {categories.map(c => (
                <option key={c} value={c}>
                  {c === 'All' ? t('filters.allCategories', 'All Categories') : getLocalizedCategory(c, language)}
                </option>
              ))}
            </select>

            <span className="text-xs font-bold text-[#57534E] ml-2">{t('filters.state', 'State')}:</span>
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="px-3 py-1.5 bg-[#FAF7F2] border border-[#D4C5B0] rounded-lg text-xs font-medium text-[#1C1917]"
            >
              {states.map(s => (
                <option key={s} value={s}>
                  {s === 'All' ? t('filters.allStates', 'All States & UTs') : getLocalizedState(s, language)}
                </option>
              ))}
            </select>

            <span className="text-xs font-bold text-[#57534E] ml-2">{t('filters.verification', 'Verification')}:</span>
            <select
              value={selectedVerification}
              onChange={(e) => setSelectedVerification(e.target.value)}
              className="px-3 py-1.5 bg-[#FAF7F2] border border-[#D4C5B0] rounded-lg text-xs font-medium text-[#1C1917]"
            >
              <option value="All">{t('filters.allVerification', 'All Verification Levels')}</option>
              <option value="VERIFIED">{getLocalizedVerification('VERIFIED', language)}</option>
              <option value="COMMUNITY">{getLocalizedVerification('COMMUNITY', language)}</option>
              <option value="AI_RECONSTRUCTION">{getLocalizedVerification('AI_RECONSTRUCTION', language)}</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            {(query || selectedCategory !== 'All' || selectedState !== 'All' || selectedVerification !== 'All') && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-xs font-bold text-[#7A1C28] hover:underline mr-2"
              >
                {t('buttons.clearFilters', 'Clear Filters')}
              </button>
            )}

            {/* View Mode Toggle */}
            <div className="flex items-center bg-[#EADBCE]/60 p-1 rounded-xl border border-[#D4C5B0]">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-[#7A1C28] text-white shadow-2xs' : 'text-[#57534E]'}`}
                title="Grid View"
              >
                <Grid className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-lg transition-all ${viewMode === 'list' ? 'bg-[#7A1C28] text-white shadow-2xs' : 'text-[#57534E]'}`}
                title="List View"
              >
                <List className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Results Count & Status */}
      <div className="flex items-center justify-between text-xs text-[#57534E]">
        <span>
          {t('labels.showingRecords', 'Showing')} <strong className="text-[#1C1917]">{filteredRecords.length}</strong> {t('labels.recordsFound', 'heritage records')}
        </span>
        <span className="font-mono text-[11px]">
          {languageInfo.nativeName} ({languageInfo.englishName})
        </span>
      </div>

      {/* Results Grid / List */}
      {filteredRecords.length === 0 ? (
        <div className="p-12 text-center bg-[#FFFDF9] border border-[#D4C5B0] rounded-2xl space-y-3">
          <p className="font-heading text-lg text-[#1C1917] font-bold">
            {t('messages.noResults', 'No matching heritage records found')}
          </p>
          <p className="text-xs text-[#57534E] font-serif-body">
            {t('messages.tryAdjusting', 'Try adjusting your search query or removing category/state filters.')}
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="px-4 py-2 bg-[#7A1C28] text-white text-xs font-bold rounded-xl shadow-xs"
          >
            {t('buttons.resetFilters', 'Reset Filters')}
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecords.map(record => {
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

                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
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
      ) : (
        <div className="space-y-3">
          {filteredRecords.map(record => {
            const media = getHeritageMedia(record.id);
            const localized = getLocalizedHeritage(record.id, language);
            const title = localized.title;
            const summary = localized.summary;
            const displayState = localized.state;

            return (
              <Link
                key={record.id}
                to={`/heritage/${record.id}`}
                className="bg-[#FFFDF9] border border-[#D4C5B0] rounded-xl p-4 shadow-xs hover:shadow-md hover:border-[#7A1C28] transition-all flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-20 h-16 rounded-lg overflow-hidden bg-stone-900 shrink-0">
                    <HeritageImage
                      id={record.id}
                      src={media.primaryImage?.url || record.images[0]?.url}
                      alt={title}
                      category={record.category}
                      state={record.state}
                      aspectRatioClass="h-16 w-20"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-heading text-sm font-bold text-[#1C1917] group-hover:text-[#7A1C28] transition-colors">
                        {title}
                      </h3>
                      <span className="text-[10px] font-mono bg-[#EADBCE] text-[#7A1C28] px-2 py-0.2 rounded">
                        {displayState}
                      </span>
                      {localized.isFallback && language !== 'en' && (
                        <span className="text-[9px] font-mono text-stone-500 italic">
                          (En)
                        </span>
                      )}
                    </div>
                    <p className="font-serif-body text-xs text-[#57534E] line-clamp-1 mt-0.5">
                      {summary}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 shrink-0 w-full sm:w-auto justify-between sm:justify-end">
                  <ProvenanceBadge status={record.verificationStatus} size="sm" />
                  <ArrowRight className="w-4 h-4 text-[#7A1C28] group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
};
