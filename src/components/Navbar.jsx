import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Plus } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Properties', href: '#listings' },
  { label: 'Neighborhoods', href: '#neighborhoods' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md py-3' : 'bg-white/95 backdrop-blur-sm py-4'
      }`}
    >
      <div className="container flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 group">
          <div className="w-9 h-9 bg-[#E8762A] rounded-lg flex items-center justify-center shadow-lg group-hover:bg-[#C85E18] transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
              <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"/>
              <path d="M9 21V12h6v9" fill="white"/>
            </svg>
          </div>
          <span className="text-xl font-bold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Prop<span className="text-[#E8762A]">Ease</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-gray-700 hover:text-[#E8762A] transition-colors relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#E8762A] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* CTA Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <a href="#contact" className="text-sm font-medium text-gray-700 hover:text-[#E8762A] transition-colors">
            Sign In
          </a>
          <a
            href="#contact"
            className="flex items-center gap-1.5 bg-[#E8762A] hover:bg-[#C85E18] text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-all duration-300 shadow-md hover:shadow-orange-200 hover:shadow-lg"
          >
            <Plus size={16} />
            Add Property
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden p-2 text-gray-700 hover:text-[#E8762A] transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-6 py-4 shadow-lg">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-gray-700 hover:text-[#E8762A] transition-colors py-1"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="flex flex-col gap-2 pt-2 border-t border-gray-100">
              <a href="#contact" className="text-sm font-medium text-gray-700 py-2 text-center border border-gray-200 rounded-lg">Sign In</a>
              <a href="#contact" className="flex items-center justify-center gap-1.5 bg-[#E8762A] text-white text-sm font-semibold py-2.5 rounded-lg">
                <Plus size={16} />Add Property
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
