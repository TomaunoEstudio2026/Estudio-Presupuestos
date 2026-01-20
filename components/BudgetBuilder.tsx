
import React, { useState, useMemo } from 'react';
import { ServiceItem, BudgetState } from '../types';

const SERVICES: ServiceItem[] = [
  { id: 'foto_full', name: 'Cobertura Fotográfica (Fiesta + Misa/Ceremonia + Recorrido)', price: 500000, description: 'Servicio premium en formato digital de alta resolución.' },
  { id: 'video_full', name: 'Cobertura de Filmación', price: 500000, description: 'Filmación y edición profesional entregada en Pendrive/Link.' },
  { 
    id: 'sesion', 
    name: 'Sesión Fotográfica (hasta 3 cambios de outfit permitidos)', 
    price: 250000 
  },
  { 
    id: 'backstage', 
    name: 'Producción de video backstage de sesión fotográfica', 
    price: 300000 
  },
  { id: 'cuadro', name: 'Cuadro de Firmas 60x90', price: 70000 },
  { id: 'clip_sesion', name: 'Clip Fotográfico de la Sesión', price: 30000 },
  { id: 'making_of', name: 'Fotos y video Making Of (Preparativos)', price: 60000 },
  { id: 'circuito', name: 'Circuito cerrado de filmación', price: 60000 },
  { id: 'pantalla', name: 'Alquiler de Pantalla Gigante y Proyector', price: 'consult' },
  { id: 'gigantografia', name: 'Gigantografía 2m x 1.50m', price: 'consult' },
  { 
    id: 'tarjetas_dig', 
    name: 'Tarjetas de Invitación Digitales', 
    price: 60000,
    options: [
      { label: 'Formato Imagen (WhatsApp)', price: 60000 },
      { label: 'Formato Web Interactiva', price: 85000 },
    ]
  },
  { 
    id: 'fotolibro_2030', 
    name: 'FotoLibro 20x30 (20 pág.)', 
    price: 70000,
    category: 'fotolibro'
  },
  { 
    id: 'fotolibro_3030', 
    name: 'FotoLibro 30x30 (20 pág.)', 
    price: 86000,
    category: 'fotolibro'
  },
  { id: 'cabina', name: 'Cabina de Fotos', price: 'consult' },
  { id: 'espejo', name: 'Espejo Mágico', price: 'consult' },
  { id: 'glitter', name: 'Stand de Glitter', price: 'consult' },
  { 
    id: 'video_historia', 
    name: 'Video Historia de Vida', 
    price: 50000, 
    options: [
      { label: 'Clásica', price: 50000 },
      { label: 'Interactiva', price: 80000 },
      { label: 'Profesional', price: 150000 },
    ]
  },
  { id: 'plataforma_360', name: 'Plataforma 360° (3hs)', price: 'consult' },
  { id: 'robot', name: 'Robot', price: 'consult' },
  { id: 'banda', name: 'Banda en vivo (Ceremonia/Show)', price: 'consult' },
];

const BudgetBuilder: React.FC = () => {
  const quoteTimestamp = useMemo(() => new Date().toLocaleString('es-AR', { dateStyle: 'long', timeStyle: 'short' }), []);

  const [state, setState] = useState<BudgetState>({
    clientInfo: {
      event: 'Fiesta de 15 años',
      name: '',
      tel: '',
      address: '',
      email: '',
      fiestaDate: '',
      fiestaPlace: '',
      fiestaPlaceAddress: '',
      fiestaTime: '',
      hasCivil: false,
      civilDate: '',
      civilPlace: '',
      civilTime: '',
      hasReligiosa: false,
      religiosaDate: '',
      religiosaPlace: '',
      religiosaTime: '',
      misaBlancaDate: '',
      misaBlancaPlace: '',
      misaBlancaTime: '',
      hasMisaBlanca: false,
      hasRecorrido: false,
      hasSecondPhoto: false,
      hasSecondVideo: false,
      hasMaquillaje: false,
      hasEstilista: false,
      hasAsesora: false,
      hasDronSession: false,
      hasDronBackstage: false,
    },
    selectedServices: [],
    serviceOptions: { 'video_historia': 0, 'fotolibro_2030': 0, 'fotolibro_3030': 0, 'tarjetas_dig': 0 }
  });

  const [showInfoModal, setShowInfoModal] = useState(false);

  const formatPrice = (amount: number) => {
    return `$${amount.toLocaleString('es-AR', { minimumFractionDigits: 2 })}`;
  };

  const handleInfoChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    
    setState(prev => ({
      ...prev,
      clientInfo: { ...prev.clientInfo, [name]: val }
    }));
  };

  const toggleService = (id: string) => {
    setState(prev => {
      const isSelected = prev.selectedServices.includes(id);
      return {
        ...prev,
        selectedServices: isSelected 
          ? prev.selectedServices.filter(s => s !== id)
          : [...prev.selectedServices, id]
      };
    });
  };

  const setOption = (id: string, index: number) => {
    setState(prev => ({
      ...prev,
      serviceOptions: { ...prev.serviceOptions, [id]: index }
    }));
  };

  const getItemPrice = (service: ServiceItem): number | 'consult' => {
    if (service.price === 'consult') return 'consult';
    
    let base = 0;
    if (service.options && service.category !== 'fotolibro') {
      base = service.options[state.serviceOptions[service.id] || 0].price;
    } else {
      base = service.price as number;
    }

    if (service.id === 'foto_full' && state.clientInfo.hasSecondPhoto) base *= 1.5;
    if (service.id === 'video_full' && state.clientInfo.hasSecondVideo) base *= 1.5;

    if (service.id === 'sesion') {
      if (state.clientInfo.hasMaquillaje) base += 60000;
      if (state.clientInfo.hasEstilista) base += 60000;
      if (state.clientInfo.hasAsesora) base += 150000;
      if (state.clientInfo.hasDronSession) base += 100000;
    }

    if (service.id === 'backstage' && state.clientInfo.hasDronBackstage) base += 100000;
    
    return base;
  };

  const total = useMemo(() => {
    let sum = 0;
    state.selectedServices.forEach(id => {
      const service = SERVICES.find(s => s.id === id);
      if (service) {
        const itemPrice = getItemPrice(service);
        if (typeof itemPrice === 'number') sum += itemPrice;
      }
    });

    if (state.clientInfo.event === 'Fiesta de 15 años') {
      if (state.clientInfo.hasMisaBlanca) sum += 80000;
      if (state.clientInfo.hasRecorrido) sum += 50000;
    }

    return sum;
  }, [state.selectedServices, state.serviceOptions, state.clientInfo]);

  const orderOnWhatsApp = () => {
    const phone = "5493764354522";
    const servicesText = state.selectedServices.map(id => {
      const s = SERVICES.find(srv => srv.id === id);
      const price = getItemPrice(s!);
      const priceStr = price === 'consult' ? 'A Consultar' : formatPrice(price);
      
      let detail = "";
      if (s?.category === 'fotolibro') {
        const val = state.serviceOptions[id] || 0;
        const type = (val & 2) === 0 ? "Firmas" : "Solo Fotos";
        const timing = (val & 1) === 0 ? "En la Fiesta" : "Post Fiesta";
        detail = ` (${type} - ${timing})`;
      } else if (s?.options) {
        detail = ` (${s.options[state.serviceOptions[id] || 0].label})`;
      }

      return `• ${s?.name}${detail} - ${priceStr}`;
    }).join('\n');

    const message = `*TOMAUNO - PEDIDO ACTUALIZADO*\n\n` +
      `*Cliente:* ${state.clientInfo.name}\n` +
      `*Servicios:*\n${servicesText}\n\n` +
      `*TOTAL:* ${formatPrice(total)}\n\n` +
      `_Cotizado el: ${quoteTimestamp}_`;

    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fadeIn">
      {/* Columna Izquierda */}
      <div className="lg:col-span-4 space-y-6 print:hidden">
        <div className="glass p-6 rounded-2xl border-l-4 border-[#FF0000]">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-white">
            <span className="w-1 h-5 bg-[#FF0000]"></span> Configuración
          </h2>
          <div className="space-y-4">
            <select name="event" value={state.clientInfo.event} onChange={handleInfoChange} className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 w-full text-sm outline-none text-white focus:border-[#FF0000]">
              <option value="Fiesta de 15 años" className="bg-black">Fiesta de 15 años</option>
              <option value="Casamiento" className="bg-black">Casamiento</option>
            </select>
            <input name="name" value={state.clientInfo.name} onChange={handleInfoChange} placeholder="Nombre completo" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 w-full text-sm outline-none text-white focus:border-[#FF0000]" />
            <input name="tel" value={state.clientInfo.tel} onChange={handleInfoChange} placeholder="WhatsApp" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 w-full text-sm outline-none text-white focus:border-[#FF0000]" />
          </div>
        </div>

        <div className="glass p-6 rounded-2xl border-l-4 border-[#FF0000] space-y-4">
          <h3 className="font-bold text-slate-200 uppercase text-xs tracking-widest">Ubicación de la Fiesta</h3>
          <div className="space-y-3">
             <input name="fiestaPlace" value={state.clientInfo.fiestaPlace} onChange={handleInfoChange} placeholder="Nombre del Salón / Quinta" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 w-full text-sm outline-none text-white focus:border-[#FF0000]" />
             <input name="fiestaDate" type="date" value={state.clientInfo.fiestaDate} onChange={handleInfoChange} className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 w-full text-sm outline-none text-white" />
             <input name="fiestaTime" type="time" value={state.clientInfo.fiestaTime} onChange={handleInfoChange} className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 w-full text-sm outline-none text-white" />
          </div>
        </div>

        <div className="space-y-3">
          <button onClick={orderOnWhatsApp} disabled={state.selectedServices.length === 0} className="w-full bg-[#FF0000] text-white font-black py-4 rounded-2xl hover:brightness-125 transition-all uppercase tracking-widest text-sm shadow-[0_0_30px_rgba(255,0,0,0.3)]">Hacer pedido</button>
          <button onClick={() => window.print()} className="w-full bg-white/10 text-white font-bold py-3 rounded-xl hover:bg-white/20 transition-all border border-white/10">Descargar PDF</button>
        </div>
      </div>

      {/* Columna Derecha */}
      <div className="lg:col-span-8">
        <div className="glass rounded-[2rem] overflow-hidden border border-white/10 print:border-black print:text-black print:bg-white">
          <div className="p-10 border-b border-white/10 bg-gradient-to-b from-white/5 to-transparent print:bg-white">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
               <div>
                  <h2 className="text-4xl font-black uppercase tracking-tighter leading-none mb-3">Cotización <span className="text-[#FF0000] print:text-black">Final</span></h2>
                  <p className="text-white/80 print:text-slate-600 text-[9px] font-black uppercase tracking-[0.3em]">Gestión de Presupuesto • Tomauno Estudio</p>
                  <p className="text-[9px] text-white/30 uppercase mt-1 font-bold print:text-black">Estudio: Junín 2210, Posadas, Misiones</p>
               </div>
               <div className="text-right">
                 <div className="text-4xl font-black text-white print:text-black tracking-tighter">
                   {formatPrice(total)}
                 </div>
                 <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mt-2 flex items-center justify-end gap-2">
                   Total Final Estimado
                   <span className="w-1.5 h-1.5 bg-red-600 rounded-full"></span>
                 </p>
               </div>
            </div>

            <div className="p-8 bg-white/5 rounded-3xl border border-white/5 print:bg-white print:border-black print:text-black">
               <div className="grid grid-cols-2 gap-10">
                  <div className="space-y-1.5">
                    <p className="text-[9px] text-white/40 uppercase font-black tracking-widest">Titular</p>
                    <p className="font-bold text-white print:text-black text-xl uppercase leading-none">{state.clientInfo.name || '---'}</p>
                    <p className="text-xs text-white/50 print:text-black">{state.clientInfo.tel || 'Pendiente'}</p>
                  </div>
                  <div className="text-right space-y-1.5">
                    <p className="text-[9px] text-white/40 uppercase font-black tracking-widest">Vigencia</p>
                    <p className="font-bold text-white print:text-black text-sm uppercase">60 Días Corridos</p>
                    <p className="text-[10px] text-red-500 font-black uppercase print:text-black">Congela con Seña 40%</p>
                  </div>
               </div>
            </div>
          </div>

          <div className="p-8 space-y-3">
            {SERVICES.map(service => {
              const isSelected = state.selectedServices.includes(service.id);
              const itemPrice = getItemPrice(service);
              const isLibro = service.category === 'fotolibro';
              const hasOptions = !!service.options && !isLibro;
              const val = state.serviceOptions[service.id] || 0;
              
              return (
                <div key={service.id} onClick={() => toggleService(service.id)} className={`flex flex-col p-6 rounded-3xl cursor-pointer transition-all border-2 ${isSelected ? 'bg-white/5 border-[#FF0000] print:bg-slate-50 print:border-black' : 'bg-transparent border-white/10'}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-4 items-center">
                      <div className={`w-6 h-6 rounded-lg flex items-center justify-center border-2 transition-all ${isSelected ? 'bg-[#FF0000] border-[#FF0000] text-white' : 'border-white/20'}`}>
                        {isSelected && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4"><polyline points="20 6 9 17 4 12"/></svg>}
                      </div>
                      <div>
                        <h3 className={`font-bold text-base tracking-tight ${isSelected ? 'text-white print:text-black' : 'text-white/30'}`}>{service.name}</h3>
                        
                        {isSelected && (
                          <div className="mt-3 flex flex-wrap gap-2 print:hidden" onClick={(e) => e.stopPropagation()}>
                            {(service.id === 'foto_full' || service.id === 'video_full') && (
                              <button 
                                onClick={() => {
                                  const name = service.id === 'foto_full' ? 'hasSecondPhoto' : 'hasSecondVideo';
                                  setState(p => ({ ...p, clientInfo: { ...p.clientInfo, [name]: !(p.clientInfo as any)[name] }}));
                                }}
                                className={`px-3 py-1.5 rounded-xl border text-[9px] font-black uppercase transition-all ${(service.id === 'foto_full' ? state.clientInfo.hasSecondPhoto : state.clientInfo.hasSecondVideo) ? 'bg-red-600 border-red-600 text-white' : 'border-white/10 text-white/40'}`}
                              >
                                + 2do Profesional (+50%)
                              </button>
                            )}
                            
                            {service.id === 'sesion' && (
                              <>
                                <button onClick={() => setState(p => ({ ...p, clientInfo: { ...p.clientInfo, hasMaquillaje: !p.clientInfo.hasMaquillaje }}))} className={`px-3 py-1.5 rounded-xl border text-[9px] font-black uppercase transition-all ${state.clientInfo.hasMaquillaje ? 'bg-red-600 border-red-600 text-white' : 'border-white/10 text-white/40'}`}>+ Maquillaje ($60.000)</button>
                                <button onClick={() => setState(p => ({ ...p, clientInfo: { ...p.clientInfo, hasEstilista: !p.clientInfo.hasEstilista }}))} className={`px-3 py-1.5 rounded-xl border text-[9px] font-black uppercase transition-all ${state.clientInfo.hasEstilista ? 'bg-red-600 border-red-600 text-white' : 'border-white/10 text-white/40'}`}>+ Estilista ($60.000)</button>
                                <button onClick={() => setState(p => ({ ...p, clientInfo: { ...p.clientInfo, hasAsesora: !p.clientInfo.hasAsesora }}))} className={`px-3 py-1.5 rounded-xl border text-[9px] font-black uppercase transition-all ${state.clientInfo.hasAsesora ? 'bg-red-600 border-red-600 text-white' : 'border-white/10 text-white/40'}`}>+ Asesora ($150.000)</button>
                                <button onClick={() => setState(p => ({ ...p, clientInfo: { ...p.clientInfo, hasDronSession: !p.clientInfo.hasDronSession }}))} className={`px-3 py-1.5 rounded-xl border text-[9px] font-black uppercase transition-all ${state.clientInfo.hasDronSession ? 'bg-red-600 border-red-600 text-white' : 'border-white/10 text-white/40'}`}>+ Dron ($100.000)</button>
                              </>
                            )}

                            {service.id === 'backstage' && (
                              <button onClick={() => setState(p => ({ ...p, clientInfo: { ...p.clientInfo, hasDronBackstage: !p.clientInfo.hasDronBackstage }}))} className={`px-3 py-1.5 rounded-xl border text-[9px] font-black uppercase transition-all ${state.clientInfo.hasDronBackstage ? 'bg-red-600 border-red-600 text-white' : 'border-white/10 text-white/40'}`}>+ Dron ($100.000)</button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      {service.id === 'video_historia' && (
                        <button onClick={(e) => { e.stopPropagation(); setShowInfoModal(true); }} className="p-2 hover:bg-white/10 rounded-full text-[#FF0000] print:hidden">
                          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
                        </button>
                      )}
                      <div className={`font-mono font-black text-lg ${isSelected ? 'text-[#FF0000] print:text-black' : 'text-white/5'}`}>
                        {itemPrice === 'consult' ? 'CONSULTAR' : formatPrice(itemPrice)}
                      </div>
                    </div>
                  </div>

                  {/* Bloque de Checkboxes para Fotolibros */}
                  {isSelected && isLibro && (
                    <div className="mt-5 pt-5 border-t border-white/5 grid grid-cols-1 md:grid-cols-2 gap-8" onClick={(e) => e.stopPropagation()}>
                       <div className="space-y-3">
                          <span className="text-[10px] text-white/30 uppercase font-black block mb-2">Grupo 1: Contenido</span>
                          <div className="flex flex-col gap-2">
                             <div onClick={() => setOption(service.id, val & 1)} className="flex items-center gap-3 group cursor-pointer">
                                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${((val & 2) === 0) ? 'border-[#FF0000] bg-[#FF0000]' : 'border-white/20'}`}>
                                   {((val & 2) === 0) && <div className="w-1.5 h-1.5 bg-white rounded-full"></div>}
                                </div>
                                <span className={`text-[11px] font-bold uppercase tracking-wide transition-colors ${((val & 2) === 0) ? 'text-white' : 'text-white/40'}`}>Para Fotos/Firmas</span>
                             </div>
                             <div onClick={() => setOption(service.id, (val & 1) | 2)} className="flex items-center gap-3 group cursor-pointer">
                                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${((val & 2) === 2) ? 'border-[#FF0000] bg-[#FF0000]' : 'border-white/20'}`}>
                                   {((val & 2) === 2) && <div className="w-1.5 h-1.5 bg-white rounded-full"></div>}
                                </div>
                                <span className={`text-[11px] font-bold uppercase tracking-wide transition-colors ${((val & 2) === 2) ? 'text-white' : 'text-white/40'}`}>Solo Fotos</span>
                             </div>
                          </div>
                       </div>
                       
                       <div className="space-y-3">
                          <span className="text-[10px] text-white/30 uppercase font-black block mb-2">Grupo 2: Disponibilidad</span>
                          <div className="flex flex-col gap-2">
                             <div onClick={() => setOption(service.id, val & 2)} className="flex items-center gap-3 group cursor-pointer">
                                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${((val & 1) === 0) ? 'border-[#FF0000] bg-[#FF0000]' : 'border-white/20'}`}>
                                   {((val & 1) === 0) && <div className="w-1.5 h-1.5 bg-white rounded-full"></div>}
                                </div>
                                <span className={`text-[11px] font-bold uppercase tracking-wide transition-colors ${((val & 1) === 0) ? 'text-white' : 'text-white/40'}`}>Para la Fiesta</span>
                             </div>
                             <div onClick={() => setOption(service.id, (val & 2) | 1)} className="flex items-center gap-3 group cursor-pointer">
                                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${((val & 1) === 1) ? 'border-[#FF0000] bg-[#FF0000]' : 'border-white/20'}`}>
                                   {((val & 1) === 1) && <div className="w-1.5 h-1.5 bg-white rounded-full"></div>}
                                </div>
                                <span className={`text-[11px] font-bold uppercase tracking-wide transition-colors ${((val & 1) === 1) ? 'text-white' : 'text-white/40'}`}>Luego de la Fiesta</span>
                             </div>
                          </div>
                       </div>
                    </div>
                  )}

                  {hasOptions && (
                    <div className="mt-5 pt-5 border-t border-white/5 flex flex-wrap gap-2.5">
                       <span className="text-[10px] text-white/30 uppercase font-black py-1">Modalidad:</span>
                       {service.options!.map((opt, idx) => (
                         <button
                           key={idx}
                           onClick={(e) => { e.stopPropagation(); setOption(service.id, idx); if(!state.selectedServices.includes(service.id)) toggleService(service.id); }}
                           className={`text-[9px] px-4 py-2 rounded-xl border-2 font-black transition-all ${
                             (state.serviceOptions[service.id] || 0) === idx ? 'bg-[#FF0000] border-[#FF0000] text-white' : 'border-white/10 text-white/40 hover:text-white'
                           }`}
                         >
                           {opt.label} - {formatPrice(opt.price)}
                         </button>
                       ))}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-6 border-t border-white/5 flex justify-between items-center text-[9px] text-white/20 uppercase font-black print:text-black print:border-black">
               <span>ID Cotización: T1-HQ-{new Date().getFullYear()}</span>
               <span>Fecha de emisión: {quoteTimestamp}</span>
            </div>
          </div>
          
          <div className="p-12 bg-white/[0.02] border-t border-white/10 print:bg-white print:border-black">
             <div className="flex flex-col md:flex-row justify-between gap-12 items-center">
                <div className="text-white/30 text-[9px] leading-relaxed max-w-sm print:text-black italic">
                   <p className="font-black text-white/50 mb-2 uppercase tracking-[0.2em] not-italic print:text-black border-b border-white/10 pb-1">Términos y Contrato:</p>
                   <p>• Los precios expresados pueden variar si no se realiza la seña correspondiente.</p>
                   <p>• La seña del 40% asegura fecha y precio por 60 días calendario.</p>
                   <p>• Entrega de material digital en alta definición mediante enlace seguro.</p>
                </div>
                <div className="flex flex-col items-end">
                   <span className="text-white/40 text-[10px] uppercase font-black tracking-widest mb-2">Total Final a Abonar</span>
                   <span className="text-4xl font-black text-[#FF0000] print:text-black tracking-tighter">{formatPrice(total)}</span>
                </div>
             </div>
          </div>
        </div>
      </div>

      {showInfoModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/98 backdrop-blur-2xl animate-fadeIn no-print">
          <div className="glass max-w-2xl w-full max-h-[85vh] overflow-y-auto rounded-[3rem] p-12 border-red-600/30 relative shadow-2xl">
            <button onClick={() => setShowInfoModal(false)} className="absolute top-10 right-10 p-4 bg-white/5 rounded-full hover:bg-red-600 transition-all text-white">
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="4" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
            <h2 className="text-4xl font-black uppercase tracking-tighter text-white mb-10 border-l-8 border-red-600 pl-6">Niveles de Video Historia</h2>
            <div className="space-y-6">
               <div className="grid grid-cols-1 gap-5">
                  {SERVICES.find(s => s.id === 'video_historia')?.options?.map((opt, idx) => (
                    <div key={idx} onClick={() => { setOption('video_historia', idx); setShowInfoModal(false); if(!state.selectedServices.includes('video_historia')) toggleService('video_historia'); }} className="p-8 bg-white/5 border-2 border-white/5 rounded-[2rem] hover:border-red-600 cursor-pointer transition-all group">
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="font-black text-white uppercase text-sm tracking-widest">{opt.label}</h4>
                        <span className="text-red-600 font-black text-2xl">{formatPrice(opt.price)}</span>
                      </div>
                      <p className="text-[11px] text-white/50 leading-relaxed italic mb-4">
                        {idx === 0 && "Clásica: Selección de 60 fotos con transiciones fluidas, placas de texto descriptivas y música a elección."}
                        {idx === 1 && "Interactiva: Historia clásica + Mensajes de video grabados por familiares y amigos integrados en la línea de tiempo."}
                        {idx === 2 && "Profesional: Máxima calidad narrativa. Incluye locución de voz profesional guiando el relato y edición cinematográfica."}
                      </p>
                      <span className="text-[9px] font-black text-red-500 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Seleccionar este nivel</span>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BudgetBuilder;
