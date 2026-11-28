import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BarChart2, Cpu, Layers, Palette, Sparkles, Users } from 'lucide-react';
import type { Skill, SkillCategory } from '../types/portfolio';

interface SkillsProps {
  skills: Skill[];
}

const CATEGORIES: { key: 'all' | SkillCategory; label: string }[] = [
  { key: 'all', label: 'Semua' },
  { key: 'data', label: 'Data Analysis' },
  { key: 'design', label: 'Desain UI/UX' },
  { key: 'tools', label: 'Perangkat' },
  { key: 'soft', label: 'Soft Skill' },
];

const CAT_LABEL: Record<SkillCategory, string> = {
  data: 'Data Analysis',
  design: 'Desain UI/UX',
  tools: 'Perangkat Kerja',
  soft: 'Soft Skill',
};

function FallbackIcon({ category }: { category: SkillCategory }) {
  if (category === 'data') return <BarChart2 size={20} aria-hidden="true" />;
  if (category === 'design') return <Palette size={20} aria-hidden="true" />;
  if (category === 'tools') return <Cpu size={20} aria-hidden="true" />;
  return <Users size={20} aria-hidden="true" />;
}

export function Skills({ skills }: SkillsProps) {
  const [filter, setFilter] = useState<'all' | SkillCategory>('all');
  const visible = filter === 'all' ? skills : skills.filter((s) => s.category === filter);

  return (
    <section className="section section--b" id="keahlian" aria-labelledby="keahlian-h">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">
            <Layers size={14} aria-hidden="true" />
            Keahlian &amp; Perangkat
          </span>
          <h2 className="section-title" id="keahlian-h">
            Kompetensi teknis data, desain antarmuka, dan kolaborasi tim
          </h2>
          <p className="section-desc">
            Filter berdasarkan kategori untuk melihat alat analisis data, perangkat desain, dan keahlian kerja yang
            digunakan di berbagai proyek.
          </p>
        </motion.div>

        <div className="filter-tabs" role="tablist" aria-label="Kategori keahlian">
          {CATEGORIES.map((cat) => {
            const isActive = filter === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-tab${isActive ? ' filter-tab--active' : ''}`}
                onClick={() => setFilter(cat.key)}
              >
                {isActive && (
                  <motion.span
                    layoutId="skillFilterPill"
                    className="filter-tab__bg"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {cat.label}
              </button>
            );
          })}
        </div>

        <motion.div className="skills-grid" layout>
          <AnimatePresence mode="popLayout">
            {visible.map((skill, idx) => (
              <motion.div
                key={skill.id}
                layout
                className="skill-card"
                initial={{ opacity: 0, scale: 0.92, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.28, delay: Math.min(idx * 0.025, 0.25) }}
              >
                <span className="skill-card__icon" aria-hidden="true">
                  {skill.icon ? (
                    <img src={skill.icon} alt="" width={26} height={26} loading="lazy" />
                  ) : (
                    <FallbackIcon category={skill.category} />
                  )}
                </span>
                <div>
                  <span className="skill-card__name">{skill.name}</span>
                  <span className="skill-card__cat">{CAT_LABEL[skill.category]}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <p style={{ marginTop: 22, fontSize: '0.88rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Sparkles size={15} aria-hidden="true" />
          Seluruh keterampilan disinkronkan dengan tabel <code>skills</code> di Supabase.
        </p>
      </div>
    </section>
  );
}
