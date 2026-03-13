import { Hero } from '../components/Hero';
import { Marquee } from '../components/Marquee';
import { ProductGrid } from '../components/ProductGrid';
import { VideoSection } from '../components/VideoSection';
import { Featured } from '../components/Featured';
import { HorizontalScroll } from '../components/HorizontalScroll';
import { Quote } from '../components/Quote';

export function Home() {
  return (
    <main>
      <Hero />
      <Marquee />
      <ProductGrid />
      <VideoSection />
      <Featured />
      <HorizontalScroll />
      <Quote />
    </main>
  );
}
