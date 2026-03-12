'use client'
import { useEffect, useRef } from 'react'
import { data } from '../app/data'

export default function Projects() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 100)
            })
          }
        })
      },
      { threshold: 0.05 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="projects" ref={ref} className="projects-section">
      <div className="container" style={{ maxWidth: '1152px' }}>

        {/* Heading */}
        <div className="reveal mb-5">
          <span className="section-eyebrow">What I've Built</span>
          <h2 className="section-title">
            Featured<br /><span style={{ color: 'var(--accent)' }}>Projects</span>
          </h2>
        </div>

        <div className="row g-4">
          {data.projects.map((p, i) => (
            <div key={p.title} className={`col-md-6 col-lg-4 reveal reveal-delay-${Math.min(i + 1, 5)}`}>
              <div className={`project-card ${p.highlight ? 'highlight' : ''}`}>
                <div className={`project-icon ${p.highlight ? 'dark' : 'light'}`}>
                  {p.title.charAt(0)}
                </div>
                <h3 className="project-title" style={{ color: p.highlight ? '#fff' : 'var(--ink)' }}>
                  {p.title}
                </h3>
                <p className="project-desc" style={{ color: p.highlight ? 'rgba(255,255,255,0.8)' : 'var(--muted)' }}>
                  {p.desc}
                </p>
                <div>
                  {p.tags.map(t => (
                    <span key={t} className={`project-tag ${p.highlight ? 'dark' : 'light'}`}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
