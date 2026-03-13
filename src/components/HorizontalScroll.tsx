import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Link } from "react-router-dom";

const items = [
  {
    id: "1",
    title: "AIR MAX 1",
    subtitle: "The icon that started it all.",
    image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "2",
    title: "JORDAN 4",
    subtitle: "Court to street legend.",
    image: "https://images.unsplash.com/photo-1575537302964-96cd47c06b1b?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "3",
    title: "YEEZY 350",
    subtitle: "Redefining modern comfort.",
    image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "4",
    title: "NEW BALANCE",
    subtitle: "Skate culture staple.",
    image: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?q=80&w=800&auto=format&fit=crop"
  }
];

export function HorizontalScroll() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  return (
    <section ref={targetRef} className="relative h-[200vh] bg-background">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden py-24">
        <div className="px-6 md:px-8 max-w-7xl mx-auto w-full mb-12">
          <div className="flex justify-between items-end border-b border-foreground/10 pb-4">
            <span className="font-mono text-xs uppercase tracking-widest opacity-50">001 // ARCHIVE</span>
            <span className="font-mono text-xs uppercase tracking-widest opacity-50">EXPLORE</span>
          </div>
        </div>
        
        <motion.div style={{ x }} className="flex gap-8 px-6 md:px-8 w-max">
          {items.map((item) => (
            <div key={item.id} className="w-[85vw] md:w-[40vw] shrink-0 group">
              <Link to={`/product/${item.id}`} className="block">
                <div className="relative aspect-[4/3] overflow-hidden bg-white/5 mb-6">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover object-center grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                </div>
                <h3 className="font-display text-4xl md:text-5xl uppercase tracking-tighter mb-2">
                  {item.title}
                </h3>
                <p className="font-mono text-xs uppercase tracking-widest opacity-50">
                  {item.subtitle}
                </p>
              </Link>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
