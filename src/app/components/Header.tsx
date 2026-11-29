import { ChevronDown, Menu, X } from 'lucide-react';
import { products } from '../data/products';
import { useState } from 'react';
import { Link } from 'react-router';
import logoMark from '../../imports/logo-mark.png';

const navLinks = [
  { to: '/for-parents', label: 'For Parents' },
  { to: '/evidence', label: 'Evidence & Safety' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

const linkClass = 'text-[var(--color-warm-gray-600)] hover:text-[var(--color-primary-deep-teal)] transition-colors';
const donateClass = 'px-5 py-2 rounded text-sm font-medium border border-[var(--color-primary-deep-teal)] text-[var(--color-primary-deep-teal)] text-center transition-[background-color,box-shadow,transform] duration-200 ease-out hover:bg-[var(--color-primary-tint)] hover:shadow-[0_0_14px_3px_rgba(44,95,111,0.35)] active:shadow-[0_0_20px_6px_rgba(44,95,111,0.5)] active:scale-[0.97] focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_rgba(44,95,111,0.45)] motion-reduce:transition-none motion-reduce:active:scale-100';

// The Products dropdown switches on automatically once there is more than one product.
const showProductMenu = products.length > 1;

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const close = () => setMobileMenuOpen(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[var(--color-warm-gray-100)]">
      <div className="max-w-[1440px] mx-auto px-5 lg:px-[60px] py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3" onClick={close}>
            <img src={logoMark} alt="" aria-hidden="true" className="h-12 w-auto" />
            <span className="text-xl text-[var(--color-primary-deep-teal)] [font-family:Georgia,serif]">NICU Baby Care</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8" aria-label="Main">
            {!showProductMenu && <Link to="/products" className={linkClass}>Products</Link>}
            {showProductMenu && <div className="relative group">
              <Link to="/products" className={`${linkClass} inline-flex items-center gap-1`} aria-haspopup="true">
                Products <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden="true" />
              </Link>
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-opacity">
                <ul className="min-w-56 bg-white border border-[var(--color-warm-gray-100)] shadow-lg py-2">
                  {products.filter((p) => !p.inDevelopment).map((p) => (
                    <li key={p.slug}>
                      <Link to={p.to} className="block px-5 py-2 text-[var(--color-warm-gray-600)] hover:bg-[var(--color-warm-gray-50)] hover:text-[var(--color-primary-deep-teal)]">{p.name}{p.trademark && <>&trade;</>}</Link>
                    </li>
                  ))}
                  {products.some((p) => p.inDevelopment) && (
                    <li className="px-5 pt-3 pb-1 text-xs uppercase tracking-[0.1em] text-[var(--color-warm-gray-600)]" aria-hidden="true">In development</li>
                  )}
                  {products.filter((p) => p.inDevelopment).map((p) => (
                    <li key={p.slug}>
                      <Link to={p.to} className="block px-5 py-2 text-[var(--color-warm-gray-600)] hover:bg-[var(--color-warm-gray-50)] hover:text-[var(--color-primary-deep-teal)]">{p.name}<span className="sr-only"> (in development)</span></Link>
                    </li>
                  ))}
                  <li className="border-t border-[var(--color-warm-gray-100)] mt-2 pt-2">
                    <Link to="/products" className="block px-5 py-2 text-sm text-[var(--color-primary-deep-teal)] hover:bg-[var(--color-warm-gray-50)]">All products</Link>
                  </li>
                </ul>
              </div>
            </div>}
            {navLinks.map((l) => (
              <Link key={l.to} to={l.to} className={linkClass}>{l.label}</Link>
            ))}
            <Link to="/donate" className={donateClass}>Donate</Link>
          </nav>

          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen
              ? <X className="w-6 h-6 text-[var(--color-warm-gray-600)]" />
              : <Menu className="w-6 h-6 text-[var(--color-warm-gray-600)]" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 py-4 border-t border-[var(--color-warm-gray-100)] flex flex-col gap-4" aria-label="Main">
            <Link to="/products" className={linkClass} onClick={close}>Products</Link>
            {showProductMenu && products.map((p) => (
              <Link key={p.slug} to={p.to} className={`${linkClass} pl-4 text-sm`} onClick={close}>{p.name}{p.trademark && <>&trade;</>}{p.inDevelopment && <span className="text-xs"> (in development)</span>}</Link>
            ))}
            {navLinks.map((l) => (
              <Link key={l.to} to={l.to} className={linkClass} onClick={close}>{l.label}</Link>
            ))}
            <Link to="/donate" className={donateClass} onClick={close}>Donate</Link>
          </nav>
        )}
      </div>
    </header>
  );
}
