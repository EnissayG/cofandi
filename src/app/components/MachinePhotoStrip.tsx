import type { CSSProperties } from 'react';
import { asset } from '../utils/asset';
import { useSettleOnView } from '../utils/useSettleOnView';
import { useI18n } from '../../i18n/I18nProvider';

const photos = [
  { src: asset('machine-touch.webp'), caption: 'showcase.f1', alt: 'showcase.photo1' },
  { src: asset('machine-pay.webp'), caption: 'showcase.f2', alt: 'showcase.photo2' },
  { src: asset('machine-space.webp'), caption: 'showcase.f4', alt: 'showcase.photo3' },
] as const;

export function MachinePhotoStrip({ className = '' }: { className?: string }) {
  const { t } = useI18n();
  const { ref, settled } = useSettleOnView<HTMLUListElement>();

  return (
    <ul ref={ref} className={`photo-strip photo-group will-settle${settled ? ' is-settled' : ''} ${className}`}>
      {photos.map((photo, index) => (
        <li key={photo.src} className="photo-item" style={{ '--i': index } as CSSProperties}>
          <figure>
            <img
              src={photo.src}
              alt={t(photo.alt)}
              width={800}
              height={1000}
              loading="lazy"
              decoding="async"
            />
            <figcaption>{t(photo.caption)}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
