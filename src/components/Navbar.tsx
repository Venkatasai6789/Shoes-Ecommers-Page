import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShoppingCart, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { setIsCartOpen, cartCount } = useCart();

  return (
    <>
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 w-full z-50 p-6 md:p-8 flex justify-between items-start pointer-events-none mix-blend-difference"
      >
        <div className="pointer-events-auto">
          <Link to="/" className="text-2xl font-display uppercase tracking-tighter">
            KICKS.
          </Link>
        </div>

        <div className="hidden md:flex gap-8 pointer-events-auto font-mono text-xs uppercase tracking-widest">
          <Link to="/" className="hover:opacity-50 transition-opacity">Shop</Link>
          <Link to="/" className="hover:opacity-50 transition-opacity">Collections</Link>
          <Link to="/" className="hover:opacity-50 transition-opacity">About</Link>
        </div>

        <div className="flex gap-6 pointer-events-auto items-center">
          <button 
            className="hover:opacity-50 transition-opacity relative"
            onClick={() => setIsCartOpen(true)}
          >
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-white text-black text-[10px] font-mono w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          <button 
            className="hover:opacity-50 transition-opacity"
            onClick={() => setIsOpen(true)}
          >
            <Menu size={20} />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[100] bg-foreground text-background flex flex-col p-6 md:p-8"
          >
            <div className="flex justify-between items-start">
              <Link to="/" onClick={() => setIsOpen(false)} className="text-2xl font-display uppercase tracking-tighter">
                KICKS.
              </Link>
              <button 
                className="hover:opacity-50 transition-opacity"
                onClick={() => setIsOpen(false)}
              >
                <X size={32} />
              </button>
            </div>

            <div className="flex-1 flex flex-col justify-center items-center gap-8">
              {['Shop', 'Collections', 'About', 'Contact'].map((item, i) => (
                <div key={item} className="overflow-hidden">
                  <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "-100%" }}
                    transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      to="/"
                      className="inline-block font-display text-6xl md:text-8xl uppercase tracking-tighter hover:opacity-50 transition-opacity"
                      onClick={() => setIsOpen(false)}
                    >
                      {item}
                    </Link>
                  </motion.div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
