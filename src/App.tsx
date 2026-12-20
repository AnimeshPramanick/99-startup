import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TickerBar } from './components/TickerBar';
import { MenuSection } from './components/MenuSection';
import { BenefitsSection } from './components/BenefitsSection';
import { StorySection } from './components/StorySection';
import { LocationSection } from './components/LocationSection';
import { BulkOrderSection } from './components/BulkOrderSection';
import { GallerySection } from './components/GallerySection';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF6F0] text-[#30241E]">
        <Navbar />
        <main>
          <Hero />
          <TickerBar />
          <MenuSection />
          <BenefitsSection />
          <StorySection />
          <LocationSection />
          <BulkOrderSection />
          <GallerySection />
        </main>
        <Footer />
        <MobileStickyBar />
      </div>
    </MotionConfig>
  );
}

export default App;
