import { useMemo } from 'react';
import { useI18n } from '../../i18n/I18nProvider';
import { DemoVideo } from './DemoVideo';
import { Reveal } from './Reveal';

export function HowItWorks() {
  const { t } = useI18n();

  const steps = useMemo(
    () => [
      { titleKey: 'how.s1t', descKey: 'how.s1d' },
      { titleKey: 'how.s2t', descKey: 'how.s2d' },
      { titleKey: 'how.s3t', descKey: 'how.s3d' },
    ],
    []
  );

  return (
    <section id="comment" className="bg-white px-6 py-24 md:py-32 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <Reveal className="mx-auto mb-14 max-w-3xl text-center md:mb-16">
          <h2 className="mb-6 text-balance text-3xl font-semibold leading-tight text-primary md:text-4xl lg:text-5xl">
            {t('how.title')}
          </h2>
          <p className="text-lg font-light leading-relaxed text-gray-600 md:text-xl">{t('how.subtitle')}</p>
        </Reveal>

        <div className="mx-auto grid max-w-[1080px] items-center gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
          <div className="order-2 border-t border-primary/15 lg:order-1">
            {steps.map((step) => (
                <div key={step.titleKey} className="border-b border-primary/15 py-7 md:py-8">
                  <h3 className="text-xl font-medium text-primary md:text-2xl">{t(step.titleKey)}</h3>
                  <p className="mt-2 font-light leading-relaxed text-gray-600">{t(step.descKey)}</p>
                </div>
            ))}
          </div>

          <div className="order-1 lg:order-2">
            <DemoVideo title={t('how.videoTitle')} />
          </div>
        </div>
      </div>
    </section>
  );
}
