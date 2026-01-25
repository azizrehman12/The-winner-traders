import React, { useState, useEffect } from 'react';
import { SKOOL_URL } from '../constants.tsx';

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
    <header className="relative min-h-[100dvh] md:min-h-screen overflow-hidden flex items-center justify-center transition-colors duration-300 text-[#0e1726] dark:text-white pt-[calc(env(safe-area-inset-top)+12px)]">
      {/* ===== BACKGROUND ===== */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-100 to-white dark:from-black dark:via-matteBlack dark:to-black" />

        <div className="absolute inset-0 opacity-30 dark:opacity-40 mix-blend-normal dark:mix-blend-overlay">
          <img
            src="https://images.unsplash.com/photo-1611974717537-48844a8ad831?q=80&w=2070"
            className="w-full h-full object-cover scale-110 animate-slow-zoom brightness-100 dark:brightness-75"
            alt="Trading Background"
          />
        </div>

        <svg
          className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
          viewBox="0 0 1000 1000"
          preserveAspectRatio="none"
        >
          <path
            d="M0,800 Q150,750 250,780 T450,600 T650,650 T850,400 T1000,450"
            stroke="#d4af37"
            strokeWidth="1.5"
            fill="none"
            style={{
              strokeDasharray: 2000,
              strokeDashoffset: 2000,
              animation: 'drawLine 8s ease-out infinite alternate',
            }}
          />
        </svg>

        {/* Soft glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-[#d4af37]/10 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-slate-500/10 blur-[150px] rounded-full" />
      </div>

      {/* ===== CONTENT ===== */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-6xl">

        {/* ===== BADGE (MOBILE FIXED) ===== */}
        <div className="mb-10 gg">
          <div
            className="px-8 py-4 rounded-full border border-[#d4af37]/60 bg-white/80 text-[#0e1726]
              dark:bg-black/50 dark:text-white
              text-[16px] md:text-[18px] tracking-[0.2em] font-bold uppercase
              flex items-center gap-3 transition-colors duration-300"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#d4af37]" />
            The Winner Traders Cycle
          </div>
        </div>

        {/* ===== LOGO ===== */}
        <div className="mb-12">
          <img src="/haibat.png" alt="Logo" className="h-20 md:h-24 w-auto" />
        </div>

        {/* ===== HEADLINE ===== */}
       <h1 className="
  mb-12
  text-4xl
  sm:text-5xl
  md:text-6xl
  lg:text-6xl
  xl:text-7xl
  font-black
  leading-[1.1]
  max-w-4xl
">

          {text}
          <span className="text-[#d4af37] animate-pulse">|</span>
        </h1>

        {/* ===== CTA ===== */}
        <div className="flex flex-col sm:flex-row gap-6">
          <a
            href={SKOOL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-14 py-5 bg-[#d4af37] text-black font-black rounded-xl
              uppercase tracking-[0.2em] text-sm
              transition-all hover:scale-105 active:scale-95
              shadow-[0_20px_50px_rgba(212,175,55,0.35)]"
          >
            Join Community
          </a>

          <button
            onClick={onWatchVision}
            className="px-12 py-5 border border-black/15 dark:border-white/20 rounded-xl
              font-bold uppercase tracking-[0.2em] text-sm
              backdrop-blur-md transition-all
              text-[#0e1726] dark:text-white
              hover:bg-black/5 dark:hover:bg-white/10"
          >
            Watch The Vision
          </button>
        </div>

      </div>
    </header>
  );
};

export default Hero;
