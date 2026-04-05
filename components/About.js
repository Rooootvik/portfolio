import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const values = [
  { icon: '⚡', title: 'Performance First', desc: 'I obsess over latency, throughput, and efficiency. Every millisecond matters.' },
  { icon: '🏗️', title: 'Clean Architecture', desc: 'Code should be readable, maintainable, and testable. Complexity is the enemy.' },
  { icon: '🌐', title: 'Open Source', desc: 'I believe in giving back. Most of my tools are MIT licensed and publicly available.' },
  { icon: '🤝', title: 'Collaboration', desc: 'Great products are built by great teams. I thrive in async, remote environments.' },
];

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section className="section" id="about" style={{ background: 'var(--bg-secondary)', overflow: 'hidden', position: 'relative' }}>
      <div style={{
        position: 'absolute',
        top: '20%',
        right: '-5%',
        width: '350px',
        height: '350px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(37,99,235,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '80px',
          alignItems: 'center',
        }}
        className="about-grid"
        >
          {/* Left */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
          >
            <span style={{
              display: 'inline-block',
              background: 'var(--accent-gradient)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '0.85rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              marginBottom: '12px',
            }}>
              About Me
            </span>
            <h2 style={{ marginBottom: '24px' }}>
              Engineer by trade,<br />
              <span className="gradient-text">builder</span> at heart
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                "I'm a backend-focused engineer from Bengaluru, India, with a deep love for distributed systems, developer tooling, and elegant APIs. I've spent the last 5 years building infrastructure that powers millions of users.",
                "When I'm not writing code, you'll find me contributing to open source, writing technical blog posts, or exploring the mountains on a motorcycle. I believe great software comes from engineers who are curious about the world beyond their screen.",
                "Currently at Razorpay, where I lead the payments infrastructure team. I'm always open to hearing about interesting problems worth solving.",
              ].map((para, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.7 }}
                  style={{ color: 'var(--text-secondary)', lineHeight: 1.85, fontSize: '0.97rem' }}
                >
                  {para}
                </motion.p>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
              style={{ display: 'flex', gap: '16px', marginTop: '32px', flexWrap: 'wrap' }}
            >
              <motion.a
                href="/resume.pdf"
                target="_blank"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="magnetic-btn btn-primary"
              >
                Download CV ↓
              </motion.a>
              <motion.button
                onClick={() => document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="magnetic-btn btn-secondary"
              >
                Say Hello 👋
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right: Values grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1], delay: 0.2 }}
          >
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '16px',
            }}>
              {values.map((val, i) => (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  style={{
                    background: 'var(--card-bg)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid var(--card-border)',
                    borderRadius: 'var(--radius-md)',
                    padding: '24px',
                    cursor: 'none',
                  }}
                >
                  <div style={{ fontSize: '1.5rem', marginBottom: '12px' }}>{val.icon}</div>
                  <h4 style={{ fontSize: '0.95rem', marginBottom: '8px', letterSpacing: '-0.01em' }}>
                    {val.title}
                  </h4>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                    {val.desc}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Fun facts */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7 }}
              style={{
                marginTop: '16px',
                background: 'var(--accent-gradient)',
                borderRadius: 'var(--radius-md)',
                padding: '24px',
                color: 'white',
              }}
            >
              <div style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '12px', fontFamily: 'var(--font-display)' }}>
                ☕ Fun facts
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                {[
                  '5,000+ GitHub contributions/year',
                  'Motorcyclist 🏍️',
                  'Coffee addict ☕',
                  'Vim enthusiast',
                  'Rust evangelist 🦀',
                ].map((fact) => (
                  <span key={fact} style={{
                    fontSize: '0.78rem',
                    background: 'rgba(255,255,255,0.15)',
                    padding: '4px 12px',
                    borderRadius: '50px',
                    fontWeight: 500,
                  }}>
                    {fact}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
      `}</style>
    </section>
  );
}