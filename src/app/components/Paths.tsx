import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';

const paths = [
  {
    audience: 'For parents',
    title: 'Your baby is in the NICU',
    description: 'What kangaroo care is, why it helps, and what other NICU parents said about holding their baby in the Kangarobe.',
    links: [
      { label: 'Kangaroo care, explained', to: '/for-parents#kangaroo-care' },
      { label: 'What parents told us', to: '/for-parents#parent-voices' },
      { label: 'Questions to ask your care team', to: '/for-parents#questions' },
    ],
    cta: { label: 'Start here', to: '/for-parents' },
  },
  {
    audience: 'For clinicians and purchasers',
    title: 'Bring the Kangarobe to your unit',
    description: 'A feasibility study with 25 infant-parent pairs in a Level IV NICU, published in Children (2024).',
    links: [
      { label: 'Study summary and results', to: '/products/kangarobe#results' },
      { label: 'Safety findings and limitations', to: '/products/kangarobe#safety' },
      { label: 'Regulatory status', to: '/products/kangarobe#regulatory' },
      { label: 'Contact us about your unit', to: '/contact' },
    ],
    cta: { label: 'View the evidence', to: '/products/kangarobe#evidence' },
  },
];

export function Paths() {
  return (
    <section className="pt-20 md:pt-24 pb-16 bg-white" aria-labelledby="paths-heading">
      <div className="max-w-[1440px] mx-auto px-5 lg:px-[60px]">
        <h2 id="paths-heading" className="mb-12 max-w-2xl">Information for families and care teams</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {paths.map((path) => (
            <div key={path.audience} className="border border-[var(--color-warm-gray-100)] p-8 md:p-10 flex flex-col gap-5">
              <p className="text-xs font-normal uppercase tracking-[0.1em] text-[var(--color-primary-deep-teal)]">
                {path.audience}
              </p>
              <h3>{path.title}</h3>
              <p className="text-[var(--color-warm-gray-600)]">{path.description}</p>
              <ul className="space-y-3">
                {path.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="inline-flex items-center gap-2 text-[var(--color-primary-deep-teal)] hover:underline underline-offset-4">
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                to={path.cta.to}
                className="mt-auto self-start px-6 py-3 rounded font-medium bg-[var(--color-primary-deep-teal)] text-white hover:bg-[var(--color-primary-deep-teal-hover)] transition-colors"
              >
                {path.cta.label}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
