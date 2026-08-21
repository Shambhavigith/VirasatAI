import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Play, Pause, Square, Sparkles, Sliders, Settings2, Globe } from 'lucide-react';
import { SupportedLanguage, ALL_LANGUAGES, getLanguageInfo } from '../../i18n/languages';
import { useLanguage } from '../../i18n/LanguageContext';

interface HeritageNarratorProps {
  title: string;
  titleHindi?: string;
  textEn: string;
  textHi: string;
  localizedText?: string;
  currentLanguage?: SupportedLanguage;
  compact?: boolean;
}

const LANG_BCP47_MAP: Record<SupportedLanguage, string> = {
  en: 'en-IN',
  hi: 'hi-IN',
  bn: 'bn-IN',
  mr: 'mr-IN',
  te: 'te-IN',
  ta: 'ta-IN',
  gu: 'gu-IN',
  kn: 'kn-IN',
  ml: 'ml-IN',
  pa: 'pa-IN',
  or: 'or-IN',
  as: 'as-IN',
  sa: 'sa-IN',
};

export const HeritageNarrator: React.FC<HeritageNarratorProps> = ({
  title,
  titleHindi,
  textEn,
  textHi,
  localizedText,
  currentLanguage: propLanguage,
  compact = false,
}) => {
  const { language: globalLanguage, t } = useLanguage();
  const activeLanguage = propLanguage || globalLanguage;

  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<SupportedLanguage>(activeLanguage);
  const [rate, setRate] = useState<number>(0.95);
  const [pitch, setPitch] = useState<number>(1.0);
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [progressPercent, setProgressPercent] = useState<number>(0);
  const [spokenBoundaryWord, setSpokenBoundaryWord] = useState<string>('');
  const [supported, setSupported] = useState(true);

  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const progressIntervalRef = useRef<number | null>(null);

  // Sync selected language when parent language changes
  useEffect(() => {
    setSelectedLanguage(activeLanguage);
  }, [activeLanguage]);

  // Load available voices
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSupported(false);
      return;
    }

    const updateVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices && voices.length > 0) {
        setAvailableVoices(voices);

        // Pick voice matching language code (e.g. 'hi', 'bn', 'ta', 'te', 'mr', 'gu', 'en-IN')
        const targetPrefix = selectedLanguage;
        const bcp47 = LANG_BCP47_MAP[selectedLanguage] || 'en-IN';

        const bestVoice =
          voices.find(v => v.lang.toLowerCase().startsWith(bcp47.toLowerCase())) ||
          voices.find(v => v.lang.toLowerCase().startsWith(targetPrefix)) ||
          voices.find(v => v.lang.toLowerCase().startsWith('en-in')) ||
          voices[0];

        setSelectedVoice(bestVoice || null);
      }
    };

    updateVoices();
    window.speechSynthesis.onvoiceschanged = updateVoices;

    return () => {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    };
  }, [selectedLanguage]);

  // Clean text from Markdown or special characters for pleasant speech flow
  const cleanSpeechText = (rawText: string) => {
    return rawText
      .replace(/[*_~`#\[\]\(\)]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  };

  const getTextToSpeak = (): string => {
    if (localizedText && selectedLanguage !== 'en') {
      return localizedText;
    }
    if (selectedLanguage === 'hi') {
      return textHi || textEn;
    }
    return textEn;
  };

  const handlePlay = () => {
    if (!supported || typeof window === 'undefined') return;

    if (isPaused && utteranceRef.current) {
      window.speechSynthesis.resume();
      setIsPaused(false);
      setIsPlaying(true);
      return;
    }

    window.speechSynthesis.cancel();

    const textToSpeak = getTextToSpeak();
    const cleaned = cleanSpeechText(textToSpeak);

    if (!cleaned) return;

    const utterance = new SpeechSynthesisUtterance(cleaned);
    utteranceRef.current = utterance;

    // Pick appropriate voice or BCP-47 language tag
    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }
    utterance.lang = LANG_BCP47_MAP[selectedLanguage] || 'en-IN';

    utterance.rate = rate;
    utterance.pitch = pitch;

    // Track boundary events for word progress
    const totalChars = cleaned.length;
    utterance.onboundary = (event) => {
      if (event.name === 'word') {
        const charIndex = event.charIndex;
        const pct = Math.min(100, Math.round((charIndex / totalChars) * 100));
        setProgressPercent(pct);
        const word = cleaned.substring(charIndex, charIndex + (event.charLength || 10));
        setSpokenBoundaryWord(word.trim());
      }
    };

    utterance.onstart = () => {
      setIsPlaying(true);
      setIsPaused(false);
      setProgressPercent(0);
    };

    utterance.onend = () => {
      setIsPlaying(false);
      setIsPaused(false);
      setProgressPercent(100);
      setSpokenBoundaryWord('');
    };

    utterance.onerror = () => {
      setIsPlaying(false);
      setIsPaused(false);
    };

    window.speechSynthesis.speak(utterance);
  };

  const handlePause = () => {
    if (!supported || !isPlaying) return;
    window.speechSynthesis.pause();
    setIsPaused(true);
    setIsPlaying(false);
  };

  const handleStop = () => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    setIsPlaying(false);
    setIsPaused(false);
    setProgressPercent(0);
    setSpokenBoundaryWord('');
  };

  const langInfo = getLanguageInfo(selectedLanguage);

  if (!supported) {
    return (
      <div className="bg-[#FAF7F2] border border-[#D4C5B0] rounded-xl p-3 text-xs text-stone-600">
        Speech synthesis is not supported on this browser device.
      </div>
    );
  }

  if (compact) {
    return (
      <div className="inline-flex items-center gap-2 bg-[#FAF7F2] border border-[#D4C5B0] rounded-xl p-1.5 px-3 shadow-2xs">
        <div className="flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span className="text-xs font-semibold text-[#7A1C28]">
            {t('labels.audioNarration', 'AI Voice Narration')} ({langInfo.nativeName})
          </span>
        </div>
        <div className="flex items-center gap-1">
          {!isPlaying ? (
            <button
              type="button"
              onClick={handlePlay}
              className="p-1 rounded-md bg-[#7A1C28] text-white hover:bg-[#5A121D] transition-colors"
              title="Play AI Narration"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handlePause}
              className="p-1 rounded-md bg-[#7A1C28] text-white hover:bg-[#5A121D] transition-colors"
              title="Pause"
            >
              <Pause className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={handleStop}
            className="p-1 rounded-md bg-[#EADBCE] text-[#7A1C28] hover:bg-[#D4C5B0] transition-colors"
            title="Stop"
          >
            <Square className="w-3 h-3 fill-current" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      id="heritage-narrator-panel"
      className="bg-gradient-to-br from-[#FFFDF9] to-[#FAF7F2] border-2 border-[#D4AF37]/40 rounded-2xl p-5 shadow-sm space-y-4 text-left"
    >
      {/* Top Header & Disambiguation Badge */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#D4C5B0]/60">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#7A1C28] text-[#D4AF37] flex items-center justify-center shadow-xs">
            <Volume2 className={`w-4 h-4 ${isPlaying ? 'animate-bounce' : ''}`} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-heading text-sm font-bold text-[#1C1917]">
                {t('labels.audioNarration', 'Virasat AI Heritage Narrator')}
              </h3>
              <span className="text-[10px] font-mono font-bold bg-[#D4AF37]/20 text-[#7A1C28] px-2 py-0.5 rounded-full border border-[#D4AF37]/40">
                AI Voice Synthesis
              </span>
            </div>
            <p className="text-[11px] font-serif-body text-[#57534E]">
              Synthetic audio reading of verified archival text in {langInfo.nativeName} ({langInfo.englishName})
            </p>
          </div>
        </div>

        {/* Quick Language Switcher for Narration */}
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-[#EADBCE]/80 p-0.5 rounded-lg border border-[#D4C5B0] text-xs">
            {['en', 'hi', selectedLanguage !== 'en' && selectedLanguage !== 'hi' ? selectedLanguage : 'bn'].map((code) => {
              const info = getLanguageInfo(code as SupportedLanguage);
              const isSel = selectedLanguage === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => {
                    handleStop();
                    setSelectedLanguage(code as SupportedLanguage);
                  }}
                  className={`px-2.5 py-1 rounded-md font-semibold transition-all ${
                    isSel
                      ? 'bg-[#7A1C28] text-white shadow-2xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {info.nativeName}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setShowSettings(!showSettings)}
            className={`p-1.5 rounded-lg border transition-colors ${
              showSettings
                ? 'bg-[#7A1C28] text-white border-[#7A1C28]'
                : 'bg-[#FAF7F2] text-[#57534E] border-[#D4C5B0] hover:bg-[#EADBCE]'
            }`}
            title="Audio Settings"
          >
            <Sliders className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Spoken Word Live Display */}
      {isPlaying && spokenBoundaryWord && (
        <div className="bg-[#FAF7F2] p-2.5 rounded-xl border border-[#D4AF37]/30 text-xs text-[#7A1C28] flex items-center gap-2">
          <span className="font-mono text-[10px] uppercase font-bold text-[#8C3B1A]">Currently Speaking:</span>
          <span className="font-serif-body font-bold text-sm text-[#1C1917] italic">"{spokenBoundaryWord}..."</span>
        </div>
      )}

      {/* Progress Bar */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11px] font-mono text-stone-500">
          <span>{isPlaying ? 'Narration in Progress...' : isPaused ? 'Paused' : 'Ready to Listen'}</span>
          <span>{progressPercent}%</span>
        </div>
        <div className="w-full bg-[#EADBCE] h-2 rounded-full overflow-hidden">
          <div
            className="bg-gradient-to-r from-[#7A1C28] to-[#D4AF37] h-full transition-all duration-300 rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Playback Controls & Waveform animation */}
      <div className="flex items-center justify-between flex-wrap gap-4 pt-1">
        <div className="flex items-center gap-2">
          {!isPlaying ? (
            <button
              type="button"
              onClick={handlePlay}
              className="flex items-center gap-2 px-4 py-2 bg-[#7A1C28] hover:bg-[#5A121D] text-white text-xs font-bold rounded-xl shadow-xs transition-all hover:shadow hover:-translate-y-0.5 active:translate-y-0"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>
                {isPaused
                  ? t('buttons.resume', 'Resume Narration')
                  : `${t('buttons.listen', 'Listen to Narration')} (${langInfo.nativeName})`}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handlePause}
              className="flex items-center gap-2 px-4 py-2 bg-[#7A1C28] hover:bg-[#5A121D] text-white text-xs font-bold rounded-xl shadow-xs transition-all"
            >
              <Pause className="w-3.5 h-3.5" />
              <span>{t('buttons.pause', 'Pause')}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleStop}
            disabled={!isPlaying && !isPaused}
            className="flex items-center gap-1.5 px-3 py-2 bg-[#FAF7F2] hover:bg-[#EADBCE] disabled:opacity-40 border border-[#D4C5B0] text-[#7A1C28] text-xs font-semibold rounded-xl transition-colors"
          >
            <Square className="w-3 h-3 fill-current" />
            <span>{t('buttons.stop', 'Stop')}</span>
          </button>
        </div>

        {/* Live Audio Visualizer Bars */}
        <div className="flex items-center gap-1 h-6">
          {[40, 75, 100, 60, 90, 45, 80, 65, 95, 50].map((h, i) => (
            <div
              key={i}
              className={`w-1 rounded-full transition-all duration-200 ${
                isPlaying ? 'bg-[#7A1C28]' : 'bg-[#D4C5B0]'
              }`}
              style={{
                height: isPlaying ? `${Math.max(4, (h * (Math.sin(Date.now() / 200 + i) + 1.2)) / 2.5)}px` : '4px',
              }}
            />
          ))}
        </div>
      </div>

      {/* Settings Drawer (Pitch, Rate, Voices) */}
      {showSettings && (
        <div className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#D4C5B0] text-xs space-y-3 mt-2">
          <div className="flex items-center justify-between border-b border-[#D4C5B0]/50 pb-2">
            <span className="font-bold text-[#7A1C28] flex items-center gap-1.5">
              <Settings2 className="w-3.5 h-3.5" />
              Narration Voice Tuning ({langInfo.nativeName})
            </span>
            <span className="text-[11px] text-stone-500 font-mono">Web Speech API</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-medium text-stone-600 block mb-1">
                Pacing / Speed: <span className="font-bold font-mono">{rate}x</span>
              </label>
              <input
                type="range"
                min="0.75"
                max="1.3"
                step="0.05"
                value={rate}
                onChange={(e) => setRate(parseFloat(e.target.value))}
                className="w-full accent-[#7A1C28] cursor-pointer"
              />
              <div className="flex justify-between text-[9px] font-mono text-stone-400">
                <span>0.75x (Calm)</span>
                <span>1.0x (Normal)</span>
                <span>1.3x (Fast)</span>
              </div>
            </div>

            <div>
              <label className="text-[11px] font-medium text-stone-600 block mb-1">
                Pitch Tone: <span className="font-bold font-mono">{pitch}</span>
              </label>
              <input
                type="range"
                min="0.8"
                max="1.2"
                step="0.05"
                value={pitch}
                onChange={(e) => setPitch(parseFloat(e.target.value))}
                className="w-full accent-[#7A1C28] cursor-pointer"
              />
              <div className="flex justify-between text-[9px] font-mono text-stone-400">
                <span>0.8 (Deeper)</span>
                <span>1.0 (Natural)</span>
                <span>1.2 (Higher)</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Note Distinguishing AI Narration from Authentic Field Tapes */}
      <div className="text-[11px] text-[#57534E] flex items-start gap-1.5 pt-1">
        <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
        <span>
          <strong>Note:</strong> This narration is synthesized dynamically by Virasat AI to make textual archives accessible. For authentic elder oral histories with original dialects and acoustic instruments, visit the{' '}
          <a href="/oral-history" className="text-[#7A1C28] underline font-semibold">
            Oral History Repository
          </a>.
        </span>
      </div>
    </div>
  );
};
