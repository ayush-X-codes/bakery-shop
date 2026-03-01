import { useEffect, useRef, useState } from 'react'
import './About.css'

/* ── Scroll-reveal hook ── */
function useReveal(threshold = 0.18) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect() } },
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return [ref, visible]
}

/* ── Animated stat counter ── */
function StatCounter({ target, suffix = '', duration = 1800 }) {
  const [count, setCount] = useState(0)
  const [ref, visible] = useReveal(0.3)

  useEffect(() => {
    if (!visible) return
    let start = null
    const step = (timestamp) => {
      if (!start) start = timestamp
      const progress = Math.min((timestamp - start) / duration, 1)
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [visible, target, duration])

  return (
    <span ref={ref} className="stat-number">
      {count}{suffix}
    </span>
  )
}

/* ── Decorative wheat SVG ── */
function WheatDivider() {
  return (
    <div className="ab-divider" aria-hidden="true">
      <div className="ab-divider__line" />
      <svg className="ab-divider__icon" viewBox="0 0 40 24" fill="none">
        <path d="M20 22 C20 22 20 4 20 2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
        <path d="M20 8 C17 5 13 5 11 7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
        <path d="M20 8 C23 5 27 5 29 7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
        <path d="M20 13 C17 10 13 10 11 12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
        <path d="M20 13 C23 10 27 10 29 12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
        <path d="M20 18 C18 16 15 16 13 17.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
        <path d="M20 18 C22 16 25 16 27 17.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
      <div className="ab-divider__line" />
    </div>
  )
}

/* ── Service icon SVGs ── */
function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor">
      <path d="M6 2 L4 22 h16 L18 2z" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M9 2 a3 3 0 0 1 6 0" strokeLinecap="round"/>
    </svg>
  )
}
function TruckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor">
      <rect x="1" y="7" width="15" height="12" rx="1.5"/>
      <path d="M16 11h4l3 4v4h-7V11z" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="5.5" cy="19.5" r="1.5"/>
      <circle cx="18.5" cy="19.5" r="1.5"/>
    </svg>
  )
}
function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor">
      <circle cx="12" cy="12" r="9"/>
      <path d="M12 7v5l3 3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

/* ── Main component ── */
export default function About() {
  const [headerRef, headerVisible] = useReveal(0.2)
  const [storyRef, storyVisible] = useReveal(0.15)
  const [imageRef, imageVisible] = useReveal(0.2)
  const [statsRef, statsVisible] = useReveal(0.25)
  const [quoteRef, quoteVisible] = useReveal(0.2)
  const [servicesRef, servicesVisible] = useReveal(0.15)

  const stats = [
    { target: 25, suffix: '+', label: 'Years of Heritage' },
    { target: 50000, suffix: '+', label: 'Smiles Delivered' },
    { target: 100, suffix: '%', label: 'Made Fresh Daily' },
    { target: 5.0, suffix: '★', label: 'Customer Rating', duration: 1200 },
  ]

  const services = [
    { Icon: BagIcon,   title: 'Takeaway',       desc: 'Walk in, pick up your favourites fresh off the shelf.' },
    { Icon: TruckIcon, title: 'Home Delivery',   desc: 'Warmth and sweetness delivered right to your door.' },
    { Icon: ClockIcon, title: 'Order Online',    desc: 'Schedule your order ahead — we\'ll have it ready.' },
  ]

  return (
    <section className="ab-section" aria-label="About Doon Bakers">

      {/* Subtle top texture strip */}
      <div className="ab-texture-strip" aria-hidden="true" />

      <div className="ab-container">

        {/* ── Section header ── */}
        <header
          ref={headerRef}
          className={`ab-header ${headerVisible ? 'ab-reveal' : ''}`}
        >
          <p className="ab-eyebrow">Our Story</p>
          <h2 className="ab-headline">
            Baking Memories<br />
            {/* <em>Since 1998</em> */}
          </h2>
          <p className="ab-hindi">Bakers Heaven</p>
          <WheatDivider />
        </header>

        {/* ── Two-column: story + image ── */}
        <div className="ab-body">

          {/* Story text */}
          <div
            ref={storyRef}
            className={`ab-story ${storyVisible ? 'ab-reveal' : ''}`}
          >
            <p className="ab-story__lead">
              In the heart of Haldwani, where the Himalayas meet warm valley air,
              our family opened a small bakery with one simple promise — to bake
              with love, every single day.
            </p>
            <p>
              Over two decades on, that promise hasn't changed. From a first birthday
              cake to a last-minute anniversary pastry, we've been part of countless
              celebrations, quiet mornings, and sweet milestones across this city.
              Every item that leaves our kitchen is crafted by hand, with premium
              ingredients, and seasoned with a tradition you can taste.
            </p>
            <p>
              We believe the finest things needn't be out of reach. That's why we've
              held the line — exceptional quality, honest prices, and a warm smile
              with every box we hand you.
            </p>

            {/* Inline trust note */}
            <div className="ab-trust">
              <span className="ab-trust__dot" aria-hidden="true" />
              Family-run · Haldwani's favourite 
            </div>
          </div>

          {/* Image panel */}
          <div
            ref={imageRef}
            className={`ab-image-wrap ${imageVisible ? 'ab-reveal' : ''}`}
          >
            <div className="ab-image-frame">
              <img
                src="/about-bakery.jpg"
                alt="Bakers Heaven artisan pastries and team"
                className="ab-image"
                loading="lazy"
              />
              {/* Gold corner accent */}
              <div className="ab-image-corner ab-image-corner--tl" aria-hidden="true" />
              <div className="ab-image-corner ab-image-corner--br" aria-hidden="true" />
            </div>
            {/* Floating badge */}
            {/* <div className="ab-image-badge" aria-hidden="true">
              <span className="ab-image-badge__year">1998</span>
              <span className="ab-image-badge__label">Est.</span>
            </div> */}
          </div>
        </div>

        {/* ── Stats row ── */}
        <div
          ref={statsRef}
          className={`ab-stats ${statsVisible ? 'ab-reveal' : ''}`}
        >
          {stats.map(({ target, suffix, label, duration }) => (
            <div key={label} className="ab-stat">
              <StatCounter target={target} suffix={suffix} duration={duration} />
              <span className="stat-label">{label}</span>
            </div>
          ))}
        </div>

        {/* ── Founder quote ── */}
        <blockquote
          ref={quoteRef}
          className={`ab-quote ${quoteVisible ? 'ab-reveal' : ''}`}
        >
          <div className="ab-quote__mark" aria-hidden="true">"</div>
          <p className="ab-quote__text">
            We don't just bake bread — we bake a little piece of home
            for everyone who walks through our door.
          </p>
          <footer className="ab-quote__attribution">
            <div className="ab-quote__line" />
            <span>Founder, Bakers Heaven &amp; Confectioners</span>
          </footer>
        </blockquote>

        {/* ── Services ── */}
        <div
          ref={servicesRef}
          className={`ab-services ${servicesVisible ? 'ab-reveal' : ''}`}
        >
          {services.map(({ Icon, title, desc }, i) => (
            <div
              key={title}
              className="ab-service-card"
              style={{ '--card-delay': `${i * 0.12}s` }}
            >
              <div className="ab-service-card__icon-wrap">
                <Icon />
              </div>
              <h3 className="ab-service-card__title">{title}</h3>
              <p className="ab-service-card__desc">{desc}</p>
            </div>
          ))}
        </div>

      </div>

      {/* Bottom bleed */}
      <div className="ab-bottom-bleed" aria-hidden="true" />
    </section>
  )
}