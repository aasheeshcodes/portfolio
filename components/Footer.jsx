const links = ['About', 'Skills', 'Experience', 'Projects', 'Contact']

export default function Footer() {
  return (
    <footer className="portfolio-footer">
      <div className="container" style={{ maxWidth: '1152px' }}>
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
          <span className="footer-logo">
            Ashish<span style={{ color: 'var(--accent)' }}>.</span>
          </span>
          <div>
            {links.map(l => (
              <a key={l} href={`#${l}`} className="footer-link">{l}</a>
            ))}
          </div>
          <span style={{ fontSize: '0.78rem' }}>
            © {new Date().getFullYear()} Ashish Agrawal. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  )
}
