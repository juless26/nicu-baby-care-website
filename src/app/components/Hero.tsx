import { Link } from 'react-router';
import kangarooCare from '../../imports/kangarobe-hero.jpg';

const stats = [
  { term: 'US preterm births per year', value: '~375K', label: 'Preterm births a year in the US' },
  { term: 'Share of US babies born preterm', value: '1 in 10', label: 'US babies are born preterm' },
  { term: 'Preterm births worldwide', value: '13.4M', label: 'Preterm births worldwide in 2020' },
];

export function Hero() {
  return (
    <section className="bg-[var(--color-cream)]">
      <div className="max-w-[1440px] mx-auto px-5 lg:px-[60px] pt-16 md:pt-24 pb-12 md:pb-16 grid md:grid-cols-12 gap-12 md:gap-16 items-center">
        <div className="md:col-span-5 space-y-8">
          <p className="text-xs font-normal uppercase tracking-[0.1em] text-[var(--color-primary-deep-teal)]">
            NICU Baby Care
          </p>

          <h1>
            Helping NICU families hold their babies skin to skin, even with lines and tubes.
          </h1>

          <p className="text-lg text-[var(--color-warm-gray-600)]">
            We support practical innovations for neonatal intensive care, starting with the Kangarobe&trade;, a garment that keeps a baby&rsquo;s medical lines secure during kangaroo care.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <Link
              to="/products/kangarobe#evidence"
              className="px-6 py-3 rounded font-medium bg-[var(--color-primary-deep-teal)] text-white hover:bg-[var(--color-primary-deep-teal-hover)] transition-colors"
            >
              See the research
            </Link>
            <Link
              to="/about"
              className="font-medium text-[var(--color-primary-deep-teal)] underline underline-offset-4 hover:no-underline"
            >
              About us
            </Link>
          </div>
        </div>

        <div className="md:col-span-7">
          <img
            src={kangarooCare}
            alt="A parent holding their baby skin to skin in the NICU while wearing the Kangarobe"
            className="w-full aspect-[4/5] md:aspect-[5/6] object-cover"
          />
        </div>
      </div>
      <div className="max-w-[1440px] mx-auto px-5 lg:px-[60px] pb-16 md:pb-24">
        <div className="border-t border-[var(--color-warm-gray-100)] pt-12 md:pt-16">
          <dl className="grid gap-10 sm:grid-cols-3 sm:gap-8">
            {stats.map((s) => (
              <div key={s.value} className="sm:border-l sm:first:border-l-0 sm:pl-8 sm:first:pl-0 border-[var(--color-warm-gray-100)]">
                <dt className="sr-only">{s.term}</dt>
                <dd className="text-5xl md:text-6xl leading-none font-normal [font-family:Georgia,serif] text-[#484747]">{s.value}</dd>
                <dd className="mt-4 text-base text-[var(--color-warm-gray-600)]">{s.label}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 text-xs text-[var(--color-warm-gray-600)]">
            Sources:{' '}
            <a href="https://www.cdc.gov/nchs/products/databriefs/db507.htm" target="_blank" rel="noopener noreferrer" className="underline">CDC, Births in the United States, 2023</a>
            {' · '}
            <a href="https://www.who.int/en/news-room/fact-sheets/detail/preterm-birth" target="_blank" rel="noopener noreferrer" className="underline">WHO, Preterm birth fact sheet</a>
          </p>
        </div>
      </div>
    </section>
  );
}
