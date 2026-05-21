import React, { useState } from 'react';

const PROJECTS = [
  {
    num: '01', name: 'Calendar-Based Meeting Automation System',
    category: 'Backend', featured: true,
    desc: 'Integrated Google OAuth 2.0 for secure user authorization and used Google Calendar APIs to fetch scheduled events and extract Meet links. Built Node.js cron job workflows to continuously monitor upcoming meetings and trigger automated bot-based joining. Stored meeting records in MongoDB with async processing for audio/video session handling. Handled edge cases like token refresh, cancellations, and API rate limits.',
    tech: ['Node.js', 'Google OAuth 2.0', 'Google Calendar API', 'MongoDB', 'Cron Jobs', 'Express.js'],
    highlights: ['Google OAuth 2.0 integration', 'Cron-based automation', 'Async audio/video session handling', 'Token refresh & rate limit handling'],
    github: 'https://github.com/Thada-Akhila',
    live: null,
  },
  {
    num: '02', name: 'Logs Monitoring API',
    category: 'Backend',
    desc: 'Built a backend REST API for log ingestion, structured storage, and retrieval using Node.js and MongoDB. Designed endpoints for filtering logs by level, timestamp, and service name — making debugging and monitoring faster. Applied Redis caching on frequent queries to reduce database load and improve response times on repeated requests.',
    tech: ['Node.js', 'Express.js', 'MongoDB', 'Redis', 'REST API'],
    highlights: ['Log ingestion & structured storage', 'Filter by level/timestamp/service', 'Redis caching for frequent queries', 'Optimized response times'],
    github: 'https://github.com/Thada-Akhila/NodeJS_Logs',
    live: null,
  },
  {
    num: '03', name: 'Aspire Brand Store — Website',
    category: 'Frontend',
    desc: 'Customer-facing eCommerce storefront for Aspire Brand. Responsive product listings, cart management, dynamic filtering, and checkout flow. Built with React.js and Tailwind CSS, integrated with the Aspire Brand Store API.',
    tech: ['React.js', 'JavaScript ES6+', 'Tailwind CSS', 'Axios', 'REST API'],
    highlights: ['Dynamic product listings', 'Cart & checkout flow', 'Responsive layout', 'API integration'],
    github: 'https://github.com/Sajid-sid/Aspire-Brand-Store-website',
    live: null,
  },
  {
    num: '04', name: 'Aspire Brand Store — Admin Dashboard',
    category: 'Frontend',
    desc: 'Admin panel for the Aspire Brand Store. Real-time product, category, and order management with RBAC-based access control. Built with React.js and Redux Toolkit.',
    tech: ['React.js', 'Redux Toolkit', 'Tailwind CSS', 'Axios', 'JWT', 'RBAC'],
    highlights: ['RBAC access control', 'Real-time inventory management', 'Order management', 'Product & category CRUD'],
    github: 'https://github.com/Sajid-sid/ABS_Admin_Dashboard_Frontend',
    live: null,
  },
  {
    num: '05', name: 'Aspire Brand Store — Backend API',
    category: 'Backend',
    desc: 'Robust REST API for the Aspire Brand Store ecosystem. Authentication with JWT, refresh token rotation, HTTP-only cookies. Handles product management, order processing, payment gateway integration with PhonePe including webhook validation.',
    tech: ['Node.js', 'Express.js', 'MongoDB', 'Redis', 'JWT', 'RBAC', 'Payment Gateway'],
    highlights: ['JWT + refresh token rotation', 'HTTP-only cookies', 'Payment gateway + webhook validation', 'Redis caching & rate limiting'],
    github: 'https://github.com/Sajid-sid/Aspire-Brand-Store--API',
    live: null,
  },
  {
    num: '06', name: 'App Cost Calculator — Backend',
    category: 'Backend',
    desc: 'Backend API for an intelligent app cost estimation tool. Processes input parameters to calculate development costs across platforms and tech stacks, returning detailed breakdowns.',
    tech: ['Node.js', 'Express.js', 'MongoDB', 'REST API'],
    highlights: ['Cost estimation engine', 'Multi-platform support', 'Detailed cost breakdown'],
    github: 'https://github.com/Sajid-sid/App-cost-calculator-backend',
    live: null,
  },
  {
    num: '07', name: 'Aspire Beauty — Frontend',
    category: 'Frontend',
    desc: 'Customer-facing frontend for the Aspire Beauty brand. Product browsing, beauty category exploration, responsive design, and seamless integration with the Beauty backend API.',
    tech: ['React.js', 'Tailwind CSS', 'JavaScript ES6+', 'Axios'],
    highlights: ['Beauty product catalog', 'Responsive & mobile-first', 'Dynamic data fetching'],
    github: 'https://github.com/Sajid-sid/Aspire_Beauty_Fornt-End',
    live: null,
  },
  {
    num: '08', name: 'Aspire Beauty — Admin Dashboard',
    category: 'Frontend',
    desc: 'Admin interface for the Aspire Beauty platform with product, order, and inventory management. Role-based access control and real-time data.',
    tech: ['React.js', 'Redux Toolkit', 'Tailwind CSS', 'JWT', 'REST API'],
    highlights: ['Product management', 'Order tracking', 'RBAC access'],
    github: 'https://github.com/Sajid-sid/Aspire_Beauty_Dashboard_Front-End',
    live: null,
  },
  {
    num: '09', name: 'Aspire Beauty — Backend API',
    category: 'Backend',
    desc: 'Full-featured backend API for the Aspire Beauty platform. Auth, product catalog, orders, business logic. Deployed on Hostinger VPS.',
    tech: ['Node.js', 'Express.js', 'MongoDB', 'MySQL', 'Redis', 'JWT'],
    highlights: ['JWT authentication', 'Redis caching', 'Multi-database', 'VPS deployment'],
    github: 'https://github.com/Sajid-sid/Aspire-Beauty-Dashboard-Backend',
    live: null,
  },
  {
    num: '10', name: 'AI Portfolio Bot',
    category: 'Full Stack', featured: true,
    desc: 'Personal AI assistant chatbot representing me to recruiters and interviewers. Powered by Llama 3 via Groq API with real-time streaming using Server-Sent Events. Knows my entire resume and responds as me.',
    tech: ['React.js', 'Node.js', 'Express.js', 'Groq API', 'Llama 3', 'SSE'],
    highlights: ['Real-time SSE streaming', 'Llama 3 via Groq (free tier)', 'Full resume context', 'Multi-turn chat'],
    github: 'https://github.com/Thada-Akhila',
    live: null,
  },
];

const CATS = ['All', 'Full Stack', 'Backend', 'Frontend'];

export default function Projects() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? PROJECTS : PROJECTS.filter(p => p.category === active);

  return (
    <div style={{ paddingTop: '64px' }}>
      <section className="section">
        <div className="container">
          <div style={{ animation: 'fadeUp 0.7s ease forwards' }}>
            <div className="tag">Projects</div>
            <h2 className="sh">10 repos,<br />all <em>real & shipped</em></h2>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
            {CATS.map(c => (
              <button key={c} onClick={() => setActive(c)}
                style={{ padding: '0.45rem 1rem', border: '1px solid', borderRadius: '6px', fontSize: '0.75rem', fontFamily: 'Syne, sans-serif', fontWeight: 700, transition: 'all 0.2s',
                  borderColor: active === c ? 'var(--rose)' : 'var(--border)',
                  background: active === c ? 'var(--rose-dim)' : 'transparent',
                  color: active === c ? 'var(--rose)' : 'var(--text2)',
                }}>
                {c} {active === c && `(${filtered.length})`}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.2rem' }}>
            {filtered.map((p) => (
              <div key={p.num} className="card" style={{ display: 'flex', flexDirection: 'column', borderColor: p.featured ? 'rgba(232,160,168,0.28)' : 'var(--border)' }}>
                {p.featured && (
                  <div style={{ position: 'absolute', top: '1rem', right: '1rem', fontSize: '0.6rem', padding: '0.18rem 0.6rem', background: 'var(--rose-dim)', border: '1px solid var(--rose)', borderRadius: '4px', color: 'var(--rose)', fontFamily: 'Syne, sans-serif', letterSpacing: '0.08em', fontWeight: 700 }}>
                    FEATURED
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.7rem' }}>
                  <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '2rem', fontWeight: 800, color: 'var(--rose-dim)', lineHeight: 1 }}>{p.num}</div>
                  <span style={{ fontSize: '0.6rem', padding: '0.18rem 0.65rem', background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: '4px', color: 'var(--text3)', fontFamily: 'Syne, sans-serif', fontWeight: 600 }}>{p.category}</span>
                </div>
                <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '1rem', fontWeight: 700, color: 'var(--text)', marginBottom: '0.5rem' }}>{p.name}</div>
                <p style={{ fontSize: '0.82rem', lineHeight: 1.7, color: 'var(--text2)', marginBottom: '1rem', flex: 1 }}>{p.desc}</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.28rem', marginBottom: '1rem' }}>
                  {p.highlights.map(h => (
                    <div key={h} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.75rem', color: 'var(--text3)' }}>
                      <span style={{ color: 'var(--rose)', flexShrink: 0, fontFamily: 'DM Mono, monospace' }}>→</span>{h}
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.32rem', marginBottom: '1.1rem' }}>
                  {p.tech.map(t => <span key={t} className="pill" style={{ fontSize: '0.67rem' }}>{t}</span>)}
                </div>
                <a href={p.github} target="_blank" rel="noreferrer"
                  style={{ textAlign: 'center', padding: '0.5rem', background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: '6px', fontSize: '0.73rem', color: 'var(--text2)', textDecoration: 'none', fontFamily: 'Syne, sans-serif', fontWeight: 600, transition: 'all 0.2s', marginTop: 'auto' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--rose)'; e.currentTarget.style.color = 'var(--rose)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text2)'; }}>
                  View on GitHub →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
