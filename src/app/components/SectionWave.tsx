import { useId } from 'react';
import clsx from 'clsx';

type SectionWaveProps = {
  className?: string;
};

const WAVE =
  'M0,0.4 C0.125,0.56 0.25,0.24 0.375,0.4 C0.542,0.6 0.708,0.22 0.875,0.4 C0.938,0.48 0.972,0.42 1,0.4 L1,1 L0,1 Z';

export function SectionWave({ className }: SectionWaveProps) {
  const clipId = `wave-${useId().replace(/:/g, '')}`;

  return (
    <div className={clsx('section-wave relative -mt-12 h-[4.5rem] -mb-px', className)} aria-hidden="true">
      <svg className="absolute h-0 w-0" focusable="false">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={WAVE} />
          </clipPath>
        </defs>
      </svg>
      <div
        className="absolute inset-0 bg-current"
        style={{ clipPath: `url(#${clipId})` }}
      />
    </div>
  );
}
