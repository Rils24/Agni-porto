import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, Building2, MapPin } from 'lucide-react';
import type { Experience, Profile } from '../types/portfolio';
import { FigmaWireframeGraphic } from './MotionGraphics';

interface ExperienceProps {
  experiences: Experience[];
  profile: Profile;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function ExperienceSection({ experiences }: ExperienceProps) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const railScaleY = useSpring(scrollYProgress, { stiffness: 160, damping: 28 });

  return (
    <section className="section section--a" id="pengalaman" aria-labelledby="pengalaman-h">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <span className="section-tag">
            <Briefcase size={14} aria-hidden="true" />
            Pengalaman Kerja
          </span>
          <h2 className="section-title" id="pengalaman-h">
            Perjalanan proyek desain antarmuka &amp; magang instansi
          </h2>
          <p className="section-desc">
            Pengalaman nyata mengerjakan perancangan UI/UX berbasis tim di Padang serta praktik magang di BBLSDM
            Komdigi Medan.
          </p>
        </motion.div>

        <div className="exp-layout">
          <div className="timeline" ref={timelineRef}>
            <div className="timeline__track" aria-hidden="true" />
            <motion.div className="timeline__progress" style={{ scaleY: railScaleY }} aria-hidden="true" />

            {experiences.map((exp, idx) => (
              <motion.article
                key={exp.id}
                className="timeline-item glass-card"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: idx * 0.12, ease: EASE }}
              >
                <span className="timeline-item__dot" aria-hidden="true" />
                <div className="timeline-item__head">
                  <h3 className="timeline-item__role">{exp.role}</h3>
                  <span className="timeline-item__period">{exp.period_label}</span>
                </div>
                <div className="timeline-item__org">
                  <Building2 size={15} aria-hidden="true" />
                  <span>{exp.company}</span>
                  <span style={{ opacity: 0.5 }}>·</span>
                  <MapPin size={14} aria-hidden="true" />
                  <span>{exp.location}</span>
                </div>
                <p className="timeline-item__desc">{exp.description}</p>
              </motion.article>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.12, ease: EASE }}
          >
            <FigmaWireframeGraphic />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
