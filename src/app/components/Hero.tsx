import { Button } from './Button';
import { Heart } from 'lucide-react';
import { Link } from 'react-router';
import kangarooCare from '../../imports/kangarobe-hero.jpg';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-[var(--color-cream)]">
      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--color-primary-sky)]/30 rounded-full">
            <Heart className="w-4 h-4 text-[var(--color-primary-deep-teal)]" />
            <span className="text-sm text-[var(--color-primary-deep-teal)]">Making a difference for our tiniest patients</span>
          </div>

          <h1 className="leading-tight">
            Innovative Care for NICU Babies
          </h1>

          <p className="text-lg text-[var(--color-warm-gray-600)] leading-relaxed">
            We launch cutting-edge products that transform neonatal care, giving premature and critically ill babies the best chance at a healthy future.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link to="/donate">
              <Button variant="primary">
                Support Our Mission
              </Button>
            </Link>
            <Link to="/about">
              <Button variant="secondary">
                Learn More
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-[var(--color-warm-gray-100)]">
            <div>
              <div className="text-3xl text-[var(--color-primary-deep-teal)]">~375K</div>
              <div className="text-sm text-[var(--color-warm-gray-600)] mt-1">Preterm births a year in the US</div>
            </div>
            <div>
              <div className="text-3xl text-[var(--color-primary-deep-teal)]">1 in 10</div>
              <div className="text-sm text-[var(--color-warm-gray-600)] mt-1">US babies are born preterm</div>
            </div>
            <div>
              <div className="text-3xl text-[var(--color-primary-deep-teal)]">13.4M</div>
              <div className="text-sm text-[var(--color-warm-gray-600)] mt-1">Preterm births worldwide (2020)</div>
            </div>
          </div>
          <p className="text-xs text-[var(--color-warm-gray-600)]">
            Sources:{' '}
            <a href="https://www.cdc.gov/nchs/products/databriefs/db507.htm" target="_blank" rel="noopener noreferrer" className="underline">CDC, Births in the United States, 2023</a>
            {' · '}
            <a href="https://www.who.int/en/news-room/fact-sheets/detail/preterm-birth" target="_blank" rel="noopener noreferrer" className="underline">WHO, Preterm birth fact sheet</a>
          </p>
        </div>

        <div className="relative">
          <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
            <img
              src={kangarooCare}
              alt="Mother providing kangaroo care to premature baby in NICU"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-[var(--color-soft-lavender)] rounded-2xl -z-10"></div>
          <div className="absolute -top-6 -left-6 w-32 h-32 bg-[var(--color-warm-peach)] rounded-full -z-10"></div>
        </div>
      </div>
    </section>
  );
}
