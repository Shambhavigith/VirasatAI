import React, { useState } from 'react';
import {
  Upload,
  FileAudio,
  ImageIcon,
  Video,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Layers,
  Sparkles,
  User,
  MapPin,
  AlertCircle,
  ArrowRight,
  BookOpen,
  Mic
} from 'lucide-react';
import { CommunityContribution } from '../types';
import { PAGE_THEMES } from '../utils/themeUtils';
import { useLanguage } from '../i18n';

interface ContributePageProps {
  currentLanguage?: string;
}

export const ContributePage: React.FC<ContributePageProps> = () => {
  const { language, t, languageInfo } = useLanguage();
  const [formData, setFormData] = useState({
    title: '',
    state: 'Rajasthan',
    district: '',
    villageCity: '',
    language: 'Hindi',
    category: 'Oral History',
    description: '',
    contributorName: '',
    contributorRole: 'Local Heritage Volunteer',
    consentGiven: false,
  });

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [mediaPreviewUrl, setMediaPreviewUrl] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<'audio' | 'image' | 'video'>('audio');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedContribution, setSubmittedContribution] = useState<CommunityContribution | null>(null);
  const [error, setError] = useState<string | null>(null);

  const theme = PAGE_THEMES['contribute'];

  const states = [
    'Rajasthan', 'Madhya Pradesh', 'Odisha', 'Bihar', 'Karnataka',
    'Jammu & Kashmir', 'Maharashtra', 'Gujarat', 'Kerala', 'Uttar Pradesh',
    'Assam', 'Nagaland', 'Tamil Nadu', 'West Bengal', 'Punjab', 'Himachal Pradesh'
  ];

  const categories = ['Oral History', 'Folk Tradition', 'Monument', 'Craft', 'Festival', 'Music', 'Dance', 'Architecture'];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);

      if (file.type.startsWith('image/')) {
        setMediaType('image');
        setMediaPreviewUrl(URL.createObjectURL(file));
      } else if (file.type.startsWith('audio/')) {
        setMediaType('audio');
        setMediaPreviewUrl(URL.createObjectURL(file));
      } else if (file.type.startsWith('video/')) {
        setMediaType('video');
        setMediaPreviewUrl(URL.createObjectURL(file));
      } else {
        setMediaType('audio');
        setMediaPreviewUrl(null);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.description || !formData.contributorName) {
      setError('Please fill in all required fields (Title, Description, Contributor Name).');
      return;
    }
    if (!formData.consentGiven) {
      setError('Please certify informed community consent before submitting.');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const res = await fetch('/api/contribute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          mediaType,
          fileName: selectedFile ? selectedFile.name : `${formData.title.toLowerCase().replace(/\s+/g, '_')}.mp3`,
          fileSize: selectedFile ? `${(selectedFile.size / (1024 * 1024)).toFixed(1)} MB` : '4.2 MB'
        })
      });

      if (!res.ok) throw new Error('Contribution submission failed.');
      const data = await res.json();
      setSubmittedContribution(data.contribution);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Submission failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Thematic Ambient Banner */}
      <div className={`w-full ${theme.bannerBgClass} border-b border-[#D4C5B0]/70 py-8`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-950/10 text-orange-950 text-xs font-bold uppercase tracking-wider border border-orange-800/20">
            <Upload className="w-3.5 h-3.5 text-[#8C3B1A]" />
            <span>Community Preservation Archive</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#1C1917] tracking-tight">
            {language === 'hi' ? 'अपनी क्षेत्रीय लोक धरोहर संजोएं' : 'Preserve a Story From Your Community'}
          </h1>
          <p className="font-serif-body text-sm sm:text-base text-[#57534E] max-w-2xl mx-auto leading-relaxed">
            {language === 'hi' ? theme.heroTaglineHindi : theme.heroTagline}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Submission Success Workflow View */}
        {submittedContribution ? (
          <div className="bg-[#FFFDF9] border-2 border-emerald-600 rounded-2xl p-6 sm:p-8 shadow-md space-y-6 text-left">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <span className="text-xs font-mono text-emerald-700 font-bold uppercase">
                  Contribution ID: {submittedContribution.id}
                </span>
                <h2 className="font-heading text-xl font-bold text-[#1C1917]">
                  Record Successfully Archived in National Review Queue
                </h2>
              </div>
            </div>

            <p className="font-serif-body text-xs sm:text-sm text-[#57534E] leading-relaxed">
              Thank you, <strong>{submittedContribution.contributorName}</strong>. Your documentation of <em>"{submittedContribution.title}"</em> in {submittedContribution.district}, {submittedContribution.state} has entered our AI indexing and academic verification pipeline.
            </p>

            {/* Verification Pipeline Stage Tracker */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#7A1C28]">
                Automated Archival & Verification Pipeline
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl space-y-1">
                  <span className="text-[10px] font-mono text-emerald-600">Stage 1</span>
                  <strong className="block text-emerald-800">Uploaded</strong>
                  <p className="text-[10px] text-emerald-700">Audio/Metadata Ingested</p>
                </div>
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl space-y-1">
                  <span className="text-[10px] font-mono text-amber-600">Stage 2</span>
                  <strong className="block text-amber-800">AI Transcription</strong>
                  <p className="text-[10px] text-amber-700">Bhashini / ASR Pipeline</p>
                </div>
                <div className="p-3 bg-stone-50 border border-stone-200 rounded-xl space-y-1">
                  <span className="text-[10px] font-mono text-stone-400">Stage 3</span>
                  <strong className="block text-stone-700">Archivist Review</strong>
                  <p className="text-[10px] text-stone-500">Academic Provenance Check</p>
                </div>
                <div className="p-3 bg-stone-50 border border-stone-200 rounded-xl space-y-1">
                  <span className="text-[10px] font-mono text-stone-400">Stage 4</span>
                  <strong className="block text-stone-700">Published to Atlas</strong>
                  <p className="text-[10px] text-stone-500">Public Heritage Dossier</p>
                </div>
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                onClick={() => {
                  setSubmittedContribution(null);
                  setFormData({
                    title: '',
                    state: 'Rajasthan',
                    district: '',
                    villageCity: '',
                    language: 'Hindi',
                    category: 'Oral History',
                    description: '',
                    contributorName: '',
                    contributorRole: 'Local Heritage Volunteer',
                    consentGiven: false,
                  });
                  setSelectedFile(null);
                  setMediaPreviewUrl(null);
                }}
                className="px-5 py-2.5 bg-[#7A1C28] text-white text-xs font-bold rounded-xl hover:bg-[#5A121D] transition-colors"
              >
                Contribute Another Story
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 text-left">
            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* 1. Heritage Item Information */}
            <div className="bg-[#FFFDF9] border-2 border-[#D4C5B0] rounded-2xl p-6 sm:p-8 shadow-xs space-y-4">
              <h3 className="font-heading text-base font-bold text-[#1C1917] border-b border-[#D4C5B0]/60 pb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#7A1C28]" />
                <span>1. Heritage Item & Geographic Details</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2 space-y-1">
                  <label className="text-xs font-bold text-[#1C1917]">
                    Title of Story / Craft / Monument <span className="text-[#7A1C28]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g., Traditional Baori Water Management Songs of Bundi"
                    className="w-full p-3 bg-[#FAF7F2] border border-[#D4C5B0] rounded-xl text-xs text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#7A1C28]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#1C1917]">Heritage Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full p-3 bg-[#FAF7F2] border border-[#D4C5B0] rounded-xl text-xs text-[#1C1917]"
                  >
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#1C1917]">Dialect / Language</label>
                  <input
                    type="text"
                    value={formData.language}
                    onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                    placeholder="e.g., Hadoti, Rajasthani, Braj Bhasha"
                    className="w-full p-3 bg-[#FAF7F2] border border-[#D4C5B0] rounded-xl text-xs text-[#1C1917]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#1C1917]">State</label>
                  <select
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full p-3 bg-[#FAF7F2] border border-[#D4C5B0] rounded-xl text-xs text-[#1C1917]"
                  >
                    {states.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#1C1917]">District / Tehsil</label>
                  <input
                    type="text"
                    value={formData.district}
                    onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                    placeholder="e.g., Bundi District"
                    className="w-full p-3 bg-[#FAF7F2] border border-[#D4C5B0] rounded-xl text-xs text-[#1C1917]"
                  />
                </div>

                <div className="sm:col-span-2 space-y-1">
                  <label className="text-xs font-bold text-[#1C1917]">
                    Description & Narrative Transcript <span className="text-[#7A1C28]">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Provide historical context, the spoken lore, artisan techniques, or details about the community tradition..."
                    className="w-full p-3 bg-[#FAF7F2] border border-[#D4C5B0] rounded-xl text-xs text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#7A1C28]"
                  />
                </div>
              </div>
            </div>

            {/* 2. Media Upload & Verification Certificate */}
            <div className="bg-[#FFFDF9] border-2 border-[#D4C5B0] rounded-2xl p-6 sm:p-8 shadow-xs space-y-4">
              <h3 className="font-heading text-base font-bold text-[#1C1917] border-b border-[#D4C5B0]/60 pb-3 flex items-center gap-2">
                <Upload className="w-4 h-4 text-[#7A1C28]" />
                <span>2. Audio / Visual Media Upload</span>
              </h3>

              <div className="border-2 border-dashed border-[#D4C5B0] rounded-xl p-6 text-center space-y-3 bg-[#FAF7F2]">
                <div className="w-10 h-10 rounded-full bg-[#EADBCE] text-[#7A1C28] flex items-center justify-center mx-auto">
                  <FileAudio className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold text-[#1C1917]">
                    Upload Voice Recording, Photograph, or Field Video
                  </p>
                  <p className="text-[11px] text-[#57534E]">
                    Supported formats: MP3, WAV, M4A, JPEG, PNG, MP4 (Max 50MB)
                  </p>
                </div>
                <input
                  type="file"
                  id="heritage-media-upload"
                  onChange={handleFileChange}
                  accept="audio/*,image/*,video/*"
                  className="hidden"
                />
                <label
                  htmlFor="heritage-media-upload"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#FAF7F2] border border-[#D4C5B0] text-xs font-bold text-[#7A1C28] rounded-lg cursor-pointer hover:bg-[#EADBCE] transition-colors"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Choose File</span>
                </label>
                {selectedFile && (
                  <p className="text-xs text-emerald-700 font-mono font-semibold pt-2">
                    Selected: {selectedFile.name} ({(selectedFile.size / (1024 * 1024)).toFixed(2)} MB)
                  </p>
                )}
              </div>
            </div>

            {/* 3. Contributor Dossier & Consent */}
            <div className="bg-[#FFFDF9] border-2 border-[#D4C5B0] rounded-2xl p-6 sm:p-8 shadow-xs space-y-4">
              <h3 className="font-heading text-base font-bold text-[#1C1917] border-b border-[#D4C5B0]/60 pb-3 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#7A1C28]" />
                <span>3. Contributor Provenance & Ethics Certification</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#1C1917]">
                    Your Name / Organization <span className="text-[#7A1C28]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.contributorName}
                    onChange={(e) => setFormData({ ...formData, contributorName: e.target.value })}
                    placeholder="e.g., Dr. Ramesh Sharma / Jaipur Folk Archive"
                    className="w-full p-3 bg-[#FAF7F2] border border-[#D4C5B0] rounded-xl text-xs text-[#1C1917]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#1C1917]">Role</label>
                  <input
                    type="text"
                    value={formData.contributorRole}
                    onChange={(e) => setFormData({ ...formData, contributorRole: e.target.value })}
                    placeholder="e.g., Heritage Researcher, Citizen Archivist, Village Elder"
                    className="w-full p-3 bg-[#FAF7F2] border border-[#D4C5B0] rounded-xl text-xs text-[#1C1917]"
                  />
                </div>
              </div>

              <div className="p-4 bg-[#FAF7F2] border border-[#D4C5B0] rounded-xl flex items-start gap-3 mt-3">
                <input
                  type="checkbox"
                  id="consent-check"
                  checked={formData.consentGiven}
                  onChange={(e) => setFormData({ ...formData, consentGiven: e.target.checked })}
                  className="mt-0.5 rounded border-[#D4C5B0] text-[#7A1C28] focus:ring-[#7A1C28]"
                />
                <label htmlFor="consent-check" className="text-xs text-[#57534E] leading-relaxed cursor-pointer">
                  I certify that this oral narrative or photograph was recorded with informed consent of the tradition bearer / elder, adheres to ethical cultural preservation guidelines, and is contributed for open public knowledge preservation.
                </label>
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-8 py-3.5 bg-[#7A1C28] hover:bg-[#5A121D] text-white text-xs font-bold rounded-xl shadow-xs transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  <Upload className="w-4 h-4" />
                  <span>{isSubmitting ? 'Archiving & Ingesting...' : 'Submit to National Heritage Archive'}</span>
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
