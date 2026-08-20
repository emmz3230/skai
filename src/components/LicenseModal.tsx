import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckIcon, XIcon } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { licenses } from '../data/licenses';
import { formatPrice } from '../utils/currency';

export function LicenseModal() {
  const { licenseBeat, closeLicenseModal, addToCart, hasLicense, openDrawer } = useCart();
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!licenseBeat) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLicenseModal();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [licenseBeat, closeLicenseModal]);

  return (
    <AnimatePresence>
      {licenseBeat &&
      <motion.div
        className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 md:items-center md:p-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
        onClick={closeLicenseModal}>
        
          <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="licence-modal-title"
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
          onClick={(event) => event.stopPropagation()}
          className="max-h-[92vh] w-full max-w-5xl overflow-y-auto border border-black bg-white">
          
            <header className="flex items-center gap-4 border-b border-line bg-black p-4 text-white md:p-6">
              <img src={licenseBeat.cover} alt="" className="h-14 w-14 shrink-0 object-cover" />
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[10px] tracking-[0.2em] text-neutral-400">
                  SELECT A LICENCE · {licenseBeat.serial}
                </p>
                <h2 id="licence-modal-title" className="mt-1 truncate font-dot text-2xl tracking-[0.08em]">
                  {licenseBeat.title}
                </h2>
                <p className="mt-1 font-mono text-[10px] tracking-[0.15em] text-neutral-400">
                  {licenseBeat.producer} · {licenseBeat.bpm} BPM | {licenseBeat.key}
                </p>
              </div>
              <button
              ref={closeRef}
              type="button"
              onClick={closeLicenseModal}
              aria-label="Close licence selection"
              className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/30 hover:border-white hover:bg-white hover:text-black">
              
                <XIcon className="h-4 w-4" />
              </button>
            </header>

            <div className="grid md:grid-cols-3">
              {licenses.map((license) => {
              const owned = hasLicense(licenseBeat.id, license.tier);
              const featured = license.tier === 'WAV';
              return (
                <section
                  key={license.tier}
                  aria-label={license.name}
                  className={`flex flex-col border-b border-line p-6 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0 ${
                  featured ? 'bg-haze' : 'bg-white'}`
                  }>
                  
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-dot text-xl tracking-[0.1em]">{license.name}</h3>
                      {featured &&
                    <span className="bg-signal px-2 py-1 font-mono text-[9px] tracking-[0.18em] text-white">
                          POPULAR
                        </span>
                    }
                    </div>
                    <p className="mt-3 font-mono text-2xl tracking-[0.05em]">{formatPrice(license.price)}</p>
                    <p className="mt-3 font-sans text-sm leading-relaxed text-neutral-600">{license.blurb}</p>

                    <ul className="mt-6 flex-1 space-y-2.5">
                      {license.features.map((feature) =>
                    <li key={feature} className="flex items-start gap-2">
                          <CheckIcon className="mt-[2px] h-3.5 w-3.5 shrink-0 text-signal" strokeWidth={2.5} />
                          <span className="font-mono text-[10px] leading-relaxed tracking-[0.12em] text-neutral-600">
                            {feature}
                          </span>
                        </li>
                    )}
                    </ul>

                    <button
                    type="button"
                    disabled={owned}
                    onClick={() => {
                      addToCart(licenseBeat, license);
                      closeLicenseModal();
                      openDrawer();
                    }}
                    className={`mt-8 w-full border px-4 py-3.5 font-mono text-[10px] tracking-[0.2em] transition-colors ${
                    owned ?
                    'cursor-default border-line text-neutral-400' :
                    featured ?
                    'border-black bg-black text-white hover:bg-signal' :
                    'border-black hover:bg-black hover:text-white'}`
                    }>
                    
                      {owned ? 'IN CART' : 'SELECT LICENCE'}
                    </button>
                  </section>);

            })}
            </div>

            <p className="border-t border-line px-6 py-4 font-mono text-[10px] leading-relaxed tracking-[0.12em] text-neutral-400">
              ALL LICENCES DELIVER UNTAGGED FILES AND A SIGNED PDF INSTANTLY. UPGRADE ANY TIME AND PAY
              ONLY THE DIFFERENCE.
            </p>
          </motion.div>
        </motion.div>
      }
    </AnimatePresence>);

}