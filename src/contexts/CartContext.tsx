import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { Beat, CartItem, License } from '../types/beat';

interface CartContextValue {
  items: CartItem[];
  count: number;
  total: number;
  addToCart: (beat: Beat, license: License) => void;
  removeFromCart: (beatId: string, tier: License['tier']) => void;
  clearCart: () => void;
  hasLicense: (beatId: string, tier: License['tier']) => boolean;
  /** Beat currently being licensed in the modal, if any. */
  licenseBeat: Beat | null;
  openLicenseModal: (beat: Beat) => void;
  closeLicenseModal: () => void;
  /** Short-lived confirmation message shown after a licence is added. */
  lastAdded: string | null;
  clearLastAdded: () => void;
  /** Side-cart drawer visibility. */
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  /** Success modal visibility after checkout. */
  isSuccessOpen: boolean;
  checkoutEmail: string;
  completeCheckout: (email: string) => Promise<void>;
  closeSuccess: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: {children: React.ReactNode;}) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [licenseBeat, setLicenseBeat] = useState<Beat | null>(null);
  const [lastAdded, setLastAdded] = useState<string | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [checkoutEmail, setCheckoutEmail] = useState('');

  const addToCart = useCallback((beat: Beat, license: License) => {
    setItems((prev) => {
      if (prev.some((item) => item.beatId === beat.id && item.tier === license.tier)) return prev;
      return [...prev, { beatId: beat.id, tier: license.tier, price: license.price }];
    });
    setLastAdded(`${beat.title} — ${license.name}`);
  }, []);

  const removeFromCart = useCallback((beatId: string, tier: License['tier']) => {
    setItems((prev) => prev.filter((item) => !(item.beatId === beatId && item.tier === tier)));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const hasLicense = useCallback(
    (beatId: string, tier: License['tier']) =>
    items.some((item) => item.beatId === beatId && item.tier === tier),
    [items]
  );

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const completeCheckout = useCallback(async (email: string) => {
    // Simulate network latency for the checkout process
    await new Promise((resolve) => setTimeout(resolve, 1800));
    setCheckoutEmail(email);
    setIsDrawerOpen(false);
    setIsSuccessOpen(true);
    setItems([]);
  }, []);

  const closeSuccess = useCallback(() => {
    setIsSuccessOpen(false);
    setCheckoutEmail('');
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      count: items.length,
      total: items.reduce((sum, item) => sum + item.price, 0),
      addToCart,
      removeFromCart,
      clearCart,
      hasLicense,
      licenseBeat,
      openLicenseModal: (beat: Beat) => setLicenseBeat(beat),
      closeLicenseModal: () => setLicenseBeat(null),
      lastAdded,
      clearLastAdded: () => setLastAdded(null),
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      isSuccessOpen,
      checkoutEmail,
      completeCheckout,
      closeSuccess,
    }),
    [
      addToCart,
      clearCart,
      checkoutEmail,
      closeDrawer,
      closeSuccess,
      completeCheckout,
      hasLicense,
      isDrawerOpen,
      isSuccessOpen,
      items,
      lastAdded,
      licenseBeat,
      openDrawer,
      removeFromCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
}