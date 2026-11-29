import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';

const SOURCE_URL = 'https://julessherman.com/work/vigil-watch-phone/';
const HUSHABYE_URL = 'https://hushabyenursery.org/';

const steps = [
  'A nurse starts a holding session on the nurse’s phone.',
  'The mother wears an Apple Watch that watches for signs of drowsiness.',
  'If she grows drowsy, the watch vibrates on her wrist. It never makes a sound, so the baby stays asleep.',
  'She turns her wrist to dismiss the alert.',
  'If she does not respond within 30 seconds, her nurse’s phone alerts the nurse, who comes to check on them.',
];

const nextSteps = [
  { label: 'For parents: safe holding during opioid treatment', to: '/for-parents#safe-holding' },
  { label: 'All products', to: '/products' },
  { label: 'Ask about Vigil', to: '/contact' },
];

function VigilDemo() {
  const [height, setHeight] = useState(900);
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin) return;
      const h = e.data && typeof e.data.vigilDemoHeight === 'number' ? e.data.vigilDemoHeight : null;
      if (h && h > 200) setHeight(h);
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);
  return (
    <iframe
      src="/demos/vigil/index.html"
      title="Interactive Vigil prototype: the nurse's phone and the mother's watch"
      className="w-full border-0 block"
      style={{ height }}
      loading="lazy"
    />
  );
}

export function VigilPage() {
  return (
    <div className="bg-white">
      <section className="bg-[var(--color-cream)]">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-[60px] py-16 md:py-24 space-y-6">
          <p className="text-xs uppercase tracking-[0.1em] text-[var(--color-primary-deep-teal)]">
            <Link to="/products" className="hover:underline underline-offset-4">Products</Link> &middot; In development
          </p>
          <h1>Vigil</h1>
          <p className="text-lg text-[var(--color-warm-gray-600)] max-w-2xl">
            Safer infant holding in the NICU. A wrist-worn safety support system designed to help mothers recovering from opioid use disorder stay awake while holding their babies, without adding shame or surveillance.
          </p>
          <p className="inline-block border border-[var(--color-primary-deep-teal)] text-[var(--color-primary-deep-teal)] text-sm px-4 py-2">
            Prototype stage. Vigil has not yet been tested with mothers and is not available for use in care.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-5 lg:px-[60px] space-y-6">
          <h2>What it is</h2>
          <p className="text-[var(--color-warm-gray-600)]">
            Vigil pairs a watch worn by the mother with an app on her nurse&rsquo;s phone. During a holding session, the watch quietly monitors physiological signs associated with drowsiness. The alert reaches her first, as a vibration only she can feel. Her nurse is alerted only if she does not respond, so someone can step in at the right moment.
          </p>
          <p className="text-[var(--color-warm-gray-600)]">
            It was designed through a human-centered, trauma-informed lens. The goal is to protect infant safety while preserving the mother&rsquo;s trust, autonomy and connection with her baby.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-[var(--color-warm-gray-50)]">
        <div className="max-w-4xl mx-auto px-5 lg:px-[60px] space-y-6">
          <h2>How a holding session works</h2>
          <ol className="space-y-4">
            {steps.map((s, i) => (
              <li key={i} className="flex gap-4">
                <span className="shrink-0 w-8 h-8 rounded-full bg-[var(--color-primary-deep-teal)] text-white text-sm flex items-center justify-center" aria-hidden="true">{i + 1}</span>
                <span className="text-[var(--color-warm-gray-600)] pt-1">{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pt-16 md:pt-20 bg-white" aria-labelledby="try-it">
        <div className="max-w-4xl mx-auto px-5 lg:px-[60px] space-y-4">
          <p className="text-xs uppercase tracking-[0.1em] text-[var(--color-primary-deep-teal)]">Try it</p>
          <h2 id="try-it">Both sides of the system</h2>
          <p className="text-[var(--color-warm-gray-600)]">
            The nurse&rsquo;s phone and the mother&rsquo;s Apple Watch work together. Start a holding session on the phone, then press Doze off under the watch. If she does not turn her wrist, the nurse gets a Check now alert. Pressing pause on the watch calls the nurse too.
          </p>
          <p className="text-sm text-[var(--color-warm-gray-600)]">
            This is a clickable design prototype, not a working product.
          </p>
        </div>
        <div className="max-w-[1200px] mx-auto">
          <VigilDemo />
        </div>
      </section>

      <section id="evidence" className="py-16 md:py-20 scroll-mt-24">
        <div className="max-w-4xl mx-auto px-5 lg:px-[60px] space-y-6">
          <h2>Evidence &amp; Safety</h2>
          <p className="text-[var(--color-warm-gray-600)]">
            There are no study results for Vigil yet. It has not been tested with mothers or babies, and it is not available for use in care. Findings will be added here once a study has been completed and published.
          </p>
          <h3 className="pt-2">Where this stands</h3>
          <p className="text-[var(--color-warm-gray-600)]">
            Vigil began in 2026 as a graduate human-computer interaction design project at UC Irvine by Jules Sherman. It draws on published research on kangaroo care and parent fatigue during infant holding, and on conversations with NICU nurses. A working prototype has been built. It has not yet been tested with mothers.
          </p>
          <p className="text-[var(--color-warm-gray-600)]">
            <strong className="font-normal text-[var(--color-warm-gray-900,#484747)]">Next step:</strong> a study is planned at{' '}
            <a href={HUSHABYE_URL} target="_blank" rel="noopener noreferrer" className="underline text-[var(--color-primary-deep-teal)]">Hushabye Nursery</a>{' '}
            in Phoenix, Arizona.
          </p>
          <p className="text-sm text-[var(--color-warm-gray-600)]">
            Source: <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer" className="underline">Vigil project page, julessherman.com</a>. Study plans: Jules Sherman.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-[var(--color-warm-gray-50)]">
        <div className="max-w-4xl mx-auto px-5 lg:px-[60px] space-y-6">
          <h2>Learn more</h2>
          <ul className="space-y-3">
            {nextSteps.map((s) => (
              <li key={s.to}>
                <Link to={s.to} className="inline-flex items-center gap-2 text-[var(--color-primary-deep-teal)] hover:underline underline-offset-4">
                  <ArrowRight className="w-4 h-4" aria-hidden="true" /> {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
