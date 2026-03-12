const items = [
  'HTML5','CSS3','JavaScript','React','Next.js','WordPress',
  'MySQL','Git','Nginx','Bootstrap','SASS','PHP','jQuery',
  'SEO','JSON-LD','Linux','SSH','WooCommerce','Elementor',
]

export default function TechStrip() {
  const doubled = [...items, ...items]
  return (
    <div className="tech-strip">
      <div className="tech-strip-inner">
        {doubled.map((item, i) => (
          <span key={i} className="tech-strip-item">
            {item}
            <span className="tech-strip-dot">·</span>
          </span>
        ))}
      </div>
    </div>
  )
}
