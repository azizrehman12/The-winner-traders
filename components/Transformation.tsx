export const Transformation = () => (
  <section className="py-24 px-6 bg-slate-50 dark:bg-[#0a0a0a] relative overflow-hidden transition-colors duration-500">
    <div className="absolute top-0 right-0 p-20 opacity-[0.02] dark:opacity-5 pointer-events-none">
       <span className="text-[300px] font-black leading-none text-slate-900 dark:text-white">FAMILY</span>
    </div>
    <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16 reveal">
       <div className="w-full lg:w-1/2">
          <h2 className="text-slate-900 dark:text-white text-5xl font-black mb-8 uppercase tracking-tighter">Europe 2025 Meetup</h2>
          <p className="text-xl text-slate-600 dark:text-gray-400 font-light leading-relaxed mb-8">
            Next year, we meet in Europe. We travel together, trade together, and live the lifestyle we've worked for. Joining the mastermind isn't just about absorbing the process; it's about <span className="text-slate-900 dark:text-white font-bold">building each other up as a family.</span>
          </p>
          <div className="grid grid-cols-2 gap-6">
             <div className="p-6 formula-card rounded-2xl">
               <p className="text-slate-800 dark:text-white font-bold mb-2">Support 24/7</p>
               <p className="text-xs text-slate-500 dark:text-gray-500">Every area of life matters to us, not just charts.</p>
             </div>
             <div className="p-6 formula-card rounded-2xl">
               <p className="text-slate-800 dark:text-white font-bold mb-2">Live Events</p>
               <p className="text-xs text-slate-500 dark:text-gray-500">Global travel and professional content capture.</p>
             </div>
          </div>
       </div>
       <div className="w-full lg:w-1/2">
          <div className="rounded-3xl overflow-hidden shadow-2xl border border-black/5 dark:border-white/5 bg-slate-200 dark:bg-transparent">
            <img src="https://picsum.photos/seed/globalmeetup/800/600" className="w-full h-full object-cover grayscale opacity-90 dark:opacity-100" alt="Global Family Travel" />
          </div>
       </div>
    </div>
  </section>
);
