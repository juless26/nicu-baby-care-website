import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import kangarobeHero from '../../imports/kangarobe-hero.jpg';

const STUDY_URL = 'https://www.mdpi.com/2227-9067/11/11/1392';

const nextSteps = [
  { label: 'For parents: kangaroo care and what families said', to: '/for-parents' },
  { label: 'Evidence & safety: the published study', to: '/evidence' },
  { label: 'Regulatory status', to: '/evidence#regulatory' },
  { label: 'Ask about bringing the Kangarobe to your unit', to: '/contact' },
];

export function KangarobePage() {
  return (
    <div className="bg-white">
      <section className="bg-[var(--color-cream)]">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-[60px] py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-xs uppercase tracking-[0.1em] text-[var(--color-primary-deep-teal)]">
              <Link to="/products" className="hover:underline underline-offset-4">Products</Link> &middot; Our first product
            </p>
            <h1>The Kangarobe&trade;</h1>
            <p className="text-lg text-[var(--color-warm-gray-600)]">
              A garment worn by the parent during kangaroo care that keeps a baby&rsquo;s breathing, feeding and IV lines secure.
            </p>
          </div>
          <img src={kangarobeHero} alt="A parent holding their baby skin to skin in the NICU while wearing the Kangarobe" className="w-full rounded-2xl object-cover" />
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-5 lg:px-[60px] space-y-6">
          <h2>What it is</h2>
          <p className="text-[var(--color-warm-gray-600)]">
            A soft, full-coverage garment worn by the parent during kangaroo care. It is made of machine-washable 60% cotton and 40% polyester and comes in one size that fits most. A belt supports the baby. Snaps and loops across the shoulders and chest hold disposable, single-use Velcro&reg; wraps that secure respiratory, feeding and vascular lines. It is designed for low- and high-flow nasal cannula, CPAP and ventilator tubing. A vertical access window lets nurses perform heel sticks and assessments without interrupting kangaroo care.
          </p>
          <p className="text-sm text-[var(--color-warm-gray-600)]">
            Source: <a href={STUDY_URL} target="_blank" rel="noopener noreferrer" className="underline">Kangarobe feasibility study, <em>Children</em> (2024)</a>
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
