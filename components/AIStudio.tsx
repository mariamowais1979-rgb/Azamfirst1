
import React, { useState } from 'react';
import { StudioStep, RoomData, WallpaperStyle } from '../types';
import { WALLPAPER_STYLES } from '../constants';
import { generateRoomPreview, applyWallpaper } from '../services/geminiService';

interface AIStudioProps {
  roomData: RoomData;
  setRoomData: React.Dispatch<React.SetStateAction<RoomData>>;
  onExit: () => void;
}

const ImageWhatsAppOverlay: React.FC<{ context: string }> = ({ context }) => {
  const [phone, setPhone] = useState('');
  const isPhoneValid = /^0\d{10}$/.test(phone);
  const businessNumber = '923323371336';

  const handleWA = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isPhoneValid) {
      const msg = `Hi Luxura! I'm interested in the ${context}. My number is ${phone}.`;
      window.open(`https://wa.me/${businessNumber}?text=${encodeURIComponent(msg)}`, '_blank');
    }
  };

  return (
    <div className="absolute bottom-4 right-4 z-20 flex items-center bg-[#25D366] p-0.5 pl-3 rounded-full border border-white/40 shadow-xl" onClick={(e) => e.stopPropagation()}>
      <span className="text-[8px] text-white font-black uppercase tracking-widest pl-1 whitespace-nowrap">Your Number:</span>
      <input 
        type="tel"
        placeholder="03..."
        maxLength={11}
        value={phone}
        onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
        className="bg-transparent text-white text-[10px] w-20 md:w-28 px-1 outline-none font-bold tracking-widest placeholder:text-white/50"
      />
      <button 
        onClick={handleWA}
        disabled={!isPhoneValid}
        className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${isPhoneValid ? 'bg-white text-[#25D366] scale-105' : 'bg-black/10 text-white/30 cursor-not-allowed'}`}
      >
        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.432 5.631 1.432h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </button>
    </div>
  );
};

const AIStudio: React.FC<AIStudioProps> = ({ roomData, setRoomData, onExit }) => {
  const [step, setStep] = useState<StudioStep>(StudioStep.SETUP);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedStyle, setSelectedStyle] = useState<WallpaperStyle | null>(null);
  const [userPhone, setUserPhone] = useState<string>('');

  const handleSetupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const result = await generateRoomPreview(roomData);
    setPreviewImage(result);
    setLoading(false);
    setStep(StudioStep.WALLPAPER);
  };

  const handleStyleSelect = async (style: WallpaperStyle) => {
    setSelectedStyle(style);
    setLoading(true);
    const result = await applyWallpaper(roomData, style);
    setPreviewImage(result);
    setLoading(false);
    setStep(StudioStep.RESULT);
  };

  const handleWhatsAppChat = () => {
    const businessNumber = '923323371336';
    const message = `Hi Luxura! I just visualized my room (${roomData.width}x${roomData.height}) with ${selectedStyle} wallpaper. My contact is ${userPhone}. I'd like to discuss pricing.`;
    const waUrl = `https://wa.me/${businessNumber}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank');
  };

  const isPhoneValid = /^0\d{10}$/.test(userPhone);

  const reset = () => {
    setStep(StudioStep.SETUP);
    setPreviewImage(null);
    setSelectedStyle(null);
    setUserPhone('');
  };

  return (
    <div className="min-h-[80vh] bg-zinc-50 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Progress Bar */}
        <div className="flex items-center justify-between mb-12 max-w-xl mx-auto">
          {[
            { id: StudioStep.SETUP, label: 'Room Setup' },
            { id: StudioStep.WALLPAPER, label: 'Style Selection' },
            { id: StudioStep.RESULT, label: 'Your Preview' }
          ].map((s, idx) => (
            <div key={s.id} className="flex items-center">
              <div className={`flex flex-col items-center`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold mb-2 transition-colors ${
                  step === s.id ? 'bg-amber-600 text-white' : 'bg-zinc-200 text-zinc-500'
                }`}>
                  {idx + 1}
                </div>
                <span className={`text-[10px] uppercase font-bold tracking-widest ${
                  step === s.id ? 'text-amber-800' : 'text-zinc-400'
                }`}>{s.label}</span>
              </div>
              {idx < 2 && (
                <div className={`w-12 sm:w-24 h-[2px] mx-4 mb-6 transition-colors ${
                  idx === 0 && (step === StudioStep.WALLPAPER || step === StudioStep.RESULT) ? 'bg-amber-600' : 
                  idx === 1 && step === StudioStep.RESULT ? 'bg-amber-600' : 'bg-zinc-200'
                }`} />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Controls Panel */}
          <div className="lg:col-span-4 bg-white p-8 luxury-shadow rounded-sm border border-zinc-100 h-fit">
            
            {step === StudioStep.SETUP && (
              <form onSubmit={handleSetupSubmit} className="space-y-6">
                <h3 className="text-2xl font-bold serif mb-2 italic">Room Dimensions</h3>
                <p className="text-sm text-zinc-500 mb-6">Enter your room details to generate an accurate architectural preview.</p>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2">Width (ft)</label>
                    <input 
                      required
                      type="number" 
                      placeholder="e.g. 12"
                      value={roomData.width}
                      onChange={(e) => setRoomData({ ...roomData, width: e.target.value })}
                      className="w-full px-4 py-3 border border-zinc-200 focus:outline-none focus:border-amber-600 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2">Height (ft)</label>
                    <input 
                      required
                      type="number" 
                      placeholder="e.g. 10"
                      value={roomData.height}
                      onChange={(e) => setRoomData({ ...roomData, height: e.target.value })}
                      className="w-full px-4 py-3 border border-zinc-200 focus:outline-none focus:border-amber-600 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2">Current Base Color</label>
                    <select 
                      value={roomData.baseColor}
                      onChange={(e) => setRoomData({ ...roomData, baseColor: e.target.value })}
                      className="w-full px-4 py-3 border border-zinc-200 focus:outline-none focus:border-amber-600 transition-colors bg-white"
                    >
                      <option>Off-white</option>
                      <option>Beige</option>
                      <option>Light Grey</option>
                      <option>White</option>
                      <option>Cream</option>
                    </select>
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={loading}
                  className={`w-full py-4 bg-black text-white font-bold uppercase tracking-widest hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2 ${loading ? 'opacity-50' : ''}`}
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Creating Scene...
                    </>
                  ) : 'Generate Room'}
                </button>
              </form>
            )}

            {(step === StudioStep.WALLPAPER || step === StudioStep.RESULT) && (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold serif mb-2 italic">Select Your Style</h3>
                <p className="text-sm text-zinc-500 mb-6">Choose a wallpaper type to instantly apply to your preview wall.</p>
                
                <div className="grid grid-cols-2 gap-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                  {WALLPAPER_STYLES.map((style) => (
                    <button 
                      key={style.id}
                      onClick={() => handleStyleSelect(style.id)}
                      disabled={loading}
                      className={`p-4 border text-center transition-all ${
                        selectedStyle === style.id 
                          ? 'border-amber-600 bg-amber-50 text-amber-800 font-bold' 
                          : 'border-zinc-200 hover:border-amber-300 hover:bg-zinc-50'
                      } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      <span className="text-xs uppercase tracking-tight">{style.id}</span>
                    </button>
                  ))}
                </div>

                {step === StudioStep.RESULT && (
                   <div className="pt-6 border-t border-zinc-100 space-y-6">
                      <div className="space-y-3">
                        <label className="block text-[10px] uppercase font-bold tracking-[0.2em] text-zinc-400">Your Number (Consultation)</label>
                        <input 
                          type="tel" 
                          maxLength={11}
                          placeholder="03XXXXXXXXX"
                          value={userPhone}
                          onChange={(e) => {
                            const val = e.target.value.replace(/\D/g, '');
                            if (val.length <= 11) setUserPhone(val);
                          }}
                          className={`w-full px-4 py-3 border ${userPhone && !isPhoneValid ? 'border-red-300 bg-red-50' : 'border-zinc-200'} focus:outline-none focus:border-amber-600 transition-colors text-sm`}
                        />
                        {userPhone && !isPhoneValid && (
                          <p className="text-[10px] text-red-500 font-medium">Must be 11 digits starting with 0</p>
                        )}
                        <button 
                          onClick={handleWhatsAppChat}
                          disabled={!isPhoneValid}
                          className={`w-full py-5 flex items-center justify-center gap-3 bg-[#25D366] text-white font-bold uppercase tracking-widest hover:bg-[#1da851] transition-all luxury-shadow ${!isPhoneValid ? 'opacity-50 cursor-not-allowed grayscale' : ''}`}
                        >
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.432 5.631 1.432h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                          </svg>
                          Your Number: Submit
                        </button>
                      </div>

                      <div className="pt-4 border-t border-zinc-100 flex gap-3">
                        <button 
                          onClick={reset}
                          className="flex-1 py-4 border border-zinc-300 text-zinc-600 font-bold uppercase tracking-widest hover:bg-zinc-50 transition-colors text-xs"
                        >
                          Start Over
                        </button>
                      </div>
                   </div>
                )}
              </div>
            )}
          </div>

          {/* Preview Panel */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="relative aspect-video bg-zinc-200 rounded-sm overflow-hidden flex items-center justify-center border border-zinc-100 luxury-shadow group">
              {previewImage ? (
                <>
                  <img src={previewImage} alt="Room Preview" className="w-full h-full object-cover animate-fade-in" />
                  <ImageWhatsAppOverlay context="Studio Preview" />
                </>
              ) : (
                <div className="text-center px-6">
                  <div className="w-24 h-24 bg-zinc-300/50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h4 className="text-xl font-bold text-zinc-400 serif italic">Room Visualization Canvas</h4>
                  <p className="text-zinc-400 max-w-xs mx-auto text-sm mt-2">Fill out the form to generate your custom AI architectural preview.</p>
                </div>
              )}

              {loading && (
                <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex flex-col items-center justify-center transition-all">
                  <div className="relative w-20 h-20">
                    <div className="absolute inset-0 border-4 border-zinc-100 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-amber-600 border-t-transparent rounded-full animate-spin"></div>
                  </div>
                  <p className="mt-6 text-zinc-800 font-bold uppercase tracking-widest text-xs">Architectural AI Processing...</p>
                  <p className="mt-2 text-zinc-500 text-[10px] animate-pulse">Sourcing patterns for your ${roomData.width}x${roomData.height} space</p>
                </div>
              )}

              {/* Specs Overlay - Refined Transparency */}
              {previewImage && (
                <div className="absolute top-6 left-6 flex flex-col gap-2 pointer-events-none">
                  <div className="px-3 py-1.5 bg-black/30 backdrop-blur-[2px] text-white text-[10px] uppercase font-bold tracking-[0.2em] rounded-sm border border-white/20 shadow-sm">
                    {roomData.width}' x {roomData.height}' Dimensions
                  </div>
                  <div className="px-3 py-1.5 bg-black/30 backdrop-blur-[2px] text-white text-[10px] uppercase font-bold tracking-[0.2em] rounded-sm border border-white/20 shadow-sm">
                    Base: {roomData.baseColor}
                  </div>
                  {selectedStyle && (
                    <div className="px-3 py-1.5 bg-amber-600/30 backdrop-blur-[2px] text-amber-200 text-[10px] uppercase font-bold tracking-[0.2em] rounded-sm border border-amber-400/40 shadow-sm">
                      Style: {selectedStyle}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
               {[
                 { label: "Light Control", value: "Automatic" },
                 { label: "Perspective", value: "Standard Eye-Level" },
                 { label: "Wall Selection", value: "Main Accent Wall" },
                 { label: "Location", value: "Karachi, PK" }
               ].map((spec, i) => (
                 <div key={i} className="bg-zinc-100 p-4 border border-zinc-200">
                    <p className="text-[10px] uppercase font-bold text-zinc-400 mb-1">{spec.label}</p>
                    <p className="text-xs font-bold text-zinc-800">{spec.value}</p>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(1.02); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out forwards;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #d4d4d8;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #a1a1aa;
        }
      `}</style>
    </div>
  );
};

export default AIStudio;
