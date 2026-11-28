import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import type { Profile } from '../types/portfolio';

interface FooterProps {
  profile: Profile;
}

export function Footer({ profile }: FooterProps) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="footer__top">
            <div>
              <a className="brand" href="#top" style={{ color: '#f4fbfe' }}>
                <span className="brand__badge" aria-hidden="true">
                  A
                </span>
                <span>{profile.full_name}</span>
              </a>
              <p style={{ margin: '10px 0 0', fontSize: '0.94rem', color: '#9ed0df' }}>
                Data Analyst &amp; UI/UX Designer · S1 Sistem Informasi UIN Imam Bonjol Padang
              </p>
            </div>

            <nav className="footer__links" aria-label="Tautan footer">
              <a href="#tentang">Tentang</a>
              <a href="#keahlian">Keahlian</a>
              <a href="#pengalaman">Pengalaman</a>
              <a href="#proyek">Proyek</a>
              <a href="#pendidikan">Pendidikan</a>
              <a href="#kontak">Kontak</a>
              {profile.email && <a href={`mailto:${profile.email}`}>Email</a>}
              {profile.linkedin_url && (
                <a href={profile.linkedin_url} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              )}
            </nav>
          </div>

          <div className="footer__bottom">
            <span>&copy; 2026 {profile.full_name}. Seluruh hak cipta dilindungi.</span>
            <span>Dibangun dengan Vite, React, Framer Motion &amp; Supabase · Palet Luna</span>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {showTop && (
          <motion.a
            href="#top"
            className="back-to-top"
            aria-label="Kembali ke atas"
            title="Kembali ke atas"
            initial={{ opacity: 0, scale: 0.8, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 16 }}
            transition={{ duration: 0.22 }}
          >
            <ArrowUp size={20} />
          </motion.a>
        )}
      </AnimatePresence>
    </>
  );
}
