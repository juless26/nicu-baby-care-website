import logoMark from '../../imports/logo-mark.png';
import { Link } from 'react-router';

export function Footer() {
  return (
    <footer className="bg-[var(--color-warm-gray-900)] text-white py-16">
      <div className="max-w-[1440px] mx-auto px-5 lg:px-[60px]">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <img src={logoMark} alt="" aria-hidden="true" className="h-10 w-auto brightness-0 invert opacity-80" />
              <span className="text-xl [font-family:Georgia,serif]">NICU Baby Care</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              A nonprofit organization dedicated to launching innovative products that improve care for NICU babies worldwide.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-white">Quick Links</h4>
            <ul className="space-y-1 text-white/70">
              <li><Link to="/about" className="inline-block py-1 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/for-parents" className="inline-block py-1 hover:text-white transition-colors">For parents</Link></li>
              <li><Link to="/products" className="inline-block py-1 hover:text-white transition-colors">Products</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-white">Get Involved</h4>
            <ul className="space-y-1 text-white/70">
              <li><Link to="/donate" className="inline-block py-1 hover:text-white transition-colors">Donate</Link></li>
              <li><Link to="/partner" className="inline-block py-1 hover:text-white transition-colors">Partner With Us</Link></li>
              <li><Link to="/internships" className="inline-block py-1 hover:text-white transition-colors">Internships</Link></li>
              <li><Link to="/contact" className="inline-block py-1 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60">
          <div>
            © 2026 NICU Baby Care. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
