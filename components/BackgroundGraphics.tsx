export const BackgroundGraphics = () => (
  <div className="fixed inset-0 z-0 pointer-events-none transition-opacity">
    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] dark:opacity-[0.05]"></div>
    <div className="absolute inset-0 overflow-hidden opacity-10 dark:opacity-20">
      {[...Array(20)].map((_, i) => (
        <div 
          key={i}
          className="absolute rounded-full bg-[#d4af37]"
          style={{
            width: Math.random() * 2 + 'px',
            height: Math.random() * 2 + 'px',
            top: Math.random() * 100 + '%',
            left: Math.random() * 100 + '%',
            animation: `gold-pulse ${Math.random() * 6 + 3}s infinite`,
            opacity: Math.random() * 0.3
          }}
        />
      ))}
    </div>
  </div>
);
