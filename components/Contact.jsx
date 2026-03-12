'use client'
import { useEffect, useRef, useState } from 'react'
import { Mail, Phone, MapPin, Github, Linkedin, Globe } from 'lucide-react'
import { data } from '../app/data'

export default function Contact() {
  const ref = useRef(null)

  // ── Form state ──
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors]     = useState({})
  const [loading, setLoading]   = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState('')

  // ── Scroll reveal ──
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
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  // ── Validation ──
  const validate = () => {
    const errs = {}
    if (!form.name.trim())    errs.name    = 'Name is required'
    if (!form.email.trim())   errs.email   = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email'
    if (!form.subject.trim()) errs.subject = 'Subject is required'
    if (!form.message.trim()) errs.message = 'Message is required'
    return errs
  }

  // ── Input change handler ──
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })  // clear error on typing
    setServerError('')
  }

  // ── Submit handler ──
  const handleSubmit = async (e) => {
    e.preventDefault()

    // Run validation
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      if (res.ok) {
        setSubmitted(true)
      } else {
        setServerError('Something went wrong. Please try again.')
      }
    } catch (err) {
      setServerError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" ref={ref} className="contact-section">
      <div className="exp-glow-1" />
      <div className="exp-glow-2" />

      <div className="container position-relative" style={{ maxWidth: '1152px' }}>

        {/* Heading */}
        <div className="reveal mb-5">
          <span className="section-eyebrow">Let's Connect</span>
          <h2 className="section-title-light">
            Get In<br /><span style={{ color: 'var(--accent)' }}>Touch</span>
          </h2>
        </div>

        <div className="row g-5">

          {/* Left — contact info */}
          <div className="col-lg-5">
            <div className="reveal d-flex flex-column gap-4 mb-5">
              {[
                { icon: <Mail size={18} color="var(--accent)" />, label: 'Email', val: data.email, href: `mailto:${data.email}` },
                { icon: <Phone size={18} color="var(--accent)" />, label: 'Phone', val: data.phone, href: `tel:${data.phone}` },
                { icon: <MapPin size={18} color="var(--accent)" />, label: 'Location', val: data.location },
              ].map(item => (
                <div key={item.label} className="d-flex align-items-center gap-3">
                  <div className="contact-icon-box">{item.icon}</div>
                  <div>
                    <div className="contact-label">{item.label}</div>
                    {item.href
                      ? <a href={item.href} className="contact-val">{item.val}</a>
                      : <span className="contact-val">{item.val}</span>
                    }
                  </div>
                </div>
              ))}
            </div>

            <div className="reveal reveal-delay-2 mb-5">
              <h6 style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: '1rem' }}>
                Education
              </h6>
              {data.education.map(e => (
                <div key={e.degree} className="edu-border">
                  <div className="edu-title">{e.degree}</div>
                  <div className="edu-sub">{e.institution}</div>
                </div>
              ))}
            </div>

            <div className="reveal reveal-delay-3">
              <h6 style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: '1rem' }}>
                Social
              </h6>
              <div className="d-flex gap-2">
                <a href="#" className="social-btn"><Github size={16} /></a>
                <a href="#" className="social-btn"><Linkedin size={16} /></a>
                <a href="#" className="social-btn"><Globe size={16} /></a>
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div className="col-lg-7 reveal reveal-delay-2">
            <div className="contact-card">

              {/* ✅ Success message */}
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
                  <h3 style={{ color: '#fff', fontWeight: 700, marginBottom: '0.5rem' }}>
                    Message Sent!
                  </h3>
                  <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem' }}>
                    Thanks {form.name}, I'll get back to you soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="row g-3">

                    {/* Name */}
                    <div className="col-md-6">
                      <label className="form-label-dark">Your Name</label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        className="form-control-dark"
                        placeholder="John Doe"
                      />
                      {errors.name && (
                        <span style={{ color: '#ff6b6b', fontSize: '0.72rem', marginTop: '4px', display: 'block' }}>
                          ⚠ {errors.name}
                        </span>
                      )}
                    </div>

                    {/* Email */}
                    <div className="col-md-6">
                      <label className="form-label-dark">Email Address</label>
                      <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        className="form-control-dark"
                        placeholder="john@example.com"
                      />
                      {errors.email && (
                        <span style={{ color: '#ff6b6b', fontSize: '0.72rem', marginTop: '4px', display: 'block' }}>
                          ⚠ {errors.email}
                        </span>
                      )}
                    </div>

                    {/* Subject */}
                    <div className="col-12">
                      <label className="form-label-dark">Subject</label>
                      <input
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        className="form-control-dark"
                        placeholder="Project Inquiry"
                      />
                      {errors.subject && (
                        <span style={{ color: '#ff6b6b', fontSize: '0.72rem', marginTop: '4px', display: 'block' }}>
                          ⚠ {errors.subject}
                        </span>
                      )}
                    </div>

                    {/* Message */}
                    <div className="col-12">
                      <label className="form-label-dark">Message</label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        className="form-control-dark"
                        placeholder="Tell me about your project..."
                        rows={5}
                        style={{ resize: 'none' }}
                      />
                      {errors.message && (
                        <span style={{ color: '#ff6b6b', fontSize: '0.72rem', marginTop: '4px', display: 'block' }}>
                          ⚠ {errors.message}
                        </span>
                      )}
                    </div>

                    {/* Server error */}
                    {serverError && (
                      <div className="col-12">
                        <span style={{ color: '#ff6b6b', fontSize: '0.8rem' }}>⚠ {serverError}</span>
                      </div>
                    )}

                    {/* Submit */}
                    <div className="col-12">
                      <button type="submit" className="btn-submit" disabled={loading}>
                        {loading ? (
                          <>
                            <span className="spinner-border spinner-border-sm" role="status" />
                            Sending...
                          </>
                        ) : (
                          <><Mail size={16} /> Send Message</>
                        )}
                      </button>
                    </div>

                  </div>
                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}