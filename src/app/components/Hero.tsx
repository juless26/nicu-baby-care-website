import { Link } from 'react-router';
import kangarooCare from '../../imports/kangarobe-hero.jpg';

export function Hero() {
  return (
    <section className="bg-[var(--color-cream)]">
      <div className="max-w-[1440px] mx-auto px-5 lg:px-[60px] py-16 md:py-24 grid md:grid-cols-12 gap-12 md:gap-16 items-center">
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
              to="/evidence"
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

          <div className="pt-8 border-t border-[var(--color-warm-gray-100)] space-y-4">
            <dl className="grid grid-cols-3 gap-6">
              <div>
                <dt className="sr-only">US preterm births per year</dt>
                <dd className="text-2xl font-normal [font-family:Georgia,serif] text-[var(--color-warm-gray-900)]">~375K</dd>
                <dd className="text-sm text-[var(--color-warm-gray-600)] mt-1">Preterm births a year in the US</dd>
              </div>
              <div>
                <dt className="sr-only">Share of US babies born preterm</dt>
                <dd className="text-2xl font-normal [font-family:Georgia,serif] text-[var(--color-warm-gray-900)]">1 in 10</dd>
                <dd className="text-sm text-[var(--color-warm-gray-600)] mt-1">US babies are born preterm</dd>
              </div>
              <div>
                <dt className="sr-only">Preterm births worldwide</dt>
                <dd className="text-2xl font-normal [font-family:Georgia,serif] text-[var(--color-warm-gray-900)]">13.4M</dd>
                <dd className="text-sm text-[var(--color-warm-gray-600)] mt-1">Preterm births worldwide (2020)</dd>
              </div>
            </dl>
            <p className="text-xs text-[var(--color-warm-gray-600)]">
              Sources:{' '}
              <a href="https://www.cdc.gov/nchs/products/databriefs/db507.htm" target="_blank" rel="noopener noreferrer" className="underline">CDC, Births in the United States, 2023</a>
              {' · '}
              <a href="https://www.who.int/en/news-room/fact-sheets/detail/preterm-birth" target="_blank" rel="noopener noreferrer" className="underline">WHO, Preterm birth fact sheet</a>
            </p>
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
    </section>
  );
}
