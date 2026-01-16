import React, { useState, useEffect, useRef, Component, ErrorInfo, ReactNode } from 'react';
import { YOUTUBE_URL, WHATSAPP_URL } from './constants.tsx';
import { BackgroundGraphics } from './components/BackgroundGraphics';
import { Hero } from './components/Hero';
import { VSL } from './components/VSL';
import { Testimonials } from './components/Testimonials';
import { ModulesSection } from './components/ModulesSection';
import { Roadmap } from './components/Roadmap';
import { Transformation } from './components/Transformation';
import { Mentor } from './components/Mentor';
import { StickyCTA } from './components/StickyCTA';
import { WelcomeOverlay, Footer } from './components/Intro';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-matteBlack text-white p-6">
          <div className="max-w-md text-center">
            <h1 className="text-4xl font-black mb-4 text-gold">Oops!</h1>
            <p className="text-gray-400 mb-6">Something went wrong. Please refresh the page.</p>
            <button 
              onClick={() => window.location.reload()} 
              className="px-8 py-3 bg-gold text-black font-bold rounded-lg hover:scale-105 transition-all"
            >
              Refresh Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

const App = () => {
  const [showSticky, setShowSticky] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');
  const clipsRef = useRef<HTMLDivElement | null>(null);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.className = newTheme;
  };

  const openVideoDirectly = () => {
    window.open(YOUTUBE_URL, '_blank');
  };

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    const handleScroll = () => {
      if (clipsRef.current) {
        const clipsBottom = clipsRef.current.getBoundingClientRect().bottom;
        setShowSticky(clipsBottom < 0);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <ErrorBoundary>
      <div className="relative min-h-screen selection:bg-[#d4af37] selection:text-black bg-white dark:bg-matteBlack text-slate-900 dark:text-white transition-colors duration-500 overflow-x-hidden">
        
        <div className="fixed top-6 right-6 z-[120] flex items-center gap-4">
          <button 
            onClick={() => setShowWelcome(true)}
            className="px-5 py-2 rounded-full bg-white/10 dark:bg-black/20 backdrop-blur-xl border border-[#d4af37]/30 shadow-[0_0_15px_rgba(212,175,55,0.15)] transition-all hover:scale-110 active:scale-95 text-[#d4af37] font-black uppercase tracking-[0.2em] text-[10px] group relative hover:shadow-[0_0_25px_rgba(212,175,55,0.4)]"
            aria-label="About The Winner Traders Cycle"
          >
            ABOUT
            <span className="absolute inset-0 rounded-full bg-[#d4af37] opacity-0 group-hover:opacity-5 blur-md transition-opacity"></span>
          </button>

          <button 
            onClick={toggleTheme}
            className="p-3 rounded-full bg-white/10 dark:bg-black/20 backdrop-blur-xl border border-black/10 dark:border-white/5 shadow-2xl transition-all hover:scale-110 active:scale-95 text-[#d4af37]"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
            )}
          </button>
        </div>

        <WelcomeOverlay isOpen={showWelcome} onClose={() => setShowWelcome(false)} />
        <BackgroundGraphics />
        
        <a 
          href={WHATSAPP_URL} 
          target="_blank" 
          rel="noopener noreferrer"
          className={`fixed z-[110] right-6 p-4 rounded-full bg-[#d4af37] text-black shadow-[0_10px_40px_rgba(212,175,55,0.4)] transition-all duration-700 active:scale-95 group flex items-center justify-center border border-white/20 animate-bounce-slow ${showSticky ? 'bottom-28 opacity-100 scale-100 translate-y-0' : 'bottom-8 opacity-0 scale-50 translate-y-20 pointer-events-none'}`}
          aria-label="Chat with Admin on WhatsApp"
        >
          <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.432 5.631 1.433h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
          </svg>
        </a>

        <main className="relative z-10">
          <Hero onWatchVision={openVideoDirectly} />
          <VSL onPlay={openVideoDirectly} />
          <Testimonials ref={clipsRef} />
          <ModulesSection />
          <Roadmap />
          <Transformation />
          <Mentor />
          <Footer />
        </main>

        <StickyCTA show={showSticky} />
      </div>
    </ErrorBoundary>
  );
};

export default App;
