import React from 'react';
import { Check, MessageSquare, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site.config';
import { CUSTOM_CONTENT } from '../../config/custom-content.config';
import { useTranslation } from '../../context/LanguageContext';
import { useRouter } from '../../context/RouterContext';

export const HeroSection: React.FC = () => {
  const { locale, t } = useTranslation();
  const { openQuoteModal, navigate } = useRouter();
  const copy = CUSTOM_CONTENT.heroOverrides[locale];

  return (
    <section aria-labelledby="hero-heading" className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Portion (50% / 6 cols): Headline, Subheadline & Conversion Controls */}
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold tracking-wide text-[#146c43]">
              {copy.eyebrow}
            </p>

            <h1
              id="hero-heading"
              className="mt-3 font-display font-extrabold leading-[1.12] tracking-tight text-slate-900 [text-wrap:balance]"
              style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.25rem)' }}
            >
              {copy.headline}
            </h1>

            <p className="mt-5 text-base leading-relaxed text-slate-700 sm:text-lg">
              {copy.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                data-book="hero-primary"
                onClick={() => openQuoteModal()}
                className="focus-light inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#0b3d2e] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#082d22] whitespace-nowrap shrink-0"
              >
                {t.hero.primaryCta}
              </button>

              <a
                href={SITE_CONFIG.phoneHref}
                className="focus-light inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <Phone className="h-4 w-4 text-[#0b3d2e]" aria-hidden="true" />
                <span className="tabular-nums">{t.hero.callCta}</span>
              </a>

              {SITE_CONFIG.features.enableSmsQuickContact && (
                <a
                  href={SITE_CONFIG.smsHref}
                  className="focus-light inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-[#0b3d2e] transition-colors hover:bg-[#f4f7f5] whitespace-nowrap shrink-0"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>{t.hero.smsCta}</span>
                </a>
              )}
            </div>

            <div className="mt-8 border-t border-slate-200 pt-6">
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {t.hero.reassuranceItems.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs font-medium leading-snug text-slate-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#146c43]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4">
                <a
                  href="/soumission"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/soumission');
                  }}
                  className="focus-light text-xs font-semibold text-[#146c43] underline-offset-4 hover:underline"
                >
                  {t.quoteForm.pageKicker} (6 {locale === 'fr' ? 'étapes avec photos' : 'steps with photos'}) →
                </a>
              </div>
            </div>
          </div>

          {/* Right Portion (50% / 6 cols): The uploaded family & dog hero image */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-xl">
              <img
                src={SITE_CONFIG.images.hero}
                alt={t.hero.imageAlt}
                width={1200}
                height={900}
                loading="eager"
                fetchPriority="high"
                decoding="sync"
                referrerPolicy="no-referrer"
                className="h-auto w-full object-cover object-center aspect-[4/3]"
              />
            </div>
            {/* Founder statement card directly below image */}
            <div className="mt-6 rounded-xl border border-slate-200 bg-[#f4f7f5] p-6 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-[#146c43]">
                {copy.rightPanelTitle}
              </p>
              <div className="mt-2.5 space-y-3 text-sm leading-relaxed text-slate-700">
                {copy.rightPanelParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <p className="mt-4 border-t border-slate-200 pt-3 font-display text-xs font-bold text-slate-900">
                {copy.rightPanelSignature}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
