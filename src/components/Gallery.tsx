import { Camera } from 'lucide-react';

export default function Gallery() {
  const galleryItems = [
    { type: 'Čekaonica', alt: 'Moderna čekaonica Premium Dental' },
    { type: 'Ordinacioni prostor', alt: 'Stomatološka stolica i oprema' },
    { type: 'Sterilizacioni prostor', alt: 'Moderna sterilizacija' },
    { type: 'Tim Premium Dental', alt: 'Dr. Mersad i Dr. Aida' },
    { type: 'Detalj ordinacije', alt: 'Detalj medicinske opreme' },
    { type: 'Prijemni pult', alt: 'Prijemni prostor ordinacije' },
  ];

  return (
    <section id="galerija" className="py-24 bg-[#151a24]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[#fbe215] bg-opacity-10 border border-[#fbe215] border-opacity-30 rounded-full mb-6">
            <span className="text-[#fbe215] text-sm font-medium">GALERIJA</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Naša ordinacija
          </h2>
          <div className="w-24 h-1 bg-[#fbe215] mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Moderna oprema, ugodna atmosfera i profesionalan pristup u svakom detalju
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className="relative group overflow-hidden rounded-lg bg-gradient-to-br from-[#fbe215] to-[#e5d013] p-1"
            >
              <div className="aspect-[4/3] bg-gray-800 rounded-lg flex flex-col items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#151a24] to-[#1a2030] opacity-90"></div>
                <Camera className="text-[#fbe215] mb-4 z-10" size={48} />
                <p className="text-gray-400 text-center px-4 z-10">{item.type}</p>
                <p className="text-gray-600 text-sm text-center px-4 z-10 mt-2">{item.alt}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-white bg-opacity-5 backdrop-blur-sm border border-gray-700 rounded-lg p-8 max-w-2xl mx-auto">
            <Camera className="text-[#fbe215] mx-auto mb-4" size={40} />
            <h3 className="text-2xl font-bold text-white mb-4">
              Upoznajte naš prostor
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Premium Dental ordinacija je osmišljena da vam pruži maksimalnu udobnost i sigurnost.
              Svaki detalj prostora dizajniran je sa fokusom na vašu ugodnost i profesionalnu njegu.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
