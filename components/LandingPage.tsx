
import React, { useState } from 'react';
import { TESTIMONIALS } from '../constants';

interface LandingPageProps {
  onStartStudio: () => void;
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

const LandingPage: React.FC<LandingPageProps> = ({ onStartStudio }) => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[95vh] flex items-center px-6">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1616486332302-429a3d7f060a?auto=format&fit=crop&q=80&w=1920" 
            alt="Luxury Interior Drawing Room" 
            className="w-full h-full object-cover"
          />
          <ImageWhatsAppOverlay context="Hero Design" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>
          <div className="absolute inset-0 bg-black/20"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <div className="max-w-2xl text-white">
            <span className="text-amber-400 font-semibold tracking-[0.3em] uppercase mb-4 block">Karachi's Finest Interior Art</span>
            <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-[1.1] tracking-tighter">
              Bespoke <span className="serif italic">Luxury</span> for Your Walls.
            </h1>
            <p className="text-lg md:text-xl text-zinc-100 mb-10 leading-relaxed max-w-lg opacity-90">
              Transform your drawing room into a masterpiece with premium textures and AI-powered visualization. Designed for elegance, crafted for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <button 
                onClick={onStartStudio}
                className="px-10 py-5 bg-amber-600 text-white font-bold uppercase tracking-widest hover:bg-amber-500 transition-all luxury-shadow flex items-center justify-center gap-2 group"
              >
                Design Your Room
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
              <a 
                href="#collections"
                className="px-10 py-5 border border-white/40 backdrop-blur-md text-white font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all text-center"
              >
                Browse Collections
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 animate-bounce">
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Discover</span>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Popular Styles Section */}
      <section id="collections" className="py-24 bg-white relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Curated Collections</h2>
            <div className="w-24 h-1 bg-amber-600 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Celestial Marble", img: "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&q=80&w=800" },
              { title: "Botanical Serenity", img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800" },
              { title: "Gilded Abstract", img: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=800" }
            ].map((item, idx) => (
              <div key={idx} className="group relative overflow-hidden h-[500px] cursor-pointer rounded-sm luxury-shadow">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <ImageWhatsAppOverlay context={`${item.title} Collection`} />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/50 transition-colors"></div>
                <div className="absolute bottom-0 left-0 p-8 text-white w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-2xl font-bold serif mb-2">{item.title}</h3>
                  <span className="text-sm uppercase tracking-widest border-b border-white pb-1 opacity-0 group-hover:opacity-100 transition-opacity">Explore Styles</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before & After Section */}
      <section id="transformations" className="py-24 bg-zinc-50 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">The Power of <span className="serif italic">Texture</span>.</h2>
              <p className="text-zinc-600 text-lg mb-8 leading-relaxed">
                See the breathtaking difference a premium wallpaper can make. From a cold, empty wall to a luxury statement piece that defines your entire home.
              </p>
              <ul className="space-y-4 mb-8">
                {['Premium Grade Materials', 'Professional Karachi-based Installation', 'Custom Texture Options'].map((feat, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-amber-600" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"></path></svg>
                    <span className="font-medium text-zinc-800">{feat}</span>
                  </li>
                ))}
              </ul>
              <button onClick={onStartStudio} className="px-8 py-3 bg-zinc-900 text-white hover:bg-amber-600 transition-colors uppercase tracking-widest font-bold text-sm">Start Your Transformation</button>
            </div>
            <div className="relative group">
               <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="h-64 overflow-hidden rounded-sm relative shadow-lg">
                       <img src="https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover grayscale" />
                       <ImageWhatsAppOverlay context="Before Transformation" />
                       <div className="absolute top-2 left-2 px-2 py-1 bg-black/60 text-white text-[10px] uppercase font-bold tracking-widest">Before</div>
                    </div>
                    <div className="h-48 overflow-hidden rounded-sm relative shadow-lg">
                       <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover" />
                       <ImageWhatsAppOverlay context="After Transformation" />
                       <div className="absolute top-2 left-2 px-2 py-1 bg-amber-600 text-white text-[10px] uppercase font-bold tracking-widest">After</div>
                    </div>
                  </div>
                  <div className="pt-12">
                    <div className="h-[400px] overflow-hidden rounded-sm relative shadow-2xl">
                       <img src="https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover" />
                       <ImageWhatsAppOverlay context="Featured Transformation" />
                       <div className="absolute bottom-4 left-4 text-white">
                          <p className="text-[10px] uppercase font-bold opacity-70 tracking-widest mb-1">Featured Karachi Project</p>
                          <p className="text-xl font-bold serif">Luxury Drawing Room</p>
                       </div>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="py-24 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center">
            {[
              { icon: "✨", title: "Luxury Grade", desc: "Sourced from the finest global manufacturers." },
              { icon: "🛠️", title: "Expert Install", desc: "White-glove installation service in Karachi." },
              { icon: "🎨", title: "Full Custom", desc: "Tailor colors and scales to fit your room." },
              { icon: "⚡", title: "AI Preview", desc: "No more guesswork. See before you buy." }
            ].map((item, i) => (
              <div key={i} className="p-8 border border-zinc-100 hover:border-amber-200 transition-all hover:bg-white rounded-sm">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold mb-2 uppercase tracking-tight">{item.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-zinc-950 text-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center serif italic tracking-wide">Voices of Satisfaction</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="bg-zinc-900 p-10 relative border border-zinc-800 hover:border-amber-900 transition-colors">
                <div className="text-amber-500 mb-6 flex gap-1">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                  ))}
                </div>
                <p className="text-zinc-400 italic mb-8 leading-relaxed text-lg">"{t.text}"</p>
                <div>
                  <h4 className="font-bold text-white uppercase tracking-wider">{t.name}</h4>
                  <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mt-1">{t.location}</p>
                </div>
                <div className="absolute top-0 right-0 p-6 text-zinc-800 text-7xl font-serif opacity-30 select-none">"</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
