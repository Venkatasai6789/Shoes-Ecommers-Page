import { motion } from "motion/react";

export function Marquee() {
  const text = "NEW ARRIVALS • LIMITED EDITION • EXCLUSIVE DROPS • FREE SHIPPING OVER $150 • ";
  
  return (
    <div className="w-full overflow-hidden py-4 border-y border-foreground/10 bg-background flex items-center">
      <motion.div 
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 20, ease: "linear", repeat: Infinity }}
        className="flex whitespace-nowrap"
      >
        <h2 className="font-mono text-xs uppercase tracking-widest mx-4 opacity-70">
          {text}
        </h2>
        <h2 className="font-mono text-xs uppercase tracking-widest mx-4 opacity-70">
          {text}
        </h2>
        <h2 className="font-mono text-xs uppercase tracking-widest mx-4 opacity-70">
          {text}
        </h2>
        <h2 className="font-mono text-xs uppercase tracking-widest mx-4 opacity-70">
          {text}
        </h2>
      </motion.div>
    </div>
  );
}
