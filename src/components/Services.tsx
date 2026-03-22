import { Smile, Sparkles, Crown, Shield, ClipboardCheck, Users as Users2 } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: ClipboardCheck,
      title: 'Opšti stomatološki pregledi',
      description: 'Redovni pregledi i preventivna njega su osnova zdravlja vaših zuba i desni. Pružamo detaljan pregled, dijagnostiku i savjete za očuvanje oralnog zdravlja.',
    },
    {
      icon: Shield,
      title: 'Liječenje i vađenje zuba',
      description: 'Stručno i pažljivo liječenje karijesa, endodontski tretmani i vađenje zuba kada je neophodno. Koristimo moderne tehnike za maksimalnu udobnost.',
    },
    {
      icon: Smile,
      title: 'Estetska stomatologija',
      description: 'Ostvarite osmijeh o kojem ste sanjali. Nudimo moderne estetske zahvate koji poboljšavaju izgled vaših zuba uz očuvanje njihovog prirodnog karaktera.',
    },
    {
      icon: Sparkles,
      title: 'Izbjeljivanje zuba',
      description: 'Profesionalno izbjeljivanje zuba koje vraća prirodnu bjelinu i sjaj vašem osmijehu. Sigurne i efikasne metode prilagođene vašim potrebama.',
    },
    {
      icon: Crown,
      title: 'Protetski radovi',
      description: 'Izrada kruna, mostova, proteza i other protetskih nadomjestaka uz precizan pristup i visokokvalitetne materijale za dugotrajne rezultate.',
    },
    {
      icon: Users2,
      title: 'Savjetovanje i plan terapije',
      description: 'Detaljno savjetovanje o stanju vaših zuba, mogućnostima tretmana i stvaranje individualnog plana terapije koji odgovara vašim potrebama i mogućnostima.',
    },
  ];

  return (
    <section id="usluge" className="py-24 bg-gradient-to-b from-[#1a2030] to-[#151a24]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[#fbe215] bg-opacity-10 border border-[#fbe215] border-opacity-30 rounded-full mb-6">
            <span className="text-[#fbe215] text-sm font-medium">NAŠE USLUGE</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Sveobuhvatna stomatološka njega
          </h2>
          <div className="w-24 h-1 bg-[#fbe215] mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Od preventive do estetike, pružamo širok spektar stomatoloških usluga
            prilagođenih vašim potrebama
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white bg-opacity-5 backdrop-blur-sm border border-gray-700 rounded-lg p-8 hover:border-[#fbe215] hover:bg-opacity-10 transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-[#fbe215] bg-opacity-10 rounded-full flex items-center justify-center mb-6 group-hover:bg-opacity-20 transition-all duration-300">
                <service.icon className="text-[#fbe215]" size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{service.title}</h3>
              <p className="text-gray-300 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-[#fbe215] to-[#e5d013] rounded-lg p-1">
          <div className="bg-[#1a2030] rounded-lg p-8 md:p-12 text-center">
            <h3 className="text-3xl font-bold text-white mb-4">
              Niste sigurni koja usluga vam je potrebna?
            </h3>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto text-lg">
              Kontaktirajte nas za besplatnu konsultaciju. Naš tim će vam pomoći da pronađete
              najbolje rješenje za vaše potrebe.
            </p>
            <a
              href="#kontakt"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#kontakt')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-block bg-[#fbe215] text-[#151a24] px-8 py-4 rounded-md font-semibold text-lg hover:bg-[#e5d013] transition-all duration-200"
            >
              Zakažite konsultaciju
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
