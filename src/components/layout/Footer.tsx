import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, Linkedin } from 'lucide-react';
import type { SiteConfigData } from '../../data/seedData';

export function Footer({ config }: { config: SiteConfigData }) {
  return (
    <footer className="mt-20 border-t-2 border-[#111111] bg-[#111111] text-[#FCFBF7]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <span className="inline-block rounded-full bg-[#FFD426] px-3 py-1 font-mono-tag text-xs font-bold uppercase text-[#111111]">
              Communication créative à 360°
            </span>
            <h2 className="font-editorial mt-3 text-3xl font-bold">
              {config.fullName}
            </h2>
            <p className="mt-2 max-w-md text-sm text-neutral-300">
              {config.positioning}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${config.email}`}
              className="inline-flex items-center gap-2 rounded-xl border-2 border-[#FCFBF7] bg-[#FF2E3B] px-4 py-2.5 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
            >
              <Mail className="h-4 w-4" />
              {config.email}
            </a>
            <a
              href={config.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-[#FCFBF7] bg-white px-4 py-2.5 text-sm font-bold text-[#111111] transition-transform hover:-translate-y-0.5"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-800 pt-6 text-xs text-neutral-400">
          <div className="flex flex-wrap gap-5">
            <Link to="/projets" className="hover:text-white">
              Mes travaux
            </Link>
            <Link to="/a-propos" className="hover:text-white">
              À propos
            </Link>
            <Link to="/cv" className="hover:text-white">
              Mon CV
            </Link>
            <Link to="/recommandations" className="hover:text-white">
              Recommandations
            </Link>
            <Link to="/contact" className="hover:text-white">
              Contact
            </Link>
          </div>
          <Link to="/admin" className="font-mono-tag text-neutral-500 hover:text-neutral-300">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
