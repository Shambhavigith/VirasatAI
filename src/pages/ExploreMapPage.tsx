import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Compass, Layers, ArrowRight, ShieldCheck, Search, Info, ExternalLink } from 'lucide-react';
import { HERITAGE_DATABASE } from '../data/heritageDatabase';
import { HeritageRecord } from '../types';
import { getHeritageMedia } from '../data/heritageMedia';
import { HeritageNarrator } from '../components/common/HeritageNarrator';
import { ProvenanceBadge } from '../components/common/ProvenanceBadge';
import { HeritageImage } from '../components/common/HeritageImage';
import { PAGE_THEMES } from '../utils/themeUtils';
import {
  useLanguage,
  getLocalizedHeritage,
  getLocalizedCategory,
  getLocalizedState,
  getLocalizedVerification
} from '../i18n';
import L from 'leaflet';

interface ExploreMapPageProps {
  currentLanguage?: string;
}

export const ExploreMapPage: React.FC<ExploreMapPageProps> = () => {
  const { language, t, languageInfo } = useLanguage();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<{ [id: string]: L.Marker }>({});

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedState, setSelectedState] = useState<string>('All');
  const [activeRecord, setActiveRecord] = useState<HeritageRecord | null>(HERITAGE_DATABASE[0]);
  const [searchQuery, setSearchQuery] = useState('');

  const theme = PAGE_THEMES['explore'];
  const categories = ['All', 'Monument', 'Craft', 'Folk Tradition', 'Music', 'Dance', 'Festival'];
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

  // Filtered records
  const filteredRecords = HERITAGE_DATABASE.filter(record => {
    const localized = getLocalizedHeritage(record.id, language);
    const locTitle = localized.title || '';
    const matchCat = selectedCategory === 'All' || record.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchState = selectedState === 'All' || record.state.toLowerCase() === selectedState.toLowerCase();
    const matchSearch =
      !searchQuery.trim() ||
      record.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.titleHindi.includes(searchQuery) ||
      locTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.state.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.district.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchState && matchSearch;
  });

  // Initialize Leaflet Map
  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return;

    // Centered over India (22.5937° N, 78.9629° E)
    const map = L.map(mapContainerRef.current, {
      center: [22.5, 79.5],
      zoom: 5,
      minZoom: 4,
      maxZoom: 12,
      scrollWheelZoom: true,
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://carto.com/">CARTO</a> &copy; OpenStreetMap',
      subdomains: 'abcd',
      maxZoom: 19,
    }).addTo(map);

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Update Markers
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Clear old markers
    Object.values(markersRef.current).forEach(m => m.remove());
    markersRef.current = {};

    filteredRecords.forEach(record => {
      const isSelected = activeRecord?.id === record.id;
      const customIcon = L.divIcon({
        className: 'custom-heritage-marker',
        html: `
          <div style="
            background: ${isSelected ? '#7A1C28' : '#2D5A43'};
            color: #FAF7F2;
            width: ${isSelected ? '34px' : '26px'};
            height: ${isSelected ? '34px' : '26px'};
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            border: 2px solid #FAF7F2;
            box-shadow: 0 4px 12px rgba(0,0,0,0.35);
            font-size: ${isSelected ? '14px' : '11px'};
            font-weight: bold;
            transform: translate(-50%, -50%);
            transition: all 0.2s ease;
          ">
            ${record.category === 'Monument' ? '🏛️' : record.category === 'Craft' ? '🏺' : record.category === 'Music' ? '🎵' : '✨'}
          </div>
        `,
        iconSize: [30, 30],
        iconAnchor: [15, 15],
      });

      const lat = record.coordinates?.lat || 20.5937;
      const lng = record.coordinates?.lng || 78.9629;

      const marker = L.marker([lat, lng], { icon: customIcon }).addTo(map);
      marker.on('click', () => {
        setActiveRecord(record);
        map.flyTo([lat, lng], Math.max(map.getZoom(), 7), { duration: 0.8 });
      });

      markersRef.current[record.id] = marker;
    });
  }, [filteredRecords, activeRecord]);

  const handleSelectRecord = (record: HeritageRecord) => {
    setActiveRecord(record);
    if (mapInstanceRef.current && record.coordinates) {
      mapInstanceRef.current.flyTo([record.coordinates.lat, record.coordinates.lng], 8, { duration: 0.8 });
    }
  };

  const activeMedia = activeRecord ? getHeritageMedia(activeRecord.id) : null;
  const activeLocalized = activeRecord ? getLocalizedHeritage(activeRecord.id, language) : null;
  const activeTitle = activeLocalized?.title || (language === 'hi' && activeRecord ? activeRecord.titleHindi : activeRecord?.title);
  const activeSummary = activeLocalized?.summary || (language === 'hi' && activeRecord ? activeRecord.summaryHindi : activeRecord?.summary);

  return (
    <div className="space-y-8 pb-16">
      {/* Thematic Ambient Banner */}
      <div className={`w-full ${theme.bannerBgClass} border-b border-emerald-800/20 py-8`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-4 text-left">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/10 text-emerald-900 border border-emerald-800/20 text-xs font-bold uppercase tracking-wider mb-2">
              <Compass className="w-3.5 h-3.5" />
              <span>Geographic Heritage Cartography ({languageInfo.nativeName})</span>
            </div>
            <h1 className="font-heading text-2xl sm:text-4xl font-extrabold text-[#1C1917] tracking-tight">
              {t('nav.explore', 'Interactive India Heritage Atlas')}
            </h1>
            <p className="font-serif-body text-xs sm:text-sm text-[#57534E] max-w-2xl mt-1">
              {t('messages.tagline', theme.heroTagline)}
            </p>
          </div>

          {/* Search input */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('messages.aiQueryPlaceholder', 'Search monument, craft, state...')}
              className="w-full pl-9 pr-4 py-2.5 text-xs bg-[#FFFDF9] border border-[#D4C5B0] rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-800 shadow-2xs"
            />
            <Search className="w-4 h-4 text-emerald-800 absolute left-3 top-3" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FFFDF9] border border-[#D4C5B0] p-4 rounded-2xl shadow-xs">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-bold text-[#57534E] mr-1 flex items-center gap-1">
              <Layers className="w-3.5 h-3.5" />
              {t('filters.category', 'Type')}:
            </span>
            {categories.map(cat => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#2D5A43] text-white shadow-2xs'
                    : 'bg-[#F5EFE6] text-[#57534E] hover:bg-[#EADBCE]'
                }`}
              >
                {cat === 'All' ? t('filters.allCategories', 'All') : getLocalizedCategory(cat, language)}
              </button>
            ))}
          </div>

          {/* State Selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-[#57534E]">{t('filters.state', 'State')}:</span>
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="px-3 py-1.5 bg-[#FAF7F2] border border-[#D4C5B0] rounded-xl text-xs font-medium text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#2D5A43]"
            >
              {states.map(st => (
                <option key={st} value={st}>
                  {st === 'All' ? t('filters.allStates', 'All States & UTs') : getLocalizedState(st, language)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Map & Preview Split View */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Leaflet Interactive Map Container */}
          <div className="lg:col-span-8 bg-[#FFFDF9] border border-[#D4C5B0] rounded-2xl p-2 shadow-sm">
            <div
              ref={mapContainerRef}
              id="india-heritage-leaflet-map"
              className="w-full h-[540px] rounded-xl overflow-hidden z-10"
            />
            <div className="p-3 flex flex-wrap items-center justify-between text-xs text-[#57534E] gap-2">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#7A1C28] inline-block shadow-2xs" />
                  {language === 'hi' ? 'चयनित धरोहर स्थल' : 'Selected Heritage Site'}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#2D5A43] inline-block shadow-2xs" />
                  {language === 'hi' ? 'जियोटैग स्मारक / शिल्प' : 'Geocoded Monument / Craft'}
                </span>
              </div>
              <span className="font-mono text-[11px] font-bold text-[#2D5A43]">
                {filteredRecords.length} {t('labels.recordsFound', 'Records on Map')}
              </span>
            </div>
          </div>

          {/* Right: Selected Heritage Preview Drawer with Audio Narrator */}
          <div className="lg:col-span-4 bg-[#FFFDF9] border border-[#D4C5B0] rounded-2xl p-6 shadow-sm space-y-4 text-left">
            {activeRecord && activeMedia ? (
              <div className="space-y-4">
                <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-stone-900 shadow-inner">
                  <HeritageImage
                    id={activeRecord.id}
                    src={activeMedia.primaryImage?.url || activeRecord.images[0]?.url}
                    alt={activeTitle}
                    category={activeRecord.category}
                    state={activeRecord.state}
                    aspectRatioClass="aspect-[16/10]"
                  />
                  <div className="absolute top-2 left-2 z-10 pointer-events-none">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-[#1C1917]/80 text-[#FAF7F2] px-2.5 py-0.5 rounded-full backdrop-blur-xs">
                      {getLocalizedCategory(activeRecord.category, language)}
                    </span>
                  </div>
                </div>

                <div>
                  <span className="text-xs font-semibold text-[#7A1C28] flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {activeRecord.district}, {getLocalizedState(activeRecord.state, language)}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-[#1C1917] mt-0.5">
                    {activeTitle}
                  </h3>
                </div>

                {/* Compact AI Voice Narrator */}
                <HeritageNarrator
                  title={activeRecord.title}
                  titleHindi={activeRecord.titleHindi}
                  textEn={activeRecord.summary}
                  textHi={activeRecord.summaryHindi}
                  localizedText={activeSummary}
                  currentLanguage={language}
                  compact
                />

                <p className="font-serif-body text-xs text-[#57534E] line-clamp-3 leading-relaxed">
                  {activeSummary}
                </p>

                <div className="pt-2 border-t border-[#D4C5B0]/50 flex items-center justify-between">
                  <ProvenanceBadge status={activeRecord.verificationStatus} size="sm" />
                  <Link
                    to={`/heritage/${activeRecord.id}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#7A1C28] hover:text-[#5A121D] underline"
                  >
                    <span>{t('buttons.viewDetails', 'View Full Archive')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ) : (
              <div className="p-8 text-center text-stone-500 text-xs">
                {t('messages.noResults', 'Select a marker on the map to view heritage details.')}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Horizontal Carousel of Map Records */}
        <div className="space-y-3 text-left">
          <div className="flex items-center justify-between">
            <h3 className="font-heading text-base font-bold text-[#1C1917]">
              {t('labels.viewAllRecords', 'Explore Geocoded Sites')} ({filteredRecords.length})
            </h3>
            <span className="text-xs text-[#57534E]">
              {language === 'hi' ? 'मानचित्र पर देखने के लिए किसी भी स्थान पर क्लिक करें' : 'Click any item to focus on map'}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {filteredRecords.slice(0, 6).map(rec => {
              const isSelected = activeRecord?.id === rec.id;
              const loc = getLocalizedHeritage(rec.id, language);
              const title = loc.title;
              const stateName = loc.state;
              const categoryName = loc.category;

              return (
                <button
                  key={rec.id}
                  type="button"
                  onClick={() => handleSelectRecord(rec)}
                  className={`p-2.5 rounded-xl border text-left transition-all flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#2D5A43] text-white border-[#2D5A43] shadow-xs'
                      : 'bg-[#FFFDF9] border-[#D4C5B0] text-[#1C1917] hover:border-[#2D5A43]'
                  }`}
                >
                  <div>
                    <span className="text-[10px] font-mono opacity-80 block">{stateName}</span>
                    <span className="font-heading text-xs font-bold block line-clamp-1 mt-0.5">
                      {title}
                    </span>
                  </div>
                  <span className="text-[10px] font-semibold opacity-70 mt-2 block">
                    {categoryName}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
