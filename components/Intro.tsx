import React, { useState } from 'react';
import { SOCIAL_LINKS, SKOOL_URL } from '../constants.tsx';

const SocialIcon = ({ social, className }: { social: any, className?: string }) => {
  const [active, setActive] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setActive(true);
    setTimeout(() => {
      window.open(social.url, '_blank');
      setActive(false);
    }, 400);
  };

  return (
    <a
      href={social.url}
      onClick={handleClick}
      className={`transition-all duration-300 transform hover:scale-110 ${className}`}
      style={{
        color: active ? social.color : '#6b7280',
        filter: active ? `drop-shadow(0 0 10px ${social.color})` : 'none',
      }}
      aria-label={social.name}
    >
      <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
        {social.icon}
      </svg>
    </a>
  );
};

export const WelcomeOverlay = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/95 backdrop-blur-2xl animate-fade-in" role="dialog" aria-modal="true" aria-labelledby="welcome-title">
      <div className="max-w-4xl w-full bg-matteBlack/50 p-8 md:p-16 rounded-[2.5rem] border border-gold/20 shadow-[0_0_100px_rgba(212,175,55,0.1)] overflow-y-auto max-h-[90vh] relative">
        <button 
          onClick={onClose}
          className="absolute top-8 right-8 text-gold/60 hover:text-gold transition-colors p-2"
          aria-label="Close welcome message"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="mb-10 text-center">
          <div className="w-24 h-24 mx-auto mb-8 animate-bounce-slow" aria-hidden="true">
            <img
              src="/haibat.png"
              alt="Haibat logo"
              className="w-full h-full object-contain drop-shadow-[0_0_12px_rgba(212,175,55,0.45)]"
            />
          </div>
          <h2 id="welcome-title" className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter mb-4">
            Welcome to <span className="text-gold">The Winner Traders Cycle</span>
          </h2>
          <div className="h-1 w-24 bg-gold mx-auto mb-12" aria-hidden="true"></div>
        </div>

        <div className="space-y-8 text-gray-300 text-lg md:text-xl leading-relaxed font-light text-center">
          <p>
            You've joined one of the most structured and results-driven trading communities built for traders committed to excellence. This isn't just a program it's a global movement of ambitious individuals mastering the markets, traveling the world, and creating wealth together.
          </p>

          <p>
            Through years of refinement, we've decoded how the market truly moves. Inside, you'll master <span className="text-gold font-bold">Dynamical Market Structure</span>, Institutional Zones, Order Flow and Liquidity Concepts, while building a trading plan that removes emotion and guesswork.
          </p>

          <p>
            Whether you're a beginner or already profitable, this journey will reshape how you think, trade, and perform. This is not theory, it's a proven system that has helped traders achieve consistency and freedom.
          </p>

          <div className="pt-12">
            <p className="text-white font-black uppercase tracking-[0.3em] text-sm animate-pulse">
              Your transformation begins now.
            </p>
            <p className="text-gold font-bold text-2xl mt-4">
              Welcome to The Winner Traders Cycle.
            </p>
          </div>
        </div>

        <div className="mt-16 flex justify-center">
          <a 
            href={SKOOL_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="px-12 py-5 bg-gold text-black font-black rounded-xl hover:scale-105 active:scale-95 transition-all uppercase tracking-widest text-sm shadow-[0_10px_30px_rgba(212,175,55,0.3)] inline-block text-center"
          >
            Start Your Journey
          </a>
        </div>
      </div>
    </div>
  );
};

export const Footer = () => (
  <footer className="py-24 bg-slate-50 dark:bg-black border-t border-black/5 dark:border-white/5 text-center reveal">
    <div className="max-w-4xl mx-auto px-6">
      <h2 className="text-3xl font-black mb-8 uppercase tracking-widest text-[#d4af37]">THE WINNER TRADERS CYCLE</h2>
      <p className="text-slate-500 dark:text-gray-400 mb-12 max-w-2xl mx-auto font-light italic">
        "We work as a team. We help each other in every area of life. We are here as a family, not just a course."
      </p>
      
      <div className="flex justify-center items-center space-x-10 mb-12">
        {SOCIAL_LINKS.map(social => (
          <SocialIcon key={social.name} social={social} className="hover:scale-125" />
        ))}
      </div>

      <a 
        href={SKOOL_URL} 
        target="_blank" 
        rel="noopener noreferrer"
        className="btn-gold-glow shine-effect px-12 py-5 bg-[#d4af37] text-black font-black rounded-lg transition-all inline-block uppercase tracking-widest mb-16 shadow-xl"
      >
        Join Community
      </a>
      <p className="text-[10px] text-slate-400 dark:text-gray-700 uppercase tracking-[0.4em] font-bold">
        © 2024 WINNER TRADERS MASTERMIND • ALL RIGHTS RESERVED
      </p>
    </div>
  </footer>
);
