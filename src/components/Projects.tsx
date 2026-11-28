import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Code2, ExternalLink, FolderKanban, X } from 'lucide-react';
import type { Project } from '../types/portfolio';

interface ProjectsProps {
  projects: Project[];
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function Projects({ projects }: ProjectsProps) {
  const [selected, setSelected] = useState<Project | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  return (
    <section className="section section--b" id="proyek" aria-labelledby="proyek-h">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <span className="section-tag">
            <FolderKanban size={14} aria-hidden="true" />
            Proyek Pilihan
          </span>
          <h2 className="section-title" id="proyek-h">
            Studi kasus analisis data dan desain antarmuka web
          </h2>
          <p className="section-desc">
            Klik kartu proyek mana saja untuk membuka pratinjau detail, daftar teknologi, dan tautan proyek dari tabel{' '}
            <code>projects</code> Supabase.
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, idx) => (
            <motion.article
              key={project.id}
              className="glass-card project-card"
              tabIndex={0}
              role="button"
              aria-label={`Lihat detail proyek ${project.title}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.1, ease: EASE }}
              whileHover={{ y: -6 }}
              onClick={() => setSelected(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelected(project);
                }
              }}
            >
              <div className="project-card__media">
                <img
                  src={project.image_url}
                  alt={project.image_alt}
                  width={project.image_width}
                  height={project.image_height}
                  loading="lazy"
                />
                <span className="project-card__badge">Proyek 0{idx + 1}</span>
              </div>

              <div className="project-card__body">
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.description}</p>
                <div className="tech-tags">
                  {project.tech_stack.map((tech) => (
                    <span className="tech-tag" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="project-card__footer">
                  <span>Lihat detail studi kasus</span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="modal-panel"
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.26, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-panel__media">
                <img src={selected.image_url} alt={selected.image_alt} />
                <button
                  type="button"
                  className="modal-panel__close"
                  aria-label="Tutup pratinjau proyek"
                  onClick={() => setSelected(null)}
                >
                  <X size={20} />
                </button>
              </div>
              <div className="modal-panel__body">
                <h3
                  id="modal-project-title"
                  style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.65rem' }}
                >
                  {selected.title}
                </h3>
                <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                  {selected.description}
                </p>
                <div className="tech-tags">
                  {selected.tech_stack.map((tech) => (
                    <span className="tech-tag" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, paddingTop: 8 }}>
                  {selected.live_url && (
                    <a
                      className="btn btn--primary btn--sm"
                      href={selected.live_url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <ExternalLink size={15} aria-hidden="true" />
                      Buka Demo Live
                    </a>
                  )}
                  {selected.repo_url && (
                    <a
                      className="btn btn--secondary btn--sm"
                      href={selected.repo_url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Code2 size={15} aria-hidden="true" />
                      Lihat Repository
                    </a>
                  )}
                  <a
                    className="btn btn--ghost"
                    href="#kontak"
                    onClick={() => setSelected(null)}
                  >
                    Diskusikan proyek serupa
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
