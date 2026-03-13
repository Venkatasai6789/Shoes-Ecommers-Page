import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { products } from "../data/products";

export function ProductGrid() {
  return (
    <section className="py-32 px-6 md:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
        <h2 className="font-display text-6xl md:text-8xl uppercase tracking-tighter leading-[0.85] max-w-2xl">
          CURATED FOR THE BOLD.
        </h2>
        <a href="#" className="font-mono text-xs uppercase tracking-widest hover:opacity-50 transition-opacity pb-2 border-b border-foreground/20 shrink-0">
          View All Drops
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
        {products.map((product, i) => (
          <motion.div 
            key={product.id}
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className={`group cursor-pointer ${
              product.size === 'large' 
                ? 'md:col-span-8' 
                : 'md:col-span-4'
            } ${i % 2 !== 0 ? 'md:mt-24' : ''}`}
          >
            <Link to={`/product/${product.id}`} className="block">
              <div className={`relative overflow-hidden bg-white/5 mb-6 ${product.size === 'large' ? 'aspect-[4/3]' : 'aspect-[3/4]'}`}>
                <motion.img 
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <span className="bg-background text-foreground font-mono text-xs uppercase tracking-widest px-8 py-4 rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                    View Product
                  </span>
                </div>
              </div>
              <div className="flex justify-between items-start border-t border-foreground/10 pt-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest opacity-50 mb-2">
                    {product.category}
                  </p>
                  <h3 className="font-sans text-2xl font-medium tracking-tight">
                    {product.name}
                  </h3>
                </div>
                <span className="font-mono text-sm">{product.price}</span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
