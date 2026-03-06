import React, { useState } from 'react';
import { BookOpen, Map, Bird, ShieldAlert, History, Flame, Gem, Sparkles } from 'lucide-react';

const App = () => {
  const [activeQuatrain, setActiveQuatrain] = useState(0);

  const ballad = [
    { title: "The Hillside Contrast", quote: "Sunshine fell upon him, But he just turned to the west.", icon: <History /> },
    { title: "The Lonely Cloak", quote: "Loneliness was the only cloak to shield him from life's cruel gale.", icon: <ShieldAlert /> },
    { title: "The Mistress's Answer", quote: "No sadness at all shall you possess when, singing, you reach your end.", icon: <Sparkles /> },
    { title: "The Ruby Peak", quote: "A ruby sat shining upon its peak and beauty was everywhere.", icon: <Gem /> },
    { title: "The Goddess's Wink", quote: "One wish to him shall I grant, But more than one and he'll die.", icon: <Sparkles /> },
    { title: "The Nova's Heart", quote: "A golden talisman - Crafted from a nova's heart", icon: <Flame /> },
    { title: "The Agape Lock", quote: "The ring won't come from your finger... unless it's to give to a loved one.", icon: <Flame /> },
    { title: "The Ascended Flight", quote: "Then ascended on wings of gold. He held out the ring and spun about.", icon: <Bird /> },
    { title: "The Big Bird", quote: "Putara was not man but Eagle, and sadly the last of his kind.", icon: <Bird /> },
    { title: "The Eaglesong", quote: "Death to those whom we oppose, But these our friends we save.", icon: <History /> },
    { title: "The Future Flow", quote: "Past is a thig unchanging, to future is the flow.", icon: <History /> }
  ];

  return (
    <div className="min-h-screen bg-[#02040a] text-sky-100 p-8 flex flex-col items-center justify-center font-sans">
      <div className="w-full max-w-4xl bg-slate-900/50 border border-sky-500/20 rounded-[3rem] p-10 backdrop-blur-xl shadow-2xl relative overflow-hidden">
        
        {/* Header HUD */}
        <div className="flex justify-between items-start mb-12 border-b border-sky-500/10 pb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.4em] text-sky-500">
              <History size={14} />
              <span>Ballad Index // Io-0.70</span>
            </div>
            <h1 className="text-3xl font-serif italic text-white leading-tight">
              The <span className="text-sky-400 not-italic font-black uppercase">Putara</span> Codex
            </h1>
          </div>
          <div className="text-right flex items-center gap-3">
             <span className="text-[10px] font-mono text-sky-500/40">REF: Io-Audit-931</span>
             <ShieldAlert size={16} className="text-amber-500" />
             <span className="text-[10px] text-amber-500 bg-amber-500/10 px-2 py-1 rounded font-black uppercase">Optical Feed: Occluded</span>
          </div>
        </div>

        {/* Index Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          <div className="md:col-span-4 space-y-2 max-h-[400px] overflow-y-auto pr-2 scrollbar-hide">
            {ballad.map((stanza, index) => (
              <button
                key={index}
                onClick={() => setActiveQuatrain(index)}
                className={`w-full flex items-center gap-3 p-4 rounded-xl border transition-all ${
                  activeQuatrain === index 
                    ? 'bg-sky-500/10 border-sky-400 text-sky-400' 
                    : 'bg-transparent border-slate-800 text-slate-500 hover:border-slate-700 hover:text-slate-300'
                }`}
              >
                 <div className="text-current">{stanza.icon}</div>
                 <div className="text-left">
                   <div className="text-[10px] font-black uppercase tracking-widest">{stanza.title}</div>
                   <div className="text-[8px] font-mono opacity-60">QUATRAIN {index + 1}</div>
                 </div>
              </button>
            ))}
          </div>

          <div className="md:col-span-8 bg-black/40 border border-sky-500/10 rounded-[2.5rem] p-8 relative min-h-[400px]">
            
            {/* Visual Placeholder */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center p-12 opacity-5">
              <Bird size={128} className="text-sky-500" />
              <p className="font-serif italic text-sm text-sky-100/50 max-w-sm">
                 Visualization is currently in Active Camouflage. The record is text-only.
              </p>
            </div>

            {/* Quote Display */}
            <div className="relative z-10 space-y-6 animate-in fade-in slide-in-from-right-4">
              <div className="flex items-center gap-2 text-sky-400 border-b border-sky-500/10 pb-4">
                <div className="p-2 bg-sky-500/5 rounded-lg text-current">{ballad[activeQuatrain].icon}</div>
                <h2 className="text-xl font-bold text-white tracking-tight">{ballad[activeQuatrain].title}</h2>
              </div>
              
              <div className="min-h-[150px] flex items-center justify-center p-6 bg-sky-500/5 rounded-2xl border border-sky-500/10">
                <p className="text-2xl md:text-3xl font-serif italic text-sky-100 leading-relaxed text-center">
                  "{ballad[activeQuatrain].quote}"
                </p>
              </div>

              <div className="pt-6 border-t border-slate-800 text-center">
                 <p className="text-xs text-slate-500 font-mono italic">
                   Coordinate verified for next visualization attempt.
                 </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 pt-6 border-t border-slate-800 flex justify-between items-center text-[10px] font-mono text-slate-600">
           <div className="flex items-center gap-2">
             <div className="w-1.5 h-1.5 bg-sky-500 rounded-full animate-pulse" />
             <span>PARITY: IO-0.70</span>
           </div>
           <span>0.60 UPTIME: INFINITE // future is the flow.</span>
        </div>
      </div>
    </div>
  );
};

export default App;