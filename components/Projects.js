import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const projects = [
  {
    id: 1,
    title: 'NeuralDB',
    description: 'A distributed vector database for AI applications. Handles 10M+ embeddings with sub-10ms query latency. Built with Rust and gRPC.',
    tags: ['Rust', 'gRPC', 'PostgreSQL', 'Docker', 'K8s'],
    category: 'Backend',
    emoji: '🧠',
    color: '#2563eb',
    github: 'https://github.com',
    live: 'https://example.com',
    stars: '2.4k',
    status: 'Live',
  },
  {
    id: 2,
    title: 'FlowCI',
    description: 'Modern CI/CD platform with visual pipeline builder. Supports 50+ integrations, automatic rollbacks, and real-time deployment monitoring.',
    tags: ['Go', 'React', 'Redis', 'AWS', 'Terraform'],
    category: 'DevOps',
    emoji: '⚡',
    color: '#7c3aed',
    github: 'https://github.com',
    live: 'https://example.com',
    stars: '1.8k',
    status: 'Live',
  },
  {
    id: 3,
    title: 'PixelCraft API',
    description: 'High-performance image processing API with AI-powered enhancement. Processes 100k+ images/hour with 99.99% uptime SLA.',
    tags: ['Python', 'FastAPI', 'PyTorch', 'S3', 'Redis'],
    category: 'Backend',
    emoji: '🎨',
    color: '#06b6d4',
    github: 'https://github.com',
    live: 'https://example.com',
    stars: '956',
    status: 'Live',
  },
  {
    id: 4,
    title: 'ChatMesh',
    description: 'Real-time collaborative workspace with WebSocket rooms, file sharing, and end-to-end encryption. 10k+ active users.',
    tags: ['Node.js', 'Socket.io', 'MongoDB', 'React', 'WebRTC'],
    category: 'Full-Stack',
    emoji: '💬',
    color: '#10b981',
    github: 'https://github.com',
    live: 'https://example.com',
    stars: '1.2k',
    status: 'Live',
  },
  {
    id: 5,
    title: 'InfraGraph',
    description: 'Infrastructure visualization tool that auto-discovers and maps cloud resources. Integrates with AWS, GCP, and Azure.',
    tags: ['TypeScript', 'D3.js', 'GraphQL', 'AWS SDK', 'Neo4j'],
    category: 'DevOps',
    emoji: '🗺️',
    color: '#f59e0b',
    github: 'https://github.com',
    live: null,
    stars: '743',
    status: 'Open Source',
  },
  {
    id: 6,
    title: 'AuthKit',
    description: 'Drop-in authentication SDK supporting OAuth2, SAML, passkeys, and MFA. Used by 500+ startups worldwide.',
    tags: ['Go', 'JWT', 'OAuth2', 'SAML', 'Passkeys'],
    category: 'Backend',
    emoji: '🔐',
    color: '#ef4444',
    github: 'https://github.com',
    live: 'https://example.com',
    stars: '3.1k',
    status: 'Live',
  },
];

const categories = ['All', 'Backend', 'Full-Stack', 'DevOps'];

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
    >
      <motion.div
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        onClick={() => setExpanded(!expanded)}
        whileHover={{ y: -6, scale: 1.01 }}
        transition={{ duration: 0.3 }}
        style={{
          background: 'var(--card-bg)',
          backdropFilter: 'blur(20px)',
          border: hovered ? `1px solid ${project.color}40` : '1px solid var(--card-border)',
          borderRadius: 'var(--radius-lg)',
          padding: '28px',
          cursor: 'none',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: hovered ? `0 20px 60px ${project.color}20, var(--shadow-md)` : 'var(--shadow-sm)',
          transition: 'border-color 0.3s, box-shadow 0.3s',
        }}
      >
        {/* Top gradient accent */}
        <motion.div
          animate={{ opacity: hovered ? 1 : 0 }}
          style={{
            position: 'absolute',
            top: 0, left: 0, right: 0,
            height: '2px',
            background: `linear-gradient(90deg, ${project.color}, transparent)`,
          }}
        />

        {/* Corner glow */}
        <motion.div
          animate={{ opacity: hovered ? 0.15 : 0 }}
          style={{
            position: 'absolute',
            top: -40, left: -40,
            width: 120,
            height: 120,
            borderRadius: '50%',
            background: project.color,
            filter: 'blur(30px)',
            pointerEvents: 'none',
          }}
        />

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              background: `${project.color}20`,
              border: `1px solid ${project.color}30`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.3rem',
            }}>
              {project.emoji}
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '2px', letterSpacing: '-0.02em' }}>
                {project.title}
              </h3>
              <span style={{
                fontSize: '0.72rem',
                fontWeight: 600,
                color: project.color,
                background: `${project.color}15`,
                padding: '2px 8px',
                borderRadius: '50px',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
              }}>
                {project.category}
              </span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{
              fontSize: '0.8rem',
              color: 'var(--text-tertiary)',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}>
              ⭐ {project.stars}
            </span>
            <span style={{
              fontSize: '0.72rem',
              padding: '3px 10px',
              borderRadius: '50px',
              background: '#22c55e15',
              color: '#22c55e',
              fontWeight: 600,
            }}>
              {project.status}
            </span>
          </div>
        </div>

        <p style={{
          fontSize: '0.9rem',
          color: 'var(--text-secondary)',
          lineHeight: 1.7,
          marginBottom: '20px',
        }}>
          {project.description}
        </p>

        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
          {project.tags.map((tag) => (
            <span key={tag} style={{
              fontSize: '0.76rem',
              fontWeight: 500,
              color: 'var(--text-secondary)',
              background: 'var(--bg-tertiary)',
              padding: '4px 10px',
              borderRadius: '50px',
              border: '1px solid var(--card-border)',
            }}>
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div style={{ display: 'flex', gap: '12px' }} onClick={(e) => e.stopPropagation()}>
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.82rem',
              fontWeight: 600,
              color: 'var(--text-secondary)',
              padding: '8px 14px',
              borderRadius: '50px',
              background: 'var(--bg-tertiary)',
              border: '1px solid var(--card-border)',
              cursor: 'none',
            }}
          >
            ⌥ GitHub
          </motion.a>
          {project.live && (
            <motion.a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.82rem',
                fontWeight: 600,
                color: 'white',
                padding: '8px 14px',
                borderRadius: '50px',
                background: `linear-gradient(135deg, ${project.color}, ${project.color}cc)`,
                cursor: 'none',
              }}
            >
              ↗ Live Demo
            </motion.a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section className="section" id="projects">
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
            My Work
          </span>
          <h2 style={{ marginBottom: '16px' }}>
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto 32px', fontSize: '1.05rem' }}>
            A selection of things I've built — from infrastructure tools to full-stack products.
          </p>

          {/* Filter tabs */}
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {categories.map((cat) => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: '9px 22px',
                  borderRadius: '50px',
                  border: activeCategory === cat ? 'none' : '1px solid var(--card-border)',
                  background: activeCategory === cat
                    ? 'var(--accent-gradient)'
                    : 'var(--glass-bg)',
                  backdropFilter: 'blur(10px)',
                  color: activeCategory === cat ? 'white' : 'var(--text-secondary)',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  cursor: 'none',
                  transition: 'all 0.3s ease',
                }}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
              gap: '24px',
            }}
          >
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* View all button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          style={{ textAlign: 'center', marginTop: '48px' }}
        >
          <motion.a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="magnetic-btn btn-secondary"
          >
            View All on GitHub ↗
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}