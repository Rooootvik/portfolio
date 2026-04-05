import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import dynamic from 'next/dynamic';

const Avatar3D = dynamic(() => import('./Avatar3D'), {
  ssr: false,
  loading: () => (
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <div style={{
        width: 80,
        height: 80,
        borderRadius: '50%',
        border: '2px solid transparent',
        borderTopColor: '#2563eb',
        animation: 'spin 1s linear infinite',
      }} />
    </div>
  ),
});

const roles = [
  'Backend Engineer',
  'Full-Stack Developer',
  'System Architect',
  'Open Source Contributor',
];

function TypingEffect() {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[index];
    let timeout;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setIndex((i) => (i + 1) % roles.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, index]);

  return (
    <span style={{ color: 'var(--accent-blue)' }}>
      {displayed}
      <span style={{
        display: 'inline-block',
        width: '2px',
        height: '1em',
        background: 'var(--accent-blue)',
        marginLeft: '2px',
        verticalAlign: 'text-bottom',
        animation: 'pulse 1s ease-in-out infinite',
      }} />
    </span>
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] },
  },
};

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, -80]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const avatarY = useTransform(scrollY, [0, 600], [0, 60]);
  const avatarScale = useTransform(scrollY, [0, 400], [1, 0.85]);

  const scrollToSection = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: '80px',
      }}
    >
      {/* Animated background gradients */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        <motion.div
          animate={{
            x: [0, 30, 0, -30, 0],
            y: [0, -20, 30, 20, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: '-10%',
            left: '-10%',
            width: '50%',
            height: '50%',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(37,99,235,0.15) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <motion.div
          animate={{
            x: [0, -30, 0, 30, 0],
            y: [0, 30, -20, -30, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: '20%',
            right: '-10%',
            width: '45%',
            height: '45%',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <motion.div
          animate={{
            x: [0, 20, -20, 0],
            y: [0, -30, 0, 30, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            bottom: '10%',
            left: '30%',
            width: '35%',
            height: '35%',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(6,182,212,0.1) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
      </div>

      {/* Grid pattern */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'linear-gradient(var(--card-border) 1px, transparent 1px), linear-gradient(90deg, var(--card-border) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
        opacity: 0.4,
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '60px',
          alignItems: 'center',
          minHeight: 'calc(100vh - 80px)',
        }}
        className="hero-grid"
        >
          {/* Left: Text content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            style={{ y, opacity }}
          >
            <motion.div variants={itemVariants}>
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'var(--glass-bg)',
                backdropFilter: 'blur(20px)',
                border: '1px solid var(--glass-border)',
                borderRadius: '50px',
                padding: '8px 16px',
                fontSize: '0.85rem',
                fontWeight: 500,
                color: 'var(--text-secondary)',
                marginBottom: '24px',
              }}>
                <span style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: '#22c55e',
                  animation: 'pulse 2s ease-in-out infinite',
                }} />
                Available for new projects
              </span>
            </motion.div>

            <motion.h1 variants={itemVariants} style={{ marginBottom: '16px', lineHeight: 1.05 }}>
              Hi, I'm{' '}
              <span className="gradient-text">Rutvik</span>
              <br />
              Waghmare
            </motion.h1>

            <motion.h2
              variants={itemVariants}
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 400,
                fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)',
                color: 'var(--text-secondary)',
                marginBottom: '24px',
                letterSpacing: 0,
              }}
            >
              <TypingEffect />
            </motion.h2>

            <motion.p
              variants={itemVariants}
              style={{
                fontSize: '1.05rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.8,
                maxWidth: '480px',
                marginBottom: '40px',
              }}
            >
              Building scalable systems and beautiful interfaces. Passionate about
              clean architecture, developer experience, and pushing the web forward.
              5+ years crafting products people love.
            </motion.p>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              style={{
                display: 'flex',
                gap: '32px',
                marginBottom: '40px',
                flexWrap: 'wrap',
              }}
            >
              {[
                { num: '50+', label: 'Projects Shipped' },
                { num: '5+', label: 'Years Experience' },
                { num: '20k+', label: 'GitHub Stars' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.75rem',
                    fontWeight: 800,
                    background: 'var(--accent-gradient)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    lineHeight: 1,
                    marginBottom: '4px',
                  }}>
                    {stat.num}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', fontWeight: 500 }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}
            >
              <motion.button
                className="magnetic-btn btn-primary"
                whileHover={{ scale: 1.05, boxShadow: '0 0 60px rgba(37,99,235,0.4)' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('#projects')}
              >
                <span>View Projects</span>
                <span>→</span>
              </motion.button>
              <motion.button
                className="magnetic-btn btn-secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('#contact')}
              >
                Let's Talk
              </motion.button>
            </motion.div>

            {/* Social links */}
            <motion.div
              variants={itemVariants}
              style={{ display: 'flex', gap: '16px', marginTop: '32px', alignItems: 'center' }}
            >
              <span style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>Find me on</span>
              {[
                { label: 'GitHub', url: 'https://github.com', icon: '⌥' },
                { label: 'LinkedIn', url: 'https://linkedin.com', icon: '𝕃' },
                { label: 'Twitter', url: 'https://twitter.com', icon: '𝕏' },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    background: 'var(--glass-bg)',
                    border: '1px solid var(--glass-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)',
                    backdropFilter: 'blur(10px)',
                    cursor: 'none',
                  }}
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: 3D Avatar */}
          <motion.div
            style={{
              height: '600px',
              position: 'relative',
              y: avatarY,
              scale: avatarScale,
            }}
          >
            {/* Glow rings */}
            <div style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              pointerEvents: 'none',
            }}>
              {[280, 360, 440].map((size, i) => (
                <motion.div
                  key={i}
                  animate={{ rotate: 360 * (i % 2 === 0 ? 1 : -1) }}
                  transition={{ duration: 15 + i * 5, repeat: Infinity, ease: 'linear' }}
                  style={{
                    position: 'absolute',
                    width: `${size}px`,
                    height: `${size}px`,
                    borderRadius: '50%',
                    border: `1px solid ${i === 0 ? 'rgba(37,99,235,0.2)' : i === 1 ? 'rgba(124,58,237,0.15)' : 'rgba(6,182,212,0.1)'}`,
                  }}
                />
              ))}
            </div>

            {/* Avatar canvas */}
            <Avatar3D scrollY={0} />

            {/* Floating info cards */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.5, duration: 0.8 }}
              style={{
                position: 'absolute',
                left: '-20px',
                top: '30%',
                background: 'var(--glass-bg)',
                backdropFilter: 'blur(20px)',
                border: '1px solid var(--glass-border)',
                borderRadius: 'var(--radius-md)',
                padding: '12px 16px',
                boxShadow: 'var(--shadow-md)',
              }}
            >
              <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginBottom: '2px' }}>Currently building</div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.9rem' }}>
                🚀 SaaS Platform
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.8, duration: 0.8 }}
              style={{
                position: 'absolute',
                right: '-20px',
                bottom: '30%',
                background: 'var(--glass-bg)',
                backdropFilter: 'blur(20px)',
                border: '1px solid var(--glass-border)',
                borderRadius: 'var(--radius-md)',
                padding: '12px 16px',
                boxShadow: 'var(--shadow-md)',
              }}
            >
              <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginBottom: '2px' }}>Tech Stack</div>
              <div style={{ display: 'flex', gap: '6px' }}>
                {['⚡', '🦀', '🐍', '☁️'].map((icon, i) => (
                  <span key={i} style={{ fontSize: '1.1rem' }}>{icon}</span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        style={{
          position: 'absolute',
          bottom: '32px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          color: 'var(--text-tertiary)',
          fontSize: '0.75rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
        }}
      >
        <span>Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: '24px',
            height: '38px',
            border: '1.5px solid var(--text-tertiary)',
            borderRadius: '12px',
            display: 'flex',
            justifyContent: 'center',
            paddingTop: '6px',
          }}
        >
          <div style={{
            width: '4px',
            height: '8px',
            borderRadius: '2px',
            background: 'var(--text-tertiary)',
          }} />
        </motion.div>
      </motion.div>

      <style jsx>{`
        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
            text-align: center;
          }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </section>
  );
}

