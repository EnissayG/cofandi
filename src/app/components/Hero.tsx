import { ArrowRight, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';
import { asset } from '../utils/asset';
import { FloatingProduct } from './FloatingProduct';
import { useI18n } from '../../i18n/I18nProvider';

const cups = [asset('hero-cup1.webp'), asset('hero-cup2.webp')];

export function Hero() {
  const { t } = useI18n();
  const [currentCup, setCurrentCup] = useState(0);
  const [secondReady, setSecondReady] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setSecondReady(true), 1600);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!secondReady) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const interval = window.setInterval(() => {
      setCurrentCup((prev) => (prev + 1) % cups.length);
    }, 5000);
    return () => window.clearInterval(interval);
  }, [secondReady]);

  const visibleCups = secondReady ? cups : cups.slice(0, 1);

  return (
    <section className="hero-stage relative overflow-hidden px-6 pt-32 pb-20 md:pt-40 md:pb-28 lg:px-12">
      <div className="relative mx-auto max-w-[1440px]">
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <div className="space-y-8 md:space-y-10">
            <div className="space-y-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary/70 md:text-sm">
                  COFANDI SERVICE
                </p>
                <span className="hero-accent" aria-hidden="true" />
              </div>
              <h1 className="text-balance text-4xl font-semibold leading-[1.12] text-primary md:text-5xl lg:text-6xl">
                {t('hero.title')}
              </h1>
              <p className="max-w-xl text-lg font-light leading-relaxed text-gray-600 md:text-xl">
                {t('hero.subtitle')}
              </p>
            </div>

            <div className="flex flex-col items-start gap-3">
              <div className="flex w-fit max-w-full items-center gap-3 rounded-full border border-primary/10 bg-white/80 px-6 py-3 text-gray-700 shadow-sm backdrop-blur-sm">
                <MapPin size={20} className="shrink-0 text-primary" />
                <span className="text-left font-normal">{t('hero.campus')}</span>
              </div>
              <div className="flex w-fit max-w-full items-center gap-3 rounded-full border border-primary/10 bg-white/80 px-6 py-3 text-gray-700 shadow-sm backdrop-blur-sm">
                <MapPin size={20} className="shrink-0 text-primary" />
                <span className="text-left font-normal">{t('hero.polyclinic')}</span>
              </div>
              <div className="flex w-fit max-w-full items-center gap-3 rounded-full border border-primary/10 bg-white/80 px-6 py-3 text-gray-700 shadow-sm backdrop-blur-sm">
                <MapPin size={20} className="shrink-0 text-primary" />
                <span className="text-left font-normal">{t('hero.emergency')}</span>
              </div>
            </div>

            <div className="flex flex-col gap-4 pt-2 sm:flex-row">
              <a
                href="#emplacements"
                className="group flex items-center justify-center gap-2 rounded-[28px] bg-primary px-10 py-4 font-medium text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-xl"
              >
                {t('hero.ctaFind')}
                <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#pourquoi"
                className="rounded-[28px] border-2 border-primary bg-white px-10 py-4 text-center font-medium text-primary transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/[0.04]"
              >
                {t('hero.ctaMore')}
              </a>
            </div>
          </div>

          <div className="relative flex h-[340px] flex-col items-center justify-center md:h-[580px]">
            <FloatingProduct className="product--cup">
              {visibleCups.map((src, index) => (
                <img
                  key={src}
                  src={src}
                  alt={index === 0 ? t('hero.alt1') : t('hero.alt2')}
                  width={index === 0 ? 837 : 853}
                  height={index === 0 ? 1179 : 1194}
                  className={`cup-swap ${currentCup === index ? 'opacity-100' : 'opacity-0'}`}
                  fetchPriority={index === 0 ? 'high' : 'low'}
                  decoding="async"
                  aria-hidden={currentCup === index ? undefined : true}
                />
              ))}
            </FloatingProduct>

            <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 gap-2 md:bottom-2">
              {cups.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => {
                    setSecondReady(true);
                    setCurrentCup(index);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentCup === index ? 'w-8 bg-primary' : 'w-2 bg-primary/30 hover:bg-primary/50'
                  }`}
                  aria-label={`${t('hero.ariaCup')} ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
