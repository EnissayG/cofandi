import { Link } from 'react-router';
import { FloatingMachine } from './FloatingMachine';
import { MachinePhotoStrip } from './MachinePhotoStrip';
import { useI18n } from '../../i18n/I18nProvider';

export function MachineShowcase() {
  const { t } = useI18n();

  return (
    <section id="machines" className="machine-showcase">
      <div className="machine-showcase-grid">
        <div className="machine-copy space-y-8">
          <div className="space-y-6">
            <h2 className="text-balance text-3xl md:text-4xl lg:text-5xl font-semibold text-primary leading-tight">
              {t('showcase.title')}
            </h2>
            <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
              {t('showcase.subtitle')}
            </p>
          </div>

          <Link
            to="/machines"
            className="inline-block px-10 py-4 bg-primary text-white rounded-[28px] hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-xl font-medium"
          >
            {t('showcase.cta')}
          </Link>
        </div>

        <FloatingMachine alt={t('showcase.alt1')} />
      </div>

      <MachinePhotoStrip className="machine-showcase-strip" />
    </section>
  );
}
