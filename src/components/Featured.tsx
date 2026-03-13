import { motion } from "motion/react";
import { Link } from "react-router-dom";

export function Featured() {
  return (
    <section className="py-32 px-6 md:px-8 max-w-7xl mx-auto border-t border-foreground/10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-5 order-2 md:order-1">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="font-display text-5xl md:text-7xl uppercase tracking-tighter mb-6 leading-[0.9]">
              THE ART OF THE SNEAKER.
            </h3>
            <p className="font-sans text-sm md:text-base opacity-70 mb-8 max-w-md">
              Between beautiful materials, mindful design techniques and the art of presentation, we explore the space between simplicity and luxury. We believe in the power of a great pair of shoes to elevate your everyday.
            </p>
            <Link to="/product/1" className="inline-block font-mono text-xs uppercase tracking-widest hover:opacity-50 transition-opacity pb-2 border-b border-foreground/20">
              Explore the story
            </Link>
          </motion.div>
        </div>
        
        <div className="md:col-span-7 order-1 md:order-2">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-[4/5] md:aspect-square overflow-hidden bg-white/5"
          >
            <img 
              src="https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1200&auto=format&fit=crop" 
              alt="Featured Shoe"
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
