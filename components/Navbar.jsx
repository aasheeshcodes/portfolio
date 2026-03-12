'use client'
import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { href: '#about',      label: 'About' },
  { href: '#skills',     label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects',   label: 'Projects' },
  { href: '#contact',    label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)
  const [active, setActive]     = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => { entries.forEach(e => { if (e.isIntersecting) setActive('#' + e.target.id) }) },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    links.forEach(l => { const el = document.querySelector(l.href); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [])

  return (
    <header className={`portfolio-nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="container" style={{ maxWidth: '1152px' }}>
        <nav className="d-flex align-items-center justify-content-between py-3">
          {/* Logo */}
          <a href="#" className="nav-logo">
            <span>A</span>A
          </a>

          {/* Desktop links */}
          <ul className="d-none d-md-flex list-unstyled mb-0 gap-4 align-items-center">
            {links.map(l => (
              <li key={l.href}>
                <a href={l.href} className={`nav-link-custom ${active === l.href ? 'active' : ''}`}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <a href="mailto:ashish.htmlcoder@gmail.com" className="btn-hire d-none d-md-inline-flex">
            Hire Me
          </a>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="d-md-none btn p-1 border-0 bg-transparent text-dark"
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        {/* Mobile drawer */}
        {open && (
          <div className="d-md-none pb-4 border-top" style={{ borderColor: 'var(--rule)' }}>
            <ul className="list-unstyled mt-3 mb-0">
              {links.map(l => (
                <li key={l.href} className="mb-2">
                  <a href={l.href} onClick={() => setOpen(false)} className="nav-link-custom d-block py-1">
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="mt-3">
                <a href="mailto:ashish.htmlcoder@gmail.com" className="btn-hire d-inline-flex">Hire Me</a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  )
}
