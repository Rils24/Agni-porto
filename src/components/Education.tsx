import { motion } from 'framer-motion';
import { Award, BookOpen, GraduationCap } from 'lucide-react';
import type { EducationItem } from '../types/portfolio';
import { GpaRingGauge } from './MotionGraphics';

interface EducationProps {
  education: EducationItem[];
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function EducationSection({ education }: EducationProps) {
  const formal = education.find((e) => e.type === 'formal') || education[0];
  const trainings = education.filter((e) => e.type === 'training');

  return (
    <section className="section section--a" id="pendidikan" aria-labelledby="pendidikan-h">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <span className="section-tag">
            <GraduationCap size={14} aria-hidden="true" />
            Pendidikan &amp; Pelatihan
          </span>
          <h2 className="section-title" id="pendidikan-h">
            Fondasi akademik Sistem Informasi &amp; pelatihan intensif
          </h2>
          <p className="section-desc">
            Memadukan kurikulum S1 Sistem Informasi dengan program pelatihan khusus Data Analyst dan Backend Website
            Development.
          </p>
        </motion.div>

        <div className="edu-grid">
          {formal && (
            <motion.div
              className="glass-card gpa-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <div className="gpa-hero">
                <GpaRingGauge gpa={formal.gpa ? formal.gpa.replace(/^IPK\s*/i, '') : '3,74'} />
                <div>
                  <span className="chart-pill" style={{ marginBottom: 10 }}>
                    {formal.period_label}
                  </span>
                  <h3 style={{ margin: '0 0 6px', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
                    {formal.title}
                  </h3>
                  <p style={{ margin: 0, color: 'var(--text-accent)', fontWeight: 600 }}>{formal.institution}</p>
                </div>
              </div>

              <div className="chart-readout">
                <span>Fokus studi</span>
                <strong style={{ color: 'var(--text-accent)' }}>Basis Data · Analisis Sistem · UI/UX · Web</strong>
              </div>
            </motion.div>
          )}

          <div className="training-list">
            {trainings.map((item, idx) => (
              <motion.div
                key={item.id}
                className="training-item"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: EASE }}
              >
                <div className="training-item__left">
                  <span className="training-item__icon" aria-hidden="true">
                    {idx % 2 === 0 ? <Award size={20} /> : <BookOpen size={20} />}
                  </span>
                  <div>
                    <h3 className="training-item__title">{item.title}</h3>
                    <span className="training-item__inst">{item.institution}</span>
                  </div>
                </div>
                <span className="tech-tag">{item.period_label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
