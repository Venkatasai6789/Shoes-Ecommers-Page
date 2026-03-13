import { motion } from "motion/react";
import { useState } from "react";

export function ProductDetails() {
  const [quantity, setQuantity] = useState(1);

  return (
    <section className="min-h-screen pt-32 pb-24 px-6 md:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-24">
        
        {/* Left Column - Sticky Info */}
        <div className="md:col-span-4 flex flex-col justify-between md:sticky md:top-32 h-fit">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="font-display text-5xl md:text-7xl uppercase tracking-tighter leading-[0.85] mb-8">
              AIR MAX PULSE
            </h1>
            
            <div className="flex flex-col gap-6 font-sans text-sm opacity-80 mb-12">
              <div>
                <h4 className="font-mono text-[10px] uppercase tracking-widest opacity-50 mb-2">Info</h4>
                <p>
                  Pushing past the limits of what's possible, the Air Max Pulse brings an underground vibe to the iconic Air Max line. A textile-wrapped midsole and vacuum-sealed accents boost its street cred.
                </p>
              </div>
              
              <div>
                <h4 className="font-mono text-[10px] uppercase tracking-widest opacity-50 mb-2">Impact</h4>
                <p>
                  Crafted with at least 20% recycled materials by weight, letting you do good by looking good.
                </p>
              </div>
              
              <div>
                <h4 className="font-mono text-[10px] uppercase tracking-widest opacity-50 mb-2">Nitty Gritties</h4>
                <ul className="list-disc list-inside pl-4 space-y-1">
                  <li>Point-loaded Air cushioning</li>
                  <li>Textile upper with synthetic overlays</li>
                  <li>Foam midsole</li>
                  <li>Rubber Waffle outsole</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Center Column - Images */}
        <div className="md:col-span-8 flex flex-col gap-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="aspect-[4/5] md:aspect-[3/4] w-full bg-white/5 overflow-hidden"
          >
            <img 
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2000&auto=format&fit=crop" 
              alt="Air Max Pulse Main"
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
          
          <div className="grid grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="aspect-square bg-white/5 overflow-hidden"
            >
              <img 
                src="https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=1000&auto=format&fit=crop" 
                alt="Air Max Pulse Detail 1"
                className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-500"
              />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="aspect-square bg-white/5 overflow-hidden"
            >
              <img 
                src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1000&auto=format&fit=crop" 
                alt="Air Max Pulse Detail 2"
                className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-500"
              />
            </motion.div>
          </div>
        </div>

      </div>

      {/* Fixed Bottom Bar for Add to Cart */}
      <motion.div 
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="fixed bottom-6 left-6 right-6 md:left-auto md:right-8 md:w-[400px] z-40"
      >
        <div className="bg-foreground text-background rounded-full p-2 flex items-center justify-between shadow-2xl">
          <div className="flex items-center gap-4 pl-4">
            <button 
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-background/10 transition-colors"
            >
              -
            </button>
            <span className="font-mono text-sm w-4 text-center">{quantity}</span>
            <button 
              onClick={() => setQuantity(quantity + 1)}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-background/10 transition-colors"
            >
              +
            </button>
          </div>
          
          <div className="font-mono text-sm px-4">
            ${150 * quantity}
          </div>
          
          <button className="bg-background text-foreground px-8 py-3 rounded-full font-mono text-xs uppercase tracking-widest hover:scale-95 transition-transform">
            Add to Cart
          </button>
        </div>
      </motion.div>
    </section>
  );
}
