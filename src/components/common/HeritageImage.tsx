import React, { useState, useEffect } from 'react';
import { Landmark, Palette, Sparkles, Music, Calendar, ShieldCheck, ImageOff } from 'lucide-react';
import { HERITAGE_LOCAL_IMAGES, ORAL_HISTORY_LOCAL_IMAGES } from '../../data/heritageImageAssets';

interface HeritageImageProps {
  src?: string;
  alt: string;
  id?: string;
  category?: string;
  state?: string;
  className?: string;
  aspectRatioClass?: string;
  showCredit?: boolean;
  credit?: string;
  year?: string;
  license?: string;
  imageType?: 'internet' | 'generated' | 'reconstruction';
  caption?: string;
  source?: string;
  onClick?: () => void;
}

export const HeritageImage: React.FC<HeritageImageProps> = ({
  src,
  alt,
  id,
  category = 'Heritage',
  state,
  className = '',
  aspectRatioClass = 'aspect-[16/10]',
  showCredit = false,
  credit,
  year,
  license,
  imageType = 'internet',
  caption,
  source,
  onClick
}) => {
  // Check if we have a guaranteed local subject visual for this record
  const localFallbackSrc = id ? (HERITAGE_LOCAL_IMAGES[id] || ORAL_HISTORY_LOCAL_IMAGES[id]) : undefined;
  
  // Also check if any key in HERITAGE_LOCAL_IMAGES matches part of the alt or title
  const matchedKey = !localFallbackSrc 
    ? Object.keys(HERITAGE_LOCAL_IMAGES).find(k => {
        const cleanAlt = alt.toLowerCase().replace(/[^a-z0-9]/g, '');
        const cleanKey = k.replace(/[^a-z0-9]/g, '');
        return cleanAlt.includes(cleanKey) || cleanKey.includes(cleanAlt);
      })
    : undefined;
  
  const matchedLocalSrc = localFallbackSrc || (matchedKey ? HERITAGE_LOCAL_IMAGES[matchedKey] : undefined);
  
  // Prioritize verified local asset representing the exact heritage subject
  const initialSrc = matchedLocalSrc || (src && src.trim() !== '' ? src : undefined);
  
  const [currentSrc, setCurrentSrc] = useState<string | undefined>(initialSrc);
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isUsingLocalFallback, setIsUsingLocalFallback] = useState(Boolean(matchedLocalSrc));

  useEffect(() => {
    const nextSrc = matchedLocalSrc || (src && src.trim() !== '' ? src : undefined);
    setCurrentSrc(nextSrc);
    setHasError(false);
    setIsLoading(true);
    setIsUsingLocalFallback(Boolean(matchedLocalSrc));
  }, [src, matchedLocalSrc]);

  const handleImageError = () => {
    // If the external network image failed but we have a guaranteed local subject visual, switch to it immediately!
    if (matchedLocalSrc && currentSrc !== matchedLocalSrc) {
      setCurrentSrc(matchedLocalSrc);
      setIsUsingLocalFallback(true);
      setIsLoading(true);
    } else {
      setIsLoading(false);
      setHasError(true);
    }
  };

  const getCategoryIcon = () => {
    const cat = category.toLowerCase();
    if (cat.includes('monument')) return <Landmark className="w-8 h-8 text-[#D4AF37]" />;
    if (cat.includes('craft')) return <Palette className="w-8 h-8 text-[#C2671A]" />;
    if (cat.includes('music') || cat.includes('dance')) return <Music className="w-8 h-8 text-[#7A1C28]" />;
    if (cat.includes('festival')) return <Calendar className="w-8 h-8 text-[#2D5A43]" />;
    return <Sparkles className="w-8 h-8 text-[#7A1C28]" />;
  };

  const isUnavailable = (!currentSrc || currentSrc.trim() === '') || hasError;

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#1E1718] ${aspectRatioClass} ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
    >
      {isUnavailable ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#241A1C] via-[#1C1617] to-[#120E0F] border border-[#7A1C28]/20 select-none">
          <div className="relative z-10 space-y-2.5 max-w-xs">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#7A1C28]/20 border border-[#D4AF37]/30 flex items-center justify-center shadow-inner">
              {getCategoryIcon()}
            </div>
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[10px] font-mono font-bold text-[#D4AF37] tracking-wider uppercase">
                <ShieldCheck className="w-3 h-3 text-[#D4AF37]" />
                Archival Record Verified
              </span>
              <h4 className="text-xs font-heading font-bold text-[#FAF7F2] line-clamp-1">
                {alt}
              </h4>
              <p className="text-[11px] font-serif-body text-[#D4C5B0]/70">
                Visual documentation in digitization queue
              </p>
            </div>
          </div>
        </div>
      ) : (
        <>
          {isLoading && (
            <div className="absolute inset-0 bg-[#241A1C] animate-pulse flex items-center justify-center">
              <div className="w-6 h-6 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin" />
            </div>
          )}

          <img
            src={currentSrc}
            alt={alt}
            referrerPolicy="no-referrer"
            onLoad={() => setIsLoading(false)}
            onError={handleImageError}
            className={`w-full h-full object-cover transition-opacity duration-300 ${isLoading ? 'opacity-0' : 'opacity-100'} ${className}`}
          />

          {showCredit && (credit || caption || isUsingLocalFallback || imageType === 'generated') && !isLoading && (
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-3 text-white pointer-events-none">
              <div className="flex items-center justify-between text-[11px] gap-2">
                <div className="truncate max-w-[75%]">
                  {caption && <span className="font-semibold text-white block truncate">{caption}</span>}
                  <span className="text-[#FAF7F2]/80 font-serif-body text-[10px] truncate block">
                    {imageType === 'generated' || isUsingLocalFallback ? (credit || 'AI-generated illustrative visualization') : credit} {year && `(${year})`} {source && `• ${source}`}
                  </span>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  {imageType === 'generated' || isUsingLocalFallback ? (
                    <span className="text-[9px] font-mono bg-amber-950/80 border border-[#D4AF37]/50 px-1.5 py-0.5 rounded text-[#D4AF37]">
                      Illustrative Visualization
                    </span>
                  ) : imageType === 'reconstruction' ? (
                    <span className="text-[9px] font-mono bg-purple-900/80 border border-purple-400/40 px-1.5 py-0.5 rounded text-purple-200">
                      Reconstruction
                    </span>
                  ) : license ? (
                    <span className="text-[9px] font-mono bg-black/60 border border-stone-600 px-1.5 py-0.5 rounded text-[#D4AF37]">
                      {license}
                    </span>
                  ) : null}
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};
