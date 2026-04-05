import { motion } from 'framer-motion';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{
      padding: '48px 0 32px',
      borderTop: '1px solid var(--card-border)',
      background: 'var(--bg-primary)',
    }}>
      <div className="container">
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '24px',
        }}>
          <div>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: '1.2rem',
              background: 'var(--accent-gradient)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '6px',
            }}>
              Arjun.dev
            </div>
            <p style={{ fontSize: '0.83rem', color: 'var(--text-tertiary)' }}>
              Building the web, one commit at a time.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '24px', alignItems: 'center', flexWrap: 'wrap' }}>
            {['GitHub', 'LinkedIn', 'Twitter', 'Email'].map((link) => (
              <motion.a
                key={link}
                href="#"
                whileHover={{ y: -2 }}
                style={{
                  fontSize: '0.85rem',
                  color: 'var(--text-tertiary)',
                  cursor: 'none',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => e.target.style.color = 'var(--text-primary)'}
                onMouseLeave={(e) => e.target.style.color = 'var(--text-tertiary)'}
              >
                {link}
              </motion.a>
            ))}
          </div>
        </div>

        <div style={{
          marginTop: '32px',
          paddingTop: '24px',
          borderTop: '1px solid var(--card-border)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-tertiary)' }}>
            © {year} Rutvik Waghmare. Built with Next.js, Three.js & Framer Motion.
          </p>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-tertiary)' }}>
            Designed & developed with ❤️ in India 🇮🇳
          </p>
        </div>
      </div>
    </footer>
  );
}