export const Roadmap = () => (
  <section className="py-24 px-6 bg-white dark:bg-matteBlack transition-colors duration-500">
    <div className="max-w-4xl mx-auto">
      <h2 className="text-slate-900 dark:text-white text-4xl font-black mb-20 text-center uppercase tracking-tighter reveal">The 12-Month Professional Path</h2>
      <div className="relative border-l border-[#d4af37]/20 ml-6 space-y-16 reveal">
        {[
          { m: '1-3', t: 'Learning', d: 'Foundation Phase – Build Knowledge & Understanding. Study courses, learn Dynamic Market Concepts, and build your Dynamic Trading Plan.' },
          { m: '4-6', t: 'Practice', d: 'Application Phase – Build Your Edge. Apply knowledge on live charts, refine strategy, and track performance metrics.' },
          { m: '7-10', t: 'Trading', d: 'Execution Phase – Go Live with Discipline. Start trading live accounts with risk control and journal every trade.' },
          { m: '11-12', t: 'Refinement', d: 'Optimization Phase – Review & Scale. Identify patterns, strengths, and acquire funded accounts responsibly.' },
          { m: '12+', t: 'Mastery', d: 'Elevation Phase – Continuous Growth & Scaling. Optimize your plan, scale your accounts, and lead by example as a Winner Trader.' },
        ].map((item, i) => (
          <div key={i} className="relative pl-12 group">
            <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-[#d4af37] shadow-[0_0_10px_#d4af37]" aria-hidden="true"></div>
            <h4 className="text-[#d4af37] text-xs font-black uppercase tracking-widest mb-1">Phase {i + 1} — Month {item.m}</h4>
            <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-2 uppercase tracking-tighter">{item.t}</h3>
            <p className="text-slate-500 dark:text-gray-400 font-light leading-relaxed max-w-2xl">{item.d}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
