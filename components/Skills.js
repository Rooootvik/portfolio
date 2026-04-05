import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const skillGroups = [
  {
    category: 'Backend',
    icon: '⚙️',
    color: '#2563eb',
    skills: [
      { name: 'Go', level: 95, icon: '🐹' },
      { name: 'Python', level: 92, icon: '🐍' },
      { name: 'Rust', level: 78, icon: '🦀' },
      { name: 'Node.js', level: 88, icon: '💚' },
      { name: 'PostgreSQL', level: 90, icon: '🐘' },
      { name: 'Redis', level: 85, icon: '⚡' },
    ],
  },
  {
    category: 'Frontend',
    icon: '🎨',
    color: '#7c3aed',
    skills: [
      { name: 'React / Next.js', level: 92, icon: '⚛️' },
      { name: 'TypeScript', level: 88, icon: '𝗧𝗦' },
      { name: 'Three.js', level: 72, icon: '🧊' },
      { name: 'Framer Motion', level: 80, icon: '✨' },
      { name: 'CSS / Tailwind', level: 90, icon: '🎨' },
      { name: 'GraphQL', level: 82, icon: '◈' },
    ],
  },
  {
    category: 'DevOps & Cloud',
    icon: '☁️',
    color: '#06b6d4',
    skills: [
      { name: 'AWS', level: 88, icon: '☁️' },
      { name: 'Kubernetes', level: 82, icon: '⎈' },
      { name: 'Docker', level: 92, icon: '🐳' },
      { name: 'Terraform', level: 78, icon: '🏗️' },
      { name: 'CI/CD', level: 90, icon: '🔄' },
      { name: 'Prometheus', level: 75, icon: '📊' },
    ],
  },
];

const floatingTags = [
  'Microservices', 'gRPC', 'WebSockets', 'OAuth2', 'JWT',
  'Event-Driven', 'CQRS', 'Clean Architecture', 'TDD',
  'System Design', 'API Design', 'Performance Tuning',
  'Open Source', 'Git', 'Linux', 'Agile', 'Scrum',
];

function SkillBar({ skill, color, index }) {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  return (
    <div ref={ref} style={{ marginBottom: '16px' }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '8px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '1rem' }}>{skill.icon}</span>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 600,
            fontSize: '0.9rem',
            color: 'var(--text-primary)',
          }}>
            {skill.name}
          </span>
        </div>
        <span style={{
          fontSize: '0.8rem',
          fontWeight: 700,
          color: color,
          fontFamily: 'var(--font-display)',
        }}>
          {skill.level}%
        </span>
      </div>
      <div style={{
        height: '6px',
        background: 'var(--bg-tertiary)',
        borderRadius: '50px',
        overflow: 'hidden',
      }}>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
          style={{
            height: '100%',
            background: `linear-gradient(90deg, ${color}, ${color}99)`,
            borderRadius: '50px',
            position: 'relative',
          }}
        >
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{
              position: 'absolute',
              right: 0,
              top: '50%',
              transform: 'translateY(-50%)',
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              background: color,
              boxShadow: `0 0 8px ${color}`,
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}

export default function Skills() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section className="section" id="skills" style={{ background: 'var(--bg-secondary)', position: 'relative', overflow: 'hidden' }}>
      {/* Background decoration */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '600px',
        height: '600px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(124,58,237,0.05) 0%, transparent 70%)',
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
            Expertise
          </span>
          <h2 style={{ marginBottom: '16px' }}>
            Skills & <span className="gradient-text">Tech Stack</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '480px', margin: '0 auto', fontSize: '1.05rem' }}>
            Technologies I use to build fast, reliable, and beautiful products.
          </p>
        </motion.div>

        {/* Skill groups grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '28px',
          marginBottom: '60px',
        }}>
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: gi * 0.15 }}
              style={{
                background: 'var(--card-bg)',
                backdropFilter: 'blur(20px)',
                border: '1px solid var(--card-border)',
                borderRadius: 'var(--radius-lg)',
                padding: '28px',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Header */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '28px',
              }}>
                <div style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '12px',
                  background: `${group.color}20`,
                  border: `1px solid ${group.color}30`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.2rem',
                }}>
                  {group.icon}
                </div>
                <h3 style={{ fontSize: '1.1rem', letterSpacing: '-0.02em' }}>
                  {group.category}
                </h3>
              </div>

              {/* Skill bars */}
              {group.skills.map((skill, si) => (
                <SkillBar key={skill.name} skill={skill} color={group.color} index={si} />
              ))}
            </motion.div>
          ))}
        </div>

        {/* Floating tags */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h3 style={{
            textAlign: 'center',
            fontSize: '1rem',
            color: 'var(--text-tertiary)',
            fontWeight: 500,
            marginBottom: '24px',
            fontFamily: 'var(--font-body)',
          }}>
            Also proficient in
          </h3>
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '10px',
            justifyContent: 'center',
            maxWidth: '700px',
            margin: '0 auto',
          }}>
            {floatingTags.map((tag, i) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.8 + i * 0.03 }}
                whileHover={{ scale: 1.1, y: -2 }}
                style={{
                  padding: '7px 16px',
                  borderRadius: '50px',
                  background: 'var(--glass-bg)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid var(--glass-border)',
                  fontSize: '0.82rem',
                  fontWeight: 500,
                  color: 'var(--text-secondary)',
                  cursor: 'none',
                  transition: 'all 0.2s ease',
                }}
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}