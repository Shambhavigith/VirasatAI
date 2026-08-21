import React, { useState } from 'react';
import { HeritageImage as HeritageImageType } from '../../types';
import { AudioWaveformPlayer } from './AudioWaveformPlayer';
import { HeritageImage } from './HeritageImage';
import { Image, Video, Music, Info, Maximize2, Shield } from 'lucide-react';

interface HeritageMediaGalleryProps {
  id?: string;
  images: HeritageImageType[];
  audioUrl?: string;
  audioTitle?: string;
  audioDuration?: string;
  videoUrl?: string;
  videoTitle?: string;
  title: string;
  category?: string;
}

export const HeritageMediaGallery: React.FC<HeritageMediaGalleryProps> = ({
  id,
  images,
  audioUrl,
  audioTitle,
  audioDuration,
  videoUrl,
  videoTitle,
  title,
  category = 'Heritage'
}) => {
  const [activeTab, setActiveTab] = useState<'images' | 'audio' | 'video'>('images');
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const currentImage = images && images.length > 0 ? images[activeImageIndex] : null;

  return (
    <div id="heritage-media-gallery" className="bg-[#FFFDF9] border border-[#D4C5B0] rounded-2xl overflow-hidden shadow-sm">
      {/* Media Type Tabs */}
      <div className="flex items-center border-b border-[#D4C5B0] bg-[#F5EFE6]/60 px-4 py-2 gap-2">
        <button
          onClick={() => setActiveTab('images')}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-colors ${
            activeTab === 'images'
              ? 'bg-[#7A1C28] text-[#FAF7F2] shadow-sm'
              : 'text-[#57534E] hover:bg-[#EADBCE]'
          }`}
        >
          <Image className="w-3.5 h-3.5" />
          <span>Visual Gallery ({images ? images.length : 0})</span>
        </button>

        {audioUrl && (
          <button
            onClick={() => setActiveTab('audio')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-colors ${
              activeTab === 'audio'
                ? 'bg-[#7A1C28] text-[#FAF7F2] shadow-sm'
                : 'text-[#57534E] hover:bg-[#EADBCE]'
            }`}
          >
            <Music className="w-3.5 h-3.5" />
            <span>Oral Audio Archive</span>
          </button>
        )}

        {videoUrl && (
          <button
            onClick={() => setActiveTab('video')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-colors ${
              activeTab === 'video'
                ? 'bg-[#7A1C28] text-[#FAF7F2] shadow-sm'
                : 'text-[#57534E] hover:bg-[#EADBCE]'
            }`}
          >
            <Video className="w-3.5 h-3.5" />
            <span>Historical Video</span>
          </button>
        )}
      </div>

      {/* Media Content Body */}
      <div className="p-4">
        {/* Tab 1: Image Gallery */}
        {activeTab === 'images' && (
          <div className="space-y-4">
            <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#1E1718] group">
              <HeritageImage
                id={id}
                src={currentImage?.url}
                alt={currentImage?.title || title}
                category={category}
                aspectRatioClass="aspect-[16/9]"
                showCredit={true}
                credit={currentImage?.credit || 'ASI / National Heritage Digital Archive'}
                year={currentImage?.year}
                license={currentImage?.license}
                imageType={currentImage?.imageType}
                caption={currentImage?.caption || currentImage?.title || title}
                source={currentImage?.source}
              />
              <button
                onClick={() => setIsModalOpen(true)}
                className="absolute top-3 right-3 p-1.5 bg-black/50 hover:bg-black/70 backdrop-blur-sm rounded-lg text-white transition-colors z-20"
                title="Fullscreen View"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>

            {/* Thumbnail Selectors */}
            {images && images.length > 1 && (
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setActiveImageIndex(idx);
                    }}
                    className={`relative aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all ${
                      activeImageIndex === idx
                        ? 'border-[#7A1C28] ring-2 ring-[#7A1C28]/20 scale-95'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <HeritageImage
                      id={id}
                      src={img.url}
                      alt={img.title}
                      category={category}
                      aspectRatioClass="aspect-[4/3]"
                      showCredit={false}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Audio Guide */}
        {activeTab === 'audio' && audioUrl && (
          <div className="space-y-4">
            <div className="bg-[#FAF7F2] p-4 rounded-xl border border-[#D4C5B0]">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#7A1C28] uppercase tracking-wider mb-2">
                <Music className="w-3.5 h-3.5" />
                <span>Living Voice & Acoustic Documentation</span>
              </div>
              <AudioWaveformPlayer
                audioUrl={audioUrl}
                title={audioTitle || `Acoustic Heritage Audio: ${title}`}
                speakerOrArtist="National Folklore Archives & Heritage Keepers"
                duration={audioDuration || '02:40'}
              />
            </div>
            <div className="p-3 bg-[#F5EFE6]/80 rounded-lg text-xs text-[#57534E] flex items-start gap-2">
              <Info className="w-4 h-4 text-[#7A1C28] shrink-0 mt-0.5" />
              <span>
                Audio recordings in Virasat AI are digitized from field archives and community elders to safeguard indigenous phonetics and acoustic memory.
              </span>
            </div>
          </div>
        )}

        {/* Tab 3: Video Documentation */}
        {activeTab === 'video' && videoUrl && (
          <div className="space-y-3">
            <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-black shadow-inner">
              <iframe
                src={videoUrl}
                title={videoTitle || `Documentary Video: ${title}`}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="flex items-center justify-between text-xs text-[#57534E]">
              <span className="font-medium text-[#7A1C28]">{videoTitle || 'Historical Archaeological Documentation'}</span>
              <span className="font-mono text-[11px]">Public Educational Archive Stream</span>
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {isModalOpen && currentImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-4 backdrop-blur-md"
          onClick={() => setIsModalOpen(false)}
        >
          <div className="relative max-w-5xl w-full max-h-[85vh] flex flex-col items-center">
            <HeritageImage
              id={id}
              src={currentImage.url}
              alt={currentImage.title || title}
              category={category}
              aspectRatioClass="max-h-[75vh] w-auto"
              showCredit={false}
            />
            <div className="mt-4 text-center text-white">
              <h3 className="text-base font-semibold font-serif-body">{currentImage.title || title}</h3>
              <p className="text-xs text-white/70 mt-1">Credit: {currentImage.credit || 'National Digital Archive'} • {currentImage.license || 'Public Domain'}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
