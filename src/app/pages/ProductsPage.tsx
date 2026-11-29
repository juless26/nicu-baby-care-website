import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { products } from '../data/products';

function ProductCard({ p }: { p: (typeof products)[number] }) {
  return (
    <Link to={p.to} className="group border border-[var(--color-warm-gray-100)] flex flex-col hover:border-[var(--color-primary-deep-teal)] transition-colors">
      {p.image && (
        <div className="aspect-[4/3] overflow-hidden">
          <img src={p.image} alt={p.imageAlt} className="w-full h-full object-cover" />
        </div>
      )}
      <div className="p-8 flex flex-col gap-4">
        <p className="text-xs uppercase tracking-[0.1em] text-[var(--color-primary-deep-teal)]">{p.stage}</p>
        <h2 className="text-3xl">{p.name}{p.trademark && <>&trade;</>}</h2>
        <p className="text-[var(--color-warm-gray-600)]">{p.summary}</p>
        <span className="inline-flex items-center gap-2 text-[var(--color-primary-deep-teal)] group-hover:underline underline-offset-4">
          Learn more about {p.name} <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

const current = products.filter((p) => !p.inDevelopment);
const developing = products.filter((p) => p.inDevelopment);

export function ProductsPage() {
  return (
    <div className="bg-white">
      <section className="bg-[var(--color-cream)] py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-[60px] space-y-6">
          <p className="text-xs font-normal uppercase tracking-[0.1em] text-[var(--color-primary-deep-teal)]">Products</p>
          <h1 className="max-w-3xl">Practical innovations for the NICU</h1>
          <p className="text-lg text-[var(--color-warm-gray-600)] max-w-2xl">
            NICU Baby Care supports products that make care easier for NICU babies, families and care teams. The Kangarobe&trade; is the first. Vigil is in development, and we plan to add more over time.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-[60px] space-y-16">
          <div className="space-y-6">
            <h2 className="text-2xl">Our products</h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl">
              {current.map((p) => <ProductCard key={p.slug} p={p} />)}
            </div>
          </div>

          {developing.length > 0 && (
            <div className="space-y-6">
              <div className="space-y-2 max-w-2xl">
                <h2 className="text-2xl">In development</h2>
                <p className="text-[var(--color-warm-gray-600)]">
                  Early-stage ideas we are exploring. They have not been tested with families and are not available for use in care.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-8 max-w-5xl">
                {developing.map((p) => <ProductCard key={p.slug} p={p} />)}
              </div>
            </div>
          )}

          <div className="border border-dashed border-[var(--color-warm-gray-100)] p-8 flex flex-col justify-center gap-3 max-w-5xl">
            <h2 className="text-2xl">More to come</h2>
            <p className="text-[var(--color-warm-gray-600)]">
              We plan to support more innovations for NICU care. If you are developing one, we&rsquo;d like to hear from you.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-2 text-[var(--color-primary-deep-teal)] hover:underline underline-offset-4">
              Contact us <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
