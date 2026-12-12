import { Check, Copy, Lock, MessageSquare, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import type { Language } from '../types/scheme';
import { UI_COPY } from '../data/uiCopy';

interface SmsCodeBuilderProps {
  lang: Language;
  compact?: boolean;
}

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function SmsCodeBuilder({ lang, compact = false }: SmsCodeBuilderProps) {
  // Stored strictly in local component state in memory — zero server or localStorage persistence
  const [cnicInput, setCnicInput] = useState('');
  const [vehicleInput, setVehicleInput] = useState('');
  const [dateInput, setDateInput] = useState<string>(() => getTodayIso());
  const [copied, setCopied] = useState(false);

  const copy = UI_COPY[lang].smsBuilder;

  const cleanCnic = cnicInput.replace(/\D/g, '').slice(0, 13);
  const cleanVehicle = vehicleInput.trim().toUpperCase().replace(/\s+/g, '');
  const cleanDate = dateInput || getTodayIso();

  const previewParts = [
    'REG',
    cleanCnic || '35202XXXXXXXX',
    ...(cleanVehicle ? [cleanVehicle] : []),
    cleanDate,
  ];
  const smsBody = previewParts.join(' ');
  const smsHref = `sms:9771?body=${encodeURIComponent(
    ['REG', cleanCnic, ...(cleanVehicle ? [cleanVehicle] : []), cleanDate]
      .filter(Boolean)
      .join(' '),
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(smsBody);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleClear = () => {
    setCnicInput('');
    setVehicleInput('');
    setDateInput(getTodayIso());
  };

  return (
    <div
      className={
        compact
          ? 'rounded-xl border border-[#0B5D3B]/20 bg-[#F4F8F6] p-4'
          : 'rounded-2xl border border-stone-200 bg-white p-5 sm:p-6'
      }
    >
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
        <div>
          <h3 className="text-base font-bold text-stone-950 sm:text-lg">
            {copy.heading}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-stone-600 sm:text-sm">
            {copy.subheading}
          </p>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1.5 self-start text-xs font-semibold text-[#0B5D3B]">
          <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{copy.privacyNote}</span>
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div>
          <label
            htmlFor={compact ? 'sms-cnic-inline' : 'sms-cnic-main'}
            className="block text-xs font-semibold text-stone-700"
          >
            {copy.cnicLabel}
          </label>
          <input
            id={compact ? 'sms-cnic-inline' : 'sms-cnic-main'}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            value={cleanCnic}
            onChange={(e) => setCnicInput(e.target.value)}
            placeholder={copy.cnicPlaceholder}
            maxLength={13}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-stone-200 bg-white px-3 font-mono text-sm tabular-nums text-stone-950 placeholder:text-stone-400 focus:border-[#0B5D3B] focus:outline-none focus:ring-2 focus:ring-[#0B5D3B]/15"
          />
          <p className="mt-1 font-mono text-[11px] tabular-nums text-stone-500">
            {cleanCnic.length}/13 · {copy.cnicHint}
          </p>
        </div>

        <div>
          <label
            htmlFor={compact ? 'sms-vehicle-inline' : 'sms-vehicle-main'}
            className="block text-xs font-semibold text-stone-700"
          >
            {copy.vehicleLabel}
          </label>
          <input
            id={compact ? 'sms-vehicle-inline' : 'sms-vehicle-main'}
            type="text"
            autoComplete="off"
            value={vehicleInput}
            onChange={(e) => setVehicleInput(e.target.value)}
            placeholder={copy.vehiclePlaceholder}
            maxLength={16}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-stone-200 bg-white px-3 font-mono text-sm uppercase text-stone-950 placeholder:text-stone-400 focus:border-[#0B5D3B] focus:outline-none focus:ring-2 focus:ring-[#0B5D3B]/15"
          />
        </div>

        <div>
          <label
            htmlFor={compact ? 'sms-date-inline' : 'sms-date-main'}
            className="block text-xs font-semibold text-stone-700"
          >
            {copy.dateLabel}
          </label>
          <input
            id={compact ? 'sms-date-inline' : 'sms-date-main'}
            type="date"
            value={cleanDate}
            onChange={(e) => setDateInput(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-stone-200 bg-white px-3 font-mono text-sm tabular-nums text-stone-950 focus:border-[#0B5D3B] focus:outline-none focus:ring-2 focus:ring-[#0B5D3B]/15"
          />
        </div>
      </div>

      {/* Live Generated SMS Preview */}
      <div className="mt-4 rounded-xl border border-stone-200 bg-white px-3.5 py-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-stone-500">
            {copy.previewLabel}
          </span>
          {cleanCnic.length < 13 && (
            <span className="text-[11px] font-medium text-amber-800">
              {copy.missingCnicHint}
            </span>
          )}
        </div>
        <p className="mt-1.5 break-all font-mono text-sm font-semibold tabular-nums text-[#0B5D3B]">
          {smsBody}
        </p>
      </div>

      <div className="mt-3.5 flex flex-col gap-2 sm:flex-row sm:items-center">
        <a
          href={smsHref}
          className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#0B5D3B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#08472D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D3B]"
        >
          <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{copy.sendSmsBtn}</span>
        </a>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-xs font-semibold text-stone-700 transition-colors hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D3B]"
        >
          {copied ? (
            <Check className="h-4 w-4 text-[#0B5D3B]" aria-hidden="true" />
          ) : (
            <Copy className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{copied ? copy.copiedSmsBtn : copy.copySmsBtn}</span>
        </button>

        <button
          type="button"
          onClick={handleClear}
          className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-stone-600 transition-colors hover:bg-stone-50 hover:text-stone-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D3B]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{copy.clearBtn}</span>
        </button>
      </div>
    </div>
  );
}
