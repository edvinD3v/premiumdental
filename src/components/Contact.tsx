import { useState } from 'react';
import { MapPin, Phone, Facebook, Instagram, Clock, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    setSubmitMessage('Hvala vam! Vaša poruka je primljena. Kontaktirat ćemo vas uskoro.');
    setFormData({ name: '', email: '', phone: '', message: '' });
    setIsSubmitting(false);

    setTimeout(() => setSubmitMessage(''), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="kontakt" className="py-24 bg-gradient-to-b from-[#1a2030] to-[#151a24]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[#fbe215] bg-opacity-10 border border-[#fbe215] border-opacity-30 rounded-full mb-6">
            <span className="text-[#fbe215] text-sm font-medium">KONTAKT</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Zakažite svoj pregled
          </h2>
          <div className="w-24 h-1 bg-[#fbe215] mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Kontaktirajte nas telefonom, putem forme ili posjetite našu ordinaciju u Kaknju
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <div className="bg-white bg-opacity-5 backdrop-blur-sm border border-gray-700 rounded-lg p-8 mb-8">
              <h3 className="text-2xl font-bold text-white mb-6">Kontakt informacije</h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#fbe215] bg-opacity-10 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-[#fbe215]" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Adresa</h4>
                    <p className="text-gray-300">Ulica Branilaca 1</p>
                    <p className="text-gray-300">Kakanj, Bosna i Hercegovina</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#fbe215] bg-opacity-10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="text-[#fbe215]" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Telefon</h4>
                    <a href="tel:062901902" className="text-gray-300 hover:text-[#fbe215] transition-colors">
                      062/901-902
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#fbe215] bg-opacity-10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="text-[#fbe215]" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Radno vrijeme</h4>
                    <p className="text-gray-300">Ponedjeljak - Petak: 08:00 - 20:00</p>
                    <p className="text-gray-300">Subota: Po dogovoru</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-700">
                <h4 className="text-white font-semibold mb-4">Pratite nas</h4>
                <div className="flex gap-4">
                  <a
                    href="https://www.facebook.com/dr.solbic/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-[#fbe215] bg-opacity-10 rounded-full flex items-center justify-center hover:bg-opacity-20 transition-all duration-200 group"
                  >
                    <Facebook className="text-[#fbe215] group-hover:scale-110 transition-transform" size={24} />
                  </a>
                  <a
                    href="https://www.instagram.com/ordinacija.premiumdental/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-[#fbe215] bg-opacity-10 rounded-full flex items-center justify-center hover:bg-opacity-20 transition-all duration-200 group"
                  >
                    <Instagram className="text-[#fbe215] group-hover:scale-110 transition-transform" size={24} />
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#fbe215] to-[#e5d013] p-1 rounded-lg h-64">
              <div className="bg-gray-800 rounded-lg h-full flex items-center justify-center">
                <p className="text-gray-500 text-center px-4">Mapa lokacije<br />Premium Dental Kakanj</p>
              </div>
            </div>
          </div>

          <div>
            <div className="bg-white bg-opacity-5 backdrop-blur-sm border border-gray-700 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Pošaljite nam poruku</h3>

              {submitMessage && (
                <div className="mb-6 bg-[#fbe215] bg-opacity-20 border border-[#fbe215] rounded-lg p-4">
                  <p className="text-white">{submitMessage}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-white font-medium mb-2">
                    Ime i prezime
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-white bg-opacity-5 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#fbe215] transition-colors"
                    placeholder="Vaše ime i prezime"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-white font-medium mb-2">
                    Email adresa
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-white bg-opacity-5 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#fbe215] transition-colors"
                    placeholder="vas@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-white font-medium mb-2">
                    Broj telefona
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full bg-white bg-opacity-5 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#fbe215] transition-colors"
                    placeholder="062/123-456"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-white font-medium mb-2">
                    Poruka
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full bg-white bg-opacity-5 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#fbe215] transition-colors resize-none"
                    placeholder="Ukratko opišite razlog vašeg pregleda ili pitanje..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#fbe215] text-[#151a24] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#e5d013] transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    'Šalje se...'
                  ) : (
                    <>
                      <Send size={20} />
                      Pošalji poruku
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
