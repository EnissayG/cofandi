import { MapPin } from 'lucide-react';
import { Link } from 'react-router';
import { useI18n } from '../../i18n/I18nProvider';
import { Reveal } from './Reveal';

const locationNames = [
  'J. Renaud Science Complex',
  'Recreation and Athletic Complex',
  'Instant Hall',
  'GW McConnell Building',
  'Visual Art Building',
  'Faubourg Building',
  'Henry F. Hall Building',
  'John Molson Building',
  'Hall West Building',
];

export function Locations() {
  const { t } = useI18n();

  return (
    <section id="emplacements" className="bg-mist px-6 py-24 md:py-32 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <Reveal className="mx-auto mb-16 max-w-3xl text-center md:mb-20">
          <div className="mb-6 flex flex-col items-center gap-3">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full bg-primary/10 px-6 py-3">
              <MapPin size={20} className="shrink-0 text-primary" />
              <span className="text-left font-normal text-primary">{t('locations.badge')}</span>
            </div>
            <div className="inline-flex max-w-full items-center gap-2 rounded-full bg-primary/10 px-6 py-3">
              <MapPin size={20} className="shrink-0 text-primary" />
              <span className="text-left font-normal text-primary">{t('locations.polyclinic')}</span>
            </div>
            <div className="inline-flex max-w-full items-center gap-2 rounded-full bg-primary/10 px-6 py-3">
              <MapPin size={20} className="shrink-0 text-primary" />
              <span className="text-left font-normal text-primary">{t('locations.emergency')}</span>
            </div>
          </div>
          <h2 className="text-balance text-3xl md:text-4xl lg:text-5xl font-semibold text-primary mb-6 leading-tight">
            {t('locations.title')}
          </h2>
          <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
            {t('locations.subtitle')}
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {locationNames.map((location) => (
            <div
              key={location}
              className="soft-card group h-full p-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <MapPin size={20} className="text-primary" strokeWidth={2} />
                </div>
                <p className="text-gray-700 font-normal leading-relaxed pt-1">{location}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 md:mt-16">
          <Link
            to="/emplacements"
            className="inline-block px-10 py-4 bg-primary text-white rounded-[28px] hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-xl font-medium"
          >
            {t('locations.cta')}
          </Link>
        </div>
      </div>
    </section>
  );
}
