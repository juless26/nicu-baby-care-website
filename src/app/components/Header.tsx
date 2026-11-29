import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import logoMark from '../../imports/logo-mark.png';

const navLinks = [
  { to: '/for-parents', label: 'For parents' },
  { to: '/evidence', label: 'Evidence & safety' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

const linkClass = 'text-[var(--color-warm-gray-600)] hover:text-[var(--color-primary-deep-teal)] transition-colors';
const donateClass = 'px-5 py-2 rounded text-sm font-medium border border-[var(--color-primary-deep-teal)] text-[var(--color-primary-deep-teal)] text-center transition-[background-color,box-shadow,transform] duration-200 ease-out hover:bg-[var(--color-primary-tint)] hover:shadow-[0_0_14px_3px_rgba(44,95,111,0.35)] active:shadow-[0_0_20px_6px_rgba(44,95,111,0.5)] active:scale-[0.97] focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_rgba(44,95,111,0.45)] motion-reduce:transition-none motion-reduce:active:scale-100';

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
