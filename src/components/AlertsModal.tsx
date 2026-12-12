import {
  ArrowRight,
  Bell,
  BellRing,
  CheckCheck,
  ExternalLink,
  Globe,
  KeyRound,
  Loader2,
  X,
} from 'lucide-react';
import { useEffect } from 'react';
import type { AlertItem, GroundingSource, Language } from '../types/scheme';
import { UI_COPY } from '../data/uiCopy';

interface AlertsModalProps {
  isOpen: boolean;
  lang: Language;
  alerts: AlertItem[];
  aiSources: GroundingSource[];
  isAiSearching: boolean;
  onRunAiSearch: () => void;
  onOpenApiKeyModal: () => void;
  unreadCount: number;
  pushPermission: NotificationPermission | 'unsupported';
  onRequestPushPermission: () => void;
  onSendTestNotification: () => void;
  onMarkAllRead: () => void;
  onClose: () => void;
  onJumpToScheme: (schemeId?: string) => void;
}

export function AlertsModal({
  isOpen,
  lang,
  alerts,
  aiSources,
  isAiSearching,
  onRunAiSearch,
  onOpenApiKeyModal,
  unreadCount,
  pushPermission,
  onRequestPushPermission,
  onSendTestNotification,
  onMarkAllRead,
  onClose,
  onJumpToScheme,
}: AlertsModalProps) {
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="alerts-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-xs sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[88vh] w-full overflow-hidden rounded-t-3xl border border-stone-200 bg-white shadow-xl sm:max-w-2xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mt-2.5 h-1.5 w-10 rounded-full bg-stone-300 sm:hidden" />

        <div className="flex items-start justify-between gap-4 border-b border-stone-200 px-5 py-4 sm:px-6">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EDF5F1] text-[#0B5D3B]">
              <Bell className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2
                id="alerts-modal-title"
                className="text-lg font-bold text-stone-900"
              >
                {copy.notifications.modalTitle}
              </h2>
              <p className="mt-0.5 text-xs leading-relaxed text-stone-600">
                {copy.notifications.modalSubtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.notifications.close}
            className="flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-xl text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D3B]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Live AI Search + Set API Key + Push Opt-In Controls inside Modal */}
        <div className="flex flex-col gap-3 border-b border-stone-200 bg-[#F8FAF9] px-5 py-3.5 sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onRunAiSearch}
              disabled={isAiSearching}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#0B5D3B] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#08472D] disabled:cursor-wait disabled:opacity-80"
            >
              {isAiSearching ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>
                {isAiSearching
                  ? copy.aiSearch.searchingLabel
                  : copy.aiSearch.buttonLabel}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenApiKeyModal();
              }}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-stone-200 bg-white px-3 text-xs font-semibold text-stone-800 transition-colors hover:border-[#0B5D3B] hover:text-[#0B5D3B]"
            >
              <KeyRound className="h-3.5 w-3.5 text-[#0B5D3B]" aria-hidden="true" />
              <span>Set API Key</span>
            </button>

            {pushPermission !== 'granted' ? (
              <button
                type="button"
                onClick={onRequestPushPermission}
                disabled={pushPermission === 'unsupported'}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-stone-200 bg-white px-3 text-xs font-semibold text-stone-800 transition-colors hover:border-[#0B5D3B] hover:text-[#0B5D3B] disabled:opacity-50"
              >
                <BellRing className="h-3.5 w-3.5 text-[#0B5D3B]" aria-hidden="true" />
                <span>{copy.notifications.enableAlertsBtn}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onSendTestNotification}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#0B5D3B]/30 bg-white px-3 text-xs font-semibold text-[#0B5D3B] transition-colors hover:bg-[#EDF5F1]"
              >
                <BellRing className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.notifications.testAlertBtn}</span>
              </button>
            )}

            {unreadCount > 0 && (
              <button
                type="button"
                onClick={onMarkAllRead}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-stone-200 bg-white px-3 text-xs font-semibold text-stone-700 transition-colors hover:bg-stone-100"
              >
                <CheckCheck className="h-3.5 w-3.5 text-[#0B5D3B]" aria-hidden="true" />
                <span>{copy.notifications.markAllRead}</span>
              </button>
            )}
          </div>
        </div>

        <div className="max-h-[56vh] divide-y divide-stone-200/80 overflow-y-auto px-5 py-2 sm:px-6">
          {alerts.map((alert) => (
            <article key={alert.id} className="py-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                <span className="font-semibold text-[#0B5D3B]">
                  {alert.categoryLabel[lang]}
                </span>
                <span aria-hidden="true">·</span>
                <span>{alert.date[lang]}</span>
                {alert.isAiGrounded && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-stone-700">
                      Live Web Search
                    </span>
                  </>
                )}
              </div>
              <h3 className="mt-1.5 text-base font-semibold text-stone-900">
                {alert.title[lang]}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
                {alert.detail[lang]}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-3">
                {alert.schemeId && alert.actionLabel && (
                  <button
                    type="button"
                    onClick={() => {
                      onJumpToScheme(alert.schemeId);
                      onClose();
                    }}
                    className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#0B5D3B] hover:underline"
                  >
                    <span>{alert.actionLabel[lang]}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}

                {alert.externalUrl && (
                  <a
                    href={alert.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#0B5D3B] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#08472D]"
                  >
                    <span>
                      {copy.notifications.openPortalLink} ({alert.externalDomain})
                    </span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}

          {aiSources.length > 0 && (
            <div className="py-4">
              <p className="text-xs font-semibold text-stone-700">
                {copy.aiSearch.sourcesHeading}
              </p>
              <ul className="mt-2 space-y-1">
                {aiSources.map((src, idx) => (
                  <li key={idx}>
                    <a
                      href={src.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[#0B5D3B] hover:underline"
                    >
                      <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span className="truncate">{src.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
