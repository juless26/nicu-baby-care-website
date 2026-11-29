import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';

export function CallToAction() {
  return (
    <section className="py-20 md:py-24 bg-[var(--color-cream)] border-t border-[var(--color-warm-gray-100)]">
      <div className="max-w-5xl mx-auto px-5 lg:px-[60px] text-center">
        <h2 className="mb-6">
          Join Us in Making a Difference
        </h2>

        <p className="text-lg mb-10 text-[var(--color-warm-gray-600)] max-w-2xl mx-auto">
          Your support helps us launch the next generation of life-saving products for NICU babies. Together, we can give every baby the best chance at a healthy future.
        </p>

        <div className="flex flex-wrap gap-6 justify-center items-center">
          <Link
            to="/donate"
            className="inline-flex items-center gap-2 px-6 py-3 rounded font-medium bg-[var(--color-primary-deep-teal)] text-white hover:bg-[var(--color-primary-deep-teal-hover)] transition-colors"
          >
            Donate
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </Link>
          <Link to="/partner" className="font-medium text-[var(--color-primary-deep-teal)] underline underline-offset-4 hover:no-underline">
            Partner with us
          </Link>
        </div>
      </div>
    </section>
  );
}
