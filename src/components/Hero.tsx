import { motion } from 'framer-motion';
import { ArrowRight, Download, MapPin, Sparkles } from 'lucide-react';
import type { Profile } from '../types/portfolio';
import { HeroPipelineGraphic } from './MotionGraphics';

interface HeroProps {
  profile: Profile;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero({ profile }: HeroProps) {
  return (
    <section className="hero" id="top" aria-labelledby="hero-h">
      <div className="hero__aurora" aria-hidden="true">
        <div className="aurora-orb aurora-orb--1" />
        <div className="aurora-orb aurora-orb--2" />
        <div className="aurora-orb aurora-orb--3" />
      </div>
      <div className="hero__grid-bg" aria-hidden="true" />
      <HeroPipelineGraphic />

      <div className="container">
        <div className="hero__layout">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="hero__eyebrow">
              <span className="pulse-dot" aria-hidden="true" />
              <span>Terbuka untuk peluang kerja &amp; kolaborasi 2026</span>
            </div>

            <h1 className="hero__title" id="hero-h">
              {profile.full_name.split(' ').slice(0, 2).join(' ')}{' '}
              <span className="hero__title-accent">{profile.full_name.split(' ').slice(2).join(' ')}</span>
            </h1>

            <p className="hero__role">
              <Sparkles size={18} aria-hidden="true" />
              <span>Data Analyst &amp; UI/UX Designer</span>
            </p>

            <p className="hero__lead">
              Lulusan S1 Sistem Informasi UIN Imam Bonjol Padang (IPK 3,74) yang menggabungkan ketajaman analisis{' '}
              <strong>6.323 transaksi penjualan</strong> dengan Python &amp; SQL bersama perancangan antarmuka web di
              Figma.
            </p>

            <div className="hero__actions">
              <a className="btn btn--primary" href="#kontak">
                Hubungi Saya
                <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a className="btn btn--secondary" href="#proyek">
                Lihat Proyek
              </a>
              <a className="btn btn--ghost" href={profile.cv_url} download>
                <Download size={16} aria-hidden="true" />
                Unduh CV
              </a>
            </div>

            <div className="hero__metrics">
              <motion.div
                className="metric-glass"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.2, ease: EASE }}
              >
                <span className="metric-glass__val">3,74</span>
                <span className="metric-glass__label">IPK S1 Sistem Informasi</span>
              </motion.div>
              <motion.div
                className="metric-glass"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.3, ease: EASE }}
              >
                <span className="metric-glass__val">6.323</span>
                <span className="metric-glass__label">Transaksi diolah Python</span>
              </motion.div>
              <motion.div
                className="metric-glass"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.4, ease: EASE }}
              >
                <span className="metric-glass__val">Padang</span>
                <span className="metric-glass__label">
                  <MapPin size={12} style={{ display: 'inline', verticalAlign: '-1px', marginRight: 4 }} />
                  Sumatera Barat
                </span>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            className="hero__visual"
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
          >
            <div className="portrait-stage">
              <div className="portrait-ring" aria-hidden="true" />
              <div className="portrait-frame">
                <img
                  src={profile.photo_url}
                  alt={`Foto formal ${profile.full_name} mengenakan blazer hitam`}
                  width={707}
                  height={942}
                  fetchPriority="high"
                />
              </div>

              <motion.div
                className="float-chip float-chip--tl"
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span className="float-chip__icon" aria-hidden="true">
                  <img src="/assets/icons/python.svg" alt="" width={22} height={22} />
                </span>
                <div>
                  <span className="float-chip__title">Data Analytics</span>
                  <span className="float-chip__sub">Python · SQL · Looker</span>
                </div>
              </motion.div>

              <motion.div
                className="float-chip float-chip--br"
                animate={{ y: [0, 7, 0] }}
                transition={{ duration: 5.2, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span className="float-chip__icon" aria-hidden="true">
                  <img src="/assets/icons/figma.svg" alt="" width={22} height={22} />
                </span>
                <div>
                  <span className="float-chip__title">UI/UX &amp; Web</span>
                  <span className="float-chip__sub">Figma · Prototyping</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
