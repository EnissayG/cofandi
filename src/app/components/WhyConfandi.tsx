import { Sparkles, Clock, Shield, Coffee } from 'lucide-react';
import { useMemo } from 'react';
import { useI18n } from '../../i18n/I18nProvider';
import { Reveal } from './Reveal';

export function WhyCofandi() {
  const { t } = useI18n();

  const features = useMemo(
    () => [
      { icon: Sparkles, titleKey: 'why.f1t', descKey: 'why.f1d' },
      { icon: Clock, titleKey: 'why.f2t', descKey: 'why.f2d' },
      { icon: Shield, titleKey: 'why.f3t', descKey: 'why.f3d' },
      { icon: Coffee, titleKey: 'why.f4t', descKey: 'why.f4d' },
    ],
    []
  );

  return (
    <section id="pourquoi" className="bg-mist px-6 py-24 md:py-32 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <Reveal className="mx-auto mb-16 max-w-3xl text-center md:mb-20">
          <h2 className="mb-6 text-balance text-3xl font-semibold leading-tight text-primary md:text-4xl lg:text-5xl">
            {t('why.title')}
          </h2>
          <p className="text-lg font-light leading-relaxed text-gray-600 md:text-xl">{t('why.subtitle')}</p>
        </Reveal>

        <div className="grid items-stretch gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          {features.map((feature) => (
              <div key={feature.titleKey} className="soft-card flex h-full flex-col p-7 md:p-8">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                  <feature.icon size={28} className="text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="mb-4 text-xl font-medium text-primary">{t(feature.titleKey)}</h3>
                <p className="mt-auto font-light leading-relaxed text-gray-600">{t(feature.descKey)}</p>
              </div>
          ))}
        </div>
      </div>
    </section>
  );
}
