import { motion, AnimatePresence } from 'motion/react';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export function CartDrawer() {
  const { isCartOpen, setIsCartOpen, items, updateQuantity, removeFromCart, cartTotal } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full md:w-[400px] bg-background border-l border-white/10 z-[101] flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <h2 className="font-display text-2xl uppercase tracking-tighter">Your Cart</h2>
              <button
                onClick={() => setIsCartOpen(false)}
                className="hover:opacity-50 transition-opacity"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
                  <ShoppingBag size={48} className="mb-4" />
                  <p className="font-mono text-xs uppercase tracking-widest">Your cart is empty</p>
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="w-24 aspect-square bg-white/5 overflow-hidden shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start mb-1">
                            <h3 className="font-sans font-medium tracking-tight">{item.name}</h3>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="opacity-50 hover:opacity-100 transition-opacity"
                            >
                              <X size={16} />
                            </button>
                          </div>
                          <p className="font-mono text-[10px] uppercase tracking-widest opacity-50">
                            {item.category}
                          </p>
                        </div>
                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center gap-3 border border-white/20 rounded-full px-3 py-1">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="hover:opacity-50 transition-opacity"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="font-mono text-xs w-4 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="hover:opacity-50 transition-opacity"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          <span className="font-mono text-sm">{item.price}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-white/10 bg-background">
                <div className="flex justify-between items-center mb-6">
                  <span className="font-mono text-xs uppercase tracking-widest opacity-50">Subtotal</span>
                  <span className="font-mono text-lg">${cartTotal.toFixed(2)}</span>
                </div>
                <button className="w-full bg-foreground text-background py-4 rounded-full font-mono text-xs uppercase tracking-widest hover:opacity-90 transition-opacity">
                  Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
