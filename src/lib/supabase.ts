import { createClient } from '@supabase/supabase-js';
import type { ProjectItem } from '../data/seedData';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null;

export function mapRowToProject(row: Record<string, any>): ProjectItem {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    category: String(row.category),
    role: String(row.role),
    period: String(row.period ?? ''),
    context: String(row.context ?? ''),
    problematic: String(row.problematic ?? ''),
    missions: Array.isArray(row.missions) ? row.missions : [],
    creativeReflection: String(row.creative_reflection ?? ''),
    tools: Array.isArray(row.tools) ? row.tools : [],
    results: String(row.results ?? ''),
    coverUrl: String(row.cover_url ?? ''),
    videoUrl: String(row.video_url ?? ''),
    galleryUrls: Array.isArray(row.gallery_urls) ? row.gallery_urls : [],
    featured: Boolean(row.featured),
    visible: row.visible !== false,
    sortOrder: Number(row.sort_order ?? 0),
    layoutVariant:
      row.layout_variant === 'media-first' || row.layout_variant === 'case-grid'
        ? row.layout_variant
        : 'editorial',
  };
}

export function mapProjectToRow(p: ProjectItem) {
  return {
    id: p.id,
    slug: p.slug,
    title: p.title,
    category: p.category,
    role: p.role,
    period: p.period,
    context: p.context,
    problematic: p.problematic,
    missions: p.missions,
    creative_reflection: p.creativeReflection,
    tools: p.tools,
    results: p.results,
    cover_url: p.coverUrl,
    video_url: p.videoUrl,
    gallery_urls: p.galleryUrls,
    featured: p.featured,
    visible: p.visible,
    sort_order: p.sortOrder,
    layout_variant: p.layoutVariant,
    updated_at: new Date().toISOString(),
  };
}
