import type { AlertItem, GroundingSource, Language } from '../types/scheme';

interface ApiAnnouncement {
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

interface ApiSearchResponse {
  announcements?: ApiAnnouncement[];
  sources?: GroundingSource[];
  searchedAt?: string;
  error?: string;
}

export interface LiveSearchResult {
  announcements: AlertItem[];
  sources: GroundingSource[];
  searchedAt: string;
}

export async function fetchLiveGovtAnnouncements(
  lang: Language,
): Promise<LiveSearchResult> {
  const response = await fetch('/api/announcements/search', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ lang }),
  });

  const rawBody = await response.text();
  let parsed: ApiSearchResponse | null = null;

  try {
    parsed = rawBody ? (JSON.parse(rawBody) as ApiSearchResponse) : null;
  } catch {
    throw new Error(
      response.ok
        ? 'Received an unexpected response format from the announcements service.'
        : `Announcements service unavailable (${response.status}). Please try again shortly.`,
    );
  }

  if (!response.ok) {
    throw new Error(
      parsed?.error || `Announcements request failed (${response.status}).`,
    );
  }

  const announcements: AlertItem[] = (parsed?.announcements ?? []).map((item) => ({
    id: item.id,
    isNew: true,
    isAiGrounded: true,
    date: {
      en: item.dateLabel,
      'ur-roman': item.dateLabel,
    },
    categoryLabel: {
      en: item.categoryLabelEn,
      'ur-roman': item.categoryLabelUr,
    },
    title: {
      en: item.titleEn,
      'ur-roman': item.titleUr,
    },
    detail: {
      en: item.summaryEn,
      'ur-roman': item.summaryUr,
    },
    externalUrl: item.officialUrl,
    externalDomain: item.officialDomain,
  }));

  return {
    announcements,
    sources: parsed?.sources ?? [],
    searchedAt: parsed?.searchedAt || new Date().toISOString(),
  };
}
