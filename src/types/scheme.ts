export type Language = 'en' | 'ur-roman';

export type CategoryId =
  | 'all'
  | 'loans'
  | 'cash-rashan'
  | 'fuel-transport'
  | 'energy-agri'
  | 'youth-health';

export interface BilingualText {
  en: string;
  'ur-roman': string;
}

export interface SmsConfig {
  shortCode: string;
  keyword: string;
  smsUri: string;
  sampleBody: string;
  supportsVehicleBuilder?: boolean;
  instruction: BilingualText;
}

export interface SchemeItem {
  id: string;
  category: Exclude<CategoryId, 'all'>;
  scope: BilingualText;
  authority: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  benefitSummary: BilingualText;
  statusText: BilingualText;
  statusTone: 'open' | 'rolling' | 'verification';
  lastUpdated: BilingualText;
  eligibility: BilingualText[];
  documents: BilingualText[];
  steps: BilingualText[];
  smsConfig?: SmsConfig;
  helpline?: string;
  officialPortalUrl: string;
  officialPortalDomain: string;
  keywords: string[];
  isCustom?: boolean;
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface AlertItem {
  id: string;
  schemeId?: string;
  date: BilingualText;
  categoryLabel: BilingualText;
  title: BilingualText;
  detail: BilingualText;
  actionLabel?: BilingualText;
  externalUrl?: string;
  externalDomain?: string;
  isNew?: boolean;
  isAiGrounded?: boolean;
}
