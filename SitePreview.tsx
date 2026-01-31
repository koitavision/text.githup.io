
import React from 'react';
import { SiteContent } from '../types';

interface SitePreviewProps {
  content: SiteContent;
  heroImage: string | null;
}

const SitePreview: React.FC<SitePreviewProps> = ({ content, heroImage }) => {
  const { name, tagline, primaryColor, hero, features, about, testimonials, contact } = content;

  return (
    <div className="w-full h-full bg-white overflow-y-auto shadow-inner rounded-b-lg border border-slate-200">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b px-6 py-4 flex justify-between items-center">
        <div className="font-bold text-xl flex items-center gap-2" style={{ color: primaryColor }}>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-black" style={{ backgroundColor: primaryColor }}>
            {name.charAt(0)}
          </div>
          {name}
        </div>
        <div className="hidden md:flex gap-6 text-sm font-medium text-slate-600">
          <a href="#services" className="hover:text-slate-900 transition-colors">Services</a>
          <a href="#about" className="hover:text-slate-900 transition-colors">À Propos</a>
          <a href="#contact" className="hover:text-slate-900 transition-colors">Contact</a>
        </div>
        <button 
          className="px-4 py-2 rounded-full text-sm font-semibold text-white transition-all hover:brightness-110"
          style={{ backgroundColor: primaryColor }}
        >
          {hero.cta}
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 px-6 lg:py-32 text-center bg-slate-50 overflow-hidden">
        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-4xl lg:text-6xl font-extrabold text-slate-900 mb-6 leading-tight">
            {hero.title}
          </h1>
          <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
            {hero.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              className="px-8 py-4 rounded-xl text-lg font-bold text-white shadow-lg hover:shadow-xl transition-all"
              style={{ backgroundColor: primaryColor }}
            >
              C'est parti
            </button>
            <button className="px-8 py-4 rounded-xl text-lg font-bold text-slate-900 border border-slate-200 bg-white hover:bg-slate-50 transition-all">
              En savoir plus
            </button>
          </div>
        </div>
        
        {heroImage && (
          <div className="mt-16 max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-2xl border-8 border-white/30">
            <img src={heroImage} alt="Hero" className="w-full h-auto object-cover" />
          </div>
        )}
      </section>

      {/* Features Section */}
      <section id="services" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Nos Services</h2>
            <div className="w-20 h-1 mx-auto rounded-full" style={{ backgroundColor: primaryColor }}></div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <div key={i} className="p-8 rounded-2xl border border-slate-100 bg-slate-50/50 hover:border-slate-200 transition-all">
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 text-white"
                  style={{ backgroundColor: primaryColor }}
                >
                  <span className="text-2xl">✨</span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">{about.title}</h2>
            <p className="text-slate-300 leading-relaxed text-lg mb-8">
              {about.content}
            </p>
            <div className="flex gap-4">
               <div className="text-center">
                  <div className="text-2xl font-bold" style={{ color: primaryColor }}>10k+</div>
                  <div className="text-xs text-slate-400">Utilisateurs</div>
               </div>
               <div className="w-px h-10 bg-slate-700"></div>
               <div className="text-center">
                  <div className="text-2xl font-bold" style={{ color: primaryColor }}>99%</div>
                  <div className="text-xs text-slate-400">Satisfaction</div>
               </div>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden bg-slate-800 aspect-square flex items-center justify-center text-6xl shadow-inner">
             🏢
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {testimonials && testimonials.length > 0 && (
        <section className="py-20 px-6 bg-slate-50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-16">Ils nous font confiance</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((t, i) => (
                <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 italic">
                  <p className="text-slate-600 mb-6">"{t.text}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden">
                      <img src={`https://picsum.photos/seed/${i}/100/100`} alt={t.name} />
                    </div>
                    <div>
                      <div className="font-bold text-slate-900 text-sm">{t.name}</div>
                      <div className="text-slate-500 text-xs">{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer / Contact */}
      <footer id="contact" className="py-20 px-6 bg-white border-t border-slate-100">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12">
          <div>
            <div className="font-bold text-xl mb-6" style={{ color: primaryColor }}>{name}</div>
            <p className="text-slate-500 mb-6">{tagline}</p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Contact</h4>
            <ul className="space-y-4 text-slate-600">
              <li>📧 {contact.email}</li>
              <li>📍 {contact.address}</li>
              <li>📞 {contact.phone}</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Newsletter</h4>
            <div className="flex gap-2">
              <input type="email" placeholder="Email" className="bg-slate-50 border border-slate-200 px-4 py-2 rounded-lg flex-1 focus:ring-2 focus:ring-indigo-500 outline-none" />
              <button 
                className="px-4 py-2 rounded-lg text-white font-medium"
                style={{ backgroundColor: primaryColor }}
              >
                Go
              </button>
            </div>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-20 pt-8 border-t border-slate-50 text-center text-slate-400 text-sm">
          &copy; {new Date().getFullYear()} {name}. Propulsé par Lumina AI.
        </div>
      </footer>
    </div>
  );
};

export default SitePreview;
