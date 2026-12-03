import React, { useState } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import type { ProjectItem, SiteConfigData } from '../data/seedData';

export function AdminPage({
  config,
  projects,
  onSaveConfig,
  onUpsertProject,
  onDeleteProject,
}: {
  config: SiteConfigData;
  projects: ProjectItem[];
  onSaveConfig: (next: SiteConfigData) => Promise<void>;
  onUpsertProject: (project: ProjectItem) => Promise<void>;
  onDeleteProject: (id: string) => Promise<void>;
}) {
  const [sessionEmail, setSessionEmail] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [tab, setTab] = useState<'general' | 'projects' | 'cv' | 'reco'>('general');
  const [draftConfig, setDraftConfig] = useState<SiteConfigData>(config);
  const [statusMessage, setStatusMessage] = useState('');
  const [newCategory, setNewCategory] = useState('');

  React.useEffect(() => {
    setDraftConfig(config);
  }, [config]);

  React.useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      setSessionEmail(data.session?.user?.email ?? null);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSessionEmail(session?.user?.email ?? null);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (!supabase) {
      if (password.length >= 4) {
        setSessionEmail(email || 'admin-local@portfolio.fr');
      } else {
        setAuthError('Saisis ton identifiant et mot de passe.');
      }
      return;
    }
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setAuthError('Connexion impossible : vérifie ton e-mail et ton mot de passe.');
  };

  const handleLogout = async () => {
    if (supabase) await supabase.auth.signOut();
    setSessionEmail(null);
  };

  const uploadFileToStorage = async (file: File, folder: string): Promise<string> => {
    if (!supabase) {
      return URL.createObjectURL(file);
    }
    const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const filePath = `${folder}/${Date.now()}-${cleanName}`;
    const { error } = await supabase.storage
      .from('portfolio-media')
      .upload(filePath, file, { upsert: true });
    if (error) throw error;
    const { data } = supabase.storage.from('portfolio-media').getPublicUrl(filePath);
    return data.publicUrl;
  };

  const handleCvUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setStatusMessage('Téléversement du CV PDF en cours...');
      const url = await uploadFileToStorage(file, 'cv');
      const updated = { ...draftConfig, cvPdfUrl: url };
      setDraftConfig(updated);
      await onSaveConfig(updated);
      setStatusMessage('CV PDF mis à jour avec succès.');
    } catch {
      setStatusMessage('Erreur lors de l’envoi du PDF.');
    }
  };

  const handleAddCategory = () => {
    const trimmed = newCategory.trim();
    if (!trimmed || draftConfig.categories.includes(trimmed)) return;
    setDraftConfig({
      ...draftConfig,
      categories: [...draftConfig.categories, trimmed],
    });
    setNewCategory('');
  };

  if (!sessionEmail) {
    return (
      <main className="mx-auto max-w-md px-4 py-16">
        <div className="rounded-2xl border-2 border-[#111111] bg-white p-7 shadow-pop">
          <span className="rounded-md bg-[#FFD426] px-2.5 py-1 font-mono-tag text-xs font-bold">
            ACCÈS PRIVÉ
          </span>
          <h1 className="font-editorial mt-3 text-2xl font-bold">Administration</h1>
          <p className="mt-1 text-sm text-neutral-600">
            Connecte-toi pour modifier tes textes, projets, CV PDF, recommandations et coordonnées.
          </p>

          {!isSupabaseConfigured && (
            <p className="mt-3 rounded-lg bg-[#1D4ED8]/10 p-3 text-xs text-[#1D4ED8]">
              Supabase n’est pas encore connecté : tu peux tester l’interface en local dès maintenant (mot de passe ≥ 4 caractères), puis brancher Supabase pour la sauvegarde persistante.
            </p>
          )}

          <form onSubmit={handleLogin} className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase">E-mail</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-xl border-2 border-[#111111] px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase">Mot de passe</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full rounded-xl border-2 border-[#111111] px-3.5 py-2 text-sm"
              />
            </div>
            {authError && <p className="text-xs font-semibold text-[#FF2E3B]">{authError}</p>}
            <button
              type="submit"
              className="w-full rounded-xl border-2 border-[#111111] bg-[#FF2E3B] py-2.5 text-sm font-bold text-white shadow-pop-sm"
            >
              Se connecter
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#111111] pb-5">
        <div>
          <span className="font-mono-tag text-xs font-bold uppercase text-[#1D4ED8]">
            Connectée : {sessionEmail}
          </span>
          <h1 className="font-editorial text-3xl font-bold">Studio d’administration</h1>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={async () => {
              await onSaveConfig(draftConfig);
              setStatusMessage('Modifications enregistrées.');
            }}
            className="rounded-xl border-2 border-[#111111] bg-[#FFD426] px-4 py-2 text-sm font-bold shadow-pop-sm"
          >
            Enregistrer tout
          </button>
          <button
            onClick={handleLogout}
            className="rounded-xl border-2 border-[#111111] bg-white px-4 py-2 text-sm font-semibold"
          >
            Déconnexion
          </button>
        </div>
      </div>

      {statusMessage && (
        <div className="mb-6 rounded-xl border-2 border-[#111111] bg-[#FFD426]/40 px-4 py-3 text-sm font-semibold">
          {statusMessage}
        </div>
      )}

      <div className="mb-8 flex flex-wrap gap-2">
        {[
          { id: 'general', label: 'Identité, Accroche & Contact' },
          { id: 'projects', label: `Projets (${projects.length}) & Catégories` },
          { id: 'cv', label: 'CV & Fichier PDF' },
          { id: 'reco', label: 'Recommandations' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id as typeof tab)}
            className={`rounded-xl border-2 border-[#111111] px-4 py-2 text-sm font-bold ${
              tab === t.id ? 'bg-[#111111] text-white' : 'bg-white text-[#111111]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'general' && (
        <div className="grid gap-6 rounded-2xl border-2 border-[#111111] bg-white p-6 md:grid-cols-2">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase">Phrase d’accroche</label>
              <textarea
                rows={3}
                value={draftConfig.headline}
                onChange={(e) => setDraftConfig({ ...draftConfig, headline: e.target.value })}
                className="mt-1 w-full rounded-xl border-2 border-[#111111] p-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase">Présentation courte</label>
              <textarea
                rows={3}
                value={draftConfig.subheadline}
                onChange={(e) => setDraftConfig({ ...draftConfig, subheadline: e.target.value })}
                className="mt-1 w-full rounded-xl border-2 border-[#111111] p-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase">À propos — Parcours &amp; collectif</label>
              <textarea
                rows={4}
                value={draftConfig.aboutStory}
                onChange={(e) => setDraftConfig({ ...draftConfig, aboutStory: e.target.value })}
                className="mt-1 w-full rounded-xl border-2 border-[#111111] p-3 text-sm"
              />
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase">E-mail</label>
              <input
                type="email"
                value={draftConfig.email}
                onChange={(e) => setDraftConfig({ ...draftConfig, email: e.target.value })}
                className="mt-1 w-full rounded-xl border-2 border-[#111111] px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase">Lien LinkedIn</label>
              <input
                type="url"
                value={draftConfig.linkedinUrl}
                onChange={(e) => setDraftConfig({ ...draftConfig, linkedinUrl: e.target.value })}
                className="mt-1 w-full rounded-xl border-2 border-[#111111] px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase">Titre SEO</label>
              <input
                type="text"
                value={draftConfig.seoTitle}
                onChange={(e) => setDraftConfig({ ...draftConfig, seoTitle: e.target.value })}
                className="mt-1 w-full rounded-xl border-2 border-[#111111] px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase">Meta description SEO</label>
              <textarea
                rows={2}
                value={draftConfig.seoDescription}
                onChange={(e) => setDraftConfig({ ...draftConfig, seoDescription: e.target.value })}
                className="mt-1 w-full rounded-xl border-2 border-[#111111] p-3 text-sm"
              />
            </div>
          </div>
        </div>
      )}

      {tab === 'projects' && (
        <div className="space-y-6">
          <div className="rounded-2xl border-2 border-[#111111] bg-white p-6">
            <h2 className="font-editorial text-xl font-bold">Catégories de projets</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {draftConfig.categories.map((cat) => (
                <span
                  key={cat}
                  className="rounded-full border border-[#111111] bg-[#FCFBF7] px-3 py-1 text-xs font-semibold"
                >
                  {cat}
                </span>
              ))}
            </div>
            <div className="mt-4 flex gap-2">
              <input
                type="text"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                placeholder="Nouvelle catégorie..."
                className="rounded-xl border-2 border-[#111111] px-3.5 py-2 text-sm"
              />
              <button
                type="button"
                onClick={handleAddCategory}
                className="rounded-xl border-2 border-[#111111] bg-[#FFD426] px-4 py-2 text-sm font-bold"
              >
                Ajouter
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {projects.map((proj) => (
              <div
                key={proj.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-[#111111] bg-white p-5"
              >
                <div>
                  <span className="font-mono-tag text-xs font-bold text-[#1D4ED8]">
                    {proj.category}
                  </span>
                  <h3 className="font-editorial text-lg font-bold">{proj.title}</h3>
                  <p className="text-xs text-neutral-600">{proj.role}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <label className="flex items-center gap-1.5 text-xs font-bold">
                    <input
                      type="checkbox"
                      checked={proj.featured}
                      onChange={(e) =>
                        onUpsertProject({ ...proj, featured: e.target.checked })
                      }
                    />
                    À la une (Accueil)
                  </label>
                  <label className="flex items-center gap-1.5 text-xs font-bold">
                    <input
                      type="checkbox"
                      checked={proj.visible}
                      onChange={(e) =>
                        onUpsertProject({ ...proj, visible: e.target.checked })
                      }
                    />
                    Visible
                  </label>
                  <button
                    type="button"
                    onClick={() => onDeleteProject(proj.id)}
                    className="rounded-lg border border-[#FF2E3B] px-3 py-1.5 text-xs font-bold text-[#FF2E3B]"
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'cv' && (
        <div className="rounded-2xl border-2 border-[#111111] bg-white p-6">
          <h2 className="font-editorial text-xl font-bold">Téléversement du CV au format PDF</h2>
          <p className="mt-1 text-sm text-neutral-600">
            Le fichier importé ici alimente directement le bouton de téléchargement sur la page « Mon CV ».
          </p>
          <input
            type="file"
            accept="application/pdf"
            onChange={handleCvUpload}
            className="mt-4 block text-sm"
          />
          {draftConfig.cvPdfUrl && (
            <a
              href={draftConfig.cvPdfUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block text-sm font-bold text-[#1D4ED8] underline"
            >
              Voir le PDF actuellement en ligne
            </a>
          )}
        </div>
      )}

      {tab === 'reco' && (
        <div className="space-y-4 rounded-2xl border-2 border-[#111111] bg-white p-6">
          <h2 className="font-editorial text-xl font-bold">Recommandations professionnelles</h2>
          {draftConfig.recommendations.map((rec) => (
            <div key={rec.id} className="rounded-xl border border-neutral-300 p-4">
              <p className="text-sm font-bold">{rec.author}</p>
              <p className="text-xs text-neutral-500">{rec.roleContext}</p>
              <p className="mt-2 italic text-sm">« {rec.quote} »</p>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
