import { GoogleGenAI } from '@google/genai';
import type { AlertItem, GroundingSource } from '../types/scheme';

const STORAGE_USER_API_KEY = 'sahulat_portal_gemini_key';

interface RawAiAnnouncement {
  titleEn?: string;
  titleUr?: string;
  categoryLabelEn?: string;
  categoryLabelUr?: string;
  dateLabel?: string;
  summaryEn?: string;
  summaryUr?: string;
  officialUrl?: string;
}

export interface LiveSearchResult {
  announcements: AlertItem[];
  sources: GroundingSource[];
  searchedAt: string;
  mode: 'live-ai' | 'curated-fallback';
}

export function getEnvApiKey(): string {
  const raw =
    typeof import.meta !== 'undefined' && import.meta.env
      ? (import.meta.env.VITE_GEMINI_API_KEY as string | undefined)
      : undefined;
  const trimmed = (raw || '').trim();
  if (!trimmed || trimmed === 'MY_GEMINI_API_KEY') return '';
  return trimmed;
}

export function getSavedUserApiKey(): string {
  try {
    return (window.localStorage.getItem(STORAGE_USER_API_KEY) || '').trim();
  } catch {
    return '';
  }
}

export function saveUserApiKey(key: string): void {
  try {
    const trimmed = key.trim();
    if (trimmed) {
      window.localStorage.setItem(STORAGE_USER_API_KEY, trimmed);
    } else {
      window.localStorage.removeItem(STORAGE_USER_API_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function getEffectiveApiKey(): string {
  return getEnvApiKey() || getSavedUserApiKey();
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

export function safeExtractJsonArray(rawText: string): RawAiAnnouncement[] | null {
  if (!rawText || typeof rawText !== 'string') return null;

  // Strip markdown backtick code fences safely
  const stripped = rawText
    .replace(/```json\s*/gi, '')
    .replace(/```/g, '')
    .trim();

  // Guard against accidental HTML responses
  if (stripped.startsWith('<') || stripped.toLowerCase().startsWith('the page')) {
    return null;
  }

  const startIdx = stripped.indexOf('[');
  const endIdx = stripped.lastIndexOf(']');
  if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) {
    return null;
  }

  const slice = stripped.slice(startIdx, endIdx + 1);
  try {
    const parsed = JSON.parse(slice);
    return Array.isArray(parsed) ? (parsed as RawAiAnnouncement[]) : null;
  } catch {
    return null;
  }
}

export function getCuratedFallbackAnnouncements(): LiveSearchResult {
  const todayLabel = new Date().toISOString().slice(0, 10);
  const announcements: AlertItem[] = [
    {
      id: `curated-${Date.now()}-1`,
      schemeId: 'petrol-relief-9771',
      isNew: true,
      date: {
        en: `Curated Update · ${todayLabel}`,
        'ur-roman': `Taza Khulasa · ${todayLabel}`,
      },
      categoryLabel: {
        en: 'Fuel & Transport',
        'ur-roman': 'Fuel & Transport',
      },
      title: {
        en: '9771 Petrol Relief & CM E-Bike Verification Active',
        'ur-roman': '9771 Petrol Relief aur CM E-Bike Tasdeeq Jari Hai',
      },
      detail: {
        en: 'Eligible motorcycle and rickshaw commuters can generate their REG SMS locally and submit to 9771 from a CNIC-registered SIM.',
        'ur-roman': 'Mustahiq bike aur rickshaw sawar apni SIM se 9771 par REG SMS bhej kar fuel relief hasil kar saktay hain.',
      },
      externalUrl: 'https://www.punjab.gov.pk',
      externalDomain: 'punjab.gov.pk',
    },
    {
      id: `curated-${Date.now()}-2`,
      schemeId: 'bisp-8171-kafaalat',
      isNew: true,
      date: {
        en: `Curated Update · ${todayLabel}`,
        'ur-roman': `Taza Khulasa · ${todayLabel}`,
      },
      categoryLabel: {
        en: 'Cash & Rashan',
        'ur-roman': 'Cash & Rashan',
      },
      title: {
        en: 'BISP 8171 Kafalat, Nigehban PSER & Himmat Card Stipends Open',
        'ur-roman': 'BISP 8171 Kafalat, Nigehban PSER aur Himmat Card Imdad Jari',
      },
      detail: {
        en: 'Verify household eligibility via 8171.bisp.gov.pk, complete PSER at pser.punjab.gov.pk for Nigehban Relief, or check DPMIS for Himmat Card.',
        'ur-roman': '8171.bisp.gov.pk par BISP status check karein aur Nigehban rashan ke liye pser.punjab.gov.pk par survey mukammal karein.',
      },
      externalUrl: 'https://8171.bisp.gov.pk',
      externalDomain: '8171.bisp.gov.pk',
    },
    {
      id: `curated-${Date.now()}-3`,
      schemeId: 'green-tractor-punjab',
      isNew: true,
      date: {
        en: `Curated Update · ${todayLabel}`,
        'ur-roman': `Taza Khulasa · ${todayLabel}`,
      },
      categoryLabel: {
        en: 'Energy & Agriculture',
        'ur-roman': 'Energy & Agriculture',
      },
      title: {
        en: 'Roshan Gharana Solar, Kisan Card (8070) & Green Tractor PKR 1M Subsidy',
        'ur-roman': 'Roshan Gharana Solar, Kisan Card (8070) aur Green Tractor 10 Lakh Subsidy',
      },
      detail: {
        en: 'Farmers can apply for Kisan Card input loans (SMS PKC to 8070) and Green Tractor subsidy on gts.punjab.gov.pk; domestic meters apply on cmsolarscheme.punjab.gov.pk.',
        'ur-roman': 'Kisan 8070 aur gts.punjab.gov.pk par apply karein jabke gharelu bijli sarifeen cmsolarscheme.punjab.gov.pk par solar ke liye apply karein.',
      },
      externalUrl: 'https://gts.punjab.gov.pk',
      externalDomain: 'gts.punjab.gov.pk',
    },
    {
      id: `curated-${Date.now()}-4`,
      schemeId: 'apni-chhat-apna-ghar',
      isNew: false,
      date: {
        en: `Curated Update · ${todayLabel}`,
        'ur-roman': `Taza Khulasa · ${todayLabel}`,
      },
      categoryLabel: {
        en: 'Interest-Free Loans',
        'ur-roman': 'Bila-Sood Qarzay',
      },
      title: {
        en: 'Asaan Karobar Finance & Apni Chhat Apna Ghar 0% Loans Active',
        'ur-roman': 'Asaan Karobar aur Apni Chhat Apna Ghar Bila-Sood Qarzay Khulay Hain',
      },
      detail: {
        en: 'Apply online for interest-free housing construction loans (PKR 1.5M) on acag.punjab.gov.pk and SME business loans on akf.punjab.gov.pk.',
        'ur-roman': 'Ghar tameer qarzay ke liye acag.punjab.gov.pk aur karobar qarzay ke liye akf.punjab.gov.pk par darkhwast dein.',
      },
      externalUrl: 'https://acag.punjab.gov.pk',
      externalDomain: 'acag.punjab.gov.pk',
    },
  ];

  const sources: GroundingSource[] = [
    { title: 'Government of Punjab Official Portal', uri: 'https://www.punjab.gov.pk' },
    { title: 'BISP 8171 Web Portal', uri: 'https://8171.bisp.gov.pk' },
    { title: 'Apni Chhat Apna Ghar Portal', uri: 'https://acag.punjab.gov.pk' },
    { title: 'CM Green Tractor Portal', uri: 'https://gts.punjab.gov.pk' },
  ];

  return {
    announcements,
    sources,
    searchedAt: new Date().toISOString(),
    mode: 'curated-fallback',
  };
}

export async function fetchLiveGovtAnnouncements(
  apiKey: string,
): Promise<LiveSearchResult> {
  const ai = new GoogleGenAI({ apiKey });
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
    model: 'gemini-2.5-flash',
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
  let announcements: AlertItem[] = [];

  if (parsedArray && parsedArray.length > 0) {
    announcements = parsedArray
      .filter((item) => item && (item.titleEn || item.summaryEn))
      .slice(0, 6)
      .map((item, idx) => {
        const { url, domain } = normalizeOfficialUrl(item.officialUrl);
        return {
          id: `ai-${nowStamp}-${idx}`,
          isNew: true,
          isAiGrounded: true,
          date: {
            en: (item.dateLabel || `Live · ${todayLabel}`).trim(),
            'ur-roman': (item.dateLabel || `Live · ${todayLabel}`).trim(),
          },
          categoryLabel: {
            en: (item.categoryLabelEn || 'Govt Announcement').trim(),
            'ur-roman': (
              item.categoryLabelUr ||
              item.categoryLabelEn ||
              'Sarkari Elan'
            ).trim(),
          },
          title: {
            en: (item.titleEn || 'Government Scheme Update').trim(),
            'ur-roman': (
              item.titleUr ||
              item.titleEn ||
              'Sarkari Scheme Update'
            ).trim(),
          },
          detail: {
            en: (item.summaryEn || '').trim(),
            'ur-roman': (item.summaryUr || item.summaryEn || '').trim(),
          },
          externalUrl: url,
          externalDomain: domain,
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
        isNew: true,
        isAiGrounded: true,
        date: {
          en: `Live · ${todayLabel}`,
          'ur-roman': `Live · ${todayLabel}`,
        },
        categoryLabel: {
          en: 'Live Search Summary',
          'ur-roman': 'Taza Search Khulasa',
        },
        title: {
          en: 'Latest Pakistan & Punjab Govt Announcements',
          'ur-roman': 'Taza Pakistan aur Punjab Sarkari Elanat',
        },
        detail: {
          en: cleanedSummary,
          'ur-roman': cleanedSummary,
        },
        externalUrl: url,
        externalDomain: domain,
      },
    ];
  }

  return {
    announcements,
    sources: sources.slice(0, 8),
    searchedAt: new Date().toISOString(),
    mode: 'live-ai',
  };
}
