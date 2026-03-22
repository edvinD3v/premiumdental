import { Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Amira M.',
      location: 'Kakanj',
      text: 'Godinama sam izbjegavala stomatologa zbog lošeg iskustva iz prošlosti. U Premium Dental ordinaciji sam konačno pronašla ljude koji razumiju moju zabrinutost. Dr. Aida je strpljiva, pažljiva i uvijek sve detaljno objašnjava. Sada redovno dolazim na preglede bez straha.',
      treatment: 'Opšti pregledi i preventivna njega',
    },
    {
      name: 'Emir S.',
      location: 'Kakanj',
      text: 'Dr. Mersad je uradio izvanredan posao sa mojim protetskim radom. Bio sam iznenađen koliko pažnje posvećuje detaljima. Rezultat je savršen, a cijeli proces je bio mnogo ugodniji nego što sam očekivao. Toplo preporučujem!',
      treatment: 'Protetski radovi',
    },
    {
      name: 'Lejla K.',
      location: 'Visoko',
      text: 'Profesionalnost na najvišem nivou. Ordinacija je moderna, čista i atmosfera je opuštajuća. Cijeloj mojoj porodici je ovo prva stomatološka ordinacija. Cijenimo individualan pristup i to što nam uvijek objasne svaku opciju tretmana.',
      treatment: 'Preventiva i estetska stomatologija',
    },
    {
      name: 'Fahrudin B.',
      location: 'Kakanj',
      text: 'Nakon dugogodišnjih problema sa zubima, odlučio sam se za kompletan tretman u Premium Dental ordinaciji. Tim doktora je kreirao detaljan plan terapije i pratili su svaki korak. Danas imam osmijeh kakav nisam imao godinama. Hvala vam!',
      treatment: 'Kompleksna terapija',
    },
    {
      name: 'Merima H.',
      location: 'Zenica',
      text: 'Moja kćerka je imala strah od stomatologa. Dr. Aida je bila nevjerovatno strpljiva i ljubazna. Napravila je takvu atmosferu da sada moja kćerka čak i voli dolaziti na kontrole. To govori sve o pristupu koji ovdje imaju.',
      treatment: 'Dječja stomatologija',
    },
    {
      name: 'Nedžad T.',
      location: 'Kakanj',
      text: 'Iskustvo u Premium Dental ordinaciji je potpuno promijenilo moj pogled na stomatologiju. Profesionalnost, moderna oprema, ali prije svega ljudski pristup. Osjećam se kao da sam u rukama stručnjaka kojima je stvarno stalo do mog zdravlja.',
      treatment: 'Liječenje i preventiva',
    },
  ];

  return (
    <section id="pacijenti" className="py-24 bg-gradient-to-b from-[#151a24] to-[#1a2030]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[#fbe215] bg-opacity-10 border border-[#fbe215] border-opacity-30 rounded-full mb-6">
            <span className="text-[#fbe215] text-sm font-medium">ZADOVOLJNI PACIJENTI</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Iskustva naših pacijenata
          </h2>
          <div className="w-24 h-1 bg-[#fbe215] mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Ono što nas pokreće su zadovoljni pacijenti i njihova povjerenja koja nam ukazuju
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white bg-opacity-5 backdrop-blur-sm border border-gray-700 rounded-lg p-8 hover:border-[#fbe215] transition-all duration-300 relative"
            >
              <div className="absolute top-6 right-6 opacity-20">
                <Quote className="text-[#fbe215]" size={40} />
              </div>

              <div className="relative z-10">
                <p className="text-gray-300 leading-relaxed mb-6 italic">
                  "{testimonial.text}"
                </p>

                <div className="border-t border-gray-700 pt-4">
                  <p className="text-white font-bold">{testimonial.name}</p>
                  <p className="text-gray-400 text-sm">{testimonial.location}</p>
                  <p className="text-[#fbe215] text-sm mt-2">{testimonial.treatment}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-[#fbe215] to-[#e5d013] rounded-lg p-1">
          <div className="bg-[#1a2030] rounded-lg p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-3xl font-bold text-white mb-4">
                  Prije i poslije tretmana
                </h3>
                <p className="text-gray-300 text-lg">
                  Svaki osmijeh priča svoju priču. Upoznajte transformacije naših pacijenata
                  i uvjerite se u kvalitet našeg rada.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-square bg-gray-800 rounded-lg flex items-center justify-center">
                  <p className="text-gray-500 text-center px-2 text-sm">Prije tretmana</p>
                </div>
                <div className="aspect-square bg-gray-800 rounded-lg flex items-center justify-center">
                  <p className="text-gray-500 text-center px-2 text-sm">Poslije tretmana</p>
                </div>
                <div className="aspect-square bg-gray-800 rounded-lg flex items-center justify-center">
                  <p className="text-gray-500 text-center px-2 text-sm">Prije tretmana</p>
                </div>
                <div className="aspect-square bg-gray-800 rounded-lg flex items-center justify-center">
                  <p className="text-gray-500 text-center px-2 text-sm">Poslije tretmana</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
