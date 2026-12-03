import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Sparkles } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Accueil' },
  { to: '/projets', label: 'Mes travaux' },
  { to: '/a-propos', label: 'À propos' },
  { to: '/cv', label: 'Mon CV' },
  { to: '/recommandations', label: 'Avis' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar({ fullName }: { fullName: string }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#111111] bg-[#FCFBF7]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="group inline-flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2E3B]"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#111111] bg-[#FF2E3B] text-white shadow-pop-sm transition-transform group-hover:-rotate-6">
            <Sparkles className="h-4 w-4" />
          </span>
          <span className="font-editorial text-lg font-bold tracking-tight sm:text-xl">
            {fullName}
          </span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-1.5 md:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-full px-3.5 py-1.5 text-sm font-semibold transition-all ${
                  isActive
                    ? 'border-2 border-[#111111] bg-[#FFD426] text-[#111111] shadow-pop-sm'
                    : 'text-[#111111] hover:bg-neutral-200/60'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          className="inline-flex items-center justify-center rounded-xl border-2 border-[#111111] bg-white p-2 shadow-pop-sm md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav
          aria-label="Navigation mobile"
          className="border-t-2 border-[#111111] bg-[#FCFBF7] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl border-2 px-4 py-2.5 text-sm font-bold ${
                    isActive
                      ? 'border-[#111111] bg-[#FFD426] shadow-pop-sm'
                      : 'border-transparent bg-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
