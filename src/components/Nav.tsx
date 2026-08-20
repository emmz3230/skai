import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { MenuIcon, SearchIcon, ShoppingBagIcon, XIcon } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

const links = [
{ to: '/beats', label: 'BEATS' },
{ to: '/licensing', label: 'LICENSING' },
{ to: '/about', label: 'ABOUT SKAI' }];


export function Nav() {
  const { count, openDrawer } = useCart();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  React.useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-4 md:px-8">
        <Link to="/" className="font-dot text-xl tracking-[0.35em] leading-none" aria-label="Skai home">
          SKAI<span className="text-signal">.</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {links.map((link) =>
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
            `font-mono text-[11px] tracking-[0.2em] transition-colors ${
            isActive ? 'text-black' : 'text-neutral-500 hover:text-black'}`

            }>
            
              {link.label}
            </NavLink>
          )}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="hidden h-9 w-9 items-center justify-center border border-line hover:border-black md:flex"
            aria-label="Search beats">
            
            <SearchIcon className="h-4 w-4" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={openDrawer}
            className="relative flex h-9 items-center gap-2 border border-black px-3 font-mono text-[11px] tracking-[0.15em] hover:bg-black hover:text-white">
            
            <ShoppingBagIcon className="h-4 w-4" strokeWidth={1.5} />
            CART
            <span className="font-mono text-[11px]">[{count}]</span>
          </button>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center border border-line md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}>
            
            {open ? <XIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open &&
      <nav aria-label="Mobile" className="border-t border-line md:hidden">
          {links.map((link) =>
        <NavLink
          key={link.to}
          to={link.to}
          className="block border-b border-line px-4 py-4 font-dot text-lg tracking-[0.2em]">
          
              {link.label}
            </NavLink>
        )}
        </nav>
      }
    </header>);

}