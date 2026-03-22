import { Heart, Award, Users } from 'lucide-react';

export default function About() {
  return (
    <section id="o-nama" className="py-24 bg-gradient-to-b from-[#151a24] to-[#1a2030]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[#fbe215] bg-opacity-10 border border-[#fbe215] border-opacity-30 rounded-full mb-6">
            <span className="text-[#fbe215] text-sm font-medium">O NAMA</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Premium Dental Kakanj
          </h2>
          <div className="w-24 h-1 bg-[#fbe215] mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-3xl font-bold text-white mb-6">
              Vaše zdravlje i osmijeh su naš prioritet
            </h3>
            <p className="text-gray-300 mb-6 leading-relaxed text-lg">
              Premium Dental je moderna stomatološka ordinacija koja spaja dugogodišnje iskustvo, stručnost
              i individualnu pažnju prema svakom pacijentu. Smješteni u srcu Kaknja, posvećeni smo pružanju
              vrhunske stomatološke njege u ugodnoj i profesionalnoj atmosferi.
            </p>
            <p className="text-gray-300 mb-6 leading-relaxed text-lg">
              Naš tim čine doktori sa bogatim iskustvom i kontinuiranom edukacijom koji pristupaju svakom
              pacijentu s razumijevanjem, stručnošću i posvećenošću. Vjerujemo da kvalitetna stomatološka
              njega počinje sa povjerenjem, a nastavlja se kroz pažljivo planiranje tretmana i detaljnu pažnju
              prema potrebama svakog pojedinca.
            </p>
            <p className="text-gray-300 leading-relaxed text-lg">
              U Premium Dental ordinaciji, svaki pacijent je centar naše pažnje. Kombinujemo modernu opremu,
              savremene tehnike i ljudski pristup kako bismo osigurali da se kod nas osjećate sigurno,
              informirano i zbrinuto.
            </p>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-[#fbe215] to-[#e5d013] p-1 rounded-lg">
              <div className="bg-[#1a2030] rounded-lg p-8">
                <div className="aspect-square bg-gray-800 rounded-lg flex items-center justify-center">
                  <p className="text-gray-500 text-center px-4">Fotografija ordinacije</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 bg-[#fbe215] text-[#151a24] p-6 rounded-lg shadow-xl">
              <p className="text-3xl font-bold">10+</p>
              <p className="font-medium">Godina tradicije</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white bg-opacity-5 backdrop-blur-sm border border-gray-700 rounded-lg p-8 hover:border-[#fbe215] transition-all duration-300">
            <div className="w-16 h-16 bg-[#fbe215] bg-opacity-10 rounded-full flex items-center justify-center mb-6">
              <Heart className="text-[#fbe215]" size={32} />
            </div>
            <h4 className="text-xl font-bold text-white mb-4">Individualan pristup</h4>
            <p className="text-gray-300 leading-relaxed">
              Svaki pacijent je jedinstven, i njegov tretman je prilagođen njegovim specifičnim potrebama
              i željama. Slušamo, savjetujemo i planiramo zajedno.
            </p>
          </div>

          <div className="bg-white bg-opacity-5 backdrop-blur-sm border border-gray-700 rounded-lg p-8 hover:border-[#fbe215] transition-all duration-300">
            <div className="w-16 h-16 bg-[#fbe215] bg-opacity-10 rounded-full flex items-center justify-center mb-6">
              <Award className="text-[#fbe215]" size={32} />
            </div>
            <h4 className="text-xl font-bold text-white mb-4">Stručnost i iskustvo</h4>
            <p className="text-gray-300 leading-relaxed">
              Naš tim kontinuirano ulaže u edukaciju i praćenje najnovijih dostignuća u stomatologiji
              kako bi vam pružio najbolju moguću njegu.
            </p>
          </div>

          <div className="bg-white bg-opacity-5 backdrop-blur-sm border border-gray-700 rounded-lg p-8 hover:border-[#fbe215] transition-all duration-300">
            <div className="w-16 h-16 bg-[#fbe215] bg-opacity-10 rounded-full flex items-center justify-center mb-6">
              <Users className="text-[#fbe215]" size={32} />
            </div>
            <h4 className="text-xl font-bold text-white mb-4">Ugodna atmosfera</h4>
            <p className="text-gray-300 leading-relaxed">
              Razumijemo da je posjet stomatologu za mnoge izazov. Zato stvaramo opuštajuću i prijatnu
              atmosferu u kojoj se osjećate sigurno i opušteno.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
