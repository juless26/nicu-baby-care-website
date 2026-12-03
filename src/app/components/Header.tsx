import { ChevronDown, Menu, X } from 'lucide-react';
import { products } from '../data/products';
import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import logoMark from '../../imports/logo-mark.png';

const navLinks = [
  { to: '/for-parents', label: 'For Parents' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

const linkClass = 'text-[var(--color-warm-gray-600)] hover:text-[var(--color-primary-deep-teal)] transition-colors';
// The page you are on shows in deep teal and bold, so you always know where you are.
const activeClass = 'text-[var(--color-primary-deep-teal)] font-bold';
const navClass = (active: boolean) => (active ? activeClass : linkClass);

// Bold text is wider than regular text. This reserves the bold width up front
// (an invisible bold copy of the label), so the menu does not jump when a label turns bold.
function NavLabel({ children }: { children: string }) {
  return (
    <span className="inline-flex flex-col after:content-[attr(data-label)] after:font-bold after:h-0 after:invisible after:overflow-hidden after:select-none" data-label={children}>
      {children}
    </span>
  );
}
const donateBase = 'px-5 py-2 rounded text-sm border border-[var(--color-primary-deep-teal)] text-[var(--color-primary-deep-teal)] text-center transition-[background-color,box-shadow,transform] duration-200 ease-out hover:bg-[var(--color-primary-tint)] hover:shadow-[0_0_14px_3px_rgba(44,95,111,0.35)] active:shadow-[0_0_20px_6px_rgba(44,95,111,0.5)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary-deep-teal)] motion-reduce:transition-none motion-reduce:active:scale-100';
const donateClass = (active: boolean) => `${donateBase} ${active ? 'font-bold bg-[var(--color-primary-tint)]' : 'font-medium'}`;

// The Products dropdown switches on automatically once there is more than one product.
const showProductMenu = products.length > 1;

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const close = () => setMobileMenuOpen(false);
  const { pathname } = useLocation();
  // A section is "current" on its own page and on every page under it (e.g. /products/kangarobe counts as Products).
  const isCurrent = (to: string) => pathname === to || pathname.startsWith(`${to}/`);
  const aria = (active: boolean) => (active ? { 'aria-current': 'page' as const } : {});

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 ${mobileMenuOpen ? 'bg-white' : 'bg-white/95 backdrop-blur-sm'} border-b border-[var(--color-warm-gray-100)]`}>
      <div className="max-w-[1440px] mx-auto px-5 lg:px-[60px] py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3" onClick={close}>
            <img src={logoMark} alt="" aria-hidden="true" className="h-12 w-auto" />
            <span className="text-xl text-[var(--color-primary-deep-teal)] [font-family:Georgia,serif]">NICU Baby Care</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Main">
            {!showProductMenu && <Link to="/products" className={navClass(isCurrent('/products'))} {...aria(isCurrent('/products'))}><NavLabel>Products</NavLabel></Link>}
            {showProductMenu && <div className="relative group">
              <Link to="/products" className={`${navClass(isCurrent('/products'))} inline-flex items-center gap-1`} aria-haspopup="true" {...aria(isCurrent('/products'))}>
                <NavLabel>Products</NavLabel> <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden="true" />
              </Link>
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-opacity">
                <ul className="min-w-56 bg-white border border-[var(--color-warm-gray-100)] shadow-lg py-2">
                  {products.filter((p) => !p.inDevelopment).map((p) => (
                    <li key={p.slug}>
                      <Link to={p.to} className={`block px-5 py-2 hover:bg-[var(--color-warm-gray-50)] hover:text-[var(--color-primary-deep-teal)] ${isCurrent(p.to) ? activeClass : 'text-[var(--color-warm-gray-600)]'}`} {...aria(isCurrent(p.to))}>{p.name}{p.trademark && <>&trade;</>}</Link>
                    </li>
                  ))}
                  {products.some((p) => p.inDevelopment) && (
                    <li className="px-5 pt-3 pb-1 text-xs uppercase tracking-[0.1em] text-[var(--color-warm-gray-600)]" aria-hidden="true">In development</li>
                  )}
                  {products.filter((p) => p.inDevelopment).map((p) => (
                    <li key={p.slug}>
                      <Link to={p.to} className={`block px-5 py-2 hover:bg-[var(--color-warm-gray-50)] hover:text-[var(--color-primary-deep-teal)] ${isCurrent(p.to) ? activeClass : 'text-[var(--color-warm-gray-600)]'}`} {...aria(isCurrent(p.to))}>{p.name}<span className="sr-only"> (in development)</span></Link>
                    </li>
                  ))}
                  <li className="border-t border-[var(--color-warm-gray-100)] mt-2 pt-2">
                    <Link to="/products" className="block px-5 py-2 text-sm text-[var(--color-primary-deep-teal)] hover:bg-[var(--color-warm-gray-50)]">All products</Link>
                  </li>
                </ul>
              </div>
            </div>}
            {navLinks.map((l) => (
              <Link key={l.to} to={l.to} className={navClass(isCurrent(l.to))} {...aria(isCurrent(l.to))}><NavLabel>{l.label}</NavLabel></Link>
            ))}
            <Link to="/donate" className={donateClass(isCurrent('/donate'))} {...aria(isCurrent('/donate'))}><NavLabel>Donate</NavLabel></Link>
          </nav>

          <button
            className="lg:hidden p-2"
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
          <nav className="lg:hidden mt-4 py-4 border-t border-[var(--color-warm-gray-100)] flex flex-col gap-1" aria-label="Main">
            <Link to="/products" className={`${navClass(isCurrent('/products'))} py-1.5`} {...aria(pathname === '/products')} onClick={close}>Products</Link>
            {showProductMenu && products.map((p) => (
              <Link key={p.slug} to={p.to} className={`${navClass(isCurrent(p.to))} pl-4 py-1.5 text-sm`} {...aria(isCurrent(p.to))} onClick={close}>{p.name}{p.trademark && <>&trade;</>}{p.inDevelopment && <span className="text-xs"> (in development)</span>}</Link>
            ))}
            {navLinks.map((l) => (
              <Link key={l.to} to={l.to} className={`${navClass(isCurrent(l.to))} py-1.5`} {...aria(isCurrent(l.to))} onClick={close}>{l.label}</Link>
            ))}
            <Link to="/donate" className={`${donateClass(isCurrent('/donate'))} mt-3`} {...aria(isCurrent('/donate'))} onClick={close}>Donate</Link>
          </nav>
        )}
      </div>
    </header>
  );
}
