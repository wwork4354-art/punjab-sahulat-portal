import { ExternalLink, KeyRound, Trash2, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import type { Language } from '../types/scheme';

interface ApiKeyModalProps {
  isOpen: boolean;
  lang: Language;
  currentSavedKey: string;
  hasEnvKey: boolean;
  onSaveKey: (key: string, runSearchAfterSave: boolean) => void;
  onUseCuratedFallback: () => void;
  onClose: () => void;
}

export function ApiKeyModal({
  isOpen,
  lang,
  currentSavedKey,
  hasEnvKey,
  onSaveKey,
  onUseCuratedFallback,
  onClose,
}: ApiKeyModalProps) {
  const [keyInput, setKeyInput] = useState(currentSavedKey);

  useEffect(() => {
    if (isOpen) {
      setKeyInput(currentSavedKey);
    }
  }, [isOpen, currentSavedKey]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isEn = lang === 'en';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSaveKey(keyInput.trim(), true);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="api-key-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-xs sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full overflow-hidden rounded-t-3xl border border-stone-200 bg-white shadow-xl sm:max-w-md sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mt-2.5 h-1.5 w-10 rounded-full bg-stone-300 sm:hidden" />

        <div className="flex items-start justify-between gap-4 border-b border-stone-200 px-5 py-4 sm:px-6">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EDF5F1] text-[#0B5D3B]">
              <KeyRound className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2
                id="api-key-modal-title"
                className="text-base font-bold text-stone-900 sm:text-lg"
              >
                {isEn
                  ? 'Set Gemini API Key (Live AI Search)'
                  : 'Gemini API Key Set Karein'}
              </h2>
              <p className="mt-0.5 text-xs leading-relaxed text-stone-600">
                {isEn
                  ? 'Optional for static hosting: enter your free Google AI Studio key to run live web search directly from your browser.'
                  : 'Static hosting ke liye: apni muft Google AI Studio key darj karein taa-ke seedha browser se live search chal sake.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={isEn ? 'Close' : 'Band Karein'}
            className="flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-xl text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-900"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5 sm:p-6">
          {hasEnvKey && (
            <div className="rounded-xl border border-[#0B5D3B]/20 bg-[#EDF5F1] px-3.5 py-2.5 text-xs font-medium text-[#0B5D3B]">
              {isEn
                ? 'VITE_GEMINI_API_KEY is already configured for this site. Entering a key below will override it locally.'
                : 'Site par VITE_GEMINI_API_KEY pehle se mojood hai. Neechay key likhne se aap ki apni key istamal hogi.'}
            </div>
          )}

          <div>
            <label
              htmlFor="gemini-user-api-key"
              className="block text-xs font-semibold text-stone-700"
            >
              {isEn ? 'Your Gemini API Key' : 'Aap ki Gemini API Key'}
            </label>
            <input
              id="gemini-user-api-key"
              type="password"
              autoComplete="off"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              placeholder="AIza..."
              className="mt-1.5 min-h-[46px] w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 font-mono text-sm text-stone-950 focus:border-[#0B5D3B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B5D3B]/15"
            />
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
              <span>
                {isEn
                  ? 'Saved only in your browser localStorage.'
                  : 'Sirf aap ke apne browser mein save hoti hai.'}
              </span>
              <a
                href="https://aistudio.google.com/apikey"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#0B5D3B] hover:underline"
              >
                <span>{isEn ? 'Get Free Key' : 'Muft Key Lein'}</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-1 sm:flex-row sm:items-center sm:justify-between">
            {currentSavedKey ? (
              <button
                type="button"
                onClick={() => {
                  setKeyInput('');
                  onSaveKey('', false);
                }}
                className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-stone-200 px-3 text-xs font-semibold text-red-700 hover:bg-red-50"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isEn ? 'Remove Saved Key' : 'Key Hatayein'}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onUseCuratedFallback();
                  onClose();
                }}
                className="inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-xl border border-stone-200 px-3 text-xs font-semibold text-stone-700 hover:bg-stone-50"
              >
                {isEn ? 'Use Curated Updates Instead' : 'Curated Updates Dekhein'}
              </button>
            )}

            <button
              type="submit"
              disabled={!keyInput.trim()}
              className="min-h-[44px] cursor-pointer rounded-xl bg-[#0B5D3B] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#08472D] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isEn ? 'Save & Search Live' : 'Save Karein & Search Karein'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
