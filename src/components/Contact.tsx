import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Download, ExternalLink, Mail, MapPin, Send } from 'lucide-react';
import { getSupabaseClient, isSupabaseConfigured } from '../lib/supabase';
import type { Profile } from '../types/portfolio';

interface ContactProps {
  profile: Profile;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function ContactSection({ profile }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string; topic?: string; message?: string }>({});
  const [status, setStatus] = useState<{ type: 'idle' | 'sending' | 'ok' | 'err'; text: string }>({
    type: 'idle',
    text: '',
  });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (honeypot.trim().length > 0) return;

    const nextErrors: { name?: string; email?: string; topic?: string; message?: string } = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Tulis nama lengkap Anda.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Tulis alamat email yang valid (dengan tanda @).';
    }
    if (topic.trim().length < 2) {
      nextErrors.topic = 'Tulis topik pesan, misalnya rekrutmen atau proyek UI/UX.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Tulis pesan minimal 10 karakter agar kebutuhan Anda jelas.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstId = nextErrors.name
        ? 'f-name'
        : nextErrors.email
          ? 'f-email'
          : nextErrors.topic
            ? 'f-topic'
            : 'f-message';
      document.getElementById(firstId)?.focus();
      setStatus({ type: 'err', text: 'Periksa kolom yang ditandai sebelum mengirim pesan.' });
      return;
    }

    if (!isSupabaseConfigured) {
      setStatus({
        type: 'err',
        text: 'Konfigurasi Supabase belum aktif di .env.local. Isi VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY.',
      });
      return;
    }

    setStatus({ type: 'sending', text: 'Menyimpan pesan Anda ke Supabase...' });

    try {
      const supabase = await getSupabaseClient();
      if (!supabase) throw new Error('Supabase belum siap');

      const fullMessage = topic.trim() ? `[${topic.trim()}] ${message.trim()}` : message.trim();
      const { error } = await supabase.from('messages').insert({
        name: name.trim().slice(0, 120),
        email: email.trim().slice(0, 160),
        message: fullMessage.slice(0, 2000),
      });

      if (error) throw error;

      setName('');
      setEmail('');
      setTopic('');
      setMessage('');
      setErrors({});
      setStatus({
        type: 'ok',
        text: 'Pesan berhasil tersimpan! Terima kasih sudah menghubungi — Agni akan segera membalas ke email Anda.',
      });
    } catch {
      setStatus({
        type: 'err',
        text: 'Pesan belum tersimpan. Pastikan tabel messages sudah dibuat melalui supabase/schema.sql di Supabase.',
      });
    }
  }

  return (
    <section className="section section--b" id="kontak" aria-labelledby="kontak-h">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <span className="section-tag">
            <Mail size={14} aria-hidden="true" />
            Kontak Langsung
          </span>
          <h2 className="section-title" id="kontak-h">
            Mari diskusikan peran data atau desain antarmuka Anda
          </h2>
          <p className="section-desc">
            Kirim pesan langsung melalui formulir di samping — setiap pesan masuk tersimpan otomatis di database
            Supabase.
          </p>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <div className="contact-list">
              {profile.email && (
                <a className="contact-item" href={`mailto:${profile.email}`}>
                  <span className="contact-item__icon" aria-hidden="true">
                    <Mail size={20} />
                  </span>
                  <div>
                    <span style={{ display: 'block', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      Email Langsung
                    </span>
                    <strong>{profile.email}</strong>
                  </div>
                </a>
              )}

              {profile.linkedin_url && (
                <a className="contact-item" href={profile.linkedin_url} target="_blank" rel="noreferrer">
                  <span className="contact-item__icon" aria-hidden="true">
                    <ExternalLink size={20} />
                  </span>
                  <div>
                    <span style={{ display: 'block', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      LinkedIn
                    </span>
                    <strong>linkedin.com/in/agniilmianaya</strong>
                  </div>
                </a>
              )}

              <a className="contact-item" href={profile.cv_url} download>
                <span className="contact-item__icon" aria-hidden="true">
                  <Download size={20} />
                </span>
                <div>
                  <span style={{ display: 'block', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    Ringkasan CV ATS
                  </span>
                  <strong>Unduh CV Agni I&apos;lmi Anaya (PDF)</strong>
                </div>
              </a>

              <div className="contact-item">
                <span className="contact-item__icon" aria-hidden="true">
                  <MapPin size={20} />
                </span>
                <div>
                  <span style={{ display: 'block', fontSize: '0.82rem', color: 'var(--text-muted)' }}>Lokasi</span>
                  <strong>{profile.location}</strong>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="glass-card"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
          >
            <form onSubmit={handleSubmit} noValidate>
              <div className="contact-honeypot" aria-hidden="true">
                <label htmlFor="f-website">Situs web</label>
                <input
                  id="f-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="form-grid">
                <div className="field">
                  <label htmlFor="f-name">Nama Lengkap</label>
                  <input
                    id="f-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Nama Anda atau perusahaan"
                    maxLength={120}
                    required
                    aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby={errors.name ? 'f-name-err' : undefined}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  {errors.name && (
                    <p className="field__error" id="f-name-err">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="f-email">Email</label>
                  <input
                    id="f-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="nama@perusahaan.com"
                    maxLength={160}
                    required
                    aria-invalid={errors.email ? 'true' : undefined}
                    aria-describedby={errors.email ? 'f-email-err' : undefined}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  {errors.email && (
                    <p className="field__error" id="f-email-err">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="field field--full">
                  <label htmlFor="f-topic">Topik</label>
                  <input
                    id="f-topic"
                    name="topic"
                    type="text"
                    placeholder="Rekrutmen Data Analyst / Proyek Desain UI/UX / Website"
                    maxLength={120}
                    required
                    aria-invalid={errors.topic ? 'true' : undefined}
                    aria-describedby={errors.topic ? 'f-topic-err' : undefined}
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                  />
                  {errors.topic && (
                    <p className="field__error" id="f-topic-err">
                      {errors.topic}
                    </p>
                  )}
                </div>

                <div className="field field--full">
                  <label htmlFor="f-message">Pesan</label>
                  <textarea
                    id="f-message"
                    name="message"
                    placeholder="Ceritakan singkat kebutuhan peran, jadwal, atau proyek yang ingin dibahas..."
                    maxLength={2000}
                    required
                    aria-invalid={errors.message ? 'true' : undefined}
                    aria-describedby={errors.message ? 'f-message-err' : undefined}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                  {errors.message && (
                    <p className="field__error" id="f-message-err">
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              <div style={{ marginTop: 22, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}>
                <button className="btn btn--primary" type="submit" disabled={status.type === 'sending'}>
                  <Send size={16} aria-hidden="true" />
                  {status.type === 'sending' ? 'Mengirim...' : 'Kirim Pesan'}
                </button>
                <span style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                  Tersimpan aman melalui Supabase RLS
                </span>
              </div>

              {status.text && (
                <p
                  className="form-status"
                  role="status"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    color: status.type === 'err' ? '#ff9f9f' : 'var(--text-accent)',
                  }}
                >
                  {status.type === 'ok' && <CheckCircle2 size={18} aria-hidden="true" />}
                  {status.text}
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
