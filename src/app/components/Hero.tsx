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
      <div className="max-w-[1440px] mx-auto px-5 lg:px-[60px] pt-10 md:pt-14 pb-16 md:pb-24 grid md:grid-cols-2 md:grid-rows-[auto_1fr] gap-x-16 gap-y-12">
        <div className="space-y-8 md:col-start-1 md:row-start-1">
          <h1>We support practical innovations for neonatal intensive care.</h1>

          <p className="text-lg text-[var(--color-warm-gray-600)] max-w-xl">
            Our first product is the Kangarobe&trade;. More are in development.
          </p>

          <div className="flex flex-wrap items-center gap-4 !mt-20">
            <Link
              to="/products"
              className="px-6 py-3 rounded font-medium border border-[var(--color-primary-deep-teal)] bg-[var(--color-primary-deep-teal)] text-white transition-all duration-200 hover:bg-[var(--color-primary-deep-teal-hover)] hover:-translate-y-0.5 hover:shadow-[0_0_0_4px_rgba(44,95,111,0.15),0_8px_24px_rgba(44,95,111,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary-deep-teal)]"
            >
              See our products
            </Link>
            <Link
              to="/about"
              className="px-6 py-3 rounded font-medium border border-[var(--color-primary-deep-teal)] text-[var(--color-primary-deep-teal)] transition-all duration-200 hover:bg-[#E3EEF0] hover:-translate-y-0.5 hover:shadow-[0_0_0_4px_rgba(44,95,111,0.12),0_8px_24px_rgba(44,95,111,0.22)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary-deep-teal)]"
            >
              About us
            </Link>
          </div>
        </div>

        <figure className="md:col-start-2 md:row-start-1 lg:row-span-2">
          <img
            src={kangarooCare}
            alt="A parent holding their baby skin to skin in the NICU while wearing the Kangarobe"
            className="w-full aspect-square object-cover"
          />
          <figcaption className="mt-3 text-sm text-[var(--color-warm-gray-600)]">
            Pictured: the Kangarobe&trade; during kangaroo care.{' '}
            <Link to="/products/kangarobe" className="text-[var(--color-primary-deep-teal)] underline underline-offset-4 hover:no-underline">
              Learn about the Kangarobe
            </Link>
          </figcaption>
        </figure>
        <div className="md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-1 lg:self-end border-t border-[var(--color-warm-gray-100)] pt-8">
          <dl className="grid grid-cols-3 gap-4 sm:gap-8">
            {stats.map((s) => (
              <div key={s.value} className="border-l first:border-l-0 pl-4 sm:pl-8 first:pl-0 border-[var(--color-warm-gray-100)]">
                <dt className="sr-only">{s.term}</dt>
                <dd className="text-3xl sm:text-4xl lg:text-5xl leading-none font-normal [font-family:Georgia,serif] text-[#484747]">{s.value}</dd>
                <dd className="mt-3 text-sm sm:text-base text-[var(--color-warm-gray-600)]">{s.label}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-xs text-[var(--color-warm-gray-600)]">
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
