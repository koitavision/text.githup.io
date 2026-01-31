
import React, { useState, useCallback } from 'react';
import { SiteContent, GenerationStatus } from './types';
import { generateSiteStructure, generateHeroImage } from './services/geminiService';
import SitePreview from './components/SitePreview';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [siteContent, setSiteContent] = useState<SiteContent | null>(null);
  const [heroImage, setHeroImage] = useState<string | null>(null);
  const [status, setStatus] = useState<GenerationStatus>({ step: 'idle', message: '' });
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setStatus({ step: 'writing', message: 'Analyse de votre projet...' });
    setSiteContent(null);
    setHeroImage(null);

    try {
      // Step 1: Writing Content
      setStatus({ step: 'writing', message: 'Rédaction du contenu persuasif...' });
      const content = await generateSiteStructure(prompt);
      setSiteContent(content);

      // Step 2: Imaging
      setStatus({ step: 'imaging', message: 'Génération d\'images professionnelles...' });
      const image = await generateHeroImage(content.name, content.tagline);
      setHeroImage(image);

      setStatus({ step: 'ready', message: 'Votre site est prêt !' });
      if (window.innerWidth < 768) setIsSidebarOpen(false);
    } catch (error) {
      console.error("Generation failed:", error);
      setStatus({ step: 'idle', message: 'Erreur lors de la génération. Réessayez.' });
    }
  };

  const copyCode = () => {
    if (!siteContent) return;
    const json = JSON.stringify({ ...siteContent, heroImage }, null, 2);
    navigator.clipboard.writeText(json);
    alert("Structure JSON copiée !");
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-900">
      {/* Control Sidebar */}
      <div className={`
        ${isSidebarOpen ? 'w-full md:w-96' : 'w-0 overflow-hidden'} 
        bg-slate-900 text-white transition-all duration-300 ease-in-out 
        flex-shrink-0 z-50 border-r border-slate-800 h-screen flex flex-col
      `}>
        <div className="p-8 flex-1 overflow-y-auto">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center font-black text-xl shadow-lg shadow-indigo-500/20">
              L
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Lumina AI</h1>
          </div>

          <div className="mb-10">
            <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-4">Décrivez votre vision</h2>
            <form onSubmit={handleGenerate} className="space-y-4">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Ex: Un studio de yoga moderne à Paris proposant des cours en ligne et en présentiel, axé sur le bien-être et la détente."
                className="w-full h-40 bg-slate-800 border border-slate-700 rounded-2xl p-4 text-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-500 resize-none"
                disabled={status.step !== 'idle' && status.step !== 'ready'}
              />
              <button
                type="submit"
                disabled={status.step !== 'idle' && status.step !== 'ready'}
                className={`
                  w-full py-4 rounded-2xl font-bold text-lg shadow-lg transition-all
                  ${status.step === 'idle' || status.step === 'ready' 
                    ? 'bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white' 
                    : 'bg-slate-700 text-slate-400 cursor-not-allowed'}
                `}
              >
                {status.step === 'idle' || status.step === 'ready' ? 'Générer mon site' : 'Création en cours...'}
              </button>
            </form>
          </div>

          {status.step !== 'idle' && (
            <div className="p-6 bg-slate-800/50 rounded-2xl border border-slate-700/50">
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-3 h-3 rounded-full animate-pulse ${status.step === 'ready' ? 'bg-green-500' : 'bg-indigo-500'}`} />
                <span className="font-medium text-slate-200">{status.message}</span>
              </div>
              <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
                <div 
                  className={`h-full bg-indigo-500 transition-all duration-1000 ${
                    status.step === 'writing' ? 'w-1/3' : 
                    status.step === 'imaging' ? 'w-2/3' : 
                    status.step === 'ready' ? 'w-full' : 'w-0'
                  }`}
                />
              </div>
            </div>
          )}

          {status.step === 'ready' && siteContent && (
            <div className="mt-8 space-y-3">
              <button 
                onClick={copyCode}
                className="w-full py-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-colors"
              >
                📋 Copier la structure JSON
              </button>
              <button className="w-full py-3 bg-green-600/10 hover:bg-green-600/20 border border-green-600/30 text-green-400 rounded-xl text-sm font-medium transition-colors">
                🚀 Publier le site (Beta)
              </button>
            </div>
          )}
        </div>
        
        <div className="p-8 border-t border-slate-800 bg-slate-900/50">
          <p className="text-xs text-slate-500 leading-relaxed">
            Propulsé par Google Gemini. Les images sont générées de façon unique pour chaque projet.
          </p>
        </div>
      </div>

      {/* Toggle Sidebar Button */}
      <button 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="fixed bottom-6 left-6 z-[60] md:relative md:bottom-auto md:left-auto md:h-screen md:w-8 bg-slate-800 hover:bg-slate-700 flex items-center justify-center border-l border-slate-700 text-slate-400 group"
      >
        <span className="hidden md:block rotate-90 whitespace-nowrap text-[10px] font-bold tracking-[0.2em] uppercase transition-colors group-hover:text-white">
          {isSidebarOpen ? 'Masquer' : 'Paramètres'}
        </span>
        <span className="md:hidden text-xl p-2">{isSidebarOpen ? '←' : '→'}</span>
      </button>

      {/* Main Viewport */}
      <main className="flex-1 h-screen overflow-hidden flex flex-col bg-slate-100">
        <header className="h-16 border-b border-slate-200 bg-white flex items-center justify-between px-6 flex-shrink-0">
          <div className="flex items-center gap-3">
             <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-slate-200" />
                <div className="w-3 h-3 rounded-full bg-slate-200" />
                <div className="w-3 h-3 rounded-full bg-slate-200" />
             </div>
             <div className="h-4 w-px bg-slate-200 mx-2" />
             <div className="text-xs font-medium text-slate-400 tracking-wide uppercase">Aperçu en temps réel</div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex bg-slate-100 rounded-lg p-1">
              <button className="px-3 py-1 bg-white shadow-sm rounded-md text-xs font-bold text-slate-900">Bureau</button>
              <button className="px-3 py-1 text-xs font-bold text-slate-400 hover:text-slate-600">Mobile</button>
            </div>
            <button className="bg-indigo-600 text-white px-4 py-1.5 rounded-lg text-sm font-bold shadow-md hover:bg-indigo-500 transition-colors">Exporter</button>
          </div>
        </header>

        <div className="flex-1 p-4 md:p-8 lg:p-12 overflow-y-auto bg-slate-100/50">
          <div className="max-w-7xl mx-auto h-full">
            {siteContent ? (
              <div className="w-full bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200 flex flex-col h-full min-h-[800px]">
                <div className="h-10 bg-slate-50 border-b border-slate-200 flex items-center px-4 gap-2">
                   <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                   <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                   <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                   <div className="flex-1 flex justify-center">
                     <div className="bg-slate-200/50 px-12 py-1 rounded-md text-[10px] text-slate-500 font-medium">
                       https://{siteContent.name.toLowerCase().replace(/\s+/g, '-')}.lumina.ai
                     </div>
                   </div>
                </div>
                <div className="flex-1 overflow-y-auto custom-scrollbar">
                  <SitePreview content={siteContent} heroImage={heroImage} />
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center space-y-6 animate-in fade-in zoom-in duration-700">
                <div className="relative">
                  <div className="w-24 h-24 bg-white rounded-3xl shadow-xl flex items-center justify-center text-4xl transform -rotate-12 border border-slate-100">
                    🏗️
                  </div>
                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-indigo-600 rounded-2xl shadow-lg flex items-center justify-center text-xl transform rotate-12 text-white font-bold">
                    AI
                  </div>
                </div>
                <div className="max-w-md">
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">Prêt à bâtir votre futur ?</h3>
                  <p className="text-slate-500">Saisissez une description à gauche et regardez l'intelligence artificielle concevoir votre site complet en quelques secondes.</p>
                </div>
                <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
                   <div className="p-3 bg-white border border-slate-200 rounded-xl text-xs text-slate-400 font-medium">✨ Design Adaptatif</div>
                   <div className="p-3 bg-white border border-slate-200 rounded-xl text-xs text-slate-400 font-medium">🖼️ Images Uniques</div>
                   <div className="p-3 bg-white border border-slate-200 rounded-xl text-xs text-slate-400 font-medium">✍️ Texte Marketing</div>
                   <div className="p-3 bg-white border border-slate-200 rounded-xl text-xs text-slate-400 font-medium">⚡ Prêt en 30s</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f5f9;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}</style>
    </div>
  );
};

export default App;
