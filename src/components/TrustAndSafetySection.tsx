import { ShieldCheck } from 'lucide-react';
import type { Language } from '../types/scheme';
import { UI_COPY } from '../data/uiCopy';

interface TrustAndSafetySectionProps {
  lang: Language;
}

export function TrustAndSafetySection({ lang }: TrustAndSafetySectionProps) {
  const copy = UI_COPY[lang].safety;

  return (
    <section
      id="citizen-safety"
      className="mx-auto max-w-6xl px-4 pt-8 pb-6 sm:px-6"
    >
      <div className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-7">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EDF5F1] text-[#0B5D3B]">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-xl font-bold tracking-tight text-stone-950 [text-wrap:balance]">
              {copy.heading}
            </h2>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-stone-600">
              {copy.subheading}
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 border-t border-stone-200/75 pt-5 md:grid-cols-3 md:gap-6">
          {copy.rules.map((rule, idx) => (
            <div key={idx}>
              <p className="font-mono text-xs font-bold tabular-nums text-[#0B5D3B]">
                0{idx + 1}.
              </p>
              <h3 className="mt-1 text-base font-bold text-stone-900">
                {rule.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
                {rule.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
