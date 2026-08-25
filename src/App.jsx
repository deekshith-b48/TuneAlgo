import { useEffect } from 'react';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Features from './components/Features.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import Vision from './components/Vision.jsx';
import Benefits from './components/Benefits.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  useEffect(() => {
    document.documentElement.classList.remove('dark');
    try {
      if (/^\/+$/.test(location.hash)) {
        history.replaceState(null, '', ' ');
      }
    } catch {
      /* noop */
    }
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-canvas text-fg-on">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-ink-900 focus:px-4 focus:py-2 focus:text-white focus:shadow-lift"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Features />
        <HowItWorks />
        <Vision />
        <Benefits />
      </main>
      <Footer />
    </div>
  );
}
