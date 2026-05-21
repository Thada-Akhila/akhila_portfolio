import React from 'react';

const TIMELINE = [
  { year: '2019', label: 'Started B.Tech in Computer Science at Vaageswari College of Engineering' },
  { year: '2023', label: 'Graduated — B.Tech CSE, CGPA 7.5/10' },
  { year: 'Apr 2024', label: 'Joined LevnTech as Frontend Developer (React.js)' },
  { year: 'Nov 2024', label: 'Completed tenure at LevnTech' },
  { year: 'Oct 2025', label: 'Joined Aspire TekHub Solutions as Full Stack Developer' },
  { year: 'Present', label: 'Building scalable MERN applications in production' },
];

const COMPETENCIES = [
  { name: 'MERN Stack Development', desc: '1.4 years production experience across two companies', year: '2024–Present' },
  { name: 'JWT Authentication & Session Management', desc: 'Refresh token rotation, HTTP-only cookies, RBAC', year: '2024–Present' },
  { name: 'OAuth 2.0 Integration', desc: 'Google Sign-In implemented in production', year: '2024' },
  { name: 'Redis Caching & Rate Limiting', desc: 'Middleware for API throughput & DB load reduction', year: '2025' },
  { name: 'Payment Gateway Integration', desc: 'Webhook validation and signature verification', year: '2025' },
  { name: 'Google Calendar & APIs', desc: 'Event fetching, Meet link extraction, cron automation', year: '2024' },
  { name: 'MongoDB Schema Design', desc: 'Aggregation pipelines, query optimization', year: '2024–Present' },
  { name: 'REST API Design & Documentation', desc: 'CRUD, business logic, data validation', year: '2024–Present' },
];

export default function Education() {
  return (
    <div style={{ paddingTop: '64px' }}>
      <section className="section">
        <div className="container">
          <div style={{ animation: 'fadeUp 0.7s ease forwards' }}>
            <div className="tag">Education</div>
            <h2 className="sh">Academic <em>background</em></h2>
          </div>

          {/* Degree */}
          <div className="card" style={{ padding: '2rem', marginBottom: '4rem' }}>
            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '10px', background: 'var(--rose-dim)', border: '1px solid rgba(232,160,168,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', flexShrink: 0 }}>🎓</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '0.5rem' }}>
                  <div>
                    <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.15rem', fontWeight: 700, color: 'var(--text)', marginBottom: '0.25rem' }}>B.Tech in Computer Science & Engineering</div>
                    <div style={{ fontSize: '0.88rem', color: 'var(--rose)', fontFamily: 'Syne, sans-serif' }}>Vaageswari College of Engineering</div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text3)', marginTop: '3px' }}>Karimnagar, Telangana</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text2)', marginBottom: '4px' }}>2019 — 2023</div>
                    <span style={{ fontSize: '0.73rem', padding: '0.2rem 0.7rem', background: 'var(--rose-dim)', border: '1px solid rgba(232,160,168,0.25)', borderRadius: '4px', color: 'var(--rose)', fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>CGPA: 7.5 / 10</span>
                  </div>
                </div>
                <div style={{ height: '1px', background: 'var(--border)', margin: '1rem 0' }} />
                <ul style={{ listStyle: 'none' }}>
                  {['Core: Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks, OOP',
                    'Built foundational understanding of software engineering and problem solving',
                    'Developed academic projects using web technologies'].map((h, i) => (
                    <li key={i} style={{ display: 'flex', gap: '0.7rem', fontSize: '0.86rem', color: 'var(--text2)', lineHeight: 1.65, marginBottom: '0.4rem' }}>
                      <span style={{ color: 'var(--rose)', flexShrink: 0, fontFamily: 'DM Mono, monospace' }}>→</span>{h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="tag">Career Timeline</div>
          <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.4rem', fontWeight: 700, color: 'var(--text)', marginBottom: '2rem' }}>
            From college to <span style={{ color: 'var(--rose)' }}>production</span>
          </h3>
          <div style={{ position: 'relative', paddingLeft: '1.5rem', marginBottom: '4.5rem' }}>
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '1px', background: 'linear-gradient(to bottom, var(--rose), transparent)' }} />
            {TIMELINE.map((item, i) => (
              <div key={i} style={{ position: 'relative', paddingLeft: '1.5rem', paddingBottom: '1.6rem' }}>
                <div style={{ position: 'absolute', left: '-4px', top: '5px', width: '9px', height: '9px', borderRadius: '50%', background: i === TIMELINE.length - 1 ? 'var(--rose)' : 'var(--bg)', border: '2px solid var(--rose)', boxShadow: i === TIMELINE.length - 1 ? '0 0 10px var(--rose)' : 'none' }} />
                <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '0.67rem', letterSpacing: '0.12em', color: 'var(--rose)', marginBottom: '4px' }}>{item.year}</div>
                <div style={{ fontSize: '0.9rem', color: i === TIMELINE.length - 1 ? 'var(--text)' : 'var(--text2)', fontWeight: i === TIMELINE.length - 1 ? 600 : 400 }}>{item.label}</div>
              </div>
            ))}
          </div>

          {/* Competencies */}
          <div className="tag">Key Competencies</div>
          <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.4rem', fontWeight: 700, color: 'var(--text)', marginBottom: '1.8rem' }}>
            Hands-on <span style={{ color: 'var(--rose)' }}>expertise</span>
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: '1rem' }}>
            {COMPETENCIES.map((c, i) => (
              <div key={i} style={{ padding: '1.1rem 1.3rem', background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: '8px', transition: 'border-color 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--rose)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text)', fontFamily: 'Syne, sans-serif', marginBottom: '3px' }}>{c.name}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text3)', marginBottom: '4px', lineHeight: 1.5 }}>{c.desc}</div>
                <div style={{ fontSize: '0.67rem', color: 'var(--rose)', fontFamily: 'Syne, sans-serif', fontWeight: 600 }}>{c.year}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
