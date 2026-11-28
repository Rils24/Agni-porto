import { motion } from 'framer-motion';
import { Award, Briefcase, Database, Download, MapPin, User } from 'lucide-react';
import type { Profile } from '../types/portfolio';
import { SalesAnalyticsGraphic } from './MotionGraphics';

interface AboutProps {
  profile: Profile;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function About({ profile }: AboutProps) {
  return (
    <section className="section section--a" id="tentang" aria-labelledby="tentang-h">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <span className="section-tag">
            <User size={14} aria-hidden="true" />
            Tentang Saya
          </span>
          <h2 className="section-title" id="tentang-h">
            Mengubah data mentah menjadi keputusan &amp; antarmuka yang jernih
          </h2>
          <p className="section-desc">
            Kombinasi latar belakang Sistem Informasi, ketelitian analisis data, dan kepekaan desain UI/UX membantu tim
            membangun produk digital yang terukur sekaligus nyaman digunakan.
          </p>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="glass-card"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: EASE }}
          >
            <h3 style={{ margin: '0 0 14px', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
              Ringkasan Profil
            </h3>
            <p style={{ margin: '0 0 18px', color: 'var(--text-secondary)' }}>{profile.summary}</p>
            <p style={{ margin: '0 0 22px', color: 'var(--text-secondary)' }}>
              Terbiasa bekerja mandiri maupun berkolaborasi lintas tim — mulai dari membersihkan ribuan baris data
              transaksi penjualan hingga menerjemahkan kebutuhan pengguna menjadi wireframe interaktif di Figma.
            </p>

            <div className="about-facts">
              <div className="fact-tile">
                <span className="fact-tile__k">
                  <Award size={14} aria-hidden="true" />
                  Akademik
                </span>
                <span className="fact-tile__v">S1 Sistem Informasi · IPK 3,74</span>
              </div>
              <div className="fact-tile">
                <span className="fact-tile__k">
                  <Database size={14} aria-hidden="true" />
                  Skala Data
                </span>
                <span className="fact-tile__v">6.323 Transaksi Penjualan</span>
              </div>
              <div className="fact-tile">
                <span className="fact-tile__k">
                  <MapPin size={14} aria-hidden="true" />
                  Domisili
                </span>
                <span className="fact-tile__v">{profile.location}</span>
              </div>
              <div className="fact-tile">
                <span className="fact-tile__k">
                  <Briefcase size={14} aria-hidden="true" />
                  Fokus Peran
                </span>
                <span className="fact-tile__v">Data Analyst · UI/UX · Web</span>
              </div>
            </div>

            <div style={{ marginTop: 24 }}>
              <a className="btn btn--secondary btn--sm" href={profile.cv_url} download>
                <Download size={16} aria-hidden="true" />
                Unduh CV ATS (PDF)
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
          >
            <SalesAnalyticsGraphic />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
