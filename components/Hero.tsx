import { useState, useEffect } from 'react';
import { SKOOL_URL, YOUTUBE_ID } from '../constants.tsx';

export const Hero = ({ onWatchVision }: { onWatchVision: () => void }) => {
  const [text, setText] = useState('');
  const fullText = "More Than Just A Program. It's A Global Family.";

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(timer);
    }, 50);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden transition-colors duration-500" role="banner">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-slate-100 to-white dark:from-black dark:via-matteBlack dark:to-matteBlack transition-colors duration-500"></div>
        
        <div className="absolute inset-0 opacity-40 dark:opacity-40 mix-blend-overlay dark:mix-blend-luminosity overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1611974717537-48844a8ad831?q=80&w=2070&auto=format&fit=crop" 
            className="w-full h-full object-cover scale-110 animate-slow-zoom brightness-125 dark:brightness-50" 
            alt="Golden Trading Charts"
          />
        </div>

        <svg className="absolute inset-0 w-full h-full opacity-20 dark:opacity-30 pointer-events-none" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
          <path 
            className="chart-line-hero" 
            d="M0,800 Q150,750 250,780 T450,600 T650,650 T850,400 T1000,450" 
            stroke="#d4af37" 
            strokeWidth="1.5" 
            fill="none" 
            style={{ strokeDasharray: 2000, strokeDashoffset: 2000, animation: 'drawLine 8s ease-out forwards infinite alternate' }}
          />
        </svg>

        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#d4af37]/10 dark:bg-[#d4af37]/5 blur-[120px] rounded-full animate-pulse pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-slate-400/5 dark:bg-slate-900/10 blur-[150px] rounded-full animate-pulse pointer-events-none" style={{ animationDelay: '2s' }}></div>

        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.02)_50%),linear-gradient(90deg,rgba(255,0,0,0.01),rgba(0,255,0,0.01),rgba(0,0,255,0.01))] bg-[length:100%_4px,3px_100%] pointer-events-none opacity-20 dark:opacity-40"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-slate-50/20 dark:from-matteBlack dark:via-transparent dark:to-black/30 pointer-events-none transition-colors duration-500"></div>
      </div>

      <div className="relative z-20 max-w-5xl px-6 text-center">
        <div className="mb-8 inline-flex items-center space-x-3 bg-slate-200/50 dark:bg-white/5 border border-slate-300 dark:border-white/10 px-5 py-2.5 rounded-full backdrop-blur-xl shadow-lg reveal">
          <span className="flex h-2.5 w-2.5 rounded-full bg-[#d4af37] shadow-[0_0_10px_#d4af37]" aria-hidden="true"></span>
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-slate-700 dark:text-gray-300">The Winner Traders Cycle</span>
        </div>
        
        <div className="relative">
          <h1 className="text-slate-900 dark:text-white text-5xl md:text-8xl font-black mb-8 leading-[1.1] tracking-tighter drop-shadow-2xl">
            {text}<span className="text-[#d4af37] animate-pulse" aria-hidden="true">|</span>
          </h1>
        </div>

        <p className="text-xl md:text-2xl text-slate-600 dark:text-gray-400 mb-12 max-w-3xl mx-auto font-light leading-relaxed reveal">
          Watch the breakdown of my story and the vision for the world's most <span className="text-slate-900 dark:text-white font-bold italic">supportive trading family</span>. We decode the market footprints together.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 reveal">
          <a 
            href={SKOOL_URL} 
            target="_blank" 
            rel="noopener noreferrer"
            className="group btn-gold-glow shine-effect px-14 py-5 bg-[#d4af37] text-black font-black rounded-xl transition-all hover:scale-105 active:scale-95 inline-block uppercase tracking-[0.2em] text-sm shadow-[0_20px_50px_rgba(212,175,55,0.3)]"
          >
            Join Community
          </a>
          <button 
            onClick={onWatchVision}
            className="px-12 py-5 border border-slate-300 dark:border-white/10 text-slate-800 dark:text-white font-bold rounded-xl hover:bg-slate-200/50 dark:hover:bg-white/5 backdrop-blur-md transition-all uppercase tracking-[0.2em] text-sm shadow-xl"
            aria-label="Watch the vision video"
          >
            Watch The Vision
          </button>
        </div>
      </div>
    </section>
  );
};
