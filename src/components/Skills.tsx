import { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart2, Cpu, Layers, Palette, Pause, Play, Users } from 'lucide-react';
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

function SkillCard({ skill }: { skill: Skill }) {
  return (
    <div className="skill-card skill-card--marquee">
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
    </div>
  );
}

function MarqueeRow({
  items,
  reverse = false,
  paused = false,
  durationSec = 32,
}: {
  items: Skill[];
  reverse?: boolean;
  paused?: boolean;
  durationSec?: number;
}) {
  return (
    <div className={`skills-marquee__viewport${paused ? ' is-paused' : ''}`}>
      <div
        className={`skills-marquee__track${reverse ? ' skills-marquee__track--reverse' : ''}`}
        style={{ ['--marquee-duration' as string]: `${durationSec}s` }}
      >
        <div className="skills-marquee__group">
          {items.map((skill) => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </div>
        <div className="skills-marquee__group" aria-hidden="true">
          {items.map((skill) => (
            <SkillCard key={`${skill.id}-dup`} skill={skill} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function Skills({ skills }: SkillsProps) {
  const [filter, setFilter] = useState<'all' | SkillCategory>('all');
  const [paused, setPaused] = useState(false);

  const visible = filter === 'all' ? skills : skills.filter((s) => s.category === filter);
  const useTwoRows = visible.length >= 10;
  const mid = Math.ceil(visible.length / 2);
  const rowOne = useTwoRows ? visible.slice(0, mid) : visible;
  const rowTwo = useTwoRows ? visible.slice(mid) : [];
  const shouldAnimate = visible.length >= 5;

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
            Filter berdasarkan kategori atau arahkan kursor pada kartu untuk menjeda pergerakan horizontal.
          </p>
        </motion.div>

        <div className="skills-toolbar">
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

          {shouldAnimate && (
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
            >
              {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
              <span>{paused ? 'Lanjutkan' : 'Jeda gerak'}</span>
            </button>
          )}
        </div>

        {shouldAnimate ? (
          <div className="skills-marquee" key={filter}>
            <MarqueeRow
              items={rowOne}
              paused={paused}
              durationSec={Math.max(24, rowOne.length * 3.4)}
            />
            {rowTwo.length > 0 && (
              <MarqueeRow
                items={rowTwo}
                reverse
                paused={paused}
                durationSec={Math.max(26, rowTwo.length * 3.6)}
              />
            )}
          </div>
        ) : (
          <div className="skills-row-static" key={filter}>
            {visible.map((skill) => (
              <SkillCard key={skill.id} skill={skill} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
