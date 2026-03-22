import { Target, Stethoscope, MessageCircle, TrendingUp, Clock, CheckCircle } from 'lucide-react';

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: Target,
      title: 'Individualan pristup svakom pacijentu',
      description: 'Nema dva ista pacijenta, niti dva ista tretmana. Svaki plan terapije kreiramo u skladu sa vašim specifičnim potrebama, željama i mogućnostima.',
    },
    {
      icon: Stethoscope,
      title: 'Stručnost i dugogodišnje iskustvo',
      description: 'Naš tim čine doktori sa preko 15 godina iskustva koji kontinuirano prate najnovija dostignuća u stomatologiji i ulažu u svoj profesionalni razvoj.',
    },
    {
      icon: MessageCircle,
      title: 'Otvorena komunikacija i povjerenje',
      description: 'Vjerujemo u transparentnu komunikaciju. Detaljno objašnjavamo svaki korak tretmana, odgovaramo na sva pitanja i stvaramo odnos zasnovan na povjerenju.',
    },
    {
      icon: TrendingUp,
      title: 'Savremeni pristupi i tehnologije',
      description: 'Pratimo najnovija dostignuća u oblasti stomatologije i koristimo moderne materijale i tehnike kako bi vaš tretman bio efikasan i udoban.',
    },
    {
      icon: Clock,
      title: 'Poštovanje vašeg vremena',
      description: 'Cijenimo vaše vrijeme i trudimo se da pregledi i tretmani budu planirani i realizovani na način koji odgovara vašem rasporedu.',
    },
    {
      icon: CheckCircle,
      title: 'Posvećenost detaljima i kvaliteti',
      description: 'Od prvog pregleda do finalnog rezultata, pažljivo pratimo svaki detalj kako bismo osigurali vrhunski kvalitet i vaše zadovoljstvo.',
    },
  ];

  return (
    <section className="py-24 bg-[#151a24]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[#fbe215] bg-opacity-10 border border-[#fbe215] border-opacity-30 rounded-full mb-6">
            <span className="text-[#fbe215] text-sm font-medium">ZAŠTO PREMIUM DENTAL</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Što nas izdvaja
          </h2>
          <div className="w-24 h-1 bg-[#fbe215] mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Naša misija je pružiti vrhunsku stomatološku njegu u atmosferi povjerenja,
            stručnosti i topline
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="relative bg-white bg-opacity-5 backdrop-blur-sm border border-gray-700 rounded-lg p-8 hover:border-[#fbe215] transition-all duration-300 group overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#fbe215] opacity-5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>

              <div className="relative z-10">
                <div className="w-14 h-14 bg-[#fbe215] bg-opacity-10 rounded-full flex items-center justify-center mb-6 group-hover:bg-opacity-20 transition-all duration-300">
                  <reason.icon className="text-[#fbe215]" size={28} />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{reason.title}</h3>
                <p className="text-gray-300 leading-relaxed">{reason.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-[#fbe215] to-[#e5d013] p-1 rounded-lg inline-block">
            <div className="bg-[#1a2030] rounded-lg px-12 py-8">
              <p className="text-2xl font-bold text-white mb-2">
                Vaše oralno zdravlje je naša misija
              </p>
              <p className="text-gray-300">
                Vjerujemo da svako zaslužuje lijep i zdrav osmijeh
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
