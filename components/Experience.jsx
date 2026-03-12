'use client'
import { useEffect, useRef } from 'react'
import { MapPin, Calendar } from 'lucide-react'
import { data } from '../app/data'

export default function Experience() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 120)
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
    <section id="experience" ref={ref} className="experience-section">
      <div className="exp-glow-1" />
      <div className="exp-glow-2" />

      <div className="container position-relative" style={{ maxWidth: '1152px' }}>

        {/* Heading */}
        <div className="reveal mb-5">
          <span className="section-eyebrow">Career Journey</span>
          <h2 className="section-title-light">
            Work<br /><span style={{ color: 'var(--accent)' }}>Experience</span>
          </h2>
        </div>

        {/* Timeline */}
        <div style={{ position: 'relative' }}>
          {/* Vertical line */}
          <div className="timeline-line d-none d-md-block" />

          <div className="d-flex flex-column gap-4">
            {data.experience.map((job, i) => (
              <div
                key={job.company}
                className={`reveal reveal-delay-${Math.min(i + 1, 5)} position-relative`}
                style={{ paddingLeft: '3.5rem' }}
              >
                {/* Dot */}
                <div className={`exp-dot d-none d-md-flex ${job.current ? 'current' : ''}`}>
                  <div className="exp-dot-inner" />
                </div>

                <div className="exp-card">
                  <div className="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-3">
                    <div>
                      <div className="d-flex align-items-center flex-wrap gap-2">
                        <h3 className="exp-title mb-0">{job.title}</h3>
                        {job.current && <span className="current-badge">Current</span>}
                      </div>
                      <div className="exp-company mt-1">{job.company}</div>
                    </div>
                    <div className="text-end">
                      <div className="exp-meta d-flex align-items-center gap-1 justify-content-end mb-1">
                        <Calendar size={11} /> {job.period}
                      </div>
                      <div className="exp-meta d-flex align-items-center gap-1 justify-content-end">
                        <MapPin size={11} /> {job.location}
                      </div>
                    </div>
                  </div>

                  <div>
                    {job.bullets.map((b, bi) => (
                      <div key={bi} className="exp-bullet">
                        <span className="exp-bullet-arrow">›</span>
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
