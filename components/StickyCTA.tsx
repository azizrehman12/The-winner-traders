import { SKOOL_URL } from '../constants.tsx';

export const StickyCTA = ({ show }: { show: boolean }) => (
  <div className={`fixed bottom-0 left-0 right-0 z-50 p-4 transition-all duration-700 transform ease-in-out ${show ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 pointer-events-none'}`}>
    <div className="max-w-4xl mx-auto bg-white/90 dark:bg-black/90 backdrop-blur-xl border border-black/5 dark:border-white/5 p-4 md:p-6 rounded-2xl shadow-2xl flex items-center justify-between gap-4 transition-colors">
      <div className="hidden md:block">
        <h4 className="text-slate-900 dark:text-white font-bold text-lg leading-tight tracking-tight">Decide Your Edge.</h4>
        <p className="text-[#d4af37] text-[10px] font-black uppercase tracking-[0.2em]">JOIN THE ELITE FAMILY TODAY</p>
      </div>
      <a 
        href={SKOOL_URL} 
        target="_blank" 
        rel="noopener noreferrer"
        className="flex-1 md:flex-initial px-10 py-4 bg-[#d4af37] text-black font-black rounded-xl transition-all hover:scale-105 active:scale-95 btn-gold-glow shine-effect uppercase tracking-[0.1em] text-sm text-center shadow-[0_15px_35px_rgba(212,175,55,0.3)]"
      >
        Join Community
      </a>
    </div>
  </div>
);
