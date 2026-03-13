import { motion } from "motion/react";

export function Quote() {
  const quote = "WE BELIEVE IN SHOES THAT MAKE YOU FLY. EVERY PAIR IS CRAFTED FOR PEAK PERFORMANCE AND UNCOMPROMISING STYLE.";
  const words = quote.split(" ");

  return (
    <section className="py-32 px-6 md:px-8 bg-foreground text-background flex items-center justify-center min-h-[80vh]">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="font-display text-5xl md:text-7xl lg:text-8xl uppercase tracking-tighter leading-[0.85] flex flex-wrap justify-center">
          {words.map((word, i) => (
            <span key={i} className="overflow-hidden inline-block mr-[2vw] mb-[1vw]">
              <motion.span
                initial={{ y: "100%" }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: i * 0.03, ease: [0.16, 1, 0.3, 1] }}
                className="inline-block"
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-16"
        >
          <p className="font-mono text-xs uppercase tracking-widest opacity-60">
            The Kicks Philosophy
          </p>
        </motion.div>
      </div>
    </section>
  );
}
