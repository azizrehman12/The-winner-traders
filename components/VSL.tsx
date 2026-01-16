import { YOUTUBE_ID } from '../constants.tsx';

export const VSL = ({ onPlay }: { onPlay: () => void }) => (
  <section id="vsl" className="py-24 px-6 relative bg-slate-50 dark:bg-matteBlack transition-colors duration-500">
    <div className="max-w-5xl mx-auto text-center reveal">
      <h2 className="text-slate-900 dark:text-white text-3xl md:text-6xl font-black mb-12 uppercase tracking-tighter">The Vision of The Mastermind</h2>
      
      <div 
        className="relative aspect-video rounded-3xl overflow-hidden border border-black/5 dark:border-white/5 group shadow-2xl bg-slate-200 dark:bg-black cursor-pointer"
        onClick={onPlay}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onPlay()}
        aria-label="Play vision video"
      >
         <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-all z-10 flex items-center justify-center">
            <button className="w-24 h-24 rounded-full bg-[#d4af37] flex items-center justify-center text-black hover:scale-110 transition-transform shadow-[0_0_30px_rgba(212,175,55,0.4)]" aria-label="Play video">
              <svg className="w-10 h-10 ml-1" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
            </button>
         </div>
         <img src={`https://img.youtube.com/vi/${YOUTUBE_ID}/maxresdefault.jpg`} className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" alt="Samudeen Halid Story" />
         <div className="absolute bottom-8 left-8 z-20 text-left">
            <h4 className="text-white font-black text-2xl uppercase">Decoding the footprint</h4>
            <p className="text-[#d4af37] font-bold uppercase tracking-widest text-xs">A Journey from Struggle to Mastery</p>
         </div>
      </div>

      <div className="mt-16 text-left max-w-4xl mx-auto space-y-8 text-slate-600 dark:text-gray-400 text-lg leading-relaxed font-light reveal">
        <p>You've joined one of the most structured and results-driven trading communities built for traders committed to excellence. This isn't just a program—it's a <span className="text-slate-900 dark:text-white font-bold uppercase tracking-widest">global movement</span>.</p>
        <p>Through years of refinement, we've decoded how the market truly moves. Inside, you'll master <span className="text-[#d4af37] font-semibold">Dynamical Market Structure</span>, Institutional Zones, and Liquidity Concepts.</p>
        <p>Whether you're a beginner or already profitable, this journey will reshape how you think, trade, and perform. We work as a team and help each other in every area of life. <span className="text-slate-900 dark:text-white font-bold">We are here as a family.</span></p>
      </div>
    </div>
  </section>
);
