import { GraduationCap, Building2, Hotel, Users } from 'lucide-react';
import { useMemo } from 'react';
import { useI18n } from '../../i18n/I18nProvider';
import { Reveal } from './Reveal';

export function UseCases() {
  const { t } = useI18n();

  const useCases = useMemo(
    () => [
      { icon: GraduationCap, titleKey: 'useCases.uc1t', descKey: 'useCases.uc1d' },
      { icon: Building2, titleKey: 'useCases.uc2t', descKey: 'useCases.uc2d' },
      { icon: Hotel, titleKey: 'useCases.uc3t', descKey: 'useCases.uc3d' },
      { icon: Users, titleKey: 'useCases.uc4t', descKey: 'useCases.uc4d' },
    ],
    []
  );

  return (
    <section className="py-24 md:py-32 px-6 lg:px-12 bg-white">
      <div className="max-w-[1440px] mx-auto">
        <Reveal className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <h2 className="text-balance text-3xl md:text-4xl lg:text-5xl font-semibold text-primary mb-6 leading-tight">
            {t('useCases.title')}
          </h2>
          <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
            {t('useCases.subtitle')}
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4">
          {useCases.map((useCase) => (
            <div
              key={useCase.titleKey}
              className="border-t border-primary/15 py-8 md:px-6 lg:px-8"
            >
              <h3 className="mb-3 flex items-start gap-3 text-xl font-medium text-primary">
                <useCase.icon size={20} className="mt-1 shrink-0 text-primary/80" strokeWidth={1.5} aria-hidden="true" />
                <span>{t(useCase.titleKey)}</span>
              </h3>
              <p className="text-gray-600 font-light leading-relaxed">{t(useCase.descKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
