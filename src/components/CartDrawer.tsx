import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  CreditCardIcon,
  LoaderIcon,
  LockIcon,
  MailIcon,
  ShieldCheckIcon,
  ShoppingBagIcon,
  Trash2Icon,
  XIcon,
} from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { beats } from '../data/beats';
import { licenseByTier } from '../data/licenses';
import { formatPrice } from '../utils/currency';

export function CartDrawer() {
  const {
    items,
    total,
    count,
    removeFromCart,
    isDrawerOpen,
    closeDrawer,
    completeCheckout,
  } = useCart();

  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal'>('card');

  const emailRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const lines = items.flatMap((item) => {
    const beat = beats.find((entry) => entry.id === item.beatId);
    return beat ? [{ item, beat, license: licenseByTier(item.tier) }] : [];
  });

  /* Lock body scroll and trap focus */
  useEffect(() => {
    if (!isDrawerOpen) return;
    document.body.style.overflow = 'hidden';
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeDrawer();
    };
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isDrawerOpen, closeDrawer]);

  const validateEmail = (value: string): boolean => {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!value.trim()) {
      setEmailError('EMAIL ADDRESS IS REQUIRED');
      return false;
    }
    if (!pattern.test(value.trim())) {
      setEmailError('PLEASE ENTER A VALID EMAIL');
      return false;
    }
    setEmailError('');
    return true;
  };

  const formatCardNumber = (value: string): string => {
    const digits = value.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(.{4})/g, '$1 ').trim();
  };

  const formatExpiry = (value: string): string => {
    const digits = value.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!validateEmail(email)) {
      emailRef.current?.focus();
      return;
    }
    if (items.length === 0) return;

    setIsProcessing(true);
    try {
      await completeCheckout(email.trim());
      /* Reset form after successful checkout */
      setEmail('');
      setCardNumber('');
      setCardExpiry('');
      setCardCvc('');
      setEmailError('');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          {/* Backdrop Overlay with smooth fade and blur */}
          <motion.div
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={closeDrawer}
            aria-hidden="true"
          />

          {/* Drawer Panel with spring physics slide-in */}
          <motion.aside
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ 
              type: 'spring', 
              stiffness: 300, 
              damping: 32, 
              mass: 0.8 
            }}
            className="fixed bottom-0 right-0 top-0 z-50 flex w-full max-w-[480px] flex-col border-l border-ink bg-paper"
          >
            {/* Header */}
            <header className="flex shrink-0 items-center justify-between border-b border-ink bg-ink px-5 py-4 text-paper">
              <div>
                <h2 className="font-dot text-xl tracking-[0.12em]">YOUR CART</h2>
                <p className="mt-1 font-mono text-[10px] tracking-[0.2em] text-neutral-400">
                  {count === 0
                    ? 'EMPTY'
                    : `${String(count).padStart(2, '0')} ${count === 1 ? 'LICENCE' : 'LICENCES'}`}
                </p>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close cart"
                className="flex h-9 w-9 items-center justify-center border border-white/20 transition-colors hover:border-white hover:bg-paper hover:text-ink"
              >
                <XIcon className="h-4 w-4" />
              </button>
            </header>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto">
              {/* Cart items */}
              {lines.length === 0 ? (
                <motion.div
                  className="flex flex-col items-center justify-center px-6 py-20"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                >
                  {/* Floating Shopping Bag Icon */}
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ 
                      duration: 3, 
                      repeat: Infinity, 
                      ease: 'easeInOut' 
                    }}
                    className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-haze"
                  >
                    <ShoppingBagIcon 
                      className="h-7 w-7 text-ink" 
                      strokeWidth={1.5} 
                    />
                  </motion.div>

                  <p className="font-dot text-xl tracking-[0.1em] text-ink">EMPTY CART</p>
                  <p className="mt-3 text-center font-mono text-[10px] leading-relaxed tracking-[0.15em] text-neutral-400">
                    YOUR CART IS WAITING FOR BEATS. BROWSE OUR COLLECTION AND ADD SOME LICENCES TO GET STARTED.
                  </p>
                  <Link
                    to="/beats"
                    onClick={closeDrawer}
                    className="mt-6 border border-ink bg-paper px-5 py-3 font-mono text-[10px] tracking-[0.2em] text-ink transition-all hover:bg-ink hover:text-paper focus:outline-none focus:ring-2 focus:ring-signal focus:ring-offset-2"
                  >
                    BROWSE BEATS
                  </Link>
                </motion.div>
              ) : (
                <>
                  <ul className="border-b border-line">
                    <AnimatePresence mode="popLayout">
                      {lines.map(({ item, beat, license }, index) => (
                        <motion.li
                          key={`${item.beatId}-${item.tier}`}
                          layout
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          transition={{ 
                            type: 'spring',
                            stiffness: 300,
                            damping: 30,
                            delay: index * 0.05
                          }}
                          className="flex items-center gap-3 border-b border-line px-5 py-4 last:border-b-0"
                        >
                          <img
                            src={beat.cover}
                            alt=""
                            className="h-12 w-12 shrink-0 object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-mono text-[11px] tracking-[0.12em]">
                              {beat.title}
                            </p>
                            <p className="mt-0.5 font-mono text-[9px] tracking-[0.15em] text-neutral-400">
                              {license.name} · {beat.bpm} BPM | {beat.key}
                            </p>
                          </div>
                          <span className="shrink-0 font-mono text-[11px] tracking-[0.08em]">
                            {formatPrice(item.price)}
                          </span>
                          <motion.button
                            type="button"
                            onClick={() => removeFromCart(item.beatId, item.tier)}
                            aria-label={`Remove ${beat.title} ${license.name}`}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex h-8 w-8 shrink-0 items-center justify-center border border-line transition-colors hover:border-signal hover:text-signal"
                          >
                            <Trash2Icon className="h-3.5 w-3.5" strokeWidth={1.5} />
                          </motion.button>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>

                  {/* Totals */}
                  <div className="border-b border-line px-5 py-4">
                    <dl className="space-y-2 font-mono text-[11px] tracking-[0.12em]">
                      <div className="flex justify-between">
                        <dt className="text-neutral-500">LICENCES</dt>
                        <dd>{String(lines.length).padStart(2, '0')}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-neutral-500">SUBTOTAL</dt>
                        <dd>{formatPrice(total)}</dd>
                      </div>
                      <div className="flex justify-between border-t border-line pt-2 text-[13px]">
                        <dt>TOTAL</dt>
                        <dd className="text-signal">{formatPrice(total)}</dd>
                      </div>
                    </dl>
                  </div>

                  {/* Guest Checkout Form */}
                  <form onSubmit={handleSubmit} className="px-5 py-6">
                    <div className="flex items-center gap-2">
                      <LockIcon className="h-3.5 w-3.5 text-signal" strokeWidth={2} />
                      <h3 className="font-dot text-lg tracking-[0.1em]">GUEST CHECKOUT</h3>
                    </div>
                    <p className="mt-2 font-mono text-[9px] leading-relaxed tracking-[0.12em] text-neutral-400">
                      NO ACCOUNT NEEDED. ENTER YOUR EMAIL AND PAY SECURELY.
                    </p>

                    {/* Email field */}
                    <div className="mt-5">
                      <label
                        htmlFor="checkout-email"
                        className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em]"
                      >
                        <MailIcon className="h-3.5 w-3.5" strokeWidth={1.5} />
                        EMAIL ADDRESS
                        <span className="text-signal">*</span>
                      </label>
                      <motion.input
                        ref={emailRef}
                        id="checkout-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (emailError) validateEmail(e.target.value);
                        }}
                        onBlur={() => {
                          if (email) validateEmail(email);
                        }}
                        placeholder="you@example.com"
                        aria-describedby="email-help"
                        aria-invalid={emailError ? 'true' : undefined}
                        animate={{
                          borderColor: emailError ? 'rgb(215, 25, 33)' : 'rgb(220, 220, 220)',
                        }}
                        whileFocus={{ 
                          borderColor: 'rgb(0, 0, 0)',
                          boxShadow: '0 0 0 2px rgb(242, 242, 242), 0 0 0 4px rgb(0, 0, 0)'
                        }}
                        transition={{ duration: 0.2 }}
                        className={`mt-2 w-full border px-3 py-3 font-mono text-[12px] tracking-[0.08em] outline-none transition-colors placeholder:text-neutral-300 ${
                          emailError ? 'border-signal' : 'border-line'
                        }`}
                      />
                      {emailError && (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.2 }}
                          className="mt-1.5 font-mono text-[9px] tracking-[0.15em] text-signal"
                        >
                          {emailError}
                        </motion.p>
                      )}
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        id="email-help"
                        className="mt-2 font-mono text-[9px] leading-relaxed tracking-[0.1em] text-neutral-400"
                      >
                        🔒 SECURE DELIVERY TO YOUR EMAIL.
                      </motion.p>
                    </div>

                    {/* Payment method tabs */}
                    <div className="mt-6 flex border border-line">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('card')}
                        className={`flex flex-1 items-center justify-center gap-2 py-3 font-mono text-[10px] tracking-[0.15em] transition-colors ${
                          paymentMethod === 'card'
                            ? 'bg-ink text-paper'
                            : 'text-neutral-500 hover:text-ink'
                        }`}
                      >
                        <CreditCardIcon className="h-3.5 w-3.5" strokeWidth={1.5} />
                        CARD
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('paypal')}
                        className={`flex flex-1 items-center justify-center gap-2 border-l border-line py-3 font-mono text-[10px] tracking-[0.15em] transition-colors ${
                          paymentMethod === 'paypal'
                            ? 'bg-ink text-paper'
                            : 'text-neutral-500 hover:text-ink'
                        }`}
                      >
                        PAYPAL
                      </button>
                    </div>

                    {paymentMethod === 'card' ? (
                      <div className="mt-4 space-y-3">
                        <div>
                          <label
                            htmlFor="checkout-card"
                            className="font-mono text-[10px] tracking-[0.2em] text-neutral-500"
                          >
                            CARD NUMBER
                          </label>
                          <input
                            id="checkout-card"
                            type="text"
                            inputMode="numeric"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                            placeholder="4242 4242 4242 4242"
                            className="mt-1.5 w-full border border-line px-3 py-3 font-mono text-[12px] tracking-[0.15em] outline-none transition-colors placeholder:text-neutral-300 focus:border-ink"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label
                              htmlFor="checkout-expiry"
                              className="font-mono text-[10px] tracking-[0.2em] text-neutral-500"
                            >
                              EXPIRY
                            </label>
                            <input
                              id="checkout-expiry"
                              type="text"
                              inputMode="numeric"
                              value={cardExpiry}
                              onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                              placeholder="MM/YY"
                              className="mt-1.5 w-full border border-line px-3 py-3 font-mono text-[12px] tracking-[0.15em] outline-none transition-colors placeholder:text-neutral-300 focus:border-ink"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="checkout-cvc"
                              className="font-mono text-[10px] tracking-[0.2em] text-neutral-500"
                            >
                              CVC
                            </label>
                            <input
                              id="checkout-cvc"
                              type="text"
                              inputMode="numeric"
                              value={cardCvc}
                              onChange={(e) =>
                                setCardCvc(e.target.value.replace(/\D/g, '').slice(0, 4))
                              }
                              placeholder="123"
                              className="mt-1.5 w-full border border-line px-3 py-3 font-mono text-[12px] tracking-[0.15em] outline-none transition-colors placeholder:text-neutral-300 focus:border-ink"
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="mt-4 border border-line p-6 text-center">
                        <div className="mx-auto flex h-12 w-12 items-center justify-center border border-line">
                          <span className="font-mono text-[10px] font-bold tracking-[0.1em] text-[#003087]">
                            PP
                          </span>
                        </div>
                        <p className="mt-3 font-mono text-[10px] leading-relaxed tracking-[0.12em] text-neutral-400">
                          YOU WILL BE REDIRECTED TO PAYPAL TO COMPLETE PAYMENT SECURELY.
                        </p>
                      </div>
                    )}

                    {/* Submit button */}
                    <button
                      type="submit"
                      disabled={isProcessing || items.length === 0}
                      className={`mt-6 flex w-full items-center justify-center gap-2 py-4 font-mono text-[11px] tracking-[0.2em] transition-colors ${
                        isProcessing || items.length === 0
                          ? 'cursor-not-allowed bg-neutral-200 text-neutral-400'
                          : 'bg-ink text-paper hover:bg-signal'
                      }`}
                    >
                      {isProcessing ? (
                        <>
                          <LoaderIcon className="h-4 w-4 animate-spin" strokeWidth={2} />
                          PROCESSING…
                        </>
                      ) : (
                        <>
                          <LockIcon className="h-3.5 w-3.5" strokeWidth={2} />
                          COMPLETE PURCHASE · {formatPrice(total)}
                        </>
                      )}
                    </button>

                    {/* Security badges */}
                    <div className="mt-4 flex items-center justify-center gap-4 font-mono text-[8px] tracking-[0.2em] text-neutral-400">
                      <span className="flex items-center gap-1">
                        <ShieldCheckIcon className="h-3 w-3" strokeWidth={1.5} />
                        SSL ENCRYPTED
                      </span>
                      <span className="h-2.5 w-px bg-line" aria-hidden="true" />
                      <span className="flex items-center gap-1">
                        <LockIcon className="h-3 w-3" strokeWidth={1.5} />
                        SECURE CHECKOUT
                      </span>
                    </div>
                  </form>
                </>
              )}
            </div>

            {/* Footer link */}
            {lines.length > 0 && (
              <div className="shrink-0 border-t border-line px-5 py-3">
                <Link
                  to="/cart"
                  onClick={closeDrawer}
                  className="block text-center font-mono text-[10px] tracking-[0.2em] text-neutral-500 transition-colors hover:text-ink"
                >
                  VIEW FULL CART PAGE →
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
