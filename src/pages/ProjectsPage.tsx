import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Search } from 'lucide-react';
import type { ProjectItem } from '../data/seedData';

export function ProjectsPage({
  projects,
  categories,
}: {
  projects: ProjectItem[];
  categories: string[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Tout voir');
  const [query, setQuery] = useState<string>('');

  const filterList = ['Tout voir', ...categories];

  const filteredProjects = useMemo(() => {
    return projects
      .filter((p) => p.visible)
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .filter((p) => {
        const matchesCat =
          selectedCategory === 'Tout voir' || p.category === selectedCategory;
        const q = query.trim().toLowerCase();
        const matchesQuery =
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.role.toLowerCase().includes(q) ||
          p.tools.some((t) => t.toLowerCase().includes(q));
        return matchesCat && matchesQuery;
      });
  }, [projects, selectedCategory, query]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-col justify-between gap-6 border-b-2 border-[#111111] pb-8 md:flex-row md:items-end">
        <div>
          <span className="inline-block rounded-full border-2 border-[#111111] bg-[#FFD426] px-3 py-1 font-mono-tag text-xs font-bold uppercase">
            Le rayon &amp; l’atelier
          </span>
          <h1 className="font-editorial mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Mes travaux
          </h1>
          <p className="mt-2 max-w-2xl text-neutral-700">
            Communication digitale, vidéo, direction artistique, graphisme, identité visuelle et scénographie.
          </p>
        </div>

        <label className="relative block w-full md:w-72">
          <span className="sr-only">Rechercher un projet ou un outil</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filtrer par mot-clé, outil..."
            className="w-full rounded-xl border-2 border-[#111111] bg-white py-2.5 pl-10 pr-4 text-sm focus:border-[#FF2E3B] focus:outline-none"
          />
        </label>
      </div>

      <div
        role="tablist"
        aria-label="Catégories de projets"
        className="mb-10 flex flex-wrap gap-2.5"
      >
        {filterList.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(cat)}
              className={`relative rounded-full border-2 border-[#111111] px-4 py-2 text-sm font-semibold transition-transform active:scale-95 ${
                active
                  ? 'bg-[#FF2E3B] text-white shadow-pop-sm'
                  : 'bg-white text-[#111111] hover:bg-[#FFD426]/40'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {filteredProjects.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-[#111111] bg-white p-10 text-center">
          <p className="font-editorial text-xl font-semibold">
            Aucun projet ne correspond à ce filtre.
          </p>
          <button
            onClick={() => {
              setSelectedCategory('Tout voir');
              setQuery('');
            }}
            className="mt-4 rounded-xl border-2 border-[#111111] bg-[#FFD426] px-4 py-2 text-sm font-bold shadow-pop-sm"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <motion.div layout className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <motion.article
              layout
              key={project.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.25) }}
              whileHover={{ y: -5 }}
              className="group flex flex-col justify-between rounded-2xl border-2 border-[#111111] bg-white p-5 shadow-pop transition-shadow hover:shadow-pop-red"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="rounded-md bg-[#1D4ED8]/10 px-2.5 py-1 font-mono-tag text-[11px] font-bold text-[#1D4ED8]">
                    {project.category}
                  </span>
                  <span className="font-mono-tag text-xs text-neutral-500">
                    #{String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="mb-4 flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl border-2 border-[#111111] bg-[#FCFBF7]">
                  {project.coverUrl ? (
                    <img
                      src={project.coverUrl}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="p-4 text-center">
                      <span className="font-mono-tag text-xs uppercase text-neutral-500">
                        Visuel à importer dans /admin
                      </span>
                      <p className="font-editorial mt-1 text-base font-bold text-[#111111]">
                        {project.title}
                      </p>
                    </div>
                  )}
                </div>

                <h2 className="font-editorial text-xl font-bold leading-snug text-[#111111]">
                  {project.title}
                </h2>
                <p className="mt-1 text-xs font-medium text-neutral-600">
                  {project.role}
                </p>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-neutral-700">
                  {project.context}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-neutral-200 pt-4">
                <span className="font-mono-tag text-[11px] text-neutral-500">
                  {project.period}
                </span>
                <Link
                  to={`/projets/${project.slug}`}
                  className="inline-flex items-center gap-1 rounded-lg border-2 border-[#111111] bg-[#FFD426] px-3 py-1.5 text-xs font-bold text-[#111111] transition-colors group-hover:bg-[#FF2E3B] group-hover:text-white"
                >
                  Voir la fiche
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.article>
          ))}
        </motion.div>
      )}
    </main>
  );
}
