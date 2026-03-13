import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="bg-background pt-24 pb-8 px-6 md:px-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-display text-4xl uppercase tracking-tighter mb-6">Join the club</h3>
            <div className="flex border-b border-foreground/20 pb-2 max-w-md">
              <input 
                type="email" 
                placeholder="ENTER YOUR EMAIL" 
                className="bg-transparent border-none outline-none flex-1 font-mono text-xs uppercase tracking-widest placeholder:text-foreground/30"
              />
              <button className="hover:opacity-50 transition-opacity">
                <ArrowUpRight size={20} />
              </button>
            </div>
          </div>
          
          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-widest opacity-50 mb-6">Shop</h4>
            <ul className="flex flex-col gap-4 font-sans text-sm">
              <li><Link to="/" className="hover:opacity-50 transition-opacity">New Arrivals</Link></li>
              <li><Link to="/" className="hover:opacity-50 transition-opacity">Best Sellers</Link></li>
              <li><Link to="/" className="hover:opacity-50 transition-opacity">Sale</Link></li>
              <li><Link to="/" className="hover:opacity-50 transition-opacity">Collections</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-widest opacity-50 mb-6">Support</h4>
            <ul className="flex flex-col gap-4 font-sans text-sm">
              <li><Link to="/" className="hover:opacity-50 transition-opacity">FAQ</Link></li>
              <li><Link to="/" className="hover:opacity-50 transition-opacity">Shipping</Link></li>
              <li><Link to="/" className="hover:opacity-50 transition-opacity">Returns</Link></li>
              <li><Link to="/" className="hover:opacity-50 transition-opacity">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          <Link to="/" className="font-display text-[15vw] md:text-[12vw] leading-none tracking-tighter uppercase m-0 opacity-10 hover:opacity-20 transition-opacity">
            KICKS.
          </Link>
          <div className="flex gap-6 font-mono text-[10px] uppercase tracking-widest opacity-50 pb-4">
            <span>© 2026 KICKS</span>
            <Link to="/" className="hover:opacity-100 transition-opacity">Privacy</Link>
            <Link to="/" className="hover:opacity-100 transition-opacity">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
