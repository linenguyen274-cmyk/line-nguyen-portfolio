import React from 'react';
import { Link } from 'react-router-dom';
import { Quote, ArrowRight } from 'lucide-react';
import type { SiteConfigData } from '../data/seedData';
import { RevealBlock } from '../components/motion/AtelierMotion';
import { usePageSeo } from '../lib/seo';

export function RecommendationsPage({ config }: { config: SiteConfigData }) {
  usePageSeo(
    `Recommandations — ${config.fullName}`,
    'Retours et recommandations professionnelles sur le travail de Line Nguyen.'
  );

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b-2 border-[#111111] pb-8">
        <span className="rounded-full border-2 border-[#111111] bg-[#FFD426] px-3 py-1 font-mono-tag text-xs font-bold uppercase">
          Retours d’expérience
        </span>
        <h1 className="font-editorial mt-4 text-4xl font-bold sm:text-5xl">
          Ils m’ont fait confiance
        </h1>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {config.recommendations.map((rec, idx) => (
          <RevealBlock key={rec.id} delay={idx * 0.08}>
            <article className="flex h-full flex-col justify-between rounded-3xl border-2 border-[#111111] bg-white p-7 shadow-pop">
              <div>
                <Quote className="h-7 w-7 text-[#FF2E3B]" />
                <p className="mt-4 text-base italic leading-relaxed text-neutral-800">
                  « {rec.quote} »
                </p>
              </div>
              <div className="mt-6 border-t-2 border-neutral-200 pt-4">
                <p className="font-editorial text-lg font-bold">{rec.author}</p>
                <p className="text-xs font-medium text-neutral-600">
                  {rec.roleContext}
                </p>
              </div>
            </article>
          </RevealBlock>
        ))}
      </div>

      <div className="mt-12 rounded-3xl border-2 border-[#111111] bg-[#FFD426] p-7 text-center shadow-pop">
        <h2 className="font-editorial text-2xl font-bold">
          Envie d’échanger autour d’un projet ou d’une opportunité ?
        </h2>
        <Link
          to="/contact"
          className="mt-4 inline-flex items-center gap-2 rounded-xl border-2 border-[#111111] bg-[#111111] px-5 py-3 text-sm font-bold text-white"
        >
          Prendre contact
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </main>
  );
}
