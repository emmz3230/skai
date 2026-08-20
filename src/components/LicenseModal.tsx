import React, { useEffect, useRef, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2Icon, XCircleIcon, Lock, XIcon } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { licenses } from '../data/licenses';
import { formatPrice } from '../utils/currency';

/**
 * License tier comparison data for the modal
 * Determines which features each tier includes with premium visual treatment
 */
interface LicenseTierComparison {
  tier: string;
  name: string;
  price: number;
  blurb: string;
  isPopular?: boolean;
  isPremium?: boolean;
  features: {
    label: string;
    included: boolean;
  }[];
}

/**
 * LicenseModal Component
 *
 * Displays three pricing tiers in a responsive, premium three-card grid layout.
 * Features:
 * - Spring physics scale-up and fade-in animation
 * - Three distinct visual treatments (basic, most-popular, premium)
 * - Detailed rights checklist with Check/X icons from lucide-react
 * - Responsive grid: 3 cols (desktop) → 1 col (mobile)
 * - Hover scale transitions on buttons
 * - Full accessibility with ARIA labels and keyboard support
 * - Uses exact design tokens: ink, paper, haze, line, signal
 */
export function LicenseModal() {
  const { licenseBeat, closeLicenseModal, addToCart, hasLicense } = useCart();
  const closeRef = useRef<HTMLButtonElement | null>(null);

  const isOpen = licenseBeat !== null;

  /**
   * Handle Escape key and focus management
   */
  useEffect(() => {
    if (!isOpen) return;
    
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
  }, [isOpen, closeLicenseModal]);

  /**
   * Prepare license tier data with comprehensive comparison features
   * Maps all possible rights to each tier for clear visual comparison
   */
  const tierComparisons = useMemo<LicenseTierComparison[]>(() => [
    {
      tier: 'MP3',
      name: 'Basic MP3 Lease',
      price: 29.99,
      blurb: 'Perfect for demos, mixtapes and streaming releases.',
      isPopular: false,
      isPremium: false,
      features: [
        { label: 'MP3 320 kbps file', included: true },
        { label: 'WAV 24-bit file', included: false },
        { label: 'Trackout stems', included: false },
        { label: '100,000 audio streams', included: true },
        { label: '500,000+ audio streams', included: false },
        { label: 'Unlimited streams', included: false },
        { label: '1 music video', included: true },
        { label: 'Multiple music videos', included: false },
        { label: 'Non-profit performances', included: true },
        { label: 'Radio play (2 stations)', included: false },
        { label: 'Broadcast rights', included: false },
        { label: 'Paid performances', included: false },
      ],
    },
    {
      tier: 'WAV',
      name: 'Premium WAV Lease',
      price: 49.99,
      blurb: 'Mix-ready files with expanded commercial rights.',
      isPopular: true,
      isPremium: false,
      features: [
        { label: 'MP3 320 kbps file', included: true },
        { label: 'WAV 24-bit file', included: true },
        { label: 'Trackout stems', included: false },
        { label: '100,000 audio streams', included: true },
        { label: '500,000+ audio streams', included: true },
        { label: 'Unlimited streams', included: false },
        { label: '1 music video', included: true },
        { label: 'Multiple music videos', included: true },
        { label: 'Non-profit performances', included: true },
        { label: 'Radio play (2 stations)', included: true },
        { label: 'Broadcast rights', included: false },
        { label: 'Paid performances', included: false },
      ],
    },
    {
      tier: 'UNLIMITED',
      name: 'Unlimited Lease',
      price: 149.99,
      blurb: 'Full trackout with broadcast rights and unlimited usage.',
      isPopular: false,
      isPremium: true,
      features: [
        { label: 'MP3 320 kbps file', included: true },
        { label: 'WAV 24-bit file', included: true },
        { label: 'Trackout stems', included: true },
        { label: '100,000 audio streams', included: true },
        { label: '500,000+ audio streams', included: true },
        { label: 'Unlimited streams', included: true },
        { label: '1 music video', included: true },
        { label: 'Multiple music videos', included: true },
        { label: 'Non-profit performances', included: true },
        { label: 'Radio play (2 stations)', included: true },
        { label: 'Broadcast rights', included: true },
        { label: 'Paid performances', included: true },
      ],
    },
  ], []);

  /**
   * Handle license selection and add to cart
   */
  const handleSelectLicense = (tier: 'MP3' | 'WAV' | 'UNLIMITED') => {
    if (!licenseBeat) return;

    const license = licenses.find((l) => l.tier === tier);
    if (license) {
      addToCart(licenseBeat, license);
    }
  };

  /**
   * Check if a license is already in cart
   */
  const isAlreadyAdded = (tier: 'MP3' | 'WAV' | 'UNLIMITED') => {
    if (!licenseBeat) return false;
    return hasLicense(licenseBeat.id, tier);
  };

  return (
    <AnimatePresence>
      {isOpen && licenseBeat && (
        <>
          {/* Backdrop with blur */}
          <motion.div
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLicenseModal}
            aria-hidden="true"
          />

          {/* Modal Container with spring physics */}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {/* Modal Content */}
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl bg-paper rounded-lg shadow-2xl overflow-hidden"
            >
              {/* Header with beat info */}
              <div className="relative border-b border-line bg-gradient-to-r from-haze to-paper px-6 py-8 sm:px-8">
                <button
                  ref={closeRef}
                  type="button"
                  onClick={closeLicenseModal}
                  aria-label="Close license modal"
                  className="absolute top-4 right-4 sm:top-6 sm:right-6 flex h-8 w-8 items-center justify-center rounded-full hover:bg-line transition-colors"
                >
                  <XIcon className="h-5 w-5 text-ink" strokeWidth={2} />
                </button>

                <div className="pr-8">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-neutral-500 uppercase">
                    Select a licence
                  </p>
                  <h2
                    id="modal-title"
                    className="mt-2 font-dot text-2xl sm:text-3xl tracking-[0.12em] text-ink"
                  >
                    {licenseBeat.title}
                  </h2>
                  <p className="mt-1 font-mono text-[11px] sm:text-[12px] tracking-[0.15em] text-neutral-500">
                    {licenseBeat.producer} • {licenseBeat.bpm} BPM • {licenseBeat.key}
                  </p>
                </div>
              </div>

              {/* Three-Card Grid Layout */}
              <div className="p-6 sm:p-8 bg-paper">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                  {tierComparisons.map((tier, index) => (
                    <motion.div
                      key={tier.tier}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        type: 'spring',
                        stiffness: 300,
                        damping: 30,
                        delay: index * 0.1,
                      }}
                      className={`relative rounded-lg overflow-hidden transition-all duration-300 ${
                        tier.isPremium
                          ? 'bg-ink text-paper border-2 border-ink'
                          : tier.isPopular
                          ? 'bg-paper border-2 border-signal ring-2 ring-signal/10 ring-offset-2'
                          : 'bg-paper border-2 border-line'
                      }`}
                    >
                      {/* Popular Badge */}
                      {tier.isPopular && (
                        <motion.div
                          className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring', delay: index * 0.1 + 0.2 }}
                        >
                          <span className="inline-block bg-signal text-paper px-3 py-1 rounded-full font-mono text-[9px] tracking-[0.15em] font-bold">
                            MOST POPULAR
                          </span>
                        </motion.div>
                      )}

                      {/* Card Content */}
                      <div className="flex flex-col h-full p-6 sm:p-8">
                        {/* Tier Info */}
                        <div className="mb-6">
                          <h3 className="font-dot text-lg sm:text-xl tracking-[0.1em]">
                            {tier.name}
                          </h3>
                          <p className={`mt-2 font-mono text-[10px] sm:text-[11px] leading-relaxed tracking-[0.1em] ${
                            tier.isPremium ? 'text-neutral-300' : 'text-neutral-500'
                          }`}>
                            {tier.blurb}
                          </p>
                        </div>

                        {/* Price */}
                        <div className="mb-6 pb-6 border-b border-current border-opacity-20">
                          <div className="flex items-baseline gap-2">
                            <span className={`font-dot text-4xl sm:text-5xl tracking-[0.08em] ${
                              tier.isPremium ? 'text-paper' : 'text-ink'
                            }`}>
                              ${tier.price.toFixed(2)}
                            </span>
                            <span className={`font-mono text-[10px] tracking-[0.15em] ${
                              tier.isPremium ? 'text-neutral-400' : 'text-neutral-500'
                            }`}>
                              ONE-TIME
                            </span>
                          </div>
                        </div>

                        {/* Features List with Check/X Icons */}
                        <div className="flex-1 mb-6 space-y-3">
                          {tier.features.map((feature) => (
                            <div key={feature.label} className="flex items-start gap-3">
                              <div className="flex-shrink-0 mt-0.5">
                                {feature.included ? (
                                  <CheckCircle2Icon
                                    className={`h-4 w-4 ${
                                      tier.isPremium ? 'text-signal' : 'text-signal'
                                    }`}
                                    strokeWidth={2.5}
                                  />
                                ) : (
                                  <XCircleIcon
                                    className={`h-4 w-4 ${
                                      tier.isPremium ? 'text-neutral-500' : 'text-neutral-400'
                                    }`}
                                    strokeWidth={2.5}
                                  />
                                )}
                              </div>
                              <span
                                className={`flex-1 font-mono text-[10px] sm:text-[11px] leading-relaxed tracking-[0.08em] ${
                                  feature.included
                                    ? tier.isPremium
                                      ? 'text-paper'
                                      : 'text-ink'
                                    : tier.isPremium
                                    ? 'text-neutral-400 line-through'
                                    : 'text-neutral-400 line-through'
                                }`}
                              >
                                {feature.label}
                              </span>
                            </div>
                          ))}
                        </div>

                        {/* CTA Button with hover scale effect */}
                        <motion.button
                          type="button"
                          onClick={() => handleSelectLicense(tier.tier as 'MP3' | 'WAV' | 'UNLIMITED')}
                          disabled={isAlreadyAdded(tier.tier as 'MP3' | 'WAV' | 'UNLIMITED')}
                          whileHover={
                            !isAlreadyAdded(tier.tier as 'MP3' | 'WAV' | 'UNLIMITED')
                              ? { scale: 1.02 }
                              : {}
                          }
                          whileTap={
                            !isAlreadyAdded(tier.tier as 'MP3' | 'WAV' | 'UNLIMITED')
                              ? { scale: 0.98 }
                              : {}
                          }
                          className={`w-full py-3 sm:py-4 font-mono text-[10px] sm:text-[11px] tracking-[0.2em] font-bold rounded-md transition-all ${
                            isAlreadyAdded(tier.tier as 'MP3' | 'WAV' | 'UNLIMITED')
                              ? tier.isPremium
                                ? 'bg-signal/20 text-paper cursor-default'
                                : 'bg-signal/20 text-ink cursor-default'
                              : tier.isPopular || tier.isPremium
                              ? 'bg-signal text-paper hover:bg-signal/90 active:bg-signal'
                              : 'bg-ink text-paper hover:bg-ink/90 active:bg-ink'
                          }`}
                        >
                          {isAlreadyAdded(tier.tier as 'MP3' | 'WAV' | 'UNLIMITED') ? (
                            <span className="flex items-center justify-center gap-2">
                              <Lock className="h-3.5 w-3.5" strokeWidth={2} />
                              ADDED TO CART
                            </span>
                          ) : (
                            `ADD TO CART — ${formatPrice(tier.price)}`
                          )}
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Footer Info */}
                <motion.div
                  className="mt-8 pt-6 border-t border-line"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <p className="text-center font-mono text-[9px] sm:text-[10px] tracking-[0.15em] text-neutral-500">
                    🔒 SECURE PURCHASE • INSTANT DELIVERY • 100% TRANSPARENT RIGHTS
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}