import { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Layers, MousePointer2, Sparkles } from 'lucide-react';

const SALES_DATA = [
  { label: 'Jan', value: 842, pct: 64 },
  { label: 'Feb', value: 965, pct: 74 },
  { label: 'Mar', value: 1120, pct: 86 },
  { label: 'Apr', value: 984, pct: 75 },
  { label: 'Mei', value: 1296, pct: 98 },
  { label: 'Jun', value: 1116, pct: 85 },
];

/**
 * Hero ambient SVG data-pipeline motion graphic with animated signal pulses.
 */
export function HeroPipelineGraphic() {
  return (
    <svg
      className="hero__pipeline-svg"
      viewBox="0 0 1440 900"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="lunaStream" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#A7EBF2" stopOpacity="0" />
          <stop offset="50%" stopColor="#A7EBF2" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#54ACBF" stopOpacity="0" />
        </linearGradient>
      </defs>

      <motion.path
        d="M -60 220 C 260 190, 420 340, 740 280 C 1020 228, 1210 120, 1520 180"
        stroke="url(#lunaStream)"
        strokeWidth="1.5"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.7 }}
        transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M -80 680 C 240 610, 480 760, 820 650 C 1100 560, 1260 700, 1520 620"
        stroke="url(#lunaStream)"
        strokeWidth="1.2"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.55 }}
        transition={{ duration: 2.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Animated pulse node traveling across data curve */}
      <motion.circle
        r="4"
        fill="#A7EBF2"
        initial={{ cx: 120, cy: 230, opacity: 0 }}
        animate={{
          cx: [120, 440, 740, 1080, 1380],
          cy: [230, 290, 280, 185, 165],
          opacity: [0, 1, 1, 1, 0],
        }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'linear' }}
      />
      <motion.circle
        r="3.5"
        fill="#54ACBF"
        initial={{ cx: 140, cy: 660, opacity: 0 }}
        animate={{
          cx: [140, 500, 820, 1140, 1400],
          cy: [660, 710, 650, 620, 635],
          opacity: [0, 0.9, 0.9, 0.9, 0],
        }}
        transition={{ duration: 7.5, delay: 1.2, repeat: Infinity, ease: 'linear' }}
      />
    </svg>
  );
}

/**
 * Interactive accessible Bar + Trend Line motion graphic visualizing Agni's 6.323 sales transactions analysis.
 */
export function SalesAnalyticsGraphic() {
  const [activeIdx, setActiveIdx] = useState(4);
  const current = SALES_DATA[activeIdx];

  const barWidth = 42;
  const gap = 28;
  const startX = 36;
  const baseY = 178;
  const maxH = 128;

  const linePoints = SALES_DATA.map((d, i) => {
    const x = startX + i * (barWidth + gap) + barWidth / 2;
    const y = baseY - (d.pct / 100) * maxH - 12;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="glass-card chart-card">
      <div className="chart-card__top">
        <div>
          <h3 className="chart-card__title">Visualisasi 6.323 Transaksi Penjualan</h3>
          <p className="chart-card__sub">Python · Matplotlib · SQL · Looker Studio (interaktif — klik/sorot batang)</p>
        </div>
        <span className="chart-pill">
          <BarChart3 size={15} aria-hidden="true" />
          6.323 baris data
        </span>
      </div>

      <div className="chart-svg-wrap">
        <svg
          viewBox="0 0 460 212"
          width="100%"
          role="img"
          aria-label="Grafik batang interaktif distribusi 6.323 transaksi penjualan dari Januari hingga Juni"
        >
          <defs>
            <linearGradient id="barActive" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#A7EBF2" />
              <stop offset="100%" stopColor="#26658C" />
            </linearGradient>
            <linearGradient id="barIdle" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#54ACBF" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#023859" stopOpacity="0.85" />
            </linearGradient>
          </defs>

          {/* Horizontal reference grid */}
          {[42, 88, 134, 178].map((y) => (
            <line
              key={y}
              x1="20"
              y1={y}
              x2="444"
              y2={y}
              stroke="rgba(167, 235, 242, 0.14)"
              strokeDasharray="4 4"
            />
          ))}

          {/* Trend curve */}
          <motion.polyline
            points={linePoints}
            fill="none"
            stroke="#A7EBF2"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.9 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Interactive Bars */}
          {SALES_DATA.map((item, i) => {
            const x = startX + i * (barWidth + gap);
            const h = (item.pct / 100) * maxH;
            const y = baseY - h;
            const isActive = i === activeIdx;

            return (
              <g
                key={item.label}
                tabIndex={0}
                role="button"
                aria-label={`${item.label}: ${item.value} transaksi`}
                style={{ cursor: 'pointer', outline: 'none' }}
                onMouseEnter={() => setActiveIdx(i)}
                onFocus={() => setActiveIdx(i)}
                onClick={() => setActiveIdx(i)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIdx(i);
                  }
                }}
              >
                <motion.rect
                  x={x}
                  width={barWidth}
                  rx="8"
                  fill={isActive ? 'url(#barActive)' : 'url(#barIdle)'}
                  stroke={isActive ? '#A7EBF2' : 'rgba(167,235,242,0.22)'}
                  strokeWidth={isActive ? 1.5 : 1}
                  initial={{ y: baseY, height: 0 }}
                  whileInView={{ y, height: h }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.75, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.circle
                  cx={x + barWidth / 2}
                  cy={y - 12}
                  r={isActive ? 5.5 : 3.5}
                  fill={isActive ? '#A7EBF2' : '#54ACBF'}
                  stroke="#011C40"
                  strokeWidth="2"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.45 + i * 0.08 }}
                />
                <text
                  x={x + barWidth / 2}
                  y="198"
                  textAnchor="middle"
                  fill={isActive ? '#A7EBF2' : '#8CC2D4'}
                  fontSize="12"
                  fontWeight={isActive ? '700' : '500'}
                >
                  {item.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="chart-readout">
        <span>
          Periode terpilih: <strong>{current.label}</strong>
        </span>
        <span style={{ color: 'var(--text-accent)', fontWeight: 700 }}>
          {current.value.toLocaleString('id-ID')} transaksi ({current.pct}% kapasitas puncak)
        </span>
      </div>
    </div>
  );
}

/**
 * Interactive Figma UI/UX Wireframe Motion Graphic for the Experience section.
 */
export function FigmaWireframeGraphic() {
  return (
    <div className="glass-card">
      <div className="chart-card__top" style={{ marginBottom: 18 }}>
        <div>
          <h3 className="chart-card__title">Alur Kerja UI/UX &amp; Prototyping</h3>
          <p className="chart-card__sub">Komponen sistem desain, grid responsif, dan serah terima Figma</p>
        </div>
        <span className="chart-pill">
          <Layers size={15} aria-hidden="true" />
          Figma System
        </span>
      </div>

      <div className="figma-motion">
        <svg
          viewBox="0 0 420 265"
          width="100%"
          role="img"
          aria-label="Ilustrasi gerak antarmuka desain wireframe dan kursor komponen Figma"
        >
          {/* Artboard frame */}
          <rect
            x="16"
            y="24"
            width="388"
            height="224"
            rx="14"
            fill="rgba(2, 56, 89, 0.55)"
            stroke="rgba(167, 235, 242, 0.35)"
            strokeWidth="1.2"
          />
          <text x="24" y="16" fill="#A7EBF2" fontSize="11" fontWeight="600">
            Desktop / Portal Kursus · 1440
          </text>

          {/* Header wireframe */}
          <rect x="34" y="42" width="352" height="24" rx="6" fill="rgba(167, 235, 242, 0.12)" />
          <circle cx="48" cy="54" r="5" fill="#A7EBF2" />
          <rect x="296" y="48" width="78" height="12" rx="6" fill="#54ACBF" />

          {/* Animated hero wireframe blocks */}
          <motion.rect
            x="34"
            y="80"
            width="172"
            height="14"
            rx="4"
            fill="#A7EBF2"
            initial={{ scaleX: 0.4, opacity: 0.5 }}
            whileInView={{ scaleX: 1, opacity: 0.95 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: '34px 87px' }}
          />
          <rect x="34" y="102" width="144" height="8" rx="4" fill="rgba(167, 235, 242, 0.4)" />
          <rect x="34" y="116" width="122" height="8" rx="4" fill="rgba(167, 235, 242, 0.28)" />
          <rect x="34" y="136" width="84" height="22" rx="11" fill="#54ACBF" />

          {/* Preview image frame */}
          <motion.rect
            x="224"
            y="80"
            width="162"
            height="86"
            rx="10"
            fill="rgba(84, 172, 191, 0.24)"
            stroke="#A7EBF2"
            strokeWidth="1"
            strokeDasharray="4 3"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Bottom 3 cards */}
          {[0, 1, 2].map((idx) => (
            <motion.rect
              key={idx}
              x={34 + idx * 121}
              y="182"
              width="110"
              height="48"
              rx="10"
              fill="rgba(167, 235, 242, 0.1)"
              stroke="rgba(167, 235, 242, 0.28)"
              initial={{ y: 196, opacity: 0 }}
              whileInView={{ y: 182, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 + idx * 0.1 }}
            />
          ))}

          {/* Floating collaborator cursor */}
          <motion.g
            animate={{ x: [0, 128, 72, 0], y: [0, -34, 48, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          >
            <g transform="translate(150, 130)">
              <path
                d="M0 0 L13 5 L7 8 L5 14 Z"
                fill="#A7EBF2"
                stroke="#011C40"
                strokeWidth="1.2"
              />
              <rect x="11" y="11" width="54" height="18" rx="9" fill="#011C40" stroke="#A7EBF2" strokeWidth="1" />
              <text x="38" y="23" textAnchor="middle" fill="#A7EBF2" fontSize="9.5" fontWeight="700">
                Agni · UI
              </text>
            </g>
          </motion.g>
        </svg>
      </div>

      <div className="chart-readout" style={{ marginTop: 16 }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
          <MousePointer2 size={15} aria-hidden="true" />
          Wireframe → Prototype → Handoff
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--text-accent)', fontWeight: 600 }}>
          <Sparkles size={14} aria-hidden="true" />
          Responsif 360px–1440px
        </span>
      </div>
    </div>
  );
}

/**
 * Animated SVG circular ring gauge for Agni's 3.74 / 4.00 GPA.
 */
export function GpaRingGauge({ gpa = '3,74' }: { gpa?: string }) {
  const numeric = parseFloat(gpa.replace(',', '.')) || 3.74;
  const pct = Math.min(1, Math.max(0, numeric / 4));
  const r = 48;
  const c = 2 * Math.PI * r;
  const targetOffset = c * (1 - pct);

  return (
    <div style={{ position: 'relative', width: 120, height: 120, flex: 'none' }}>
      <svg viewBox="0 0 120 120" width="120" height="120" role="img" aria-label={`Indeks Prestasi Kumulatif ${gpa} dari 4,00`}>
        <defs>
          <linearGradient id="gpaGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#A7EBF2" />
            <stop offset="100%" stopColor="#54ACBF" />
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r={r} fill="none" stroke="rgba(167, 235, 242, 0.16)" strokeWidth="9" />
        <motion.circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke="url(#gpaGrad)"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          whileInView={{ strokeDashoffset: targetOffset }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          transform="rotate(-90 60 60)"
        />
      </svg>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, lineHeight: 1 }}>
          {gpa}
        </span>
        <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: 3 }}>dari 4,00</span>
      </div>
    </div>
  );
}

