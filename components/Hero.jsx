'use client'
import { useEffect, useRef } from 'react'
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react'
import { data } from '../app/data'

export default function Hero() {
  const ref = useRef(null)

  useEffect(() => {
    if (ref.current) setTimeout(() => ref.current.classList.add('visible'), 100)
  }, [])

  return (
    <section id="about" className="hero-section">
      <div className="hero-grid-bg" />
      <div className="hero-glow-1" />
      <div className="hero-glow-2" />

      <div className="container w-100" style={{ maxWidth: '1152px' }}>
        <div className="row align-items-center g-5">

          {/* Left — text */}
          <div className="col-lg-6">
            <div ref={ref} className="reveal">
              {/* Badge */}
              <div className="hero-badge reveal-delay-1">
                <span className="hero-badge-dot" />
                Available for new projects
              </div>

              {/* Name */}
              <h1 className="hero-title reveal-delay-2">
                Ashish<br />
                <span style={{ color: 'var(--accent)' }}>Agrawal</span>
              </h1>

              {/* Subtitle */}
              <p className="hero-subtitle reveal-delay-2">Full-Stack Web Developer</p>

              {/* Summary */}
              <p className="hero-summary reveal-delay-3">{data.summary}</p>

              {/* Stats */}
              <div className="d-flex gap-4 mb-4 reveal-delay-3">
                {[
                  { val: '10+', label: 'Years Experience' },
                  { val: '90+', label: 'PageSpeed Score' },
                  { val: '4',   label: 'Companies' },
                ].map(s => (
                  <div key={s.label}>
                    <div className="stat-number">{s.val}</div>
                    <div className="stat-label">{s.label}</div>
                  </div>
                ))}
              </div>

              {/* CTAs */}
              <div className="d-flex flex-wrap gap-3 mb-4 reveal-delay-4">
                <a href="#contact" className="btn-primary-custom">
                  Get In Touch <ArrowRight size={16} />
                </a>
                <a href="#projects" className="btn-outline-custom">
                  View Projects
                </a>
              </div>

              {/* Contact info */}
              <div className="d-flex flex-wrap gap-4 reveal-delay-5">
                <a href={`mailto:${data.email}`} className="hero-contact-item">
                  <Mail size={14} /> {data.email}
                </a>
                <span className="hero-contact-item">
                  <Phone size={14} /> {data.phone}
                </span>
                <span className="hero-contact-item">
                  <MapPin size={14} /> Gurugram, HR
                </span>
              </div>
            </div>
          </div>

          {/* Right — decorative card */}
          <div className="col-lg-6 d-none d-lg-block">
            <div className="position-relative" style={{ padding: '1.5rem' }}>
              {/* Main card */}
              <div className="hero-card">
                <div className="hero-card-glow" />
                <div className="hero-monogram">AA</div>
                <div style={{ fontWeight: 700, fontSize: '1.25rem', marginBottom: '0.25rem' }}>
                  Ashish Agrawal
                </div>
                <div style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '1.5rem' }}>
                  Full-Stack Web Developer
                </div>
                {data.skills.slice(0, 5).map(s => (
                  <div key={s.name} className="skill-bar-wrap">
                    <div className="d-flex justify-content-between mb-1">
                      <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.65)' }}>{s.name}</span>
                      <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent)' }}>{s.pct}%</span>
                    </div>
                    <div className="skill-bar-track">
                      <div className="skill-bar-fill" style={{ width: `${s.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Floating badge */}
              <div className="hero-float-badge">
                <div style={{ fontSize: '0.7rem', color: 'var(--muted)', fontWeight: 500 }}>PageSpeed Score</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--accent)', lineHeight: 1.1 }}>90+</div>
              </div>

              {/* Floating tags */}
              <div className="hero-float-tags">
                <div style={{ fontSize: '0.7rem', color: 'var(--muted)', fontWeight: 500, marginBottom: '0.4rem' }}>Top Skills</div>
                {['WordPress', 'MySQL', 'Git', 'React'].map(t => (
                  <span key={t} className="skill-tag-pill">{t}</span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator">
        <span>Scroll</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </section>
  )
}
