import { GoogleGenAI } from '@google/genai';

interface ServerlessRequest {
  method?: string;
  body?: unknown;
}

interface ServerlessResponse {
  setHeader: (name: string, value: string) => void;
  status: (code: number) => ServerlessResponse;
  json: (payload: unknown) => void;
}

interface RawAnnouncement {
  titleEn?: string;
  titleUr?: string;
  categoryLabelEn?: string;
  categoryLabelUr?: string;
  dateLabel?: string;
  summaryEn?: string;
  summaryUr?: string;
  officialUrl?: string;
}

interface ParsedAnnouncement {
  id: string;
  titleEn: string;
  titleUr: string;
  categoryLabelEn: string;
  categoryLabelUr: string;
  dateLabel: string;
  summaryEn: string;
  summaryUr: string;
  officialUrl: string;
  officialDomain: string;
}

interface GroundingSource {
  title: string;
  uri: string;
}

function normalizeOfficialUrl(rawUrl?: string): { url: string; domain: string } {
  const candidate = (rawUrl || '').trim();
  if (!candidate) {
    return { url: 'https://www.punjab.gov.pk', domain: 'punjab.gov.pk' };
  }
  const withProto = /^https?:\/\//i.test(candidate)
    ? candidate
    : `https://${candidate}`;
  try {
    const parsed = new URL(withProto);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return { url: 'https://www.punjab.gov.pk', domain: 'punjab.gov.pk' };
    }
    return {
      url: parsed.toString(),
      domain: parsed.hostname.replace(/^www\./, ''),
    };
  } catch {
    return { url: 'https://www.punjab.gov.pk', domain: 'punjab.gov.pk' };
  }
}

function safeExtractJsonArray(rawText: string): RawAnnouncement[] | null {
  if (!rawText || typeof rawText !== 'string') return null;

  const stripped = rawText
    .replace(/```json\s*/gi, '')
    .replace(/```/g, '')
    .trim();

  const startIdx = stripped.indexOf('[');
  const endIdx = stripped.lastIndexOf(']');
  if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) {
    return null;
  }

  try {
    const parsed = JSON.parse(stripped.slice(startIdx, endIdx + 1));
    return Array.isArray(parsed) ? (parsed as RawAnnouncement[]) : null;
  } catch {
    return null;
  }
}

export default async function handler(
  req: ServerlessRequest,
  res: ServerlessResponse,
) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method && req.method !== 'POST' && req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    res.status(503).json({
      error: 'GEMINI_API_KEY is not configured in Settings > Secrets.',
    });
    return;
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const todayLabel = new Date().toISOString().slice(0, 10);
    const prompt = [
      `Today's date is ${todayLabel}. Search the web for the latest official Pakistani Federal and Punjab Government relief schemes, subsidies, interest-free loans, BISP 8171, Nigehban Ramazan/Relief, Himmat Card, Kisan Card, Green Tractor Scheme, 9771 Petrol/Fuel relief, Maryam Ko Batayn, Roshan Gharana Solar Panels, CM Laptop Scheme, E-Bikes, and Sehat Insaf Card announcements.`,
      `Focus on currently active or newly announced official schemes and policy updates.`,
      `Return ONLY a valid JSON array of 4 to 6 objects with these exact keys:`,
      `- "titleEn": short clear title in English`,
      `- "titleUr": short clear title in simple Roman Urdu`,
      `- "categoryLabelEn": one of "Interest-Free Loans", "Cash & Rashan", "Fuel & Transport", "Energy & Agriculture", "Youth & Health"`,
      `- "categoryLabelUr": Roman Urdu label matching the category`,
      `- "dateLabel": date or status (e.g. "Active · ${todayLabel}" or announcement month/year)`,
      `- "summaryEn": concise 1-2 sentence summary in English including key benefit/eligibility`,
      `- "summaryUr": concise 1-2 sentence summary in simple natural Roman Urdu`,
      `- "officialUrl": official .gov.pk portal URL (or closest official government URL found in search)`,
    ].join('\n');

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const rawText = response.text ?? '';
    const rawChunks =
      response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];

    const sources: GroundingSource[] = [];
    const seenUris = new Set<string>();
    for (const chunk of rawChunks) {
      const uri = chunk.web?.uri;
      const title = chunk.web?.title;
      if (uri && !seenUris.has(uri)) {
        seenUris.add(uri);
        sources.push({ uri, title: title || uri });
      }
    }

    const parsedArray = safeExtractJsonArray(rawText);
    const nowStamp = Date.now();
    let announcements: ParsedAnnouncement[] = [];

    if (parsedArray && parsedArray.length > 0) {
      announcements = parsedArray
        .filter((item) => item && (item.titleEn || item.summaryEn))
        .slice(0, 6)
        .map((item, idx) => {
          const { url, domain } = normalizeOfficialUrl(item.officialUrl);
          return {
            id: `ai-${nowStamp}-${idx}`,
            titleEn: (item.titleEn || 'Government Scheme Update').trim(),
            titleUr: (
              item.titleUr ||
              item.titleEn ||
              'Sarkari Scheme Update'
            ).trim(),
            categoryLabelEn: (
              item.categoryLabelEn || 'Govt Announcement'
            ).trim(),
            categoryLabelUr: (
              item.categoryLabelUr ||
              item.categoryLabelEn ||
              'Sarkari Elan'
            ).trim(),
            dateLabel: (item.dateLabel || `Live · ${todayLabel}`).trim(),
            summaryEn: (item.summaryEn || '').trim(),
            summaryUr: (item.summaryUr || item.summaryEn || '').trim(),
            officialUrl: url,
            officialDomain: domain,
          };
        });
    } else if (rawText.trim()) {
      const firstGovSource =
        sources.find((s) => s.uri.includes('.gov.pk')) ?? sources[0];
      const { url, domain } = normalizeOfficialUrl(firstGovSource?.uri);
      const cleanedSummary = rawText
        .replace(/```json\s*/gi, '')
        .replace(/```/g, '')
        .slice(0, 420)
        .trim();

      announcements = [
        {
          id: `ai-${nowStamp}-0`,
          titleEn: 'Latest Pakistan & Punjab Govt Announcements',
          titleUr: 'Taza Pakistan aur Punjab Sarkari Elanat',
          categoryLabelEn: 'Live Search Summary',
          categoryLabelUr: 'Taza Search Khulasa',
          dateLabel: `Live · ${todayLabel}`,
          summaryEn: cleanedSummary,
          summaryUr: cleanedSummary,
          officialUrl: url,
          officialDomain: domain,
        },
      ];
    }

    res.status(200).json({
      announcements,
      sources: sources.slice(0, 8),
      searchedAt: new Date().toISOString(),
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : 'Failed to fetch live government announcements.';
    res.status(502).json({ error: message });
  }
}
