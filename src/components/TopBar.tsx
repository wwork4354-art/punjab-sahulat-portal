import { Bell } from 'lucide-react';
import type { Language } from '../types/scheme';
import { UI_COPY } from '../data/uiCopy';

interface TopBarProps {
  lang: Language;
  unreadCount: number;
  onOpenAlerts: () => void;
  onOpenAdmin: () => void;
  onResetAll: () => void;
}

export function TopBar({
  lang,
  unreadCount,
  onOpenAlerts,
  onOpenAdmin,
  onResetAll,
}: TopBarProps) {
  const copy = UI_COPY[lang];

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-12 max-w-6xl items-center justify-between gap-4 px-4 sm:h-14 sm:gap-8 sm:px-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onResetAll();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-base font-bold tracking-tight text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B5D3B] sm:text-lg"
        >
          <span
            aria-hidden="true"
            className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0B5D3B] text-white"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
              <path d="M12 2L4 5.5v6.2c0 5.1 3.4 9.7 8 11.1 4.6-1.4 8-6 8-11.1V5.5L12 2zm1.2 13.8a4.2 4.2 0 110-7.6 3.3 3.3 0 100 7.6zm2.5-4.7l.7 1.4 1.5.2-1.1 1.1.3 1.5-1.4-.7-1.4.7.3-1.5-1.1-1.1 1.5-.2.7-1.4z" />
            </svg>
          </span>
          <span>{copy.brandShort}</span>
        </a>

        {/* Zone 2: 4 concise single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 text-sm font-medium text-stone-600 md:flex"
        >
          <a
            href="#schemes-directory"
            onClick={() => onResetAll()}
            className="shrink-0 whitespace-nowrap py-1 transition-colors hover:text-[#0B5D3B] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B5D3B]"
          >
            {copy.nav.schemes}
          </a>
          <a
            href="#sms-builder"
            className="shrink-0 whitespace-nowrap py-1 transition-colors hover:text-[#0B5D3B] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B5D3B]"
          >
            {copy.nav.smsBuilder}
          </a>
          <a
            href="#live-announcements"
            className="shrink-0 whitespace-nowrap py-1 transition-colors hover:text-[#0B5D3B] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B5D3B]"
          >
            {copy.nav.announcements}
          </a>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="shrink-0 cursor-pointer whitespace-nowrap py-1 font-semibold text-[#0B5D3B] transition-colors hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B5D3B]"
          >
            {copy.nav.postPolicy}
          </button>
        </nav>

        {/* Zone 3: Top Notification Bell with Unread Badge */}
        <div className="flex shrink-0 items-center">
          <button
            type="button"
            onClick={onOpenAlerts}
            aria-label={`${copy.notifications.bellLabel} (${unreadCount} ${copy.notifications.unreadLabel})`}
            className="relative inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl border border-stone-200 bg-white px-3 text-xs font-semibold text-stone-800 transition-colors hover:border-[#0B5D3B]/40 hover:bg-[#EDF5F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D3B]"
          >
            <Bell className="h-4 w-4 text-[#0B5D3B]" aria-hidden="true" />
            <span className="hidden sm:inline">{copy.notifications.bellLabel}</span>
            {unreadCount > 0 && (
              <span className="inline-flex min-w-[20px] items-center justify-center rounded-md bg-[#0B5D3B] px-1.5 py-0.5 font-mono text-[11px] font-bold tabular-nums text-white">
                {unreadCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
