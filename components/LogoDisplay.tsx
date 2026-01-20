
import React from 'react';
import { GeneratedLogo } from '../types';

interface LogoDisplayProps {
  logo: GeneratedLogo;
}

const LogoDisplay: React.FC<LogoDisplayProps> = ({ logo }) => {
  const downloadImage = () => {
    const link = document.createElement('a');
    link.href = logo.url;
    link.download = `logo-ai-${logo.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="glass group rounded-2xl overflow-hidden hover:border-blue-500/50 transition-all duration-300">
      <div className="relative aspect-square bg-slate-800">
        <img 
          src={logo.url} 
          alt="Logo generado" 
          className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
          <button 
            onClick={downloadImage}
            className="bg-white text-slate-900 p-3 rounded-full hover:bg-blue-100 transition-colors shadow-xl"
            title="Descargar"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
          </button>
        </div>
      </div>
      <div className="p-4 bg-slate-900/50">
        <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Generado el {new Date(logo.timestamp).toLocaleDateString()}</p>
        <p className="text-sm text-slate-300 line-clamp-1 mt-1 italic">"{logo.prompt}"</p>
      </div>
    </div>
  );
};

export default LogoDisplay;
