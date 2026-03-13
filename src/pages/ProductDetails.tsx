import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { products } from "../data/products";
import { useState } from "react";
import { useCart } from "../context/CartContext";

export function ProductDetails() {
  const { id } = useParams();
  const product = products.find(p => p.id === id) || products[0];
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  return (
    <main className="pt-32 pb-24 min-h-screen bg-background text-foreground">
      <div className="px-6 md:px-8 max-w-7xl mx-auto">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16 items-end">
          <div className="lg:col-span-7">
            <motion.h1 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-5xl md:text-7xl lg:text-[100px] uppercase tracking-tighter leading-[0.85]"
            >
              {product.name}
            </motion.h1>
          </div>
          
          <div className="lg:col-span-5 flex flex-col justify-end">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center justify-between border border-foreground/20 rounded-full p-2 mb-4"
            >
              <div className="flex items-center gap-6 px-4">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="text-xl hover:opacity-50 transition-opacity"
                >
                  -
                </button>
                <span className="font-mono text-sm">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="text-xl hover:opacity-50 transition-opacity"
                >
                  +
                </button>
              </div>
              <div className="font-mono text-sm px-4">{product.price}</div>
              <button 
                onClick={() => addToCart(product, quantity)}
                className="bg-foreground text-background px-8 py-4 rounded-full font-mono text-xs uppercase tracking-widest hover:opacity-80 transition-opacity"
              >
                Add To Cart
              </button>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#222] text-white rounded-full overflow-hidden py-3 flex items-center"
            >
              <motion.div 
                animate={{ x: ["0%", "-50%"] }}
                transition={{ duration: 10, ease: "linear", repeat: Infinity }}
                className="flex whitespace-nowrap"
              >
                {[...Array(6)].map((_, i) => (
                  <span key={i} className="font-mono text-[10px] uppercase tracking-widest mx-4 flex items-center gap-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-white inline-block" />
                    BUY 1, GIVE 1.
                  </span>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Main Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="aspect-[4/3] md:aspect-[16/9] w-full overflow-hidden bg-white/5 mb-24"
        >
          <img 
            src={product.images[0] || product.image} 
            alt={product.name}
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mb-32 border-t border-foreground/10 pt-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h4 className="font-mono text-[10px] uppercase tracking-widest opacity-50 mb-6">Info</h4>
            <p className="font-sans text-sm md:text-base leading-relaxed">
              {product.info}
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="font-mono text-[10px] uppercase tracking-widest opacity-50 mb-6">Impact</h4>
            <p className="font-sans text-sm md:text-base leading-relaxed">
              {product.impact}
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="font-mono text-[10px] uppercase tracking-widest opacity-50 mb-6">Nitty Gritties</h4>
            <p className="font-sans text-sm md:text-base leading-relaxed">
              {product.details}
            </p>
          </motion.div>
        </div>

        {/* You Might Also Like */}
        <div className="border-t border-foreground/10 pt-16">
          <h3 className="font-display text-4xl md:text-5xl uppercase tracking-tighter mb-12 text-center md:text-left">
            You Might Also Like
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.filter(p => p.id !== product.id).slice(0, 3).map((p, i) => (
              <motion.div 
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <Link to={`/product/${p.id}`} className="block">
                  <div className="relative aspect-[3/4] overflow-hidden bg-white/5 mb-6">
                    <img 
                      src={p.image} 
                      alt={p.name}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </div>
                  <div className="flex flex-col items-center text-center gap-2">
                    <h4 className="font-mono text-xs uppercase tracking-widest">{p.name}</h4>
                    <span className="font-mono text-[10px] opacity-50">{p.price}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}
