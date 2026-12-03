import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import {
  DEFAULT_SITE_CONFIG,
  INITIAL_PROJECTS,
  type ProjectItem,
  type SiteConfigData,
} from './data/seedData';
import {
  supabase,
  mapRowToProject,
  mapProjectToRow,
} from './lib/supabase';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { AboutPage } from './pages/AboutPage';
import { CvPage } from './pages/CvPage';
import { RecommendationsPage } from './pages/RecommendationsPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';
import { NotFoundPage } from './pages/NotFoundPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [config, setConfig] = useState<SiteConfigData>(DEFAULT_SITE_CONFIG);
  const [projects, setProjects] = useState<ProjectItem[]>(INITIAL_PROJECTS);

  useEffect(() => {
    async function loadFromSupabase() {
      if (!supabase) return;

      const { data: cfgRow } = await supabase
        .from('site_config')
        .select('data')
        .eq('id', 'main')
        .maybeSingle();

      if (cfgRow?.data) {
        setConfig({ ...DEFAULT_SITE_CONFIG, ...(cfgRow.data as Partial<SiteConfigData>) });
      }

      const { data: projectRows } = await supabase
        .from('projects')
        .select('*')
        .order('sort_order', { ascending: true });

      if (projectRows && projectRows.length > 0) {
        setProjects(projectRows.map(mapRowToProject));
      }
    }
    loadFromSupabase();
  }, []);

  const handleSaveConfig = async (next: SiteConfigData) => {
    setConfig(next);
    if (supabase) {
      await supabase
        .from('site_config')
        .upsert({ id: 'main', data: next, updated_at: new Date().toISOString() });
    }
  };

  const handleUpsertProject = async (project: ProjectItem) => {
    setProjects((prev) => {
      const exists = prev.some((p) => p.id === project.id);
      return exists
        ? prev.map((p) => (p.id === project.id ? project : p))
        : [...prev, project];
    });
    if (supabase) {
      await supabase.from('projects').upsert(mapProjectToRow(project));
    }
  };

  const handleDeleteProject = async (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    if (supabase) {
      await supabase.from('projects').delete().eq('id', id);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col">
          <Navbar fullName={config.fullName} />
          <div className="flex-1">
            <Routes>
              <Route
                path="/"
                element={<HomePage config={config} projects={projects} />}
              />
              <Route
                path="/projets"
                element={
                  <ProjectsPage
                    projects={projects}
                    categories={config.categories}
                  />
                }
              />
              <Route
                path="/projets/:slug"
                element={<ProjectDetailPage projects={projects} />}
              />
              <Route path="/a-propos" element={<AboutPage config={config} />} />
              <Route path="/cv" element={<CvPage config={config} />} />
              <Route
                path="/recommandations"
                element={<RecommendationsPage config={config} />}
              />
              <Route path="/contact" element={<ContactPage config={config} />} />
              <Route
                path="/admin"
                element={
                  <AdminPage
                    config={config}
                    projects={projects}
                    onSaveConfig={handleSaveConfig}
                    onUpsertProject={handleUpsertProject}
                    onDeleteProject={handleDeleteProject}
                  />
                }
              />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </div>
          <Footer config={config} />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
