import React from 'react';
import { Download, Briefcase, GraduationCap, Wrench, Award } from 'lucide-react';
import type { SiteConfigData } from '../data/seedData';
import { usePageSeo } from '../lib/seo';

export function CvPage({ config }: { config: SiteConfigData }) {
  usePageSeo(
    `CV — ${config.fullName} | Chargée de communication 360°`,
    'Expériences professionnelles, formations, compétences et logiciels de Line Nguyen.'
  );

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b-2 border-[#111111] pb-8">
        <div>
          <span className="rounded-full border-2 border-[#111111] bg-[#FFD426] px-3 py-1 font-mono-tag text-xs font-bold uppercase">
            Parcours détaillé
          </span>
          <h1 className="font-editorial mt-4 text-4xl font-bold sm:text-5xl">
            Mon CV
          </h1>
          <p className="mt-2 text-sm text-neutral-700">
            {config.fullName} — {config.location}
          </p>
        </div>

        {config.cvPdfUrl ? (
          <a
            href={config.cvPdfUrl}
            download
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#111111] bg-[#FF2E3B] px-5 py-3 text-sm font-bold text-white shadow-pop transition-transform hover:-translate-y-0.5"
          >
            <Download className="h-4 w-4" />
            Télécharger le CV (PDF)
          </a>
        ) : (
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#111111] bg-white px-5 py-3 text-sm font-bold shadow-pop-sm hover:bg-[#FFD426]"
          >
            <Download className="h-4 w-4" />
            Imprimer / Enregistrer en PDF
          </button>
        )}
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <section className="space-y-5 lg:col-span-8">
          <div className="flex items-center gap-2">
            <Briefcase className="h-5 w-5 text-[#FF2E3B]" />
            <h2 className="font-editorial text-2xl font-bold">
              Expériences professionnelles
            </h2>
          </div>

          <div className="space-y-4">
            {config.experiences.map((exp) => (
              <article
                key={exp.id}
                className="rounded-2xl border-2 border-[#111111] bg-white p-5 shadow-pop-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md bg-[#FFD426]/60 px-2.5 py-0.5 font-mono-tag text-xs font-bold">
                    {exp.period}
                  </span>
                  <span className="text-xs font-medium text-neutral-500">
                    {exp.location}
                  </span>
                </div>
                <h3 className="font-editorial mt-2 text-lg font-bold">
                  {exp.role}
                </h3>
                <p className="text-sm font-semibold text-[#1D4ED8]">
                  {exp.organization}
                </p>
                <ul className="mt-3 space-y-1.5 text-sm text-neutral-700">
                  {exp.highlights.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="pt-4">
            <div className="mb-4 flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-[#1D4ED8]" />
              <h2 className="font-editorial text-2xl font-bold">Formations</h2>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {config.education.map((edu) => (
                <div
                  key={edu.id}
                  className="rounded-2xl border-2 border-[#111111] bg-white p-4"
                >
                  <span className="font-mono-tag text-xs font-bold text-[#FF2E3B]">
                    {edu.period}
                  </span>
                  <h3 className="mt-1 text-sm font-bold text-[#111111]">
                    {edu.degree}
                  </h3>
                  <p className="mt-0.5 text-xs text-neutral-600">{edu.school}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <aside className="space-y-6 lg:col-span-4">
          <div className="rounded-2xl border-2 border-[#111111] bg-white p-5 shadow-pop-sm">
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-[#FF2E3B]" />
              <h2 className="font-editorial text-lg font-bold">Compétences</h2>
            </div>
            <ul className="mt-3 space-y-2 text-sm text-neutral-800">
              {config.skills.map((s) => (
                <li key={s} className="rounded-lg bg-[#FCFBF7] px-3 py-1.5 border border-neutral-200">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border-2 border-[#111111] bg-white p-5 shadow-pop-sm">
            <div className="flex items-center gap-2">
              <Wrench className="h-4 w-4 text-[#1D4ED8]" />
              <h2 className="font-editorial text-lg font-bold">
                Logiciels &amp; outils
              </h2>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {config.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-[#111111] bg-[#FFD426]/40 px-3 py-1 font-mono-tag text-xs font-semibold"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border-2 border-[#111111] bg-white p-5 shadow-pop-sm">
            <h2 className="font-editorial text-lg font-bold">
              Langues &amp; engagements
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-neutral-700">
              {config.languagesAndEngagements.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
}
