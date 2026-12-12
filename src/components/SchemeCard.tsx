import {
  Bookmark,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  MessageSquare,
  PhoneCall,
  Share2,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import { useState } from 'react';
import type { Language, SchemeItem } from '../types/scheme';
import { UI_COPY } from '../data/uiCopy';
import { SmsCodeBuilder } from './SmsCodeBuilder';

interface SchemeCardProps {
  scheme: SchemeItem;
  lang: Language;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  checkedDocs: number[];
  onToggleDoc: (schemeId: string, docIndex: number) => void;
  isHighlighted?: boolean;
  canRemoveCustom?: boolean;
  onRemoveCustom?: (id: string) => void;
}

export function SchemeCard({
  scheme,
  lang,
  isSaved,
  onToggleSave,
  checkedDocs,
  onToggleDoc,
  isHighlighted = false,
  canRemoveCustom = false,
  onRemoveCustom,
}: SchemeCardProps) {
  const [copiedSms, setCopiedSms] = useState(false);
  const [showInlineSmsBuilder, setShowInlineSmsBuilder] = useState(
    Boolean(scheme.smsConfig?.supportsVehicleBuilder),
  );

  const copy = UI_COPY[lang];
  const categoryLabel = copy.categories[scheme.category];

  const handleCopySms = async () => {
    if (!scheme.smsConfig) return;
    const textToCopy = `${scheme.smsConfig.keyword ? `${scheme.smsConfig.keyword} ` : ''}<13-DIGIT-CNIC> -> ${scheme.smsConfig.shortCode}`;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedSms(true);
      window.setTimeout(() => setCopiedSms(false), 1800);
    } catch {
      setCopiedSms(false);
    }
  };

  const whatsappShareText = [
    `*${scheme.title[lang]}*`,
    scheme.benefitSummary[lang],
    scheme.smsConfig
      ? `SMS: ${scheme.smsConfig.shortCode}${scheme.smsConfig.keyword ? ` (${scheme.smsConfig.keyword})` : ''}`
      : scheme.helpline
        ? `Helpline: ${scheme.helpline}`
        : '',
    `Official Portal: ${scheme.officialPortalUrl}`,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(whatsappShareText)}`;

  const statusToneColor =
    scheme.statusTone === 'open'
      ? 'text-[#0B5D3B]'
      : scheme.statusTone === 'verification'
        ? 'text-amber-800'
        : 'text-sky-800';

  return (
    <article
      id={`scheme-${scheme.id}`}
      className={`flex flex-col justify-between rounded-2xl border bg-white p-5 transition-colors sm:p-6 ${
        isHighlighted
          ? 'border-[#0B5D3B] ring-2 ring-[#0B5D3B]/20'
          : 'border-stone-200/90'
      }`}
    >
      <div>
        {/* Card Header: Unboxed Metadata Row + Bookmark/Remove */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-500">
              <span className="font-semibold text-stone-700">{categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{scheme.scope[lang]}</span>
              <span aria-hidden="true">·</span>
              <span className={`font-semibold ${statusToneColor}`}>
                {scheme.statusText[lang]}
              </span>
            </div>

            <h3 className="mt-2 text-xl font-bold tracking-tight text-stone-950 [text-wrap:balance]">
              {scheme.title[lang]}
            </h3>

            <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
              {scheme.subtitle[lang]}
            </p>

            <p className="mt-2.5 font-mono text-xs font-semibold tabular-nums text-[#0B5D3B] sm:text-sm">
              {scheme.benefitSummary[lang]}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {canRemoveCustom && scheme.isCustom && onRemoveCustom && (
              <button
                type="button"
                onClick={() => onRemoveCustom(scheme.id)}
                aria-label={copy.card.removeCustom}
                className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-500 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            )}

            <button
              type="button"
              onClick={() => onToggleSave(scheme.id)}
              aria-pressed={isSaved}
              aria-label={isSaved ? copy.card.savedScheme : copy.card.saveScheme}
              className={`flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl border px-3 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D3B] ${
                isSaved
                  ? 'border-[#0B5D3B] bg-[#EDF5F1] text-[#0B5D3B]'
                  : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
              }`}
            >
              <Bookmark
                className={`h-4 w-4 ${isSaved ? 'fill-[#0B5D3B]' : ''}`}
                aria-hidden="true"
              />
              <span className="hidden sm:inline">
                {isSaved ? copy.card.savedScheme : copy.card.saveScheme}
              </span>
            </button>
          </div>
        </div>

        {/* Eligibility Criteria */}
        <div className="mt-5 border-t border-stone-200/75 pt-4">
          <h4 className="text-sm font-bold text-stone-900">
            {copy.card.eligibilityHeading}
          </h4>
          <ul className="mt-2.5 space-y-2">
            {scheme.eligibility.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-stone-700"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5D3B]"
                  aria-hidden="true"
                />
                <span>{item[lang]}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Required Documents */}
        <div className="mt-5 border-t border-stone-200/75 pt-4">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-sm font-bold text-stone-900">
              {copy.card.documentsHeading}
            </h4>
            <span className="font-mono text-xs font-semibold tabular-nums text-stone-500">
              {checkedDocs.length}/{scheme.documents.length}{' '}
              {copy.card.documentsReadySuffix}
            </span>
          </div>
          <ul className="mt-2.5 space-y-1.5">
            {scheme.documents.map((doc, idx) => {
              const isChecked = checkedDocs.includes(idx);
              return (
                <li key={idx}>
                  <button
                    type="button"
                    onClick={() => onToggleDoc(scheme.id, idx)}
                    aria-pressed={isChecked}
                    className="flex min-h-[40px] w-full cursor-pointer items-start gap-2.5 rounded-lg px-2 py-1.5 text-left text-sm transition-colors hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D3B]"
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                        isChecked
                          ? 'border-[#0B5D3B] bg-[#0B5D3B] text-white'
                          : 'border-stone-300 bg-white'
                      }`}
                    >
                      {isChecked && <Check className="h-3 w-3 stroke-[3]" />}
                    </span>
                    <span
                      className={
                        isChecked
                          ? 'text-stone-400 line-through'
                          : 'text-stone-700'
                      }
                    >
                      {doc[lang]}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Step-by-Step How to Apply */}
        <div className="mt-5 border-t border-stone-200/75 pt-4">
          <h4 className="text-sm font-bold text-stone-900">
            {copy.card.stepsHeading}
          </h4>
          <ol className="mt-2.5 space-y-2.5">
            {scheme.steps.map((step, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-stone-700"
              >
                <span className="mt-0.5 shrink-0 font-mono text-xs font-bold tabular-nums text-[#0B5D3B]">
                  0{idx + 1}.
                </span>
                <span>{step[lang]}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Apply Now Section: Official Portal + 9771 SMS Code Builder / 1-Click SMS + Share on WhatsApp */}
      <div className="mt-6 border-t border-stone-200 pt-4">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-stone-900">
            {copy.card.applyNowHeading}
          </h4>
          {scheme.helpline && (
            <a
              href={`tel:${scheme.helpline}`}
              className="inline-flex min-h-[34px] items-center gap-1.5 font-mono text-xs font-semibold tabular-nums text-[#0B5D3B] hover:underline"
            >
              <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {copy.card.callHelpline} {scheme.helpline}
              </span>
            </a>
          )}
        </div>

        {/* Scheme-specific 1-Click SMS shortcut when not using full 9771 builder */}
        {scheme.smsConfig && !scheme.smsConfig.supportsVehicleBuilder && (
          <div className="mt-3 space-y-1.5">
            <div className="flex flex-col gap-2 sm:flex-row">
              <a
                href={scheme.smsConfig.smsUri}
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#0B5D3B]/30 bg-[#EDF5F1] px-4 py-2 text-sm font-semibold text-[#0B5D3B] transition-colors hover:bg-[#0B5D3B] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D3B]"
              >
                <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {copy.card.smsButtonPrefix} {scheme.smsConfig.shortCode}
                </span>
              </a>

              <button
                type="button"
                onClick={handleCopySms}
                className="inline-flex min-h-[46px] shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2 text-xs font-semibold text-stone-700 transition-colors hover:bg-stone-100"
              >
                {copiedSms ? (
                  <Check className="h-4 w-4 text-[#0B5D3B]" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{copiedSms ? copy.card.copiedSms : copy.card.copySms}</span>
              </button>
            </div>
            <p className="text-xs leading-relaxed text-stone-600">
              {scheme.smsConfig.instruction[lang]}
            </p>
          </div>
        )}

        {/* Primary Action Row: (a) Open Official Govt Portal, (b) 9771 SMS Code Builder toggle, (c) Green Share on WhatsApp */}
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <a
            href={scheme.officialPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#0B5D3B] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#08472D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D3B]"
          >
            <span className="truncate">{copy.card.openPortalBtn}</span>
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#15803D] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
          >
            <Share2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{copy.card.shareWhatsappBtn}</span>
          </a>
        </div>

        <div className="mt-2">
          <button
            type="button"
            onClick={() => setShowInlineSmsBuilder((prev) => !prev)}
            aria-expanded={showInlineSmsBuilder}
            className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-stone-200 bg-stone-50 px-4 text-xs font-semibold text-stone-800 transition-colors hover:border-[#0B5D3B]/40 hover:bg-[#EDF5F1] hover:text-[#0B5D3B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D3B]"
          >
            <MessageSquare className="h-4 w-4 text-[#0B5D3B]" aria-hidden="true" />
            <span>
              {showInlineSmsBuilder
                ? copy.card.closeSmsBuilderBtn
                : copy.card.openSmsBuilderBtn}
            </span>
          </button>
        </div>

        {showInlineSmsBuilder && (
          <div className="mt-3">
            <SmsCodeBuilder lang={lang} compact />
          </div>
        )}

        <div className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-stone-500">
          <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-stone-400" aria-hidden="true" />
          <p>
            <span className="font-mono font-medium text-stone-700">
              {scheme.officialPortalDomain}
            </span>{' '}
            · {copy.card.disclaimer}
          </p>
        </div>
      </div>
    </article>
  );
}
