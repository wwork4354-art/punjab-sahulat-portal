import {
  BellRing,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe,
  KeyRound,
  Loader2,
  Megaphone,
  Plus,
  RefreshCw,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { AlertItem, GroundingSource, Language } from '../types/scheme';
import { UI_COPY } from '../data/uiCopy';

interface AlertsBannerProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  alerts: AlertItem[];
  aiAnnouncements: AlertItem[];
  aiSources: GroundingSource[];
  aiSearchMode: 'live-ai' | 'curated-fallback' | null;
  hasApiKey: boolean;
  isAiSearching: boolean;
  aiSearchError: string | null;
  lastAiSearchTime: string | null;
  onRunAiSearch: () => void;
  onUseCuratedFallback: () => void;
  onOpenApiKeyModal: () => void;
  pushPermission: NotificationPermission | 'unsupported';
  onRequestPushPermission: () => void;
  onOpenAllAlerts: () => void;
  onOpenAdmin: () => void;
  onJumpToScheme: (schemeId?: string) => void;
}

export function AlertsBanner({
  lang,
  onChangeLang,
  alerts,
  aiAnnouncements,
  aiSources,
  aiSearchMode,
  hasApiKey,
  isAiSearching,
  aiSearchError,
  lastAiSearchTime,
  onRunAiSearch,
  onUseCuratedFallback,
  onOpenApiKeyModal,
  pushPermission,
  onRequestPushPermission,
  onOpenAllAlerts,
  onOpenAdmin,
  onJumpToScheme,
}: AlertsBannerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const copy = UI_COPY[lang];
  const isEn = lang === 'en';

  useEffect(() => {
    setActiveIndex(0);
  }, [alerts.length]);

  const currentAlert =
    alerts.length > 0 ? alerts[activeIndex % alerts.length] : null;

  const handlePrev = () => {
    if (alerts.length === 0) return;
    setActiveIndex((prev) => (prev - 1 + alerts.length) % alerts.length);
  };

  const handleNext = () => {
    if (alerts.length === 0) return;
    setActiveIndex((prev) => (prev + 1) % alerts.length);
  };

  return (
    <section
      id="live-announcements"
      aria-label={copy.notifications.tickerHeading}
      className="border-b border-stone-200/90 bg-[#EDF5F1]"
    >
      {/* Top Utility Row: Language Toggle + Live AI Search + Set API Key + Push Opt-In + Post New Policy */}
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2.5 border-b border-[#0B5D3B]/10 px-4 py-2.5 sm:px-6">
        <div
          role="group"
          aria-label={copy.langToggleLabel}
          className="flex shrink-0 items-center rounded-lg border border-stone-300/70 bg-white p-0.5"
        >
          <button
            type="button"
            onClick={() => onChangeLang('en')}
            aria-pressed={lang === 'en'}
            className={`min-h-[34px] shrink-0 cursor-pointer whitespace-nowrap rounded-md px-2.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D3B] sm:px-3 ${
              lang === 'en'
                ? 'bg-[#0B5D3B] text-white'
                : 'text-stone-700 hover:text-stone-950'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => onChangeLang('ur-roman')}
            aria-pressed={lang === 'ur-roman'}
            className={`min-h-[34px] shrink-0 cursor-pointer whitespace-nowrap rounded-md px-2.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D3B] sm:px-3 ${
              lang === 'ur-roman'
                ? 'bg-[#0B5D3B] text-white'
                : 'text-stone-700 hover:text-stone-950'
            }`}
          >
            Roman Urdu
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onRunAiSearch}
            disabled={isAiSearching}
            className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#0B5D3B] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#08472D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D3B] disabled:cursor-wait disabled:opacity-80"
          >
            {isAiSearching ? (
              <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />
            ) : (
              <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>
              {isAiSearching
                ? copy.aiSearch.searchingLabel
                : copy.aiSearch.buttonLabel}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenApiKeyModal}
            className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-stone-300 bg-white px-3 text-xs font-semibold text-stone-800 transition-colors hover:border-[#0B5D3B] hover:text-[#0B5D3B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D3B]"
          >
            <KeyRound className="h-3.5 w-3.5 shrink-0 text-[#0B5D3B]" aria-hidden="true" />
            <span>
              {hasApiKey
                ? isEn
                  ? 'API Key Set'
                  : 'API Key Mojood'
                : isEn
                  ? 'Set API Key'
                  : 'Set API Key'}
            </span>
          </button>

          <button
            type="button"
            onClick={onRequestPushPermission}
            disabled={pushPermission === 'unsupported'}
            className={`inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D3B] disabled:cursor-not-allowed disabled:opacity-60 ${
              pushPermission === 'granted'
                ? 'border-[#0B5D3B]/30 bg-white text-[#0B5D3B] hover:bg-[#0B5D3B] hover:text-white'
                : 'border-stone-300 bg-white text-stone-800 hover:border-[#0B5D3B] hover:text-[#0B5D3B]'
            }`}
          >
            {pushPermission === 'granted' ? (
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <BellRing className="h-3.5 w-3.5 shrink-0 text-[#0B5D3B]" aria-hidden="true" />
            )}
            <span>
              {pushPermission === 'granted'
                ? copy.notifications.alertsEnabledBtn
                : pushPermission === 'denied'
                  ? copy.notifications.alertsBlockedBtn
                  : copy.notifications.enableAlertsBtn}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg border border-stone-300 bg-white px-3 text-xs font-semibold text-stone-800 transition-colors hover:border-[#0B5D3B] hover:text-[#0B5D3B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D3B]"
          >
            <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{copy.adminModal.triggerBtn.replace(/^\+\s*/, '')}</span>
          </button>
        </div>
      </div>

      {/* Live Announcements Ticker Row */}
      {currentAlert && (
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6">
          <div className="flex min-w-0 items-start gap-2.5 sm:items-center">
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0B5D3B] text-white sm:mt-0">
              <Megaphone className="h-3.5 w-3.5" aria-hidden="true" />
            </span>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-[#0B5D3B]">
                <span className="font-bold">
                  {copy.notifications.tickerHeading}
                </span>
                <span aria-hidden="true">·</span>
                <span>{currentAlert.categoryLabel[lang]}</span>
                <span aria-hidden="true">·</span>
                <span className="text-stone-600">{currentAlert.date[lang]}</span>
              </div>
              {currentAlert.externalUrl && !currentAlert.schemeId ? (
                <a
                  href={currentAlert.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 block w-full text-left text-sm font-medium text-stone-900 underline-offset-2 hover:text-[#0B5D3B] hover:underline sm:truncate"
                >
                  {currentAlert.title[lang]}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onJumpToScheme(currentAlert.schemeId)}
                  className="mt-0.5 block w-full cursor-pointer text-left text-sm font-medium text-stone-900 underline-offset-2 hover:text-[#0B5D3B] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D3B] sm:truncate"
                >
                  {currentAlert.title[lang]}
                </button>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center justify-between gap-2 sm:justify-end">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={copy.notifications.prevAlert}
                className="flex min-h-[36px] min-w-[36px] cursor-pointer items-center justify-center rounded-lg border border-stone-300/80 bg-white text-stone-700 transition-colors hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D3B]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="px-1.5 font-mono text-xs tabular-nums text-stone-600">
                {activeIndex + 1}/{alerts.length}
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label={copy.notifications.nextAlert}
                className="flex min-h-[36px] min-w-[36px] cursor-pointer items-center justify-center rounded-lg border border-stone-300/80 bg-white text-stone-700 transition-colors hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D3B]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenAllAlerts}
              className="min-h-[36px] shrink-0 cursor-pointer whitespace-nowrap rounded-lg border border-[#0B5D3B]/25 bg-white px-3 text-xs font-semibold text-[#0B5D3B] transition-colors hover:bg-[#0B5D3B] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D3B]"
            >
              {copy.notifications.viewAll} ({alerts.length})
            </button>
          </div>
        </div>
      )}

      {/* Live AI Search Error Feedback with Fallback & Set API Key */}
      {aiSearchError && (
        <div
          role="alert"
          className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 border-t border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-900 sm:px-6"
        >
          <span>
            <strong>{copy.aiSearch.errorPrefix}</strong> {aiSearchError}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onOpenApiKeyModal}
              className="inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-lg border border-red-300 bg-white px-2.5 font-semibold text-red-800 hover:bg-red-100"
            >
              <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isEn ? 'Set API Key' : 'Set API Key'}</span>
            </button>
            <button
              type="button"
              onClick={onUseCuratedFallback}
              className="inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-2.5 font-semibold text-stone-800 hover:bg-stone-100"
            >
              <span>{isEn ? 'Load Curated Updates' : 'Curated Updates Dekhein'}</span>
            </button>
            <button
              type="button"
              onClick={onRunAiSearch}
              className="inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-lg bg-red-800 px-2.5 font-semibold text-white hover:bg-red-900"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.aiSearch.retryBtn}</span>
            </button>
          </div>
        </div>
      )}

      {/* Live AI Search or Curated Updates Strip */}
      {aiAnnouncements.length > 0 && (
        <div className="border-t border-[#0B5D3B]/15 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-bold text-[#0B5D3B]">
                  {aiSearchMode === 'curated-fallback'
                    ? isEn
                      ? 'Curated Latest Punjab & Pakistan Govt Updates'
                      : 'Taza Punjab aur Pakistan Sarkari Updates'
                    : copy.aiSearch.resultsHeading}
                </span>
                {lastAiSearchTime && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums text-stone-500">
                      {copy.aiSearch.lastCheckedPrefix}: {lastAiSearchTime}
                    </span>
                  </>
                )}
              </div>

              <div className="flex items-center gap-3">
                {aiSearchMode === 'curated-fallback' && !hasApiKey && (
                  <button
                    type="button"
                    onClick={onOpenApiKeyModal}
                    className="cursor-pointer text-xs font-semibold text-[#0B5D3B] underline underline-offset-2"
                  >
                    {isEn
                      ? 'Add free Gemini API key for live web search'
                      : 'Live search ke liye muft Gemini API key lagayein'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={onOpenAllAlerts}
                  className="cursor-pointer text-xs font-semibold text-[#0B5D3B] hover:underline"
                >
                  {copy.notifications.viewAll}
                </button>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
              {aiAnnouncements.slice(0, 4).map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-xl border border-stone-200 bg-[#F8FAF9] p-3.5"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-stone-500">
                      <span className="font-semibold text-[#0B5D3B]">
                        {item.categoryLabel[lang]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.date[lang]}</span>
                    </div>
                    <h3 className="mt-1 text-sm font-bold text-stone-900">
                      {item.title[lang]}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-stone-600">
                      {item.detail[lang]}
                    </p>
                  </div>

                  {item.externalUrl && (
                    <a
                      href={item.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[#0B5D3B] hover:underline"
                    >
                      <span>
                        {copy.aiSearch.openOfficialBtn} ({item.externalDomain})
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                </article>
              ))}
            </div>

            {aiSources.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-stone-500">
                <span className="font-semibold text-stone-700">
                  {copy.aiSearch.sourcesHeading}:
                </span>
                {aiSources.slice(0, 4).map((src, idx) => (
                  <a
                    key={idx}
                    href={src.uri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="max-w-[220px] truncate underline decoration-stone-300 underline-offset-2 hover:text-[#0B5D3B]"
                  >
                    {src.title}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
