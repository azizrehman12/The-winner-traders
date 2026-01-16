import React, { forwardRef } from 'react';
import { SUCCESS_CLIPS } from '../constants.tsx';

export const Testimonials = forwardRef<HTMLDivElement>((props, ref) => (
  <section ref={ref} className="py-24 px-6 bg-slate-100 dark:bg-[#0a0a0a] transition-colors duration-500">
    <div className="max-w-7xl mx-auto">
      <h2 className="text-slate-900 dark:text-white text-4xl font-black mb-16 text-center uppercase tracking-tighter reveal">Transition Success Clips</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {SUCCESS_CLIPS.map((clip, i) => (
          <div key={i} className="group relative rounded-2xl overflow-hidden border border-black/5 dark:border-white/5 reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
            <img src={clip.videoThumb} className="w-full aspect-video object-cover grayscale opacity-60 group-hover:opacity-100 transition-all" alt={clip.name} />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
               <div className="w-12 h-12 rounded-full bg-[#d4af37] flex items-center justify-center text-black">
                 <svg className="w-5 h-5 ml-0.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
               </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black to-transparent">
               <p className="text-white font-bold">{clip.name}</p>
               <p className="text-[#d4af37] text-xs font-bold uppercase">{clip.result}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
));

Testimonials.displayName = 'Testimonials';
