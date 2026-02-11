
import React, { useState } from 'react';
import { AppView, RoomData } from './types';
import LandingPage from './components/LandingPage';
import AIStudio from './components/AIStudio';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.LANDING);
  const [roomData, setRoomData] = useState<RoomData>({
    width: '',
    height: '',
    baseColor: 'Off-white'
  });
  const [userPhone, setUserPhone] = useState('');

  const goToStudio = () => setView(AppView.AI_STUDIO);
  const goToLanding = () => setView(AppView.LANDING);

  const businessNumber = '923323371336';
  const isPhoneValid = /^0\d{10}$/.test(userPhone);

  const handleFloatingWhatsApp = () => {
    if (isPhoneValid) {
      const message = `Hi Luxura! I'm interested in a consultation. My number is ${userPhone}.`;
      const waUrl = `https://wa.me/${businessNumber}?text=${encodeURIComponent(message)}`;
      window.open(waUrl, '_blank');
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={goToLanding}
          >
            <div className="w-10 h-10 bg-black text-white flex items-center justify-center text-xl font-bold rounded-sm group-hover:bg-amber-600 transition-colors">
              L
            </div>
            <span className="text-2xl font-bold tracking-tighter serif">LUXURA</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide uppercase">
            <a href="#collections" className="hover:text-amber-600 transition-colors">Collections</a>
            <a href="#transformations" className="hover:text-amber-600 transition-colors">Transformations</a>
            <a href="#why-us" className="hover:text-amber-600 transition-colors">Why Us</a>
            <button 
              onClick={goToStudio}
              className="px-6 py-2 bg-black text-white hover:bg-zinc-800 transition-all rounded-sm"
            >
              AI Visualizer
            </button>
          </nav>

          <button className="md:hidden text-2xl" onClick={() => {}}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-20">
        {view === AppView.LANDING ? (
          <LandingPage onStartStudio={goToStudio} />
        ) : (
          <AIStudio 
            roomData={roomData} 
            setRoomData={setRoomData} 
            onExit={goToLanding} 
          />
        )}
      </main>

      {/* Floating WhatsApp Bar - Reduced Height, Increased Length, White & Green */}
      <div className="fixed bottom-6 left-6 z-[100] flex justify-start animate-fade-in-up">
        <div className="bg-[#25D366] p-0.5 pl-4 rounded-full flex items-center gap-4 shadow-2xl border border-white/30 transition-all hover:scale-[1.02]">
          <div className="flex items-center gap-3">
            <span className="text-[10px] text-white font-black uppercase tracking-widest whitespace-nowrap">Your Number:</span>
            <input 
              type="tel"
              maxLength={11}
              placeholder="03XXXXXXXXX"
              value={userPhone}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, '');
                if (val.length <= 11) setUserPhone(val);
              }}
              className="bg-transparent text-white text-sm font-bold tracking-widest placeholder:text-white/50 focus:outline-none w-32 md:w-56 h-7"
            />
          </div>
          <button 
            onClick={handleFloatingWhatsApp}
            disabled={!isPhoneValid}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
              isPhoneValid ? 'bg-white text-[#25D366] hover:rotate-12 shadow-md' : 'bg-black/10 text-white/30 cursor-not-allowed'
            }`}
          >
            <svg className="w-4.5 h-4.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.432 5.631 1.432h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-zinc-950 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
              <h3 className="text-3xl font-bold serif mb-6">LUXURA WALLPAPERS</h3>
              <p className="text-zinc-400 max-w-sm mb-8">
                Premium wall coverings and interior solutions for Karachi's finest homes and offices. Elevate your space with artistry.
              </p>
              <div className="flex gap-4">
                {['Instagram', 'Facebook', 'LinkedIn'].map(social => (
                  <span key={social} className="text-zinc-500 hover:text-white cursor-pointer transition-colors text-sm uppercase tracking-widest">{social}</span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-zinc-100">QUICK LINKS</h4>
              <ul className="space-y-4 text-zinc-400">
                <li className="hover:text-white cursor-pointer transition-colors">Browse Collections</li>
                <li className="hover:text-white cursor-pointer transition-colors" onClick={goToStudio}>AI Room Designer</li>
                <li className="hover:text-white cursor-pointer transition-colors">Installation Service</li>
                <li className="hover:text-white cursor-pointer transition-colors">Contact Us</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-zinc-100">KARACHI STUDIO</h4>
              <p className="text-zinc-400 mb-4">
                Plot 12C, 24th Commercial St, Phase 2 Ext, DHA, Karachi.
              </p>
              <p className="text-zinc-400">
                info@luxura.pk<br />
                +92 332 3371336
              </p>
            </div>
          </div>
          <div className="border-t border-zinc-800 mt-16 pt-8 text-sm text-zinc-500 flex flex-col md:flex-row justify-between">
            <p>&copy; 2024 Luxura Wallpapers. All rights reserved.</p>
            <div className="flex gap-8 mt-4 md:mt-0">
              <span className="cursor-pointer hover:text-white">Privacy Policy</span>
              <span className="cursor-pointer hover:text-white">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;
