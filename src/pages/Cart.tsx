import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckIcon, Trash2Icon } from 'lucide-react';
import { beats } from '../data/beats';
import { licenseByTier } from '../data/licenses';
import { useCart } from '../contexts/CartContext';
import { formatPrice } from '../utils/currency';

export function Cart() {
  const { items, total, removeFromCart } = useCart();
  const [placed, setPlaced] = useState(false);

  const lines = items.flatMap((item) => {
    const beat = beats.find((entry) => entry.id === item.beatId);
    return beat ? [{ item, beat, license: licenseByTier(item.tier) }] : [];
  });

  if (placed) {
    return (
      <main className="mx-auto max-w-[1440px] px-4 py-24 md:px-8">
        <div className="mx-auto max-w-lg border border-black p-10 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center bg-signal text-white">
            <CheckIcon className="h-5 w-5" />
          </span>
          <h1 className="mt-6 font-dot text-3xl tracking-[0.1em]">ORDER COMPLETE</h1>
          <p className="mt-3 font-mono text-[11px] leading-relaxed tracking-[0.15em] text-neutral-500">
            UNTAGGED FILES AND LICENCE PDFS SENT TO YOUR EMAIL. DOWNLOADS NEVER EXPIRE.
          </p>
          <Link
            to="/beats"
            className="mt-8 inline-block border border-black px-6 py-3 font-mono text-[10px] tracking-[0.2em] hover:bg-black hover:text-white">
            
            KEEP DIGGING
          </Link>
        </div>
      </main>);

  }

  return (
    <main className="w-full bg-white pb-24">
      <div className="border-b border-line bg-haze">
        <div className="mx-auto max-w-[1440px] px-4 py-12 md:px-8">
          <p className="font-mono text-[11px] tracking-[0.25em] text-neutral-500">CHECKOUT</p>
          <h1 className="mt-4 font-dot text-4xl tracking-[0.1em] md:text-6xl">YOUR CART</h1>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-12 md:px-8 lg:grid-cols-[1.6fr_1fr]">
        <section aria-label="Cart items">
          {lines.length === 0 ?
          <div className="border border-line p-16 text-center">
              <p className="font-dot text-2xl tracking-[0.1em]">CART IS EMPTY</p>
              <p className="mt-3 font-mono text-[11px] tracking-[0.15em] text-neutral-500">
                PICK A LICENCE FROM ANY BEAT TO GET STARTED.
              </p>
              <Link
              to="/beats"
              className="mt-6 inline-block border border-black px-5 py-3 font-mono text-[10px] tracking-[0.2em] hover:bg-black hover:text-white">
              
                BROWSE BEATS
              </Link>
            </div> :

          <ul className="border-t border-line">
              {lines.map(({ item, beat, license }) =>
            <li key={`${item.beatId}-${item.tier}`} className="flex items-center gap-4 border-b border-line py-4">
                  <img src={beat.cover} alt="" className="h-16 w-16 object-cover" />
                  <div className="min-w-0 flex-1">
                    <Link
                  to={`/beats/${beat.id}`}
                  className="block truncate font-mono text-[12px] tracking-[0.12em] hover:text-signal">
                  
                      {beat.title}
                    </Link>
                    <p className="mt-1 font-mono text-[10px] tracking-[0.15em] text-neutral-400">
                      {license.name} · {beat.bpm} BPM | {beat.key}
                    </p>
                  </div>
                  <span className="font-mono text-[12px]">{formatPrice(item.price)}</span>
                  <button
                type="button"
                onClick={() => removeFromCart(item.beatId, item.tier)}
                aria-label={`Remove ${beat.title} ${license.name}`}
                className="flex h-9 w-9 items-center justify-center border border-line hover:border-signal hover:text-signal">
                
                    <Trash2Icon className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </li>
            )}
            </ul>
          }
        </section>

        <aside aria-label="Order summary" className="h-fit border border-black p-6">
          <h2 className="font-dot text-2xl tracking-[0.1em]">SUMMARY</h2>
          <dl className="mt-6 space-y-3 font-mono text-[11px] tracking-[0.15em]">
            <div className="flex justify-between">
              <dt className="text-neutral-500">LICENCES</dt>
              <dd>{String(lines.length).padStart(2, '0')}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-neutral-500">SUBTOTAL</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-neutral-500">VAT</dt>
              <dd>{formatPrice(0)}</dd>
            </div>
            <div className="flex justify-between border-t border-line pt-3 text-[13px]">
              <dt>TOTAL</dt>
              <dd className="text-signal">{formatPrice(total)}</dd>
            </div>
          </dl>
          <button
            type="button"
            disabled={lines.length === 0}
            onClick={() => setPlaced(true)}
            className={`mt-8 w-full px-6 py-4 font-mono text-[11px] tracking-[0.2em] transition-colors ${
            lines.length === 0 ?
            'cursor-not-allowed border border-line text-neutral-400' :
            'bg-black text-white hover:bg-signal'}`
            }>
            
            PAY {formatPrice(total)}
          </button>
          <p className="mt-4 font-mono text-[10px] leading-relaxed tracking-[0.12em] text-neutral-400">
            SECURE PAYMENT · INSTANT DOWNLOAD · 14-DAY SUPPORT
          </p>
        </aside>
      </div>
    </main>);

}