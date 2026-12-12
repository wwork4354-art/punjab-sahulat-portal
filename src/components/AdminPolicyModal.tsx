import { KeyRound, Megaphone, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import type { AlertItem, CategoryId, Language, SchemeItem } from '../types/scheme';
import { UI_COPY } from '../data/uiCopy';

interface AdminPolicyModalProps {
  isOpen: boolean;
  lang: Language;
  isUnlocked: boolean;
  onUnlock: () => void;
  onClose: () => void;
  onPublish: (scheme: SchemeItem, alert: AlertItem, sendPush: boolean) => void;
}

const ADMIN_PIN = '7860';

const CATEGORY_OPTIONS: Exclude<CategoryId, 'all'>[] = [
  'loans',
  'cash-rashan',
  'fuel-transport',
  'energy-agri',
  'youth-health',
];

function sanitizePortalUrl(raw: string): { url: string; domain: string } {
  const trimmed = raw.trim() || 'https://www.punjab.gov.pk';
  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  try {
    const parsed = new URL(withProtocol);
    return {
      url: parsed.toString(),
      domain: parsed.hostname.replace(/^www\./, ''),
    };
  } catch {
    return {
      url: 'https://www.punjab.gov.pk',
      domain: 'punjab.gov.pk',
    };
  }
}

export function AdminPolicyModal({
  isOpen,
  lang,
  isUnlocked,
  onUnlock,
  onClose,
  onPublish,
}: AdminPolicyModalProps) {
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  const [category, setCategory] = useState<Exclude<CategoryId, 'all'>>('cash-rashan');
  const [titleEn, setTitleEn] = useState('');
  const [titleUr, setTitleUr] = useState('');
  const [benefit, setBenefit] = useState('');
  const [summary, setSummary] = useState('');
  const [portalUrl, setPortalUrl] = useState('https://www.punjab.gov.pk');
  const [smsCode, setSmsCode] = useState('');
  const [smsKeyword, setSmsKeyword] = useState('REG');
  const [eligibilityText, setEligibilityText] = useState(
    'Valid Pakistani CNIC and verified household record\nMonthly income within official scheme threshold',
  );
  const [documentsText, setDocumentsText] = useState(
    'Original 13-digit CNIC\nRegistered active mobile SIM',
  );
  const [sendPush, setSendPush] = useState(true);

  const copy = UI_COPY[lang];

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePinSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === ADMIN_PIN) {
      setPinError('');
      setPinInput('');
      onUnlock();
    } else {
      setPinError(copy.adminModal.wrongPinError);
    }
  };

  const handlePublishSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanTitleEn = titleEn.trim();
    if (!cleanTitleEn) return;

    const cleanTitleUr = titleUr.trim() || cleanTitleEn;
    const cleanBenefit = benefit.trim() || 'Official Govt Relief Program';
    const cleanSummary =
      summary.trim() ||
      'Newly announced government policy update. Verify eligibility and apply via official .gov.pk portal.';

    const { url, domain } = sanitizePortalUrl(portalUrl);
    const id = `custom-${Date.now()}`;
    const cleanSmsCode = smsCode.replace(/\D/g, '').slice(0, 6);
    const cleanKeyword = smsKeyword.trim().toUpperCase();

    const eligibilityLines = eligibilityText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    const documentLines = documentsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const newScheme: SchemeItem = {
      id,
      category,
      isCustom: true,
      scope: { en: 'Published Policy Update', 'ur-roman': 'Taza Sarkari Elan' },
      authority: { en: 'Govt Policy Portal', 'ur-roman': 'Sarkari Policy Portal' },
      title: { en: cleanTitleEn, 'ur-roman': cleanTitleUr },
      subtitle: { en: cleanSummary, 'ur-roman': cleanSummary },
      benefitSummary: { en: cleanBenefit, 'ur-roman': cleanBenefit },
      statusText: { en: 'Newly Published', 'ur-roman': 'Abhi Shaya Shuda' },
      statusTone: 'open',
      lastUpdated: { en: 'Just Announced', 'ur-roman': 'Abhi Elan Hua' },
      eligibility: (eligibilityLines.length > 0
        ? eligibilityLines
        : ['Valid Pakistani CNIC required']
      ).map((line) => ({ en: line, 'ur-roman': line })),
      documents: (documentLines.length > 0
        ? documentLines
        : ['Original CNIC & active mobile SIM']
      ).map((line) => ({ en: line, 'ur-roman': line })),
      steps: [
        {
          en: `Open the official portal (${domain}) and review latest guidelines.`,
          'ur-roman': `Official portal (${domain}) kholein aur taza hidayat parhein.`,
        },
        ...(cleanSmsCode
          ? [
              {
                en: `Send ${cleanKeyword ? `${cleanKeyword} ` : ''}<CNIC> via SMS to ${cleanSmsCode} from your own SIM.`,
                'ur-roman': `Apni SIM se ${cleanSmsCode} par ${cleanKeyword ? `${cleanKeyword} ` : ''}<CNIC> SMS bhejein.`,
              },
            ]
          : []),
        {
          en: 'Keep confirmation message or tracking ID safe for disbursement.',
          'ur-roman': 'Tasdeeqi message ya tracking number mehfooz rakhein.',
        },
      ],
      ...(cleanSmsCode
        ? {
            smsConfig: {
              shortCode: cleanSmsCode,
              keyword: cleanKeyword,
              smsUri: `sms:${cleanSmsCode}?body=${encodeURIComponent(
                cleanKeyword ? `${cleanKeyword} ` : '',
              )}`,
              sampleBody: `${cleanKeyword ? `${cleanKeyword} ` : ''}3520212345671`,
              supportsVehicleBuilder: cleanSmsCode === '9771',
              instruction: {
                en: `Opens SMS to ${cleanSmsCode}${cleanKeyword ? ` with "${cleanKeyword} "` : ''} — add your 13-digit CNIC before sending.`,
                'ur-roman': `${cleanSmsCode} par SMS khulega — bhejne se pehle apna 13 hindsi CNIC likhein.`,
              },
            },
          }
        : {}),
      officialPortalUrl: url,
      officialPortalDomain: domain,
      keywords: [
        cleanTitleEn.toLowerCase(),
        cleanTitleUr.toLowerCase(),
        cleanBenefit.toLowerCase(),
        cleanSmsCode,
        'new',
        'policy',
      ].filter(Boolean),
    };

    const newAlert: AlertItem = {
      id: `alert-${id}`,
      schemeId: id,
      isNew: true,
      date: { en: 'Just Posted · Admin Alert', 'ur-roman': 'Abhi Shaya · Naya Alert' },
      categoryLabel: {
        en: copy.categories[category],
        'ur-roman': UI_COPY['ur-roman'].categories[category],
      },
      title: {
        en: `${cleanTitleEn} — ${cleanBenefit}`,
        'ur-roman': `${cleanTitleUr} — ${cleanBenefit}`,
      },
      detail: { en: cleanSummary, 'ur-roman': cleanSummary },
      actionLabel: { en: 'View New Scheme', 'ur-roman': 'Nayi Scheme Dekhein' },
    };

    onPublish(newScheme, newAlert, sendPush);

    setTitleEn('');
    setTitleUr('');
    setBenefit('');
    setSummary('');
    setSmsCode('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-xs sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full overflow-hidden rounded-t-3xl border border-stone-200 bg-white shadow-xl sm:max-w-xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mt-2.5 h-1.5 w-10 rounded-full bg-stone-300 sm:hidden" />

        <div className="flex items-start justify-between gap-4 border-b border-stone-200 px-5 py-4 sm:px-6">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EDF5F1] text-[#0B5D3B]">
              {isUnlocked ? (
                <Megaphone className="h-4 w-4" aria-hidden="true" />
              ) : (
                <KeyRound className="h-4 w-4" aria-hidden="true" />
              )}
            </span>
            <div>
              <h2
                id="admin-modal-title"
                className="text-lg font-bold text-stone-900"
              >
                {isUnlocked ? copy.adminModal.formTitle : copy.adminModal.pinTitle}
              </h2>
              <p className="mt-0.5 text-xs leading-relaxed text-stone-600">
                {isUnlocked
                  ? copy.adminModal.formSubtitle
                  : copy.adminModal.pinSubtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.adminModal.cancelBtn}
            className="flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-xl text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D3B]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {!isUnlocked ? (
          <form onSubmit={handlePinSubmit} className="space-y-4 p-5 sm:p-6">
            <div>
              <label
                htmlFor="admin-pin-input"
                className="block text-xs font-semibold text-stone-700"
              >
                {copy.adminModal.pinLabel}
              </label>
              <input
                id="admin-pin-input"
                type="password"
                inputMode="numeric"
                autoFocus
                maxLength={8}
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  if (pinError) setPinError('');
                }}
                placeholder={copy.adminModal.pinPlaceholder}
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 font-mono text-base tracking-widest text-stone-950 focus:border-[#0B5D3B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B5D3B]/15"
              />
              {pinError && (
                <p role="alert" className="mt-2 text-xs font-medium text-red-700">
                  {pinError}
                </p>
              )}
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] cursor-pointer rounded-xl border border-stone-200 px-4 text-sm font-semibold text-stone-700 hover:bg-stone-50"
              >
                {copy.adminModal.cancelBtn}
              </button>
              <button
                type="submit"
                className="min-h-[44px] cursor-pointer rounded-xl bg-[#0B5D3B] px-5 text-sm font-semibold text-white hover:bg-[#08472D]"
              >
                {copy.adminModal.unlockBtn}
              </button>
            </div>
          </form>
        ) : (
          <form
            onSubmit={handlePublishSubmit}
            className="max-h-[70vh] space-y-3.5 overflow-y-auto p-5 sm:p-6"
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="policy-category"
                  className="block text-xs font-semibold text-stone-700"
                >
                  {copy.adminModal.categoryLabel}
                </label>
                <select
                  id="policy-category"
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value as Exclude<CategoryId, 'all'>)
                  }
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-200 bg-white px-3 text-sm text-stone-900 focus:border-[#0B5D3B] focus:outline-none"
                >
                  {CATEGORY_OPTIONS.map((cat) => (
                    <option key={cat} value={cat}>
                      {copy.categories[cat]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="policy-benefit"
                  className="block text-xs font-semibold text-stone-700"
                >
                  {copy.adminModal.benefitLabel}
                </label>
                <input
                  id="policy-benefit"
                  type="text"
                  required
                  value={benefit}
                  onChange={(e) => setBenefit(e.target.value)}
                  placeholder="PKR 20,000 Relief · SMS 8171"
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-200 bg-white px-3 text-sm text-stone-900 focus:border-[#0B5D3B] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="policy-title-en"
                  className="block text-xs font-semibold text-stone-700"
                >
                  {copy.adminModal.titleEnLabel}
                </label>
                <input
                  id="policy-title-en"
                  type="text"
                  required
                  value={titleEn}
                  onChange={(e) => setTitleEn(e.target.value)}
                  placeholder="e.g., CM Punjab Ramazan Package"
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-200 bg-white px-3 text-sm text-stone-900 focus:border-[#0B5D3B] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="policy-title-ur"
                  className="block text-xs font-semibold text-stone-700"
                >
                  {copy.adminModal.titleUrLabel}
                </label>
                <input
                  id="policy-title-ur"
                  type="text"
                  value={titleUr}
                  onChange={(e) => setTitleUr(e.target.value)}
                  placeholder="e.g., CM Punjab Ramazan Relief"
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-200 bg-white px-3 text-sm text-stone-900 focus:border-[#0B5D3B] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="policy-summary"
                className="block text-xs font-semibold text-stone-700"
              >
                {copy.adminModal.summaryLabel}
              </label>
              <input
                id="policy-summary"
                type="text"
                required
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Direct relief assistance for verified low-income households."
                className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-200 bg-white px-3 text-sm text-stone-900 focus:border-[#0B5D3B] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label
                  htmlFor="policy-url"
                  className="block text-xs font-semibold text-stone-700"
                >
                  {copy.adminModal.portalUrlLabel}
                </label>
                <input
                  id="policy-url"
                  type="text"
                  required
                  value={portalUrl}
                  onChange={(e) => setPortalUrl(e.target.value)}
                  placeholder="https://www.punjab.gov.pk"
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-200 bg-white px-3 font-mono text-xs text-stone-900 focus:border-[#0B5D3B] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label
                    htmlFor="policy-sms-code"
                    className="block text-xs font-semibold text-stone-700"
                  >
                    {copy.adminModal.smsCodeLabel}
                  </label>
                  <input
                    id="policy-sms-code"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={smsCode}
                    onChange={(e) => setSmsCode(e.target.value)}
                    placeholder="9771"
                    className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-200 bg-white px-2.5 font-mono text-xs text-stone-900 focus:border-[#0B5D3B] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="policy-sms-keyword"
                    className="block text-xs font-semibold text-stone-700"
                  >
                    {copy.adminModal.smsKeywordLabel}
                  </label>
                  <input
                    id="policy-sms-keyword"
                    type="text"
                    maxLength={10}
                    value={smsKeyword}
                    onChange={(e) => setSmsKeyword(e.target.value)}
                    placeholder="REG"
                    className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-200 bg-white px-2.5 font-mono text-xs uppercase text-stone-900 focus:border-[#0B5D3B] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="policy-eligibility"
                  className="block text-xs font-semibold text-stone-700"
                >
                  {copy.adminModal.eligibilityLabel}
                </label>
                <textarea
                  id="policy-eligibility"
                  rows={2}
                  value={eligibilityText}
                  onChange={(e) => setEligibilityText(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-stone-200 bg-white p-2.5 text-xs text-stone-900 focus:border-[#0B5D3B] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="policy-documents"
                  className="block text-xs font-semibold text-stone-700"
                >
                  {copy.adminModal.documentsLabel}
                </label>
                <textarea
                  id="policy-documents"
                  rows={2}
                  value={documentsText}
                  onChange={(e) => setDocumentsText(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-stone-200 bg-white p-2.5 text-xs text-stone-900 focus:border-[#0B5D3B] focus:outline-none"
                />
              </div>
            </div>

            <label className="flex min-h-[40px] cursor-pointer items-center gap-2.5 text-xs font-medium text-stone-700">
              <input
                type="checkbox"
                checked={sendPush}
                onChange={(e) => setSendPush(e.target.checked)}
                className="h-4 w-4 rounded border-stone-300 text-[#0B5D3B] focus:ring-[#0B5D3B]"
              />
              <span>{copy.adminModal.pushCheckboxLabel}</span>
            </label>

            <div className="flex items-center justify-end gap-2 border-t border-stone-200 pt-3">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] cursor-pointer rounded-xl border border-stone-200 px-4 text-sm font-semibold text-stone-700 hover:bg-stone-50"
              >
                {copy.adminModal.cancelBtn}
              </button>
              <button
                type="submit"
                className="min-h-[44px] cursor-pointer rounded-xl bg-[#0B5D3B] px-5 text-sm font-semibold text-white hover:bg-[#08472D]"
              >
                {copy.adminModal.publishBtn}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
