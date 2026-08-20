import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckIcon } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

export function CartToast() {
  const { lastAdded, clearLastAdded } = useCart();

  useEffect(() => {
    if (!lastAdded) return;
    const timeout = window.setTimeout(clearLastAdded, 3000);
    return () => window.clearTimeout(timeout);
  }, [lastAdded, clearLastAdded]);

  return (
    <AnimatePresence>
      {lastAdded &&
      <motion.div
        role="status"
        aria-live="polite"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
        className="fixed bottom-28 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 border border-black bg-black px-4 py-3 text-white">
        
          <span className="flex h-5 w-5 items-center justify-center bg-signal">
            <CheckIcon className="h-3 w-3" strokeWidth={3} />
          </span>
          <span className="font-mono text-[10px] tracking-[0.15em]">ADDED — {lastAdded}</span>
          <Link
          to="/cart"
          onClick={clearLastAdded}
          className="border border-white/40 px-2 py-1 font-mono text-[9px] tracking-[0.15em] hover:bg-white hover:text-black">
          
            VIEW CART
          </Link>
        </motion.div>
      }
    </AnimatePresence>);

}