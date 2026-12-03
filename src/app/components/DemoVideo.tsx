import { Play } from 'lucide-react';
import { useState } from 'react';
import { asset } from '../utils/asset';

const videoSrc = asset('how-it-works.mp4');

export function DemoVideo({ title }: { title: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="mx-auto w-full max-w-[380px]">
      <div className="relative rounded-[32px] bg-primary p-1.5 shadow-[0_28px_70px_-36px_rgba(42,59,143,0.75)]">
        <div className="relative aspect-[9/16] overflow-hidden rounded-[26px] bg-[#162456]">
          {playing ? (
            <video
              ref={(node) => {
                if (!node) return;
                node.defaultMuted = true;
                node.muted = true;
              }}
              className="absolute inset-0 h-full w-full bg-black object-cover"
              src={videoSrc}
              controls
              autoPlay
              muted
              defaultMuted
              playsInline
              preload="auto"
              title={title}
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="group absolute inset-0 flex flex-col items-center justify-center gap-5 text-white"
              aria-label={title}
            >
              <span className="hex-overlay-light absolute inset-0 opacity-25" aria-hidden="true" />
              <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white text-primary shadow-lg transition-transform duration-300 group-hover:scale-105">
                <Play size={30} className="ml-1" fill="currentColor" />
              </span>
              <span className="relative max-w-[16rem] px-6 text-center text-sm font-medium tracking-wide text-white/90">
                {title}
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
