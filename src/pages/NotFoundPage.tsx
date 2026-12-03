import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-24 text-center">
      <span className="rounded-full border-2 border-[#111111] bg-[#FFD426] px-3.5 py-1 font-mono-tag text-xs font-bold">
        ERREUR 404
      </span>
      <h1 className="font-editorial mt-5 text-4xl font-bold">
        Oups, ce rayon est vide !
      </h1>
      <p className="mt-3 text-neutral-700">
        La page que tu cherches n’existe pas ou a changé d’adresse.
      </p>
      <Link
        to="/"
        className="mt-7 inline-flex items-center gap-2 rounded-2xl border-2 border-[#111111] bg-[#FF2E3B] px-5 py-3 text-sm font-bold text-white shadow-pop-sm"
      >
        <ArrowLeft className="h-4 w-4" />
        Retourner à l’accueil
      </Link>
    </main>
  );
}
