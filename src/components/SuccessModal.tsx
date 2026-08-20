import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2Icon, DownloadIcon, MailIcon, XIcon } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

export function SuccessModal() {
  const { isSuccessOpen, checkoutEmail, closeSuccess } = useCart();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isSuccessOpen) return;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeSuccess();
    };
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isSuccessOpen, closeSuccess]);

  return (
    <AnimatePresence>
      {isSuccessOpen && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={closeSuccess}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="success-modal-title"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md border border-black bg-paper"
          >
            {/* Success header stripe */}
            <div className="bg-ink px-6 py-5 text-paper">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center bg-[#22c55e]">
                    <CheckCircle2Icon className="h-5 w-5 text-white" strokeWidth={2.5} />
                  </span>
                  <div>
                    <h2
                      id="success-modal-title"
                      className="font-dot text-xl tracking-[0.1em]"
                    >
                      ORDER COMPLETE
                    </h2>
                    <p className="mt-0.5 font-mono text-[9px] tracking-[0.2em] text-neutral-400">
                      PAYMENT CONFIRMED
                    </p>
                  </div>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={closeSuccess}
                  aria-label="Close success notification"
                  className="flex h-9 w-9 items-center justify-center border border-white/20 transition-colors hover:border-white hover:bg-paper hover:text-ink"
                >
                  <XIcon className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="px-6 py-6">
              {/* Confirmation message */}
              <div className="border border-[#22c55e]/20 bg-[#22c55e]/5 p-4">
                <div className="flex items-start gap-3">
                  <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#22c55e]" strokeWidth={1.5} />
                  <div>
                    <p className="font-mono text-[11px] leading-relaxed tracking-[0.1em]">
                      SUCCESS! WE'VE SENT YOUR RECEIPT AND SECURE DOWNLOAD LINKS TO{' '}
                      <span className="font-bold text-signal">{checkoutEmail}</span>.
                    </p>
                    <p className="mt-2 font-mono text-[9px] leading-relaxed tracking-[0.12em] text-neutral-500">
                      PLEASE CHECK YOUR SPAM FOLDER IF IT DOESN'T ARRIVE WITHIN 2 MINUTES.
                    </p>
                  </div>
                </div>
              </div>

              {/* What you'll receive */}
              <div className="mt-5">
                <p className="font-mono text-[9px] tracking-[0.2em] text-neutral-400">
                  YOUR DOWNLOAD INCLUDES
                </p>
                <ul className="mt-3 space-y-2.5">
                  <li className="flex items-center gap-2">
                    <DownloadIcon className="h-3.5 w-3.5 shrink-0 text-signal" strokeWidth={1.5} />
                    <span className="font-mono text-[10px] tracking-[0.12em] text-neutral-600">
                      UNTAGGED HIGH-QUALITY AUDIO FILES
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <DownloadIcon className="h-3.5 w-3.5 shrink-0 text-signal" strokeWidth={1.5} />
                    <span className="font-mono text-[10px] tracking-[0.12em] text-neutral-600">
                      SIGNED LICENCE AGREEMENT (PDF)
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <DownloadIcon className="h-3.5 w-3.5 shrink-0 text-signal" strokeWidth={1.5} />
                    <span className="font-mono text-[10px] tracking-[0.12em] text-neutral-600">
                      PAYMENT RECEIPT
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-line px-6 py-4">
              <button
                type="button"
                onClick={closeSuccess}
                className="w-full bg-ink py-3.5 font-mono text-[11px] tracking-[0.2em] text-paper transition-colors hover:bg-signal"
              >
                CONTINUE BROWSING
              </button>
              <p className="mt-3 text-center font-mono text-[8px] tracking-[0.2em] text-neutral-400">
                DOWNLOADS NEVER EXPIRE · 14-DAY SUPPORT
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
