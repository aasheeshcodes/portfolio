'use client'
import { useEffect, useRef } from 'react'
import { data } from '../app/data'

export default function Skills() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 80)
            })
          }
        })
      },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" ref={ref} className="skills-section">
      <div className="container" style={{ maxWidth: '1152px' }}>

        {/* Heading */}
        <div className="reveal mb-5">
          <span className="section-eyebrow">What I Work With</span>
          <h2 className="section-title">
            Skills &<br /><span style={{ color: 'var(--accent)' }}>Technologies</span>
          </h2>
        </div>

        <div className="row g-5">

          {/* Skill bars */}
          <div className="col-lg-5">
            <h6 className="reveal" style={{ fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', fontSize: '0.7rem', color: 'var(--muted)', marginBottom: '1.5rem' }}>
              Proficiency
            </h6>
            {data.skills.map((s, i) => (
              <div key={s.name} className={`skill-row reveal reveal-delay-${Math.min(i + 1, 5)}`}>
                <div className="skill-row-header">
                  <span className="skill-row-name">{s.name}</span>
                  <span className="skill-row-pct">{s.pct}%</span>
                </div>
                <div className="skill-track">
                  <div className="skill-fill" style={{ width: `${s.pct}%` }} />
                </div>
              </div>
            ))}
          </div>

          {/* Right: tech table + tools */}
          <div className="col-lg-7">
            {/* Tech table */}
            <div className="reveal mb-5">
              <h6 style={{ fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', fontSize: '0.7rem', color: 'var(--muted)', marginBottom: '1rem' }}>
                Technical Stack
              </h6>
              <div className="tech-table">
                {data.techSkills.map(row => (
                  <div key={row.cat} className="tech-row">
                    <span className="tech-cat">{row.cat}</span>
                    <span className="tech-det">{row.detail}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools */}
            <div className="reveal reveal-delay-2">
              <h6 style={{ fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', fontSize: '0.7rem', color: 'var(--muted)', marginBottom: '1rem' }}>
                Tools & Platforms
              </h6>
              <div>
                {data.tools.map(t => (
                  <span key={t} className="tools-pill">{t}</span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
