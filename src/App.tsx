import React, { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import {
  DEFAULT_SITE_CONFIG,
  INITIAL_PROJECTS,
  type ProjectItem,
  type SiteConfigData,
} from './data/seedData';
import {
  fetchProjectsFromSupabase,
  fetchSiteConfigFromSupabase,
  isSupabaseConfigured,
} from './lib/supabase';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { CvPage } from './pages/CvPage';
import { RecommendationsPage } from './pages/RecommendationsPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  const [config, setConfig] = useState<SiteConfigData>(DEFAULT_SITE_CONFIG);
  const [projects, setProjects] = useState<ProjectItem[]>(INITIAL_PROJECTS);

  useEffect(() => {
    let active = true;
    async function loadRemoteData() {
      if (!isSupabaseConfigured()) return;
      try {
        const [remoteConfig, remoteProjects] = await Promise.all([
          fetchSiteConfigFromSupabase(),
          fetchProjectsFromSupabase(),
        ]);
        if (!active) return;
        if (remoteConfig) setConfig(remoteConfig);
        if (remoteProjects && remoteProjects.length > 0) {
          setProjects(remoteProjects);
        }
      } catch (err) {
        console.warn('Chargement Supabase indisponible, repli sur données locales :', err);
      }
    }
    loadRemoteData();
    return () => {
      active = false;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <div className="min-h-screen bg-[#FCFBF7] text-[#111111] selection:bg-[#FFD426] selection:text-[#111111]">
          <Navbar fullName={config.fullName} />
          <Routes>
            <Route path="/" element={<HomePage config={config} projects={projects} />} />
            <Route path="/projets" element={<ProjectsPage config={config} projects={projects} />} />
            <Route path="/projets/:slug" element={<ProjectDetailPage projects={projects} />} />
            <Route path="/a-propos" element={<Navigate to="/" replace />} />
            <Route path="/cv" element={<CvPage config={config} />} />
            <Route path="/recommandations" element={<RecommendationsPage config={config} />} />
            <Route path="/contact" element={<ContactPage config={config} />} />
            <Route
              path="/admin"
              element={
                <AdminPage
                  config={config}
                  setConfig={setConfig}
                  projects={projects}
                  setProjects={setProjects}
                />
              }
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          <Footer config={config} />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
