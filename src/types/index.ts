export type HeritageCategory =
  | 'Monument'
  | 'Craft'
  | 'Festival'
  | 'Folk Tradition'
  | 'Oral History'
  | 'Architecture'
  | 'Music'
  | 'Dance'
  | 'Cuisine';

export type VerificationStatus = 'VERIFIED' | 'COMMUNITY' | 'AI_RECONSTRUCTION';

export interface HeritageSource {
  title: string;
  type: 'Archaeological Survey of India' | 'UNESCO World Heritage' | 'National Museum Archive' | 'State Gazetteer' | 'Academic Publication' | 'Community Oral Archive' | 'Field Documentation' | string;
  url?: string;
  date?: string;
  archiveId?: string;
  archiveRef?: string;
  archiveReference?: string;
  institution?: string;
  provenanceNotes?: string;
}

export interface HeritageImage {
  url: string;
  title: string;
  credit: string;
  license: string;
  year?: string;
  isAiReconstruction?: boolean;
  imageType?: 'internet' | 'generated' | 'reconstruction';
  caption?: string;
  source?: string;
}

export interface AiReconstructionInfo {
  enabled: boolean;
  historicalPeriod: string;
  originalStateDescription: string;
  reconstructionDescription: string;
  archivalSources: string[];
  archivalImageUrl: string;
  reconstructedImageUrl: string;
  academicConsultants: string;
}

export interface HeritageRecord {
  id: string;
  title: string;
  titleHindi: string;
  state: string;
  district: string;
  region: 'North' | 'South' | 'East' | 'West' | 'Central' | 'Northeast';
  category: HeritageCategory;
  period: string;
  yearBuilt?: string;
  language: string;
  tags: string[];
  summary: string;
  summaryHindi: string;
  content: string;
  contentHindi: string;
  historicalSignificance: string;
  culturalSignificance: string;
  architecturalStyle?: string;
  threatLevel?: 'Stable' | 'Vulnerable' | 'Endangered' | 'Critically Endangered';
  coordinates: {
    lat: number;
    lng: number;
  };
  latitude?: number;
  longitude?: number;
  images: HeritageImage[];
  audioUrl?: string;
  audioTitle?: string;
  audioDuration?: string;
  videoUrl?: string;
  videoTitle?: string;
  sources: HeritageSource[];
  verificationStatus: VerificationStatus;
  provenance: string;
  contributor?: string;
  verifiedBy?: string;
  lastUpdated: string;
  aiReconstruction?: AiReconstructionInfo;
  relatedHeritageIds: string[];
}

export interface OralHistoryRecord {
  id: string;
  title: string;
  titleHindi: string;
  recordingType: 'Oral Folk Tale' | 'Traditional Ballad' | 'Craft Memory' | 'Ritual Narrative' | 'Historical Eyewitness' | 'Village Lore';
  language: string;
  dialect?: string;
  speakerName: string;
  speakerAge: number;
  speakerRole: string;
  location: string;
  district: string;
  state: string;
  audioUrl: string;
  duration: string;
  durationSeconds: number;
  transcript: string;
  transcriptHindi?: string;
  translationEn: string;
  summary: string;
  tags: string[];
  contributor: string;
  verificationStatus: VerificationStatus;
  recordedDate: string;
  preservationDate: string;
  heritageIdReference?: string;
  imageUrl?: string;
  imageCredit?: string;
}

export interface RagRecordMatch {
  record: HeritageRecord;
  score: number;
  relevancePercent: number;
  matchedFields: string[];
}

export interface RagRetrievalResponse {
  query: string;
  requestedLanguage: 'en' | 'hi';
  answer: string;
  retrievedRecords: RagRecordMatch[];
  sources: HeritageSource[];
  relatedHeritage: Array<{
    id: string;
    title: string;
    titleHindi: string;
    category: HeritageCategory;
    state: string;
    imageUrl: string;
  }>;
  pipelineTrace: {
    searchTimeMs: number;
    recordsScanned: number;
    recordsRetrievedCount: number;
    modelUsed: string;
    groundedSourcesCount: number;
    isAiConnected: boolean;
  };
}

export type RagResponse = RagRetrievalResponse;

export interface CommunityContribution {
  id: string;
  title: string;
  state: string;
  district: string;
  villageCity: string;
  language: string;
  category: HeritageCategory | string;
  description: string;
  mediaType: 'audio' | 'image' | 'video';
  mediaUrl?: string;
  fileName?: string;
  fileSize?: string;
  contributorName: string;
  contributorRole?: string;
  consentGiven: boolean;
  status: 'SUBMITTED' | 'AI_PROCESSING' | 'METADATA_EXTRACTION' | 'EXPERT_REVIEW' | 'VERIFIED' | 'PENDING';
  submittedAt: string;
  estimatedReviewDays: number;
  extractedKeywords?: string[];
  assignedArchivist?: string;
}

export interface HeritageStats {
  totalRecords: number;
  verifiedRecords: number;
  communityContributions: number;
  oralHistories: number;
  statesCovered: number;
  languagesCovered: number;
  byState: Array<{ state: string; count: number; region: string }>;
  byCategory: Array<{ category: HeritageCategory | string; count: number }>;
  byVerification: Array<{ status: string; count: number; fill: string }>;
  byLanguage: Array<{ language: string; count: number }>;
  preservationTimeline: Array<{ year: string; records: number; oralHistories: number }>;
  documentationGaps: Array<{
    region: string;
    state: string;
    heritageDensity: 'High' | 'Very High' | 'Moderate' | string;
    digitizationStatus: 'Low' | 'Moderate' | 'Critical Gap' | string;
    priorityFocus: string;
    recommendedAction: string;
  }>;
}
