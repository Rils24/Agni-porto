import { useEffect, useState } from 'react';
import { initialPortfolioData } from '../data/seedData';
import { getSupabaseClient, isSupabaseConfigured } from '../lib/supabase';
import type { EducationItem, Experience, PortfolioData, Project, Skill } from '../types/portfolio';

const MONTHS_ID = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

function formatPeriod(start?: string | null, end?: string | null): string {
  if (!start) return '';
  const s = new Date(start);
  if (Number.isNaN(s.getTime())) return '';
  const startLabel = `${MONTHS_ID[s.getMonth()]} ${s.getFullYear()}`;
  if (!end) return `${startLabel}–Sekarang`;
  const e = new Date(end);
  if (Number.isNaN(e.getTime())) return startLabel;
  if (s.getFullYear() === e.getFullYear()) {
    return `${MONTHS_ID[s.getMonth()]}–${MONTHS_ID[e.getMonth()]} ${e.getFullYear()}`;
  }
  return `${s.getFullYear()}–${e.getFullYear()}`;
}

const ICON_BY_NAME: Record<string, { icon: string; iconClass?: string }> = {
  python: { icon: '/assets/icons/python.svg' },
  sql: { icon: '/assets/icons/sql.svg' },
  'looker studio': { icon: '/assets/icons/looker.svg', iconClass: 'ic-tall' },
  excel: { icon: '/assets/icons/xlsx.svg' },
  'microsoft excel': { icon: '/assets/icons/xlsx.svg' },
  figma: { icon: '/assets/icons/figma.svg', iconClass: 'ic-tall' },
  'visual studio code': { icon: '/assets/icons/visual-studio-code.svg' },
  spreadsheet: { icon: '/assets/icons/google-sheets.svg', iconClass: 'ic-tall' },
  'google sheets': { icon: '/assets/icons/google-sheets.svg', iconClass: 'ic-tall' },
  'microsoft word': { icon: '/assets/icons/docx.svg' },
  'microsoft powerpoint': { icon: '/assets/icons/pptx.svg' },
  powerpoint: { icon: '/assets/icons/pptx.svg' },
  supabase: { icon: '/assets/icons/supabase.svg' },
};

export function usePortfolioData(): PortfolioData {
  const [data, setData] = useState<PortfolioData>(initialPortfolioData);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    let active = true;

    async function load() {
      const supabase = await getSupabaseClient();
      if (!supabase) return;
      const [profileRes, expRes, skillRes, eduRes, projRes] = await Promise.all([
        supabase.from('profile').select('*').limit(1).maybeSingle(),
        supabase.from('experiences').select('*').order('sort_order', { ascending: true }),
        supabase.from('skills').select('*').order('sort_order', { ascending: true }),
        supabase.from('education').select('*').order('sort_order', { ascending: true }),
        supabase.from('projects').select('*').eq('is_published', true).order('sort_order', { ascending: true }),
      ]);

      if (!active) return;

      setData((prev) => {
        const nextProfile = profileRes.data
          ? {
              ...prev.profile,
              ...profileRes.data,
              email: profileRes.data.email || prev.profile.email,
              linkedin_url: profileRes.data.linkedin_url || prev.profile.linkedin_url,
              location:
                !profileRes.data.location || /Jorong Bukit Kili/i.test(profileRes.data.location)
                  ? prev.profile.location
                  : profileRes.data.location,
              photo_url: profileRes.data.photo_url || prev.profile.photo_url,
              cv_url: profileRes.data.cv_url || prev.profile.cv_url,
            }
          : prev.profile;

        const nextExperiences: Experience[] =
          expRes.data && expRes.data.length > 0
            ? expRes.data.map((row) => ({
                id: row.id,
                company: row.company,
                location: row.location || '',
                role: row.role,
                start_date: row.start_date,
                end_date: row.end_date,
                period_label: formatPeriod(row.start_date, row.end_date),
                description: row.description || '',
                sort_order: row.sort_order ?? 0,
              }))
            : prev.experiences;

        const nextSkills: Skill[] =
          skillRes.data && skillRes.data.length > 0
            ? skillRes.data.map((row) => {
                const match = ICON_BY_NAME[String(row.name || '').toLowerCase()];
                return {
                  id: row.id,
                  name: row.name,
                  category: row.category,
                  icon: match?.icon,
                  iconClass: match?.iconClass,
                  sort_order: row.sort_order ?? 0,
                };
              })
            : prev.skills;

        const nextEducation: EducationItem[] =
          eduRes.data && eduRes.data.length > 0
            ? eduRes.data.map((row) => ({
                id: row.id,
                type: row.type,
                institution: row.institution,
                title: row.title,
                start_date: row.start_date,
                end_date: row.end_date,
                period_label:
                  row.type === 'formal'
                    ? formatPeriod(row.start_date, row.end_date) || '2022–2026'
                    : 'Pelatihan',
                gpa: row.gpa ? (String(row.gpa).startsWith('IPK') ? row.gpa : `IPK ${row.gpa}`) : null,
                sort_order: row.sort_order ?? 0,
              }))
            : prev.education;

        const nextProjects: Project[] =
          projRes.data && projRes.data.length > 0
            ? projRes.data.map((row, idx) => {
                const fallback = prev.projects[idx % prev.projects.length];
                return {
                  id: row.id,
                  title: row.title,
                  description: row.description || '',
                  tech_stack: Array.isArray(row.tech_stack) ? row.tech_stack : [],
                  image_url: row.image_url || fallback.image_url,
                  image_alt: `${row.title} oleh ${nextProfile.full_name}`,
                  image_width: 1264,
                  image_height: 848,
                  live_url: row.live_url,
                  repo_url: row.repo_url,
                  is_published: row.is_published ?? true,
                  sort_order: row.sort_order ?? idx,
                };
              })
            : prev.projects;

        return {
          profile: nextProfile,
          experiences: nextExperiences,
          skills: nextSkills,
          education: nextEducation,
          projects: nextProjects,
        };
      });
    }

    load().catch(() => {
      /* Tetap menampilkan data awal jika koneksi Supabase tidak tersedia */
    });

    return () => {
      active = false;
    };
  }, []);

  return data;
}
