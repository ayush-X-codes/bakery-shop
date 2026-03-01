import { useEffect, useRef, useState } from 'react'
import './WhyChooseUs.css'

/* ── Scroll-reveal hook ── */
function useReveal(threshold = 0.18) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, visible]
}

/* ── Animated number counter ── */
function Counter({ target, suffix = '', duration = 1600 }) {
  const [val, setVal] = useState(0)
  const [ref, visible] = useReveal(0.3)
  useEffect(() => {
    if (!visible) return
    let start = null
    const step = ts => {
      if (!start) start = ts
      const p = Math.min((ts - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setVal(Number.isInteger(target) ? Math.floor(eased * target) : parseFloat((eased * target).toFixed(1)))
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [visible, target, duration])
  return <span ref={ref}>{val}{suffix}</span>
}

/* ── SVG Icons ── */
const icons = {
  leaf: (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" stroke="currentColor">
      <path d="M21 3C21 3 14 3 9 8c-4 4-4 10-4 10s6 0 10-4c5-5 5-12 5-14z" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M3 21l6-6" strokeLinecap="round"/>
    </svg>
  ),
  star: (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" stroke="currentColor">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  cake: (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" stroke="currentColor">
      <rect x="3" y="11" width="18" height="10" rx="2"/>
      <path d="M7 11V8a5 5 0 0 1 10 0v3" strokeLinecap="round"/>
      <path d="M7 7c0-1.1.9-2 2-2s2 .9 2 2-2 2-2 2-.9 1-2 1" strokeLinecap="round"/>
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" stroke="currentColor">
      <path d="M12 2l7 3.5V11c0 4.5-3.5 8-7 9-3.5-1-7-4.5-7-9V5.5L12 2z" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  heart: (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" stroke="currentColor">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  map: (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" stroke="currentColor">
      <path d="M12 22s-8-5.686-8-12a8 8 0 1 1 16 0c0 6.314-8 12-8 12z" strokeLinecap="round"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  ),
}

/* ── Feature data ── */
const features = [
  {
    icon: 'leaf',
    title: 'Fresh Ingredients Daily',
    desc: 'Every batch starts with premium, carefully sourced ingredients — baked fresh each morning, never yesterday\'s stock.',
    highlight: false,
  },
  {
    icon: 'star',
    title: '25+ Years of Craft',
    desc: 'Since 1998, we\'ve been perfecting our recipes across generations. Experience you can taste in every bite.',
    highlight: true, // featured / largest card
  },
  {
    icon: 'cake',
    title: 'Custom Cake Designs',
    desc: 'From birthdays to weddings, we craft cakes tailored to your story — no two celebrations look alike.',
    highlight: false,
  },
  {
    icon: 'shield',
    title: 'Hygienic & Quality Assured',
    desc: 'Our kitchen meets the highest hygiene standards. Clean hands, clean process, consistently safe food.',
    highlight: false,
  },
  {
    icon: 'heart',
    title: 'Trusted by Thousands',
    desc: 'Over 50,000 orders delivered with love. Our community keeps coming back — and brings their families too.',
    highlight: false,
  },
  {
    icon: 'map',
    title: 'Heart of Dehradun',
    desc: 'Conveniently located in Paltan Bazar, Dhamawala — walk in anytime, or let us bring the freshness to you.',
    highlight: false,
  },
]

const stats = [
  { target: 25,    suffix: '+',  label: 'Years of Heritage',   integer: true  },
  { target: 50000, suffix: '+',  label: 'Orders Delivered',    integer: true  },
  { target: 4.4,   suffix: '★',  label: 'Customer Rating',     integer: false },
  { target: 100,   suffix: '%',  label: 'Made Fresh Daily',    integer: true  },
]

/* ── Decorative dot-grid pattern component ── */
function DotGrid() {
  return <div className="wc-dot-grid" aria-hidden="true" />
}

/* ── Single feature card ── */
function FeatureCard({ feature, index, parentVisible }) {
  return (
    <article
      className={`wc-card ${feature.highlight ? 'wc-card--featured' : ''} ${parentVisible ? 'wc-card--visible' : ''}`}
      style={{ '--i': index }}
    >
      {feature.highlight && (
        <span className="wc-card__badge">Our Signature</span>
      )}
      <div className={`wc-card__icon ${feature.highlight ? 'wc-card__icon--featured' : ''}`}>
        {icons[feature.icon]}
      </div>
      <h3 className="wc-card__title">{feature.title}</h3>
      <p className="wc-card__desc">{feature.desc}</p>
      {feature.highlight && (
        <div className="wc-card__rule" aria-hidden="true" />
      )}
    </article>
  )
}

/* ── Main export ── */
export default function WhyChooseUs() {
  const [headerRef, headerVisible] = useReveal(0.2)
  const [gridRef,   gridVisible]   = useReveal(0.08)
  const [statsRef,  statsVisible]  = useReveal(0.25)

  return (
    <section className="wc-section" aria-label="Why Choose Doon Bakers">
      <DotGrid />

      <div className="wc-container">

        {/* ── Header ── */}
        <header
          ref={headerRef}
          className={`wc-header ${headerVisible ? 'wc-header--visible' : ''}`}
        >
          <p className="wc-eyebrow">Why Choose Us</p>
          <h2 className="wc-headline">
            Baked on Trust,<br />
            <em>Served with Pride</em>
          </h2>
          <p className="wc-sub">
            We're not just a bakery. We're a Haldwani institution — built on
            consistent quality, genuine warmth, and  years of happy families.
          </p>
          <div className="wc-rule" aria-hidden="true">
            <span /><span className="wc-rule__diamond" /><span />
          </div>
        </header>

        {/* ── Feature grid ── */}
        <div ref={gridRef} className="wc-grid">
          {features.map((f, i) => (
            <FeatureCard key={f.title} feature={f} index={i} parentVisible={gridVisible} />
          ))}
        </div>

        {/* ── Stats strip ── */}
        <div
          ref={statsRef}
          className={`wc-stats ${statsVisible ? 'wc-stats--visible' : ''}`}
        >
          {stats.map(({ target, suffix, label, integer }) => (
            <div key={label} className="wc-stat">
              <p className="wc-stat__number">
                <Counter target={target} suffix={suffix} duration={integer ? 1800 : 1200} />
              </p>
              <p className="wc-stat__label">{label}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}