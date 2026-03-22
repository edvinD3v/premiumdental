import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#pocetna', label: 'Početna' },
    { href: '#o-nama', label: 'O nama' },
    { href: '#tim', label: 'Naš tim' },
    { href: '#usluge', label: 'Usluge' },
    { href: '#pacijenti', label: 'Iskustva' },
    { href: '#galerija', label: 'Galerija' },
    { href: '#kontakt', label: 'Kontakt' },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#151a24] shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <a href="#pocetna" onClick={(e) => scrollToSection(e, '#pocetna')} className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-white">
              Premium <span className="text-[#fbe215]">Dental</span>
            </div>
          </a>

          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-gray-300 hover:text-[#fbe215] transition-colors duration-200 font-medium"
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href="#kontakt"
            onClick={(e) => scrollToSection(e, '#kontakt')}
            className="hidden md:block bg-[#fbe215] text-[#151a24] px-6 py-2.5 rounded-md font-semibold hover:bg-[#e5d013] transition-all duration-200"
          >
            Zakažite pregled
          </a>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white p-2"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#151a24] border-t border-gray-800">
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="block text-gray-300 hover:text-[#fbe215] transition-colors duration-200 font-medium py-2"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#kontakt"
              onClick={(e) => scrollToSection(e, '#kontakt')}
              className="block bg-[#fbe215] text-[#151a24] px-6 py-3 rounded-md font-semibold hover:bg-[#e5d013] transition-all duration-200 text-center"
            >
              Zakažite pregled
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
