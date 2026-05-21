import React from 'react';
import { Link } from 'react-router-dom';

const EXP = [
  {
    role: 'Full Stack Developer', company: 'Aspire TekHub Solutions',
    duration: 'Oct 2025 – Present', location: 'Hyderabad, India', type: 'Full-time',
    highlights: [
      'Built and maintained MERN stack applications supporting business workflow automation and admin management systems',
      'Designed and documented REST APIs using Node.js and Express.js — CRUD operations, business logic, and data validation',
      'Implemented secure authentication using JWT with refresh token rotation, HTTP-only cookies, and RBAC',
      'Integrated Redis caching and rate limiting middleware to reduce redundant database calls and improve API throughput',
      'Integrated payment gateway APIs including webhook validation and signature verification for reliable transaction processing',
      'Developed responsive, reusable UI components using React.js and Tailwind CSS, following component-driven development practices',
      'Worked with MongoDB and MySQL — designed schemas, wrote aggregation pipelines, and optimized queries for data-heavy operations',
      'Collaborated on code reviews, debugging, and feature planning as part of an agile development workflow',
    ],
  },
  {
    role: 'Frontend Developer (React.js)', company: 'LevnTech',
    duration: 'Apr 2024 – Nov 2024', location: 'Hyderabad, India', type: 'Full-time',
    highlights: [
      'Built responsive, mobile-friendly user interfaces using React.js, JavaScript (ES6+), HTML5, and CSS3',
      'Created modular, reusable React components and integrated backend REST APIs using Axios with centralized error handling',
      'Implemented OAuth 2.0 (Google Sign-In) and JWT-based session management for secure user authentication',
      'Integrated Google Calendar APIs to fetch calendar events, extract Google Meet links, and display them in a custom UI',
      'Developed a calendar-based meeting automation workflow using Node.js schedulers (cron jobs) and MongoDB for event tracking',
      'Improved UX through client-side form validation, dynamic rendering, conditional UI states, and responsive layout handling',
    ],
  },
];

const INFO = [
  { label: 'Location',    value: 'Hyderabad, Telangana' },
  { label: 'Email',       value: 'thadaakhila@gmail.com' },
  { label: 'Phone',       value: '+91-8008254248' },
  { label: 'GitHub',      value: 'github.com/Thada-Akhila' },
  { label: 'LinkedIn',    value: 'akhila-thada-2a8b30298' },
  { label: 'Education',   value: 'B.Tech CSE, 2023 · CGPA 7.5' },
  { label: 'Experience',  value: '1.4 years hands-on' },
  { label: 'Status',      value: 'Open to Opportunities' },
];

export default function About() {
  return (
    <div style={{ paddingTop: '64px' }}>
      <section className="section">
        <div className="container">
          <div style={{ animation: 'fadeUp 0.7s ease forwards' }}>
            <div className="tag">About Me</div>
            <h2 className="sh">The developer<br />behind the <em>code</em></h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', marginBottom: '5rem' }}>
            <div>
              {[
                'I\'m a Full-Stack MERN Developer based in Hyderabad with 1.4 years of hands-on experience building responsive, scalable web applications. I\'ve worked across product companies and startups, shipping real features that solve real business problems.',
                'My stack is centered on the MERN ecosystem — MongoDB, Express, React, Node.js. I\'m experienced in designing and documenting REST APIs, implementing JWT auth with refresh token rotation, HTTP-only cookies, OAuth 2.0, and role-based access control. I\'ve also worked with Redis caching, cron-based automation, Google APIs, and payment gateway integrations.',
                'I\'m comfortable working across the full stack — from database schema design and aggregation pipelines to building clean, reusable React UI components with Tailwind CSS.',
              ].map((p, i) => (
                <p key={i} style={{ fontSize: '0.97rem', lineHeight: 1.85, color: 'var(--text2)', marginBottom: '1.1rem' }}>{p}</p>
              ))}
              <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
                <Link to="/projects" className="btn btn-primary">See My Work</Link>
                <a href="mailto:thadaakhila@gmail.com" className="btn btn-outline">Get In Touch</a>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {INFO.map(item => (
                <div key={item.label} style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '0.75rem 1.1rem', background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: '8px', transition: 'border-color 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--rose)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; }}>
                  <div style={{ fontSize: '0.62rem', fontFamily: 'Syne, sans-serif', letterSpacing: '0.12em', color: 'var(--rose)', textTransform: 'uppercase', width: '80px', flexShrink: 0 }}>{item.label}</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text)' }}>{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="tag">Work Experience</div>
          <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.6rem', fontWeight: 700, color: 'var(--text)', marginBottom: '2rem' }}>
            Where I've <span style={{ color: 'var(--rose)' }}>made impact</span>
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            {EXP.map((exp, i) => (
              <div key={i} className="card" style={{ padding: '1.8rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                  <div>
                    <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text)', marginBottom: '0.2rem' }}>{exp.role}</div>
                    <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '0.8rem', color: 'var(--rose)' }}>{exp.company} · {exp.location}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text2)', marginBottom: '4px' }}>{exp.duration}</div>
                    <span style={{ fontSize: '0.65rem', padding: '0.18rem 0.65rem', background: 'var(--rose-dim)', border: '1px solid rgba(232,160,168,0.25)', borderRadius: '4px', color: 'var(--rose)', fontFamily: 'Syne, sans-serif', fontWeight: 600 }}>{exp.type}</span>
                  </div>
                </div>
                <div style={{ height: '1px', background: 'var(--border)', margin: '0.8rem 0' }} />
                <ul style={{ listStyle: 'none' }}>
                  {exp.highlights.map((h, j) => (
                    <li key={j} style={{ display: 'flex', gap: '0.7rem', fontSize: '0.86rem', color: 'var(--text2)', lineHeight: 1.65, marginBottom: '0.4rem' }}>
                      <span style={{ color: 'var(--rose)', flexShrink: 0, fontFamily: 'DM Mono, monospace' }}>→</span>{h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
