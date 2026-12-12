import { ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import type { Language } from '../types/scheme';
import { UI_COPY } from '../data/uiCopy';

interface HeroSectionProps {
  lang: Language;
  totalSchemes: number;
}

const HERO_IMAGE_PATH = '/src/assets/images/sahulat_hero_pakistan_1797063698536.jpg';

export function HeroSection({ lang, totalSchemes }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);
  const copy = UI_COPY[lang].hero;

  return (
    <section id="top" className="mx-auto max-w-6xl px-4 pt-6 pb-4 sm:px-6 sm:pt-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#0B5D3B]">
              {copy.kicker}
            </p>
            <h1 className="mt-2 max-w-2xl text-3xl font-extrabold tracking-tight text-stone-950 [text-wrap:balance] sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
              {copy.title}
            </h1>
            <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-stone-600">
              {copy.description}
            </p>
          </div>

          <div className="mt-5 rounded-2xl border border-[#0B5D3B]/15 bg-[#EDF5F1]/75 p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#0B5D3B] text-white">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-sm font-bold text-stone-900">
                  {copy.privacyBannerTitle}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-stone-700 sm:text-sm">
                  {copy.privacyBannerBody}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative h-52 w-full overflow-hidden rounded-2xl border border-stone-200 bg-stone-200 sm:h-64 lg:h-full lg:min-h-[260px]">
            {!imgError ? (
              <img
                src={HERO_IMAGE_PATH}
                alt={copy.imageCaption}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B5D3B] to-[#064E3B] p-6 text-center text-white">
                <ShieldCheck className="h-10 w-10 opacity-90" aria-hidden="true" />
                <p className="mt-3 text-sm font-semibold">{copy.title}</p>
              </div>
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
            />
            <p className="absolute right-4 bottom-3 left-4 text-xs font-medium text-white/95 sm:text-sm">
              {copy.imageCaption}
            </p>
          </div>
        </div>
      </div>

      {/* 4-column summary strip */}
      <dl className="mt-6 grid grid-cols-2 divide-y divide-stone-200 overflow-hidden rounded-2xl border border-stone-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0">
        <div className="px-4 py-3.5 sm:px-5">
          <dt className="text-xs font-medium text-stone-500">
            {copy.metrics.activeSchemesLabel}
          </dt>
          <dd className="mt-1 font-mono text-lg font-bold tabular-nums text-stone-950">
            {totalSchemes}
          </dd>
        </div>
        <div className="border-l border-stone-200 px-4 py-3.5 sm:border-l-0 sm:px-5">
          <dt className="text-xs font-medium text-stone-500">
            {copy.metrics.smsCodesLabel}
          </dt>
          <dd className="mt-1 font-mono text-lg font-bold tabular-nums text-[#0B5D3B]">
            9771 · 8171 · 8070
          </dd>
        </div>
        <div className="px-4 py-3.5 sm:px-5">
          <dt className="text-xs font-medium text-stone-500">
            {copy.metrics.categoriesLabel}
          </dt>
          <dd className="mt-1 font-mono text-lg font-bold tabular-nums text-stone-950">
            5
          </dd>
        </div>
        <div className="border-l border-stone-200 px-4 py-3.5 sm:border-l-0 sm:px-5">
          <dt className="text-xs font-medium text-stone-500">
            {copy.metrics.cnicPolicyLabel}
          </dt>
          <dd className="mt-1 font-mono text-lg font-bold tabular-nums text-stone-950">
            {copy.metrics.cnicPolicyValue}
          </dd>
        </div>
      </dl>
    </section>
  );
}
