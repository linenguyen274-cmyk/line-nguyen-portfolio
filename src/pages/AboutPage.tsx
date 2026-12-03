import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Sparkles, Compass, HeartHandshake, ArrowRight } from 'lucide-react';
import type { SiteConfigData } from '../data/seedData';
import { RevealBlock } from '../components/motion/AtelierMotion';
import { usePageSeo } from '../lib/seo';

export function AboutPage({ config }: { config: SiteConfigData }) {
  usePageSeo(
    `À propos — ${config.fullName}`,
    'Parcours du design vers la communication créative à 360°, sensibilité visuelle et esprit collectif.'
  );

  const hasPhoto = config.showPhotoOnAbout && Boolean(config.photoUrl);

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b-2 border-[#111111] pb-8">
        <span className="rounded-full border-2 border-[#111111] bg-[#FFD426] px-3 py-1 font-mono-tag text-xs font-bold uppercase">
          Parcours &amp; démarche
        </span>
        <h1 className="font-editorial mt-4 text-4xl font-bold sm:text-5xl">
          À propos de {config.fullName}
        </h1>
      </div>

      <div className={`mt-10 grid gap-8 ${hasPhoto ? 'lg:grid-cols-12' : ''}`}>
        {hasPhoto && (
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-3xl border-2 border-[#111111] bg-white p-3 shadow-pop">
              <img
                src={config.photoUrl}
                alt={config.fullName}
                className="aspect-[4/5] w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        )}

        <div className={`space-y-6 ${hasPhoto ? 'lg:col-span-8' : ''}`}>
          <RevealBlock className="rounded-3xl border-2 border-[#111111] bg-white p-7 shadow-pop">
            <div className="flex items-center gap-2 text-[#FF2E3B]">
              <Compass className="h-5 w-5" />
              <h2 className="font-editorial text-2xl font-bold text-[#111111]">
                Du design vers la communication à 360°
              </h2>
            </div>
            <p className="mt-4 text-base leading-relaxed text-neutral-700">
              {config.aboutStory}
            </p>
          </RevealBlock>

          <RevealBlock delay={0.08} className="rounded-3xl border-2 border-[#111111] bg-white p-7 shadow-pop">
            <div className="flex items-center gap-2 text-[#1D4ED8]">
              <Users className="h-5 w-5" />
              <h2 className="font-editorial text-2xl font-bold text-[#111111]">
                Fédérer &amp; créer du lien
              </h2>
            </div>
            <p className="mt-4 text-base leading-relaxed text-neutral-700">
              {config.aboutCollective}
            </p>
          </RevealBlock>

          <div className="grid gap-6 sm:grid-cols-2">
            <RevealBlock delay={0.12} className="rounded-2xl border-2 border-[#111111] bg-[#FFD426]/40 p-6">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-[#FF2E3B]" />
                <h3 className="font-editorial text-lg font-bold">
                  Domaines de prédilection
                </h3>
              </div>
              <ul className="mt-3 space-y-1.5 text-sm text-neutral-800">
                {config.skills.map((skill) => (
                  <li key={skill}>• {skill}</li>
                ))}
              </ul>
            </RevealBlock>

            <RevealBlock delay={0.16} className="rounded-2xl border-2 border-[#111111] bg-white p-6">
              <div className="flex items-center gap-2">
                <HeartHandshake className="h-5 w-5 text-[#1D4ED8]" />
                <h3 className="font-editorial text-lg font-bold">
                  Univers &amp; engagements
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                {config.aboutInterestsNote}
              </p>
              <ul className="mt-3 space-y-1 text-xs text-neutral-600">
                {config.languagesAndEngagements.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </RevealBlock>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/projets"
              className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#111111] bg-[#FF2E3B] px-5 py-3 text-sm font-bold text-white shadow-pop-sm"
            >
              Voir mes réalisations
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/cv"
              className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#111111] bg-white px-5 py-3 text-sm font-bold shadow-pop-sm"
            >
              Consulter mon CV
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
