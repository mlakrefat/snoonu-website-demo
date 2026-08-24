import { useEffect, useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import HeroMobile from './components/HeroMobile';
import MenuSection from './components/MenuSection';
import CategoryTicker from './components/CategoryTicker';
import EditorialBreak from './components/EditorialBreak';
import Gallery from './components/Gallery';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, []);

  return isMobile;
}

export default function App() {
  const isMobile = useIsMobile();

  return (
    <div style={{ backgroundColor: '#120D0B' }}>
      <Navigation />
      {isMobile ? <HeroMobile /> : <Hero />}
      <CategoryTicker />
      <MenuSection />
      <EditorialBreak />
      <Gallery />
      <CategoryTicker />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}
