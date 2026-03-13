import { motion } from "motion/react";

export function Hero() {
  const text1 = "STEP INTO".split(" ");
  const text2 = "GREATNESS.".split(" ");

  return (
    <section className="relative h-screen w-full flex flex-col justify-end p-6 md:p-8 pb-12 md:pb-24 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <motion.img 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.6 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          src="https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=2000&auto=format&fit=crop" 
          alt="Hero Shoe" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto">
        <h1 className="font-display text-[15vw] md:text-[12vw] leading-[0.85] tracking-tighter uppercase m-0 flex flex-col">
          <div className="flex gap-[2vw] overflow-hidden">
            {text1.map((word, i) => (
              <motion.span
                key={i}
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="inline-block"
              >
                {word}
              </motion.span>
            ))}
          </div>
          <div className="flex gap-[2vw] overflow-hidden">
            {text2.map((word, i) => (
              <motion.span
                key={i}
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="inline-block text-primary"
              >
                {word}
              </motion.span>
            ))}
          </div>
        </h1>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-8 md:mt-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6"
        >
          <p className="font-mono text-xs md:text-sm uppercase tracking-widest max-w-xs opacity-70">
            Elevate your game with our premium collection of performance footwear.
          </p>
          
          <button className="group flex items-center gap-4 border border-foreground/20 rounded-full px-8 py-4 hover:bg-foreground hover:text-background transition-colors duration-300">
            <span className="font-mono text-xs font-medium uppercase tracking-widest">Shop Collection</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
