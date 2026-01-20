
import React from 'react';
import BudgetBuilder from './components/BudgetBuilder';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-red-600 selection:text-white">
      <header className="pt-8 pb-6 border-b border-white/5 bg-black/80 backdrop-blur-xl sticky top-0 z-50 print:hidden">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
             {/* Logo exacto basado en la imagen del usuario */}
             <div className="relative w-14 h-14 bg-[#1a1a1a] flex items-center justify-center rounded-sm">
                {/* Brackets (Esquinas rojas gruesas) */}
                <div className="absolute top-0 left-0 w-5 h-5 border-t-[6px] border-l-[6px] border-[#FF0000]"></div>
                <div className="absolute top-0 right-0 w-5 h-5 border-t-[6px] border-r-[6px] border-[#FF0000]"></div>
                <div className="absolute bottom-0 left-0 w-5 h-5 border-b-[6px] border-l-[6px] border-[#FF0000]"></div>
                <div className="absolute bottom-0 right-0 w-5 h-5 border-b-[6px] border-r-[6px] border-[#FF0000]"></div>
                {/* Numero 1 central */}
                <span className="text-4xl font-black text-white leading-none mb-1">1</span>
             </div>
             
             <div className="flex flex-col">
                <h1 className="text-4xl font-black tracking-tighter leading-none">Toma<span className="text-[#FF0000]">uno</span></h1>
                <p className="text-[11px] uppercase tracking-[0.3em] text-white font-medium mt-1.5">Estudio Fotográfico</p>
             </div>
          </div>
          <div className="text-center md:text-right">
            <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">Javier Móttola</p>
            <div className="flex items-center gap-2 justify-center md:justify-end">
                <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
                <p className="text-xs text-white/90 font-medium uppercase tracking-tighter">Gestión de Presupuesto 2026</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <BudgetBuilder />
      </main>
      
      <footer className="mt-10 py-10 border-t border-white/5 print:hidden">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8 text-slate-500">
           <div className="text-center md:text-left">
              <p className="font-bold text-white text-lg tracking-tight">Javier Móttola</p>
              <p className="text-[10px] mt-1 uppercase tracking-widest text-slate-400">Tomauno Estudio Fotográfico & Agencia de Modelos</p>
              <p className="text-[9px] mt-1 text-slate-600 uppercase tracking-widest">Junín 2210 • Posadas, Misiones</p>
           </div>
           <div className="flex gap-8">
              <a href="https://instagram.com/tomaunoestudio" target="_blank" className="hover:text-[#FF0000] transition-all text-xs text-slate-200 flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-red-600 rounded-full"></div>
                @tomaunoestudio
              </a>
              <a href="https://instagram.com/tomaunomodels" target="_blank" className="hover:text-[#FF0000] transition-all text-xs text-slate-200 flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-red-600 rounded-full"></div>
                @tomaunomodels
              </a>
           </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
