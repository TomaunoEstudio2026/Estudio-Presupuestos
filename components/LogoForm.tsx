
import React, { useState, useRef } from 'react';
import { LogoRequest, LogoStyle, ModelQuality } from '../types';

interface LogoFormProps {
  onSubmit: (request: LogoRequest) => void;
  isLoading: boolean;
}

const LogoForm: React.FC<LogoFormProps> = ({ onSubmit, isLoading }) => {
  const [form, setForm] = useState<LogoRequest>({
    brandName: 'Tomauno Models',
    description: 'Agencia de modelos profesional, extensión de estudio fotográfico.',
    style: LogoStyle.MINIMALIST,
    colorPalette: 'Rojo Intenso (#FF0000), Negro Puro y Blanco',
    aspectRatio: '1:1',
    quality: ModelQuality.STANDARD,
  });
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setPreview(base64);
        setForm(prev => ({ ...prev, referenceImage: base64 }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="text-[10px] uppercase font-bold text-slate-500 mb-1.5 block">Nombre del Proyecto</label>
        <input
          required
          autoComplete="off"
          type="text"
          name="brandName"
          value={form.brandName}
          onChange={handleChange}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#FF0000] outline-none transition-all"
        />
      </div>

      <div>
        <label className="text-[10px] uppercase font-bold text-slate-500 mb-1.5 block">Referencia Visual</label>
        <div 
          onClick={() => fileInputRef.current?.click()}
          className="group relative w-full h-28 bg-white/5 border-2 border-dashed border-white/10 rounded-xl overflow-hidden cursor-pointer hover:border-[#FF0000]/50 transition-all flex items-center justify-center"
        >
          {preview ? (
            <img src={preview} alt="Referencia" className="w-full h-full object-contain p-2" />
          ) : (
            <div className="text-center">
              <svg className="mx-auto h-6 w-6 text-slate-500 group-hover:text-[#FF0000] transition-colors" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-[10px] text-slate-500 mt-2 block uppercase font-bold">Usar logo Tomauno</span>
            </div>
          )}
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            className="hidden" 
            accept="image/*"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-[10px] uppercase font-bold text-slate-500 mb-1.5 block">Estilo</label>
          <select name="style" value={form.style} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-3 text-white text-xs outline-none">
            {Object.values(LogoStyle).map(style => <option key={style} value={style} className="bg-black">{style}</option>)}
          </select>
        </div>
        <div>
          <label className="text-[10px] uppercase font-bold text-slate-500 mb-1.5 block">Calidad AI</label>
          <select name="quality" value={form.quality} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-3 text-white text-xs outline-none">
            <option value={ModelQuality.STANDARD} className="bg-black">Flash</option>
            <option value={ModelQuality.HIGH_QUALITY} className="bg-black">Pro (1K)</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className={`w-full py-4 px-6 rounded-xl font-black text-white transition-all transform active:scale-95 flex items-center justify-center gap-2 uppercase tracking-tighter ${
          isLoading ? 'bg-slate-800' : 'bg-[#FF0000] hover:shadow-[0_0_30px_rgba(255,0,0,0.4)]'
        }`}
      >
        {isLoading ? 'Diseñando...' : 'Generar Logo'}
      </button>
    </form>
  );
};

export default LogoForm;
