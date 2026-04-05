
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
 
const experiences = [
  {
    id: 1,
    role: 'Senior Backend Engineer',
    company: 'Razorpay',
    period: '2022 – Present',
    location: 'Bengaluru, India',
    color: '#2563eb',
    emoji: '💳',
    description: 'Leading the payments infrastructure team. Architected a new distributed settlement system processing ₹500Cr+ daily. Reduced P99 latency by 60%.',
    achievements: [
      'Built real-time payment reconciliation engine with <5ms latency',
      'Led migration from monolith to microservices (0 downtime)',
      'Mentored a team of 8 engineers',
      'Designed idempotent API patterns used across 15 services',
    ],
    tech: ['Go', 'Kafka', 'PostgreSQL', 'Redis', 'K8s', 'AWS'],
  },
  {
    id: 2,
    role: 'Full-Stack Engineer',
    company: 'Postman',
    period: '2020 – 2022',
    location: 'Remote',
    color: '#ef4444',
    emoji: '🚀',
    description: 'Worked on the API collaboration platform. Shipped the Mock Servers feature used by 500k+ developers and rebuilt the collections engine for 10x performance.',
    achievements: [
      'Shipped Mock Servers feature from 0 to 500k MAU',
      'Rebuilt Collections engine achieving 10x throughput',
      'Integrated OpenAPI 3.0 specification support',
      'Reduced frontend bundle by 35% through code splitting',
    ],
    tech: ['Node.js', 'React', 'MongoDB', 'Electron', 'TypeScript'],
  },
  {
    id: 3,
    role: 'Software Engineer',
    company: 'Swiggy',
    period: '2019 – 2020',
    location: 'Bengaluru, India',
    color: '#f97316',
    emoji: '🍔',
    description: 'Part of the platform engineering team. Worked on the delivery routing algorithm and real-time order tracking infrastructure.',
    achievements: [
      'Improved delivery ETA accuracy by 22%',
      'Built WebSocket-based real-time tracking for 1M+ daily orders',
      'Contributed to open-source internal routing library',
    ],
    tech: ['Python', 'FastAPI', 'Redis', 'WebSockets', 'PostgreSQL'],
  },
  {
    id: 4,
    role: 'Intern → Junior Engineer',
    company: 'HasGeek',
    period: '2018 – 2019',
    location: 'Bengaluru, India',
    color: '#10b981',
    emoji: '🌱',
    description: 'Started as intern, got a full-time offer. Worked on conference management platform and developer community tools.',
    achievements: [
      'Built event ticketing system from scratch',
      'Developed CFP (Call for Proposals) management tool',
      'Learned agile development in a startup environment',
    ],
    tech: ['Python', 'Flask', 'PostgreSQL', 'JavaScript', 'Bootstrap'],
  },
];
 
const education = [
  {
    degree: 'B.Tech Computer Science',
    institution: 'NIT Trichy',
    period: '2014 – 2018',
    gpa: '8.7 / 10',
    color: '#7c3aed',
  },
];
 
function TimelineItem({ experience, index, isLeft }) {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });
 
  return (
    <div
      ref={ref}
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 60px 1fr',
        gap: '0',
        position: 'relative',
        marginBottom: '48px',
      }}
    >
      {/* Left content / empty */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', paddingRight: '32px' }}>
        {index % 2 === 0 && (
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
            style={{ maxWidth: '440px', width: '100%' }}
          >
            <ExperienceCard experience={experience} />
          </motion.div>
        )}
      </div>
 
      {/* Center dot */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        zIndex: 2,
      }}>
        <motion.div
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: `${experience.color}20`,
            border: `2px solid ${experience.color}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.2rem',
            boxShadow: `0 0 20px ${experience.color}40`,
            flexShrink: 0,
            marginTop: '24px',
          }}
        >
          {experience.emoji}
        </motion.div>
      </div>
 
      {/* Right content / empty */}
      <div style={{ paddingLeft: '32px' }}>
        {index % 2 !== 0 && (
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
            style={{ maxWidth: '440px', width: '100%' }}
          >
            <ExperienceCard experience={experience} />
          </motion.div>
        )}
      </div>
    </div>
  );
}
 
function ExperienceCard({ experience }) {
  return (
    <div style={{
      background: 'var(--card-bg)',
      backdropFilter: 'blur(20px)',
      border: '1px solid var(--card-border)',
      borderRadius: 'var(--radius-lg)',
      padding: '24px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        height: '3px',
        background: `linear-gradient(90deg, ${experience.color}, transparent)`,
      }} />
 
      <div style={{ marginBottom: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px' }}>
          <h3 style={{ fontSize: '1.05rem' }}>{experience.role}</h3>
          <span style={{
            fontSize: '0.75rem',
            color: 'var(--text-tertiary)',
            fontFamily: 'var(--font-body)',
            fontWeight: 500,
          }}>
            {experience.period}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '0.9rem',
            color: experience.color,
          }}>
            {experience.company}
          </span>
          <span style={{ color: 'var(--text-tertiary)', fontSize: '0.8rem' }}>· {experience.location}</span>
        </div>
      </div>
 
      <p style={{
        fontSize: '0.87rem',
        color: 'var(--text-secondary)',
        lineHeight: 1.7,
        marginBottom: '16px',
      }}>
        {experience.description}
      </p>
 
      <ul style={{ listStyle: 'none', marginBottom: '16px' }}>
        {experience.achievements.map((a, i) => (
          <li key={i} style={{
            fontSize: '0.83rem',
            color: 'var(--text-secondary)',
            padding: '4px 0',
            paddingLeft: '16px',
            position: 'relative',
            lineHeight: 1.5,
          }}>
            <span style={{
              position: 'absolute',
              left: 0,
              top: '50%',
              transform: 'translateY(-50%)',
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: experience.color,
              marginTop: '2px',
            }} />
            {a}
          </li>
        ))}
      </ul>
 
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
        {experience.tech.map((t) => (
          <span key={t} style={{
            fontSize: '0.73rem',
            fontWeight: 600,
            padding: '3px 10px',
            borderRadius: '50px',
            background: `${experience.color}15`,
            color: experience.color,
            border: `1px solid ${experience.color}25`,
          }}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
 
export default function Experience() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
 
  return (
    <section className="section" id="experience">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '80px' }}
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
            Career
          </span>
          <h2 style={{ marginBottom: '16px' }}>
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '480px', margin: '0 auto', fontSize: '1.05rem' }}>
            5+ years building products at scale — from startups to industry leaders.
          </p>
        </motion.div>
 
        {/* Timeline */}
        <div style={{ position: 'relative' }}>
          {/* Center line */}
          <div style={{
            position: 'absolute',
            left: '50%',
            top: 0,
            bottom: 0,
            width: '1px',
            background: 'linear-gradient(180deg, var(--accent-blue), var(--accent-purple), transparent)',
            transform: 'translateX(-50%)',
            opacity: 0.3,
          }} />
 
          {experiences.map((exp, i) => (
            <TimelineItem key={exp.id} experience={exp} index={i} />
          ))}
        </div>
 
        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{
            marginTop: '80px',
            padding: '32px',
            background: 'var(--card-bg)',
            backdropFilter: 'blur(20px)',
            border: '1px solid var(--card-border)',
            borderRadius: 'var(--radius-xl)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '24px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '16px',
              background: 'rgba(124,58,237,0.15)',
              border: '1px solid rgba(124,58,237,0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.6rem',
            }}>
              🎓
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>
                {education[0].degree}
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                {education[0].institution} · {education[0].period}
              </p>
            </div>
          </div>
          <div style={{
            textAlign: 'right',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
          }}>
            <span style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: '1.5rem',
              color: '#7c3aed',
            }}>
              {education[0].gpa}
            </span>
            <span style={{ color: 'var(--text-tertiary)', fontSize: '0.8rem' }}>CGPA</span>
          </div>
        </motion.div>
      </div>
 
      <style jsx>{`
        @media (max-width: 768px) {
          div[style*="grid-template-columns: 1fr 60px 1fr"] {
            grid-template-columns: 40px 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
 
