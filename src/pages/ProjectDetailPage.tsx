import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Wrench, CheckCircle2, Sparkles } from 'lucide-react';
import type { ProjectItem } from '../data/seedData';
import { usePageSeo } from '../lib/seo';

function getYoutubeEmbedUrl(url: string): string | null {
  if (!url) return null;
  const regExp =
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
  const match = url.match(regExp);
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

export function ProjectDetailPage({ projects }: { projects: ProjectItem[] }) {
  const { slug } = useParams<{ slug: string }>();
  const visibleProjects = projects
    .filter((p) => p.visible)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const currentIndex = visibleProjects.findIndex((p) => p.slug === slug);
  const project = currentIndex >= 0 ? visibleProjects[currentIndex] : undefined;

  usePageSeo(
    project ? `${project.title} — Line Nguyen` : 'Projet introuvable — Line Nguyen',
    project ? project.context : 'Détail de réalisation.'
  );

  if (!project) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-editorial text-3xl font-bold">Projet introuvable</h1>
        <p className="mt-2 text-neutral-600">
          Ce projet n’existe pas ou a été masqué depuis l’administration.
        </p>
        <Link
          to="/projets"
          className="mt-6 inline-flex items-center gap-2 rounded-xl border-2 border-[#111111] bg-[#FFD426] px-5 py-2.5 text-sm font-bold shadow-pop-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour aux projets
        </Link>
      </main>
    );
  }

  const prevProject =
    currentIndex > 0 ? visibleProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < visibleProjects.length - 1
      ? visibleProjects[currentIndex + 1]
      : null;

  const youtubeEmbed = getYoutubeEmbedUrl(project.videoUrl);

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        to="/projets"
        className="inline-flex items-center gap-2 font-mono-tag text-xs font-bold uppercase text-neutral-700 hover:text-[#FF2E3B]"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour à tous les travaux
      </Link>

      <motion.header
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mt-6 rounded-3xl border-2 border-[#111111] bg-white p-6 shadow-pop sm:p-8"
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-full border border-[#111111] bg-[#FFD426] px-3 py-1 font-mono-tag text-xs font-bold">
            {project.category}
          </span>
          {project.period && (
            <span className="rounded-full bg-neutral-100 px-3 py-1 font-mono-tag text-xs text-neutral-700">
              {project.period}
            </span>
          )}
        </div>

        <h1 className="font-editorial mt-4 text-3xl font-bold sm:text-4xl lg:text-5xl">
          {project.title}
        </h1>
        <p className="mt-2 text-base font-semibold text-[#1D4ED8]">
          Rôle : {project.role}
        </p>
      </motion.header>

      {(project.videoUrl || project.coverUrl) && (
        <section className="mt-8 space-y-6">
          {project.videoUrl && (
            <div className="overflow-hidden rounded-3xl border-2 border-[#111111] bg-black shadow-pop">
              {youtubeEmbed ? (
                <div className="aspect-video w-full">
                  <iframe
                    src={youtubeEmbed}
                    title={`Vidéo — ${project.title}`}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <video
                  src={project.videoUrl}
                  controls
                  playsInline
                  className="max-h-[520px] w-full object-contain"
                />
              )}
            </div>
          )}

          {project.coverUrl && (
            <div className="overflow-hidden rounded-3xl border-2 border-[#111111] bg-white shadow-pop">
              <img
                src={project.coverUrl}
                alt={project.title}
                className="max-h-[560px] w-full object-cover"
              />
            </div>
          )}
        </section>
      )}

      <section className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border-2 border-[#111111] bg-white p-6">
          <h2 className="font-editorial text-xl font-bold">Contexte</h2>
          <p className="mt-2.5 text-sm leading-relaxed text-neutral-700">
            {project.context}
          </p>
        </div>

        <div className="rounded-2xl border-2 border-[#111111] bg-white p-6">
          <h2 className="font-editorial text-xl font-bold">
            Problématique &amp; objectif
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-neutral-700">
            {project.problematic}
          </p>
        </div>

        <div className="rounded-2xl border-2 border-[#111111] bg-white p-6">
          <h2 className="font-editorial text-xl font-bold">Missions réalisées</h2>
          <ul className="mt-3 space-y-2 text-sm text-neutral-700">
            {project.missions.map((m, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF2E3B]" />
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border-2 border-[#111111] bg-[#FFD426]/35 p-6">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-[#FF2E3B]" />
            <h2 className="font-editorial text-xl font-bold">Réflexion créative</h2>
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-neutral-800">
            {project.creativeReflection}
          </p>
        </div>
      </section>

      <section className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border-2 border-[#111111] bg-white p-6">
          <div className="flex items-center gap-2">
            <Wrench className="h-4 w-4 text-[#1D4ED8]" />
            <h2 className="font-editorial text-lg font-bold">Outils &amp; savoir-faire</h2>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.tools.map((t) => (
              <span
                key={t}
                className="rounded-lg border border-[#111111] bg-[#FCFBF7] px-3 py-1 font-mono-tag text-xs font-semibold"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border-2 border-[#111111] bg-white p-6">
          <h2 className="font-editorial text-lg font-bold">Résultats &amp; retombées</h2>
          <p className="mt-2.5 text-sm leading-relaxed text-neutral-700">
            {project.results}
          </p>
        </div>
      </section>

      {project.galleryUrls.length > 0 && (
        <section className="mt-8">
          <h2 className="font-editorial text-2xl font-bold">Galerie du projet</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {project.galleryUrls.map((url, idx) => (
              <div
                key={`${url}-${idx}`}
                className="overflow-hidden rounded-2xl border-2 border-[#111111] bg-white"
              >
                <img
                  src={url}
                  alt={`${project.title} — visuel ${idx + 1}`}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      <nav
        aria-label="Navigation entre projets"
        className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t-2 border-[#111111] pt-6"
      >
        {prevProject ? (
          <Link
            to={`/projets/${prevProject.slug}`}
            className="inline-flex items-center gap-2 rounded-xl border-2 border-[#111111] bg-white px-4 py-2.5 text-xs font-bold shadow-pop-sm hover:bg-[#FFD426]"
          >
            <ArrowLeft className="h-4 w-4" />
            {prevProject.title}
          </Link>
        ) : (
          <span />
        )}

        {nextProject && (
          <Link
            to={`/projets/${nextProject.slug}`}
            className="inline-flex items-center gap-2 rounded-xl border-2 border-[#111111] bg-white px-4 py-2.5 text-xs font-bold shadow-pop-sm hover:bg-[#FFD426]"
          >
            {nextProject.title}
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </nav>
    </main>
  );
}
