import { Bookmark, MessageSquareText, Search, X } from 'lucide-react';
import type { CategoryId, Language } from '../types/scheme';
import { UI_COPY } from '../data/uiCopy';

interface SearchFilterBarProps {
  lang: Language;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
  smsOnly: boolean;
  onToggleSmsOnly: () => void;
  savedOnly: boolean;
  onToggleSavedOnly: () => void;
  savedCount: number;
  resultCount: number;
}

const CATEGORY_ORDER: CategoryId[] = [
  'all',
  'loans',
  'cash-rashan',
  'fuel-transport',
  'energy-agri',
  'youth-health',
];

export function SearchFilterBar({
  lang,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  smsOnly,
  onToggleSmsOnly,
  savedOnly,
  onToggleSavedOnly,
  savedCount,
  resultCount,
}: SearchFilterBarProps) {
  const copy = UI_COPY[lang];

  return (
    <section
      id="schemes-directory"
      aria-label="Search and filter schemes"
      className="mx-auto max-w-6xl px-4 pt-3 pb-4 sm:px-6"
    >
      <div className="rounded-2xl border border-stone-200 bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-stone-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={copy.filters.searchPlaceholder}
              aria-label={copy.filters.searchPlaceholder}
              className="min-h-[46px] w-full rounded-xl border border-stone-200 bg-stone-50/70 pr-11 pl-10 text-sm text-stone-900 placeholder:text-stone-500 focus:border-[#0B5D3B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B5D3B]/15"
            />
            {searchQuery.trim().length > 0 && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label={copy.filters.clearSearch}
                className="absolute top-1/2 right-1.5 flex min-h-[38px] min-w-[38px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-stone-500 transition-colors hover:bg-stone-200/70 hover:text-stone-900 focus-visible:outline-2 focus-visible:outline-[#0B5D3B]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onToggleSmsOnly}
              aria-pressed={smsOnly}
              className={`inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl border px-3.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D3B] ${
                smsOnly
                  ? 'border-[#0B5D3B] bg-[#0B5D3B] text-white'
                  : 'border-stone-200 bg-stone-50 text-stone-700 hover:border-stone-300 hover:bg-stone-100'
              }`}
            >
              <MessageSquareText className="h-4 w-4" aria-hidden="true" />
              <span>{copy.filters.smsOnlyLabel}</span>
            </button>

            <button
              type="button"
              onClick={onToggleSavedOnly}
              aria-pressed={savedOnly}
              className={`inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl border px-3.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D3B] ${
                savedOnly
                  ? 'border-[#0B5D3B] bg-[#0B5D3B] text-white'
                  : 'border-stone-200 bg-stone-50 text-stone-700 hover:border-stone-300 hover:bg-stone-100'
              }`}
            >
              <Bookmark className="h-4 w-4" aria-hidden="true" />
              <span>{copy.filters.trackedOnlyLabel}</span>
              <span className="font-mono tabular-nums opacity-85">
                ({savedCount})
              </span>
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-3 border-t border-stone-200/75 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Scheme categories"
            className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0"
          >
            {CATEGORY_ORDER.map((categoryId) => {
              const isActive = selectedCategory === categoryId;
              return (
                <button
                  key={categoryId}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(categoryId)}
                  className={`min-h-[42px] shrink-0 cursor-pointer whitespace-nowrap rounded-xl px-3.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D3B] sm:text-sm ${
                    isActive
                      ? 'bg-[#0B5D3B] text-white'
                      : 'bg-stone-100/80 text-stone-700 hover:bg-stone-200/80 hover:text-stone-950'
                  }`}
                >
                  {copy.categories[categoryId]}
                </button>
              );
            })}
          </div>

          <p className="shrink-0 text-xs font-medium text-stone-500">
            {copy.filters.showingCount}{' '}
            <span className="font-mono font-semibold tabular-nums text-stone-900">
              {resultCount}
            </span>{' '}
            {copy.filters.schemesWord}
          </p>
        </div>
      </div>
    </section>
  );
}
