import { Bell, LayoutGrid, MessageSquareText, PlusSquare } from 'lucide-react';
import type { Language } from '../types/scheme';
import { UI_COPY } from '../data/uiCopy';

interface MobileBottomNavProps {
  lang: Language;
  smsOnly: boolean;
  unreadCount: number;
  onSelectAll: () => void;
  onOpenSmsBuilder: () => void;
  onOpenAlerts: () => void;
  onOpenAdmin: () => void;
}

export function MobileBottomNav({
  lang,
  smsOnly,
  unreadCount,
  onSelectAll,
  onOpenSmsBuilder,
  onOpenAlerts,
  onOpenAdmin,
}: MobileBottomNavProps) {
  const copy = UI_COPY[lang].mobileNav;

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed right-0 bottom-0 left-0 z-40 border-t border-stone-200 bg-white/95 backdrop-blur-md md:hidden"
    >
      <div className="grid h-12 grid-cols-4 items-center">
        <button
          type="button"
          onClick={onSelectAll}
          className={`flex h-full cursor-pointer flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors ${
            !smsOnly ? 'text-[#0B5D3B]' : 'text-stone-600'
          }`}
        >
          <LayoutGrid className="h-4 w-4" aria-hidden="true" />
          <span className="truncate">{copy.all}</span>
        </button>

        <button
          type="button"
          onClick={onOpenSmsBuilder}
          className={`flex h-full cursor-pointer flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors ${
            smsOnly ? 'text-[#0B5D3B]' : 'text-stone-600'
          }`}
        >
          <MessageSquareText className="h-4 w-4" aria-hidden="true" />
          <span className="truncate">{copy.sms}</span>
        </button>

        <button
          type="button"
          onClick={onOpenAlerts}
          className="relative flex h-full cursor-pointer flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-stone-600 transition-colors hover:text-[#0B5D3B]"
        >
          <span className="relative">
            <Bell className="h-4 w-4" aria-hidden="true" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-2.5 flex h-3.5 min-w-[14px] items-center justify-center rounded-full bg-[#0B5D3B] px-1 font-mono text-[9px] font-bold tabular-nums text-white">
                {unreadCount}
              </span>
            )}
          </span>
          <span className="truncate">{copy.alerts}</span>
        </button>

        <button
          type="button"
          onClick={onOpenAdmin}
          className="flex h-full cursor-pointer flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-stone-600 transition-colors hover:text-[#0B5D3B]"
        >
          <PlusSquare className="h-4 w-4" aria-hidden="true" />
          <span className="truncate">{copy.post}</span>
        </button>
      </div>
    </nav>
  );
}
