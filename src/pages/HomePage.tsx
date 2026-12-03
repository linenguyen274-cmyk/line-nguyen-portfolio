import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  FileText,
  Mail,
  Quote,
  Sparkles,
  Clapperboard,
  Palette,
  Share2,
  Layers,
  Disc3,
} from 'lucide-react';
import type { ProjectItem, SiteConfigData } from '../data/seedData';
import {
  FloatingSticker,
  RevealBlock,
  ScrollMarquee,
  SpinningBadge,
  TiltedCard,
} from '../components/motion/AtelierMotion';
import { usePageSeo } from '../lib/seo';

export function HomePage({
  config,
  projects,
}: {
  config: SiteConfigData;
  projects: ProjectItem[];
}) {
  usePageSeo(config.seoTitle, config.seoDescription);

  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const showcaseRef = useRef<HTMLElement>(null);

  const featuredProjects = projects
    .filter((p) => p.visible && p.featured)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .slice(0, 4);

  const handleDiscoverClick = () => {
    setSpotlightOpen(true);
    showcaseRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main>
      <section className="relative overflow-hidden px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pt-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-8"
            >
              <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#111111] bg-[#FFD426] px-3.5 py-1.5 font-mono-tag text-xs font-bold uppercase shadow-pop-sm">
                <Sparkles className="h-3.5 w-3.5 text-[#FF2E3B]" />
                <span>{config.fullName} • Communication à 360°</span>
              </div>

              <h1 className="font-editorial mt-6 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                {config.headline}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-700 sm:text-lg">
                {config.subheadline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={handleDiscoverClick}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-[#111111] bg-[#111111] px-6 py-3.5 text-sm font-bold text-[#FCFBF7] shadow-pop transition-transform hover:-translate-y-0.5 hover:bg-[#FF2E3B] active:translate-y-0"
                >
                  <span>Découvrir</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <Link
                  to="/projets"
                  className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#111111] bg-white px-5 py-3.5 text-sm font-bold text-[#111111] shadow-pop-sm transition-transform hover:-translate-y-0.5"
                >
                  <FileText className="h-4 w-4 text-[#1D4ED8]" />
                  Tous les projets
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#111111] bg-[#FFD426] px-5 py-3.5 text-sm font-bold text-[#111111] shadow-pop-sm transition-transform hover:-translate-y-0.5"
                >
                  <Mail className="h-4 w-4" />
                  Me contacter
                </Link>
              </div>
            </motion.div>

            <div className="relative lg:col-span-4">
              <SpinningBadge
                duration={16}
                className="pointer-events-none absolute -right-3 -top-4 z-10 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#111111] bg-[#FF2E3B] text-white shadow-pop-sm"
              >
                <div className="flex flex-col items-center justify-center text-center leading-none">
                  <Disc3 className="h-5 w-5" />
                  <span className="mt-0.5 font-mono-tag text-[8px] font-bold uppercase">
                    360° LIVE
                  </span>
                </div>
              </SpinningBadge>

              <FloatingSticker amplitude={6} duration={5}>
                <div className="rounded-3xl border-2 border-[#111111] bg-white p-6 shadow-pop">
                  <div className="flex items-center justify-between border-b-2 border-[#111111] pb-3">
                    <span className="font-mono-tag text-xs font-bold uppercase text-[#FF2E3B]">
                      FICHE ATELIER • 360°
                    </span>
                    <span className="rounded-full bg-[#111111] px-2.5 py-0.5 font-mono-tag text-[11px] font-bold text-[#FFD426]">
                      2026
                    </span>
                  </div>

                  <p className="font-editorial mt-4 text-xl font-bold">
                    {config.fullName}
                  </p>
                  <p className="mt-1 text-xs font-medium text-neutral-600">
                    {config.location}
                  </p>

                  <ul className="mt-5 space-y-2.5 text-sm">
                    <li className="flex items-center gap-2.5 rounded-xl border border-neutral-200 bg-[#FCFBF7] p-2.5">
                      <Share2 className="h-4 w-4 shrink-0 text-[#FF2E3B]" />
                      <span className="font-medium">Social media &amp; stratégie éditoriale</span>
                    </li>
                    <li className="flex items-center gap-2.5 rounded-xl border border-neutral-200 bg-[#FCFBF7] p-2.5">
                      <Clapperboard className="h-4 w-4 shrink-0 text-[#1D4ED8]" />
                      <span className="font-medium">Captation, montage &amp; formats courts</span>
                    </li>
                    <li className="flex items-center gap-2.5 rounded-xl border border-neutral-200 bg-[#FCFBF7] p-2.5">
                      <Palette className="h-4 w-4 shrink-0 text-[#FF2E3B]" />
                      <span className="font-medium">Direction artistique &amp; graphisme</span>
                    </li>
                    <li className="flex items-center gap-2.5 rounded-xl border border-neutral-200 bg-[#FCFBF7] p-2.5">
                      <Layers className="h-4 w-4 shrink-0 text-[#1D4ED8]" />
                      <span className="font-medium">Scénographie, décors &amp; collectif</span>
                    </li>
                  </ul>
                </div>
              </FloatingSticker>
            </div>
          </div>
        </div>
      </section>

      <ScrollMarquee
        items={[
          'Communication digitale',
          'Audiovisuel & montage',
          'Direction artistique',
          'Scénographie & décors',
          'Identité visuelle',
          'Dynamique collective',
        ]}
      />

      <section
        ref={showcaseRef}
        className="relative mx-auto max-w-6xl overflow-hidden px-4 py-16 sm:px-6 lg:px-8"
      >
        <AnimatePresence>
          {spotlightOpen && (
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1.25, opacity: 0.45 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-10 -z-10 mx-auto h-96 w-96 rounded-full bg-[radial-gradient(circle,#FF2E3B_0%,#FFD426_55%,transparent_75%)] blur-2xl"
            />
          )}
        </AnimatePresence>

        <RevealBlock>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="rounded-md bg-[#1D4ED8] px-2.5 py-1 font-mono-tag text-xs font-bold uppercase text-white">
                Sélection à la une
              </span>
              <h2 className="font-editorial mt-3 text-3xl font-bold sm:text-4xl">
                Projets choisis
              </h2>
            </div>
            <Link
              to="/projets"
              className="inline-flex items-center gap-1.5 font-bold text-[#111111] underline decoration-[#FF2E3B] decoration-2 underline-offset-4 hover:text-[#FF2E3B]"
            >
              Voir tous les projets ({projects.filter((p) => p.visible).length})
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </RevealBlock>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {featuredProjects.map((project, idx) => (
            <TiltedCard
              key={project.id}
              restRotate={idx % 2 === 0 ? -1.5 : 1.5}
              className="h-full"
            >
              <article className="group flex h-full flex-col justify-between rounded-3xl border-2 border-[#111111] bg-white p-6 shadow-pop transition-shadow hover:shadow-pop-red">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[#111111] bg-[#FFD426]/60 px-3 py-1 font-mono-tag text-xs font-bold">
                      {project.category}
                    </span>
                    <span className="font-mono-tag text-xs font-bold text-neutral-400">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="mt-4 flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-2xl border-2 border-[#111111] bg-[#FCFBF7]">
                    {project.coverUrl ? (
                      <img
                        src={project.coverUrl}
                        alt={project.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="p-6 text-center">
                        <p className="font-mono-tag text-[11px] uppercase text-neutral-500">
                          Visuel à ajouter dans /admin
                        </p>
                        <p className="font-editorial mt-2 text-lg font-bold">
                          {project.title}
                        </p>
                      </div>
                    )}
                  </div>

                  <h3 className="font-editorial mt-5 text-2xl font-bold">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#1D4ED8]">
                    {project.role}
                  </p>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-neutral-700">
                    {project.context}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-neutral-200 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tools.slice(0, 2).map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md bg-neutral-100 px-2 py-0.5 font-mono-tag text-[11px] text-neutral-700"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                  <Link
                    to={`/projets/${project.slug}`}
                    className="inline-flex items-center gap-1 rounded-xl border-2 border-[#111111] bg-[#111111] px-3.5 py-2 text-xs font-bold text-white transition-colors group-hover:bg-[#FF2E3B]"
                  >
                    Découvrir
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            </TiltedCard>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12">
          <RevealBlock className="rounded-3xl border-2 border-[#111111] bg-[#FFD426] p-7 shadow-pop lg:col-span-5">
            <span className="font-mono-tag text-xs font-bold uppercase">
              Fil conducteur
            </span>
            <h2 className="font-editorial mt-2 text-2xl font-bold sm:text-3xl">
              Du design à la communication 360°
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#111111]">
              {config.aboutStory}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/a-propos"
                className="rounded-xl border-2 border-[#111111] bg-white px-4 py-2 text-xs font-bold shadow-pop-sm"
              >
                Lire mon parcours
              </Link>
              <Link
                to="/cv"
                className="rounded-xl border-2 border-[#111111] bg-[#111111] px-4 py-2 text-xs font-bold text-white"
              >
                Voir le CV complet
              </Link>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.1} className="rounded-3xl border-2 border-[#111111] bg-white p-7 shadow-pop lg:col-span-7">
            <div className="flex items-center justify-between">
              <span className="font-mono-tag text-xs font-bold uppercase text-[#FF2E3B]">
                Ils m’ont fait confiance
              </span>
              <Link
                to="/recommandations"
                className="text-xs font-bold underline underline-offset-4"
              >
                Tous les retours
              </Link>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {config.recommendations.slice(0, 2).map((rec) => (
                <blockquote
                  key={rec.id}
                  className="flex flex-col justify-between rounded-2xl border border-neutral-300 bg-[#FCFBF7] p-4"
                >
                  <div>
                    <Quote className="h-5 w-5 text-[#FF2E3B]" />
                    <p className="mt-2 text-sm italic leading-relaxed text-neutral-800">
                      « {rec.quote} »
                    </p>
                  </div>
                  <footer className="mt-4 border-t border-neutral-200 pt-2.5">
                    <p className="text-xs font-bold text-[#111111]">{rec.author}</p>
                    <p className="text-[11px] text-neutral-600">{rec.roleContext}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </RevealBlock>
        </div>
      </section>
    </main>
  );
}
