import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FluidBackground from './components/FluidBackground';
import Header from './components/Header';
import Footer from './components/Footer';
import HeroSection from './sections/HeroSection';
import PrimeiroPDSection from './sections/PrimeiroPDSection';
import DiferenciaisSection from './sections/DiferenciaisSection';
import LeiDoBemSection from './sections/LeiDoBemSection';
import ProcessoSection from './sections/ProcessoSection';
import EquipeSection from './sections/EquipeSection';
import CTAFinalSection from './sections/CTAFinalSection';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [fluidActive, setFluidActive] = useState(true);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const heroEl = document.getElementById('hero');
    const pdEl = document.getElementById('primeiro-pd');
    const difEl = document.getElementById('diferenciais');
    if (!heroEl || !pdEl || !difEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let anyVisible = false;
        entries.forEach((entry) => {
          if (entry.isIntersecting) anyVisible = true;
        });
        setFluidActive(anyVisible);
      },
      { threshold: 0.05, rootMargin: '200px 0px 200px 0px' }
    );

    observer.observe(heroEl);
    observer.observe(pdEl);
    observer.observe(difEl);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative">
      <FluidBackground isActive={fluidActive} />
      <Header />

      <main>
        <HeroSection />
        <PrimeiroPDSection />
        <DiferenciaisSection />
        <LeiDoBemSection />
        <ProcessoSection />
        <EquipeSection />
        <CTAFinalSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
