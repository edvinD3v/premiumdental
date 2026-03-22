import { GraduationCap, Briefcase, Heart } from 'lucide-react';

export default function Team() {
  const doctors = [
    {
      name: 'Dr Mersad Šolbić',
      title: 'Doktor dentalne medicine',
      image: null,
      education: [
        'Fakultet dentalne medicine, Univerzitet u Sarajevu',
        'Kontinuirana edukacija u oblasti savremene stomatologije',
        'Specijalizacija u protetskim i estetskim zahvatima',
      ],
      experience: 'Preko 15 godina iskustva u stomatološkoj praksi sa fokusom na kompleksne protetske radove i estetsku stomatologiju.',
      approach: 'Vjerujem da je osnova uspješnog tretmana pažljivo slušanje pacijenta i planiranje terapije koja odgovara njegovim potrebama. Pristupam svakom slučaju sa preciznošću, strpljenjem i posvećenošću detaljima.',
      values: 'Integritet, stručnost i poštovanje prema svakom pacijentu',
    },
    {
      name: 'Dr Aida Haračić-Šolbić',
      title: 'Doktor dentalne medicine',
      image: null,
      education: [
        'Fakultet dentalne medicine, Univerzitet u Sarajevu',
        'Specijalistička obuka iz preventivne stomatologije',
        'Certifikovana za estetske zahvate i izbjeljivanje zuba',
      ],
      experience: 'Dugogodišnje iskustvo u svim aspektima opće stomatologije sa posebnim fokusom na dječju stomatologiju i preventivnu njegu.',
      approach: 'Moj pristup je zasnovan na edukaciji pacijenata i preventivi. Vjerujem da informisan pacijent donosi najbolje odluke o svom oralnom zdravlju. Težim da stvaram opuštenu atmosferu u kojoj se pacijenti osjećaju ugodno.',
      values: 'Empatija, strpljenje i kontinuirani profesionalni razvoj',
    },
  ];

  return (
    <section id="tim" className="py-24 bg-[#151a24]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[#fbe215] bg-opacity-10 border border-[#fbe215] border-opacity-30 rounded-full mb-6">
            <span className="text-[#fbe215] text-sm font-medium">NAŠ TIM</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Upoznajte naše doktore
          </h2>
          <div className="w-24 h-1 bg-[#fbe215] mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Tim stručnjaka posvećenih vašem oralnom zdravlju i lijepom osmijehu
          </p>
        </div>

        <div className="space-y-20">
          {doctors.map((doctor, index) => (
            <div
              key={index}
              className={`grid md:grid-cols-2 gap-12 items-start ${
                index % 2 === 1 ? 'md:flex-row-reverse' : ''
              }`}
            >
              <div className={`${index % 2 === 1 ? 'md:order-2' : ''}`}>
                <div className="bg-gradient-to-br from-[#fbe215] to-[#e5d013] p-1 rounded-lg">
                  <div className="bg-[#1a2030] rounded-lg overflow-hidden">
                    <div className="aspect-[3/4] bg-gray-800 flex items-center justify-center">
                      <p className="text-gray-500 text-center px-4">
                        Fotografija
                        <br />
                        {doctor.name}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`${index % 2 === 1 ? 'md:order-1' : ''}`}>
                <h3 className="text-3xl font-bold text-white mb-2">{doctor.name}</h3>
                <p className="text-[#fbe215] text-lg font-medium mb-8">{doctor.title}</p>

                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-[#fbe215] bg-opacity-10 rounded-full flex items-center justify-center">
                        <GraduationCap className="text-[#fbe215]" size={20} />
                      </div>
                      <h4 className="text-xl font-bold text-white">Obrazovanje</h4>
                    </div>
                    <ul className="space-y-2 ml-13">
                      {doctor.education.map((item, i) => (
                        <li key={i} className="text-gray-300 leading-relaxed flex items-start">
                          <span className="text-[#fbe215] mr-2">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-[#fbe215] bg-opacity-10 rounded-full flex items-center justify-center">
                        <Briefcase className="text-[#fbe215]" size={20} />
                      </div>
                      <h4 className="text-xl font-bold text-white">Iskustvo</h4>
                    </div>
                    <p className="text-gray-300 leading-relaxed ml-13">{doctor.experience}</p>
                  </div>

                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-[#fbe215] bg-opacity-10 rounded-full flex items-center justify-center">
                        <Heart className="text-[#fbe215]" size={20} />
                      </div>
                      <h4 className="text-xl font-bold text-white">Pristup pacijentima</h4>
                    </div>
                    <p className="text-gray-300 leading-relaxed ml-13 mb-4">{doctor.approach}</p>
                    <div className="ml-13 bg-white bg-opacity-5 border border-gray-700 rounded-lg p-4">
                      <p className="text-gray-400 text-sm italic">{doctor.values}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
