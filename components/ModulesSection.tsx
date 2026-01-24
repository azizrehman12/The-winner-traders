import React from 'react';
import { FORMULA, CORE_MODULES, SKOOL_URL } from '../constants.tsx';

const ModuleCard = ({ mod }: { mod: any }) => (
  <a 
    href={SKOOL_URL}
    target="_blank"
    rel="noopener noreferrer"
    className="group relative bg-white dark:bg-[#111111] rounded-2xl border border-black/5 dark:border-white/5 overflow-hidden transition-all hover:border-[#d4af37] hover:shadow-[0_0_40px_rgba(212,175,55,0.5)] shadow-xl dark:shadow-2xl flex flex-col reveal"
  >
    <div className="relative h-44 bg-gradient-to-br from-slate-50 to-slate-200 dark:from-[#1c1c1c] dark:to-black p-6 flex items-center">
      <div className="flex items-center justify-center mr-6">
        <span className="text-7xl md:text-8xl font-black text-[#d4af37] select-none tracking-tighter transition-all group-hover:scale-110 drop-shadow-[0_0_15px_rgba(212,175,55,0.6)] group-hover:drop-shadow-[0_0_25px_rgba(212,175,55,0.9)]">
          {mod.id}
        </span>
      </div>
      
      <div className="flex-1">
        <div className="text-slate-900 dark:text-white font-black text-2xl md:text-3xl uppercase tracking-tighter leading-none mb-1">
          MODULE:
        </div>
        <div className="text-[#d4af37] font-bold text-xl uppercase tracking-tight">
          {mod.title}
        </div>
      </div>
    </div>

    <div className="p-6 flex-1 flex flex-col border-t border-black/5 dark:border-white/5 bg-slate-50/50 dark:bg-black/20">
      <div className="mb-3">
        <h3 className="text-slate-800 dark:text-white font-bold text-md leading-tight uppercase tracking-widest">{mod.subtitle}</h3>
      </div>
      <p className="text-slate-500 dark:text-gray-500 text-sm leading-relaxed font-light">
        {mod.description}
      </p>
      <div className="mt-4 flex items-center space-x-2">
         <div className="h-1 flex-1 bg-black/10 dark:bg-white/5 rounded-full overflow-hidden">
            <div className="h-full w-1/3 bg-[#d4af37] opacity-50 group-hover:w-full transition-all duration-700"></div>
         </div>
         <span className="text-[10px] font-black text-[#d4af37] opacity-60">ENTER</span>
      </div>
    </div>
  </a>
);

export const ModulesSection = () => (
  <section className="py-32 px-6 bg-slate-50 dark:bg-[#0a0a0a] transition-colors duration-500 relative overflow-hidden">
    <div className="max-w-7xl mx-auto text-center">
      <div className="mb-20 reveal">
         <h2 className="text-slate-900 dark:text-white text-4xl md:text-6xl font-black uppercase tracking-tight mb-4">THE WINNER TRADERS FORMULA</h2>
         <p className="text-slate-500 dark:text-gray-400 max-w-2xl mx-auto font-light">The institutional framework for professional market participation.</p>
      </div>

      <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 mb-32">
        {FORMULA.map((f, i) => (
          <React.Fragment key={f.letter}>
            <div 
              className="reveal flex flex-col items-center group"
              style={{ transitionDelay: `${i * 250}ms` }}
            >
              <div className="relative w-28 h-28 md:w-36 md:h-36 rounded-2xl border-2 border-[#d4af37] bg-white dark:bg-[#111111] shadow-[0_0_20px_rgba(212,175,55,0.2)] flex items-center justify-center group-hover:shadow-[0_0_40px_rgba(212,175,55,0.5)] group-hover:scale-105 transition-all duration-500 overflow-hidden">
                 <div className="absolute inset-0 bg-gradient-to-br from-[#d4af37]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                 <span className="text-4xl md:text-6xl font-black text-[#d4af37] drop-shadow-[0_0_10px_rgba(212,175,55,0.4)]">
                    {f.letter}
                 </span>
              </div>
              <span className="mt-4 text-[10px] md:text-xs uppercase tracking-[0.4em] text-slate-500 dark:text-gray-400 font-black">
                {f.label}
              </span>
            </div>

            {i < FORMULA.length - 1 && (
              <div 
                className="reveal text-2xl md:text-4xl font-light text-slate-300 dark:text-gray-800"
                style={{ transitionDelay: `${i * 250 + 125}ms` }}
              >
                +
              </div>
            )}
          </React.Fragment>
        ))}

        <div 
          className="reveal flex flex-col items-center ml-0 lg:ml-8 mt-12 lg:mt-0"
          style={{ transitionDelay: `${FORMULA.length * 250}ms` }}
        >
          <div className="flex items-center space-x-6">
            <span className="text-3xl md:text-5xl font-light text-slate-300 dark:text-gray-800">=</span>
            <div className="relative p-1 rounded-3xl bg-gradient-to-br from-[#d4af37] via-[#f3cf7a] to-[#d4af37] group">
              <div className="flex flex-col items-center px-10 py-8 md:px-14 md:py-10 rounded-[1.4rem] bg-black text-white shadow-[0_0_50px_rgba(212,175,55,0.4)] group-hover:shadow-[0_0_80px_rgba(212,175,55,0.6)] transition-all duration-700">
                <span className="text-3xl md:text-5xl font-black mb-2 tracking-tighter text-white">PROFIT</span>
                <div className="h-0.5 w-12 bg-[#d4af37] mb-2"></div>
                <span className="text-xs md:text-sm uppercase tracking-[0.6em] font-black text-[#d4af37]">FREEDOM</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {CORE_MODULES.map((mod, i) => (
          <div key={mod.id} className="reveal" style={{ transitionDelay: `${i * 100}ms` }}>
            <ModuleCard mod={mod} />
          </div>
        ))}
      </div>
    </div>
  </section>
);
