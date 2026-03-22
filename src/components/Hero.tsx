import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="pocetna" className="relative min-h-screen flex items-center justify-center bg-[#151a24] overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#151a24] via-[#1a2030] to-[#151a24] opacity-90"></div>

      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#fbe215] rounded-full mix-blend-multiply filter blur-[120px] opacity-10 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-[#fbe215] rounded-full mix-blend-multiply filter blur-[120px] opacity-10 animate-pulse delay-700"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <div className="mb-6">
          <div className="inline-block px-4 py-2 bg-[#fbe215] bg-opacity-10 border border-[#fbe215] border-opacity-30 rounded-full">
            <span className="text-[#fbe215] text-sm font-medium">Kakanj, Bosna i Hercegovina</span>
          </div>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          Vaš osmijeh je
          <br />
          <span className="text-[#fbe215]">naša misija</span>
        </h1>

        <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
          Premium Dental ordinacija u Kaknju kombinuje stručnost, individualan pristup i modernu stomatologiju
          u ugodnoj atmosferi. Upoznajte naš tim posvećenih stručnjaka.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <a
            href="#kontakt"
            onClick={(e) => scrollToSection(e, '#kontakt')}
            className="bg-[#fbe215] text-[#151a24] px-8 py-4 rounded-md font-semibold text-lg hover:bg-[#e5d013] transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            Zakažite pregled
          </a>
          <a
            href="#tim"
            onClick={(e) => scrollToSection(e, '#tim')}
            className="border-2 border-[#fbe215] text-[#fbe215] px-8 py-4 rounded-md font-semibold text-lg hover:bg-[#fbe215] hover:text-[#151a24] transition-all duration-200"
          >
            Upoznajte naš tim
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="bg-white bg-opacity-5 backdrop-blur-sm border border-gray-700 rounded-lg p-6 hover:border-[#fbe215] transition-all duration-300">
            <div className="text-3xl font-bold text-[#fbe215] mb-2">10+</div>
            <div className="text-gray-300">Godina iskustva</div>
          </div>
          <div className="bg-white bg-opacity-5 backdrop-blur-sm border border-gray-700 rounded-lg p-6 hover:border-[#fbe215] transition-all duration-300">
            <div className="text-3xl font-bold text-[#fbe215] mb-2">2</div>
            <div className="text-gray-300">Stručna doktora</div>
          </div>
          <div className="bg-white bg-opacity-5 backdrop-blur-sm border border-gray-700 rounded-lg p-6 hover:border-[#fbe215] transition-all duration-300">
            <div className="text-3xl font-bold text-[#fbe215] mb-2">1000+</div>
            <div className="text-gray-300">Zadovoljnih pacijenata</div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="text-[#fbe215]" size={32} />
        </div>
      </div>
    </section>
  );
}
