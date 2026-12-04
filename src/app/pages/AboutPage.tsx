import { useEffect, useRef } from 'react';
import { Users } from 'lucide-react';
import { SectionWave } from '../components/SectionWave';
import { useI18n } from '../../i18n/I18nProvider';

export function AboutPage() {
  const { t, messages } = useI18n();
  const { about } = messages;

  const values = [
    { title: t('about.v1t'), description: t('about.v1d') },
    { title: t('about.v2t'), description: t('about.v2d') },
    { title: t('about.v3t'), description: t('about.v3d') },
  ];
  const proseRef = useRef<HTMLDivElement | null>(null);
  const lineRefs = useRef<Array<HTMLParagraphElement | null>>([]);

  useEffect(() => {
    const prose = proseRef.current;
    const nodes = lineRefs.current.filter((node): node is HTMLParagraphElement => node != null);
    if (!prose || !nodes.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const viewport = window.innerHeight;
      const readingLine = viewport * 0.45;
      const reach = Math.max(viewport * 0.22, 150);
      const column = prose.getBoundingClientRect();
      const height = Math.max(column.height, 1);
      // 0 at the top of the column, 1 at the bottom. Can sit outside while scrolling in.
      const along = (readingLine - column.top) / height;
      const light = Math.min(1, Math.max(0, along));
      const slack = 0.2;
      let presence = 1;
      if (along < 0) presence = Math.max(0, 1 + along / slack);
      else if (along > 1) presence = Math.max(0, 1 - (along - 1) / slack);

      prose.style.setProperty('--light', `${(light * 100).toFixed(2)}%`);
      prose.style.setProperty('--light-on', presence.toFixed(3));

      for (const node of nodes) {
        const rect = node.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const distance = Math.abs(center - readingLine);
        const focus = Math.min(1, Math.max(0, 1 - distance / reach));
        const eased = focus * focus * (3 - 2 * focus);
        // Only the passage under the light leaves gray. Neighbors stay put.
        const colorFocus = Math.min(1, Math.max(0, (eased - 0.45) / 0.55));
        const colorEased = colorFocus * colorFocus * (3 - 2 * colorFocus);
        node.style.setProperty('--focus', colorEased.toFixed(4));
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      prose.style.removeProperty('--light');
      prose.style.removeProperty('--light-on');
      for (const node of nodes) node.style.removeProperty('--focus');
    };
  }, [about.storyParagraphs]);

  return (
    <>
      <section className="brand-hero px-6 pt-32 pb-16 md:pt-36 md:pb-20 lg:px-12">
        <div className="max-w-[1200px] mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-6 py-3 mb-6">
            <Users size={20} className="text-white" />
            <span className="text-white" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 400 }}>
              {t('about.heroBadge')}
            </span>
          </div>
          <h1
            className="text-4xl md:text-5xl lg:text-6xl mb-6 text-white"
            style={{
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 600,
              lineHeight: 1.2,
            }}
          >
            {t('about.heroTitle')}
          </h1>
          <p
            className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto"
            style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 300 }}
          >
            {t('about.heroSubtitle')}
          </p>
        </div>
      </section>

      <SectionWave className="text-white" />

      <section className="bg-white px-6 py-16 md:py-20 lg:px-12">
        <div className="mx-auto max-w-[65ch]">
          <h2
            className="mb-8 text-left text-2xl text-primary md:text-[1.75rem]"
            style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, lineHeight: 1.25 }}
          >
            {t('about.storyIntro')}
          </h2>
          <div className="story-prose" ref={proseRef}>
            {about.storyParagraphs.map((paragraph, index) => (
              <p
                key={paragraph}
                ref={(node) => {
                  lineRefs.current[index] = node;
                }}
                className="story-line"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 lg:px-12 bg-gray-50">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-3xl md:text-4xl mb-6 text-primary"
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 600,
              }}
            >
              {t('about.valuesTitle')}
            </h2>
            <p
              className="text-xl text-gray-600 max-w-2xl mx-auto"
              style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 300 }}
            >
              {t('about.valuesSubtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-[28px] p-8 shadow-sm hover:shadow-lg transition-shadow">
                <h3 className="text-2xl mb-4 font-semibold text-primary">{value.title}</h3>
                <p
                  className="text-gray-600 leading-relaxed"
                  style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 300 }}
                >
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-16 md:py-20 lg:px-12">
        <div className="mx-auto max-w-[65ch]">
          <h2
            className="mb-3 text-left text-2xl text-primary md:text-[1.75rem]"
            style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, lineHeight: 1.25 }}
          >
            {t('about.teamTitle')}
          </h2>
          <p
            className="mb-8 text-base leading-relaxed text-gray-600"
            style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 300 }}
          >
            {t('about.teamSubtitle')}
          </p>
          <blockquote className="border-l-2 border-primary/35 pl-5 md:pl-6">
            <p
              className="text-base leading-relaxed text-gray-800 md:text-lg"
              style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 400 }}
            >
              {t('about.teamQuote')}
            </p>
            <p
              className="mt-3 text-sm text-gray-500"
              style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 400 }}
            >
              {t('about.teamSign')}
            </p>
          </blockquote>
        </div>
      </section>
    </>
  );
}
