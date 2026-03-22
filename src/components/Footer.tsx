import { MapPin, Phone, Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#0d1117] border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="text-2xl font-bold text-white mb-4">
              Premium <span className="text-[#fbe215]">Dental</span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Moderna stomatološka ordinacija u Kaknju. Vaše oralno zdravlje i lijep osmijeh su naša misija.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/dr.solbic/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white bg-opacity-5 border border-gray-700 rounded-full flex items-center justify-center hover:border-[#fbe215] hover:bg-opacity-10 transition-all duration-200"
              >
                <Facebook className="text-gray-400 hover:text-[#fbe215]" size={20} />
              </a>
              <a
                href="https://www.instagram.com/ordinacija.premiumdental/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white bg-opacity-5 border border-gray-700 rounded-full flex items-center justify-center hover:border-[#fbe215] hover:bg-opacity-10 transition-all duration-200"
              >
                <Instagram className="text-gray-400 hover:text-[#fbe215]" size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Navigacija</h3>
            <ul className="space-y-2">
              <li>
                <a href="#pocetna" onClick={(e) => scrollToSection(e, '#pocetna')} className="text-gray-400 hover:text-[#fbe215] transition-colors">
                  Početna
                </a>
              </li>
              <li>
                <a href="#o-nama" onClick={(e) => scrollToSection(e, '#o-nama')} className="text-gray-400 hover:text-[#fbe215] transition-colors">
                  O nama
                </a>
              </li>
              <li>
                <a href="#tim" onClick={(e) => scrollToSection(e, '#tim')} className="text-gray-400 hover:text-[#fbe215] transition-colors">
                  Naš tim
                </a>
              </li>
              <li>
                <a href="#usluge" onClick={(e) => scrollToSection(e, '#usluge')} className="text-gray-400 hover:text-[#fbe215] transition-colors">
                  Usluge
                </a>
              </li>
              <li>
                <a href="#kontakt" onClick={(e) => scrollToSection(e, '#kontakt')} className="text-gray-400 hover:text-[#fbe215] transition-colors">
                  Kontakt
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Kontakt</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="text-[#fbe215] flex-shrink-0 mt-1" size={18} />
                <span className="text-gray-400">
                  Ulica Branilaca 1<br />Kakanj
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="text-[#fbe215] flex-shrink-0 mt-1" size={18} />
                <a href="tel:062901902" className="text-gray-400 hover:text-[#fbe215] transition-colors">
                  062/901-902
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="text-center text-gray-500 text-sm">
            <p>&copy; {currentYear} Premium Dental. Sva prava zadržana.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
