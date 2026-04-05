import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const socials = [
  { label: 'GitHub', handle: '@arjunsharma', url: 'https://github.com', icon: '⌥', color: '#333' },
  { label: 'LinkedIn', handle: 'arjun-sharma', url: 'https://linkedin.com', icon: '𝕃', color: '#0077b5' },
  { label: 'Twitter', handle: '@arjundev', url: 'https://twitter.com', icon: '𝕏', color: '#1da1f2' },
  { label: 'Email', handle: 'arjun@example.com', url: 'mailto:arjun@example.com', icon: '✉️', color: '#ea4335' },
];

export default function Contact() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    // Simulate send
    await new Promise((r) => setTimeout(r, 1500));
    setSending(false);
    setSubmitted(true);
  };

  return (
    <section className="section" id="contact" style={{ background: 'var(--bg-secondary)', overflow: 'hidden', position: 'relative' }}>
      {/* BG */}
      <div style={{
        position: 'absolute',
        bottom: '-20%',
        right: '-10%',
        width: '500px',
        height: '500px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(37,99,235,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute',
        top: '-10%',
        left: '-10%',
        width: '400px',
        height: '400px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '64px' }}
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
            Get In Touch
          </span>
          <h2 style={{ marginBottom: '16px' }}>
            Let's <span className="gradient-text">Work Together</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '480px', margin: '0 auto', fontSize: '1.05rem' }}>
            Have a project in mind or want to chat? I'm always open to interesting conversations and opportunities.
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.2fr',
          gap: '48px',
          alignItems: 'start',
        }}
        className="contact-grid"
        >
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div style={{
              background: 'var(--card-bg)',
              backdropFilter: 'blur(20px)',
              border: '1px solid var(--card-border)',
              borderRadius: 'var(--radius-xl)',
              padding: '40px',
              marginBottom: '24px',
            }}>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '12px' }}>
                Open for opportunities
              </h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '28px', fontSize: '0.95rem' }}>
                I'm currently open to senior engineering roles and interesting consulting projects.
                Response time is usually within 24 hours.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { label: 'Location', value: 'Bengaluru, India (Remote OK)', icon: '📍' },
                  { label: 'Timezone', value: 'IST (UTC+5:30)', icon: '🕐' },
                  { label: 'Availability', value: 'From March 2025', icon: '📅' },
                ].map((info) => (
                  <div key={info.label} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px 16px',
                    background: 'var(--bg-tertiary)',
                    borderRadius: 'var(--radius-sm)',
                  }}>
                    <span style={{ fontSize: '1rem' }}>{info.icon}</span>
                    <div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-tertiary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        {info.label}
                      </div>
                      <div style={{ fontSize: '0.87rem', fontWeight: 500 }}>{info.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social links */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {socials.map((social, i) => (
                <motion.a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.08 }}
                  whileHover={{ scale: 1.02, x: 4 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    padding: '14px 20px',
                    background: 'var(--card-bg)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid var(--card-border)',
                    borderRadius: 'var(--radius-md)',
                    cursor: 'none',
                    transition: 'border-color 0.2s',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = `${social.color}40`}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--card-border)'}
                >
                  <div style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '10px',
                    background: `${social.color}15`,
                    border: `1px solid ${social.color}30`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1rem',
                    flexShrink: 0,
                  }}>
                    {social.icon}
                  </div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.9rem' }}>
                      {social.label}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>
                      {social.handle}
                    </div>
                  </div>
                  <span style={{ marginLeft: 'auto', color: 'var(--text-tertiary)', fontSize: '0.8rem' }}>↗</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div style={{
              background: 'var(--card-bg)',
              backdropFilter: 'blur(20px)',
              border: '1px solid var(--card-border)',
              borderRadius: 'var(--radius-xl)',
              padding: '40px',
              position: 'relative',
              overflow: 'hidden',
            }}>
              <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0,
                height: '3px',
                background: 'var(--accent-gradient)',
              }} />

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{ textAlign: 'center', padding: '40px 0' }}
                >
                  <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🎉</div>
                  <h3 style={{ marginBottom: '12px' }}>Message Sent!</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>
                    Thanks for reaching out. I'll get back to you within 24 hours.
                  </p>
                  <motion.button
                    onClick={() => { setSubmitted(false); setFormState({ name: '', email: '', message: '' }); }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="magnetic-btn btn-primary"
                    style={{ marginTop: '24px' }}
                  >
                    Send Another
                  </motion.button>
                </motion.div>
              ) : (
                <>
                  <h3 style={{ marginBottom: '28px', fontSize: '1.3rem' }}>Send a message</h3>
                  <form onSubmit={handleSubmit}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '8px', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                          Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formState.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          required
                          style={{
                            width: '100%',
                            padding: '12px 16px',
                            background: 'var(--bg-tertiary)',
                            border: '1px solid var(--card-border)',
                            borderRadius: 'var(--radius-sm)',
                            color: 'var(--text-primary)',
                            fontFamily: 'var(--font-body)',
                            fontSize: '0.9rem',
                            outline: 'none',
                            transition: 'border-color 0.2s',
                          }}
                          onFocus={(e) => e.target.style.borderColor = 'var(--accent-blue)'}
                          onBlur={(e) => e.target.style.borderColor = 'var(--card-border)'}
                        />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '8px', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                          Email
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formState.email}
                          onChange={handleChange}
                          placeholder="john@company.com"
                          required
                          style={{
                            width: '100%',
                            padding: '12px 16px',
                            background: 'var(--bg-tertiary)',
                            border: '1px solid var(--card-border)',
                            borderRadius: 'var(--radius-sm)',
                            color: 'var(--text-primary)',
                            fontFamily: 'var(--font-body)',
                            fontSize: '0.9rem',
                            outline: 'none',
                            transition: 'border-color 0.2s',
                          }}
                          onFocus={(e) => e.target.style.borderColor = 'var(--accent-blue)'}
                          onBlur={(e) => e.target.style.borderColor = 'var(--card-border)'}
                        />
                      </div>
                    </div>

                    <div style={{ marginBottom: '24px' }}>
                      <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '8px', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                        Message
                      </label>
                      <textarea
                        name="message"
                        value={formState.message}
                        onChange={handleChange}
                        placeholder="Tell me about your project, idea, or opportunity..."
                        required
                        rows={5}
                        style={{
                          width: '100%',
                          padding: '12px 16px',
                          background: 'var(--bg-tertiary)',
                          border: '1px solid var(--card-border)',
                          borderRadius: 'var(--radius-sm)',
                          color: 'var(--text-primary)',
                          fontFamily: 'var(--font-body)',
                          fontSize: '0.9rem',
                          outline: 'none',
                          resize: 'vertical',
                          minHeight: '120px',
                          transition: 'border-color 0.2s',
                        }}
                        onFocus={(e) => e.target.style.borderColor = 'var(--accent-blue)'}
                        onBlur={(e) => e.target.style.borderColor = 'var(--card-border)'}
                      />
                    </div>

                    <motion.button
                      type="submit"
                      disabled={sending}
                      whileHover={{ scale: 1.03, boxShadow: 'var(--glow-blue)' }}
                      whileTap={{ scale: 0.97 }}
                      className="magnetic-btn btn-primary"
                      style={{ width: '100%', padding: '16px', justifyContent: 'center', fontSize: '1rem', opacity: sending ? 0.7 : 1 }}
                    >
                      {sending ? (
                        <>
                          <span style={{
                            width: '16px', height: '16px',
                            borderRadius: '50%',
                            border: '2px solid rgba(255,255,255,0.3)',
                            borderTopColor: 'white',
                            display: 'inline-block',
                            animation: 'spin 0.8s linear infinite',
                          }} />
                          Sending...
                        </>
                      ) : (
                        <>Send Message ✉️</>
                      )}
                    </motion.button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        input::placeholder, textarea::placeholder {
          color: var(--text-tertiary);
        }
      `}</style>
    </section>
  );
}