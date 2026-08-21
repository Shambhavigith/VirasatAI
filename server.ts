import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { HERITAGE_DATABASE } from './src/data/heritageDatabase';
import { ORAL_HISTORIES_DATABASE } from './src/data/oralHistoriesDatabase';
import { HERITAGE_STATS_DATA } from './src/data/dashboardData';
import { searchKnowledgeBase, buildHeritageContextBlock } from './src/services/retrievalService';
import { CommunityContribution } from './src/types';

dotenv.config();

const PORT = 3000;

// Lazy initialization of Gemini client
let geminiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!geminiClient && process.env.GEMINI_API_KEY) {
    geminiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return geminiClient;
}

// In-memory store for community contributions during demo
const userContributions: CommunityContribution[] = [
  {
    id: 'contrib-demo-01',
    title: 'The Sacred Baoli of Abhaneri & Village Water Songs',
    state: 'Rajasthan',
    district: 'Dausa',
    villageCity: 'Abhaneri',
    language: 'Rajasthani / Hindi',
    category: 'Folk Tradition',
    description: 'Oral memories and songs sung by elder village women during the cleaning of the stepwell before monsoons.',
    mediaType: 'audio',
    fileName: 'abhaneri_baoli_cleaning_song.mp3',
    fileSize: '4.8 MB',
    contributorName: 'Pooja Meena',
    contributorRole: 'Local Heritage Volunteer',
    consentGiven: true,
    status: 'EXPERT_REVIEW',
    submittedAt: '2026-03-01T10:30:00Z',
    estimatedReviewDays: 3,
    extractedKeywords: ['Chand Baoli', 'Water Conservation', 'Monsoon Songs', 'Abhaneri'],
    assignedArchivist: 'Dr. S. Sharma (ASI Jaipur Circle)'
  }
];

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '25mb' }));
  app.use(express.urlencoded({ extended: true, limit: '25mb' }));

  // 1. Health check & AI Connectivity
  app.get('/api/health', (req, res) => {
    const isAiConnected = Boolean(process.env.GEMINI_API_KEY);
    res.json({
      status: 'ok',
      isAiConnected,
      totalRecords: HERITAGE_DATABASE.length,
      totalOralHistories: ORAL_HISTORIES_DATABASE.length,
      mode: isAiConnected ? 'GEMINI_LIVE_CONNECTED' : 'LOCAL_DEMO_ENGINE'
    });
  });

  // 2. Heritage Knowledge Base search & filter
  app.get('/api/heritage', (req, res) => {
    const { query, category, state, region, language, verificationStatus } = req.query;
    let records = [...HERITAGE_DATABASE];

    if (category && category !== 'All') {
      records = records.filter(r => r.category.toLowerCase() === String(category).toLowerCase());
    }
    if (state && state !== 'All') {
      records = records.filter(r => r.state.toLowerCase() === String(state).toLowerCase());
    }
    if (region && region !== 'All') {
      records = records.filter(r => r.region.toLowerCase() === String(region).toLowerCase());
    }
    if (language && language !== 'All') {
      records = records.filter(r => r.language.toLowerCase().includes(String(language).toLowerCase()));
    }
    if (verificationStatus && verificationStatus !== 'All') {
      records = records.filter(r => r.verificationStatus === verificationStatus);
    }
    if (query && String(query).trim()) {
      const q = String(query).toLowerCase();
      records = records.filter(
        r =>
          r.title.toLowerCase().includes(q) ||
          r.titleHindi.includes(q) ||
          r.tags.some(t => t.toLowerCase().includes(q)) ||
          r.state.toLowerCase().includes(q) ||
          r.district.toLowerCase().includes(q) ||
          r.summary.toLowerCase().includes(q)
      );
    }

    res.json({ records, count: records.length });
  });

  // 3. Single Heritage Record
  app.get('/api/heritage/:id', (req, res) => {
    const record = HERITAGE_DATABASE.find(r => r.id === req.params.id);
    if (!record) {
      return res.status(404).json({ error: 'Heritage record not found' });
    }
    const related = HERITAGE_DATABASE.filter(r => record.relatedHeritageIds.includes(r.id));
    res.json({ record, related });
  });

  // 4. Oral Histories
  app.get('/api/oral-histories', (req, res) => {
    const { language, category } = req.query;
    let list = [...ORAL_HISTORIES_DATABASE];
    if (language && language !== 'All') {
      list = list.filter(o => o.language.toLowerCase().includes(String(language).toLowerCase()));
    }
    res.json({ oralHistories: list, count: list.length });
  });

  app.get('/api/oral-histories/:id', (req, res) => {
    const record = ORAL_HISTORIES_DATABASE.find(o => o.id === req.params.id);
    if (!record) {
      return res.status(404).json({ error: 'Oral history recording not found' });
    }
    res.json({ oralHistory: record });
  });

  // 5. Community Contribution API
  app.post('/api/contribute', (req, res) => {
    const {
      title,
      state,
      district,
      villageCity,
      language,
      category,
      description,
      mediaType,
      fileName,
      fileSize,
      contributorName,
      contributorRole,
      consentGiven
    } = req.body;

    if (!title || !state || !description || !contributorName) {
      return res.status(400).json({ error: 'Missing required fields for contribution.' });
    }

    const newContrib: CommunityContribution = {
      id: `contrib-${Date.now()}`,
      title,
      state,
      district: district || state,
      villageCity: villageCity || '',
      language: language || 'Hindi',
      category: category || 'Oral History',
      description,
      mediaType: mediaType || 'audio',
      fileName: fileName || 'community_recording.mp3',
      fileSize: fileSize || '3.2 MB',
      contributorName,
      contributorRole: contributorRole || 'Community Contributor',
      consentGiven: Boolean(consentGiven),
      status: 'AI_PROCESSING',
      submittedAt: new Date().toISOString(),
      estimatedReviewDays: 5,
      extractedKeywords: [category, state, language, 'Community Archive'].filter(Boolean),
      assignedArchivist: 'Virasat AI National Heritage Verification Board'
    };

    userContributions.unshift(newContrib);

    res.json({
      success: true,
      contribution: newContrib,
      message: 'Contribution successfully received into digital preservation queue.'
    });
  });

  app.get('/api/contributions', (req, res) => {
    res.json({ contributions: userContributions });
  });

  // 6. Heritage Dashboard Stats
  app.get('/api/dashboard/stats', (req, res) => {
    res.json({ stats: HERITAGE_STATS_DATA });
  });

  // 7. AI Heritage Guide RAG Endpoint with Gemini
  app.post('/api/heritage/ask', async (req, res) => {
    const startTime = Date.now();
    const { query, language = 'en', topK = 4 } = req.body;

    if (!query || typeof query !== 'string' || !query.trim()) {
      return res.status(400).json({ error: 'Query parameter is required' });
    }

    const LANGUAGE_NAMES: Record<string, { english: string; native: string }> = {
      en: { english: 'English', native: 'English' },
      hi: { english: 'Hindi', native: 'हिन्दी' },
      bn: { english: 'Bengali', native: 'বাংলা' },
      mr: { english: 'Marathi', native: 'मराठी' },
      te: { english: 'Telugu', native: 'తెలుగు' },
      ta: { english: 'Tamil', native: 'தமிழ்' },
      gu: { english: 'Gujarati', native: 'ગુજરાતી' },
      kn: { english: 'Kannada', native: 'ಕನ್ನಡ' },
      ml: { english: 'Malayalam', native: 'മലയാളം' },
      pa: { english: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
      or: { english: 'Odia', native: 'ଓଡ଼ିଆ' },
      as: { english: 'Assamese', native: 'অসমীয়া' },
      sa: { english: 'Sanskrit', native: 'संस्कृतम्' },
    };

    const targetLangKey = String(language).toLowerCase();
    const langMeta = LANGUAGE_NAMES[targetLangKey] || LANGUAGE_NAMES.en;
    const selectedLang = targetLangKey in LANGUAGE_NAMES ? targetLangKey : 'en';

    // Step 1 & 2: Local RAG Retrieval from 30+ structured records
    const retrievedMatches = searchKnowledgeBase(query, Number(topK) || 4);
    const contextBlock = buildHeritageContextBlock(retrievedMatches, selectedLang);

    const sources = Array.from(
      new Map(
        retrievedMatches.flatMap(m => m.record.sources).map(s => [s.title, s])
      ).values()
    );

    const relatedHeritage = retrievedMatches.slice(0, 3).map(m => ({
      id: m.record.id,
      title: m.record.title,
      titleHindi: m.record.titleHindi,
      category: m.record.category,
      state: m.record.state,
      imageUrl: m.record.images[0]?.url || 'https://images.unsplash.com/photo-1603288967390-e37a7b8e5c1d?w=400'
    }));

    let answerText = '';
    let isAiConnected = false;

    // Check if Gemini is available
    const ai = getGeminiClient();

    if (ai) {
      try {
        const systemInstruction = `You are Virasat AI, an authoritative, culturally respectful and fact-verified digital heritage guide for India's monuments, arts, textiles, oral folklore, and living traditions.
Answer questions accurately using the supplied heritage context.
Do not invent historical facts or introduce unsupported claims.
If the supplied context does not contain enough information, state that clearly and provide what is verified from archival records.
Format your answer elegantly with Markdown headings, bullet points, and cultural context.
Respond strictly in ${langMeta.native} (${langMeta.english}) using the proper native script.
When historical sources are supplied, ground the response in those verified sources.`;

        const userPrompt = `HERITAGE ARCHIVAL CONTEXT:
${contextBlock}

USER QUESTION:
${query}

REQUESTED RESPONSE LANGUAGE:
${langMeta.native} (${langMeta.english})`;

        const geminiResponse = await ai.models.generateContent({
          model: 'gemini-3.7-flash',
          contents: userPrompt,
          config: {
            systemInstruction,
            temperature: 0.2, // Low temperature for factual precision
          }
        });

        if (geminiResponse.text) {
          answerText = geminiResponse.text;
          isAiConnected = true;
        }
      } catch (err: unknown) {
        console.error('Gemini API execution error (falling back to grounded synthesis):', err);
      }
    }

    // Grounded fallback generation if API key is not present or failed
    if (!answerText) {
      const topRecord = retrievedMatches[0]?.record;
      if (topRecord) {
        if (selectedLang === 'hi') {
          answerText = `### ${topRecord.titleHindi} (${topRecord.title})

${topRecord.contentHindi}

#### 🏛️ ऐतिहासिक एवं सांस्कृतिक महत्व
${topRecord.historicalSignificance}

**सांस्कृतिक संदर्भ:** ${topRecord.culturalSignificance}

*यह जानकारी ${topRecord.provenance} और संबंधित पुरातात्विक अभिलेखों से प्रमाणित है।*`;
        } else {
          answerText = `### ${topRecord.title} (${topRecord.state}, India)

${topRecord.content}

#### 🏛️ Historical & Cultural Significance
${topRecord.historicalSignificance}

**Cultural Context:** ${topRecord.culturalSignificance}

*This heritage documentation is officially grounded in records from ${topRecord.sources[0]?.title || topRecord.provenance}.*`;
        }
      } else {
        answerText = selectedLang === 'hi'
          ? 'विरासत एआई के रिकॉर्ड में इस विषय पर अभी पर्याप्त दस्तावेज उपलब्ध नहीं हैं। कृपया भारत के स्मारकों, कलाओं, वस्त्रों या मौखिक इतिहास के बारे में पूछें।'
          : 'The available heritage records in Virasat AI do not provide sufficient information for this specific query. Please try searching for recognized monuments, crafts, traditions, or oral histories.';
      }
    }

    const searchTimeMs = Date.now() - startTime;

    res.json({
      query,
      requestedLanguage: selectedLang,
      languageName: langMeta.native,
      answer: answerText,
      retrievedRecords: retrievedMatches,
      sources,
      relatedHeritage,
      pipelineTrace: {
        searchTimeMs,
        recordsScanned: HERITAGE_DATABASE.length,
        recordsRetrievedCount: retrievedMatches.length,
        modelUsed: isAiConnected ? 'Gemini 3.7 Flash (Server-Side Grounded RAG)' : 'Virasat AI Grounded Deterministic Engine',
        groundedSourcesCount: sources.length,
        isAiConnected
      }
    });
  });

  // Vite Middleware Setup
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Virasat AI Full-Stack Server running at http://localhost:${PORT}`);
  });
}

startServer();
