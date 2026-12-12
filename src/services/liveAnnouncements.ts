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

export type AnnouncementSearchMode = 'live-ai' | 'curated-fallback';

export interface LiveSearchResult {
  announcements: AlertItem[];
  sources: GroundingSource[];
  searchedAt: string;
  mode: AnnouncementSearchMode;
}

export function getCuratedFallbackAnnouncements(): LiveSearchResult {
  const searchedAt = new Date().toISOString();

  const announcements: AlertItem[] = [
    {
      id: 'curated-9771-petrol-relief',
      schemeId: 'petrol-relief-9771',
      isNew: true,
      isAiGrounded: false,
      date: {
        en: 'Active · Official SMS 9771',
        'ur-roman': 'Active · Sarkari SMS 9771',
      },
      categoryLabel: {
        en: 'Fuel & Transport',
        'ur-roman': 'Fuel & Transport',
      },
      title: {
        en: '9771 Petrol Relief & Fuel Subsidy Registration',
        'ur-roman': '9771 Petrol Relief aur Fuel Subsidy Registration',
      },
      detail: {
        en: 'Motorcycle and small-vehicle owners can verify eligibility via SMS to 9771 (format: REG <CNIC> <VehicleNo> <Date>) using our on-device 9771 SMS Code Builder.',
        'ur-roman':
          'Motorbike aur choti gari malikan 9771 par SMS (REG <CNIC> <VehicleNo> <Date>) bhej kar petrol relief ke liye apni ahliyat check kar sakte hain.',
      },
      actionLabel: {
        en: 'Open 9771 Guide',
        'ur-roman': '9771 Guide Dekhein',
      },
      externalUrl: 'https://www.punjab.gov.pk',
      externalDomain: 'punjab.gov.pk',
    },
    {
      id: 'curated-apni-chhat-apna-ghar',
      schemeId: 'apni-chhat-apna-ghar',
      isNew: true,
      isAiGrounded: false,
      date: {
        en: 'Active · Interest-Free Housing',
        'ur-roman': 'Active · Bila-Sood Ghar Qarza',
      },
      categoryLabel: {
        en: 'Interest-Free Loans',
        'ur-roman': 'Interest-Free Loans',
      },
      title: {
        en: 'Apni Chhat Apna Ghar — Up to Rs. 1.5 Million Loan',
        'ur-roman': 'Apni Chhat Apna Ghar — 15 Lakh Tak Bila-Sood Qarza',
      },
      detail: {
        en: 'Interest-free home construction loans up to PKR 15 Lakh with 9-year easy monthly installments for urban (up to 5 marla) and rural (up to 10 marla) plot owners in Punjab.',
        'ur-roman':
          'Shehri 5 marla aur dehi 10 marla plot malikan ke liye 15 lakh rupay tak bila-sood ghar taameer qarza, 9 saal ki aasan qiston ke sath.',
      },
      actionLabel: {
        en: 'View Housing Loan',
        'ur-roman': 'Ghar Qarza Dekhein',
      },
      externalUrl: 'https://acag.punjab.gov.pk',
      externalDomain: 'acag.punjab.gov.pk',
    },
    {
      id: 'curated-asaan-karobar',
      schemeId: 'asaan-karobar-finance',
      isNew: true,
      isAiGrounded: false,
      date: {
        en: 'Active · SME & Youth Business',
        'ur-roman': 'Active · Karobar Qarza',
      },
      categoryLabel: {
        en: 'Interest-Free Loans',
        'ur-roman': 'Interest-Free Loans',
      },
      title: {
        en: 'CM Punjab Asaan Karobar Finance & Card Scheme',
        'ur-roman': 'CM Punjab Asaan Karobar Finance aur Business Card',
      },
      detail: {
        en: 'Interest-free business loans from PKR 1 Million to 30 Million plus Asaan Karobar Cards up to PKR 10 Lakh for Punjab entrepreneurs and small traders.',
        'ur-roman':
          'Punjab ke chotay tajiron aur naujawanon ke liye 10 lakh se 3 crore rupay tak bila-sood karobari qarzay aur Asaan Karobar Card.',
      },
      actionLabel: {
        en: 'View Business Loan',
        'ur-roman': 'Karobar Qarza Dekhein',
      },
      externalUrl: 'https://akf.punjab.gov.pk',
      externalDomain: 'akf.punjab.gov.pk',
    },
    {
      id: 'curated-roshan-gharana-solar',
      schemeId: 'cm-solar-roshan-gharana',
      isNew: true,
      isAiGrounded: false,
      date: {
        en: 'Active · Free & Subsidized Solar',
        'ur-roman': 'Active · Muft aur Sasta Solar',
      },
      categoryLabel: {
        en: 'Energy & Agriculture',
        'ur-roman': 'Energy & Agriculture',
      },
      title: {
        en: 'CM Punjab Roshan Gharana Free Solar Panel Scheme',
        'ur-roman': 'CM Punjab Roshan Gharana Muft Solar Panel Scheme',
      },
      detail: {
        en: 'Free solar systems for households consuming up to 200 units/month and interest-free subsidized solar financing for 201–500 unit protected consumers via Bank of Punjab.',
        'ur-roman':
          'Mahana 200 units tak bijli istamal karne walay gharon ko muft solar system aur 500 units tak sasti bila-sood qiston par solar panels.',
      },
      actionLabel: {
        en: 'View Solar Scheme',
        'ur-roman': 'Solar Scheme Dekhein',
      },
      externalUrl: 'https://cmsolarscheme.punjab.gov.pk',
      externalDomain: 'cmsolarscheme.punjab.gov.pk',
    },
    {
      id: 'curated-bisp-8171',
      schemeId: 'bisp-8171-kafaalat',
      isNew: true,
      isAiGrounded: false,
      date: {
        en: 'Active · Federal 8171 Portal',
        'ur-roman': 'Active · Wafaqi 8171 Portal',
      },
      categoryLabel: {
        en: 'Cash & Rashan',
        'ur-roman': 'Cash & Rashan',
      },
      title: {
        en: 'BISP 8171 Kafaalat & Taleemi Wazaif Payments',
        'ur-roman': 'BISP 8171 Kafaalat aur Taleemi Wazaif Qist',
      },
      detail: {
        en: 'Check quarterly Kafaalat cash assistance and children’s Taleemi Wazaif status by sending your 13-digit CNIC via SMS to 8171 or checking on the official 8171 portal.',
        'ur-roman':
          'Apna 13-hindsi CNIC 8171 par SMS karke ya official 8171 portal par BISP Kafaalat aur bachon ke Taleemi Wazaif ki raqam check karein.',
      },
      actionLabel: {
        en: 'View BISP 8171',
        'ur-roman': 'BISP 8171 Dekhein',
      },
      externalUrl: 'https://8171.bisp.gov.pk',
      externalDomain: '8171.bisp.gov.pk',
    },
  ];

  const sources: GroundingSource[] = [
    { title: 'Punjab Government Portal (punjab.gov.pk)', uri: 'https://www.punjab.gov.pk' },
    { title: 'Apni Chhat Apna Ghar (acag.punjab.gov.pk)', uri: 'https://acag.punjab.gov.pk' },
    { title: 'Asaan Karobar Finance (akf.punjab.gov.pk)', uri: 'https://akf.punjab.gov.pk' },
    { title: 'CM Solar Scheme (cmsolarscheme.punjab.gov.pk)', uri: 'https://cmsolarscheme.punjab.gov.pk' },
    { title: 'BISP 8171 Portal (8171.bisp.gov.pk)', uri: 'https://8171.bisp.gov.pk' },
  ];

  return {
    announcements,
    sources,
    searchedAt,
    mode: 'curated-fallback',
  };
}

export async function fetchLiveGovtAnnouncements(
  lang: Language,
): Promise<LiveSearchResult> {
  try {
    const response = await fetch('/api/announcements', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lang }),
    });

    if (!response.ok) {
      return getCuratedFallbackAnnouncements();
    }

    const rawBody = await response.text();
    const parsed = rawBody ? (JSON.parse(rawBody) as ApiSearchResponse) : null;
    const rawItems = parsed?.announcements ?? [];

    if (!Array.isArray(rawItems) || rawItems.length === 0) {
      return getCuratedFallbackAnnouncements();
    }

    const announcements: AlertItem[] = rawItems.map((item) => ({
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
      mode: 'live-ai',
    };
  } catch {
    return getCuratedFallbackAnnouncements();
  }
}
