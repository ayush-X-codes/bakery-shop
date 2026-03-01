import { useEffect, useRef, useState } from 'react'
import './MenuHighlights.css'

/* ── Scroll-reveal hook ── */
function useReveal(threshold = 0.15) {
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

/* ── Data ── */
const menuItems = [
  {
    title: 'Signature Cakes',
    desc: 'Handcrafted celebration cakes for every milestone.',
    price: '₹ 599',
    image: '/hero-cakes.jpg',
    badge: 'Best Seller',
    tag: 'cakes',
  },
  {
    title: 'Butter Pastries',
    desc: 'Flaky, golden layers with indulgent fillings.',
    price: '₹ 89',
    image: '/pastries.jpg',
    badge: null,
    tag: 'pastries',
  },
  {
    title: 'Artisan Cookies',
    desc: 'Crisp edges, chewy centres — baked fresh every morning.',
    price: '₹ 49',
    image: '/cookies.jpg',
    badge: 'Fan Favourite',
    tag: 'cookies',
  },
  {
    title: 'Savory Bakes',
    desc: 'Stuffed buns, khari, and wholesome savory snacks.',
    price: '₹ 35',
    image: '/snacks.jpg',
    badge: null,
    tag: 'savory',
  },
  {
    title: 'Confectionery',
    desc: 'Premium chocolates and gift-worthy sweet assortments.',
    price: '₹ 299',
    image: '/confectionery.jpg',
    badge: 'New',
    tag: 'sweets',
  },
  {
    title: 'Seasonal Specials',
    desc: 'Limited creations inspired by the season and festivals.',
    price: '₹ 149',
    image: '/seasonal.jpg',
    badge: 'Limited',
    tag: 'special',
  },
]

/* ── Badge colours ── */
const badgeStyle = {
  'Best Seller':    'mh-badge--gold',
  'Fan Favourite':  'mh-badge--blush',
  'New':            'mh-badge--green',
  'Limited':        'mh-badge--brown',
}

/* ── Decorative background blob ── */
function Blob({ className }) {
  return <div className={`mh-blob ${className}`} aria-hidden="true" />
}

/* ── Single product card ── */
function MenuCard({ item, index, parentVisible }) {
  const [hovered, setHovered] = useState(false)

  return (
    <article
      className={`mh-card ${parentVisible ? 'mh-card--visible' : ''}`}
      style={{ '--i': index }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="mh-card__img-wrap">
        <img
          src={item.image}
          alt={item.title}
          className={`mh-card__img ${hovered ? 'mh-card__img--zoom' : ''}`}
          loading="lazy"
        />
        <div className="mh-card__img-overlay" />

        {/* Badge */}
        {item.badge && (
          <span className={`mh-badge ${badgeStyle[item.badge] ?? ''}`}>
            {item.badge}
          </span>
        )}

        {/* Price tag floats over image bottom */}
        <div className="mh-price-tag">
          <span className="mh-price-tag__from">from</span>
          <span className="mh-price-tag__amount">{item.price}</span>
        </div>
      </div>

      {/* Content */}
      <div className="mh-card__body">
        <h3 className="mh-card__title">{item.title}</h3>
        <p className="mh-card__desc">{item.desc}</p>
        <button className="mh-card__btn" type="button">
          Order Now
          <svg className="mh-card__btn-arrow" viewBox="0 0 16 16" fill="none">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6"
              strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </article>
  )
}

/* ── Main section ── */
export default function MenuHighlights() {
  const [headerRef, headerVisible] = useReveal(0.2)
  const [gridRef, gridVisible]     = useReveal(0.1)
  const [ctaRef, ctaVisible]       = useReveal(0.25)

  return (
    <section className="mh-section" aria-label="Menu Highlights">

      {/* Decorative floating blobs */}
      <Blob className="mh-blob--tl" />
      <Blob className="mh-blob--br" />

      <div className="mh-container">

        {/* ── Header ── */}
        <header
          ref={headerRef}
          className={`mh-header ${headerVisible ? 'mh-header--visible' : ''}`}
        >
          <p className="mh-eyebrow">Our Signature Creations</p>
          <h2 className="mh-headline">
            Baked with Love,<br />
            <em>Made to Savour</em>
          </h2>
          <p className="mh-sub">
            Every item is prepared fresh each morning — because you deserve nothing less.
          </p>
          {/* Decorative underline */}
          <div className="mh-rule" aria-hidden="true">
            <span /><span className="mh-rule__diamond" /><span />
          </div>
        </header>

        {/* ── Product Grid ── */}
        <div
          ref={gridRef}
          className="mh-grid"
        >
          {menuItems.map((item, i) => (
            <MenuCard key={item.title} item={item} index={i} parentVisible={gridVisible} />
          ))}
        </div>

        {/* ── View Full Menu CTA ── */}
        <div
          ref={ctaRef}
          className={`mh-cta-row ${ctaVisible ? 'mh-cta-row--visible' : ''}`}
        >
          <button className="mh-view-btn" type="button">
            View Full Menu
          </button>
        </div>

        {/* ── Delivery Banner ── */}
        <div className={`mh-delivery ${ctaVisible ? 'mh-delivery--visible' : ''}`}>
          <div className="mh-delivery__inner">
            <div className="mh-delivery__text">
              <p className="mh-delivery__label">Also available on</p>
              <p className="mh-delivery__platform">Swiggy &amp; Zomato</p>
              <p className="mh-delivery__sub">Fresh to your door — order in minutes.</p>
            </div>
            <div className="mh-delivery__icons" aria-hidden="true">
              {/* Swiggy orange circle */}
              <span className="mh-delivery__dot mh-delivery__dot--swiggy">S</span>
              <span className="mh-delivery__dot mh-delivery__dot--zomato">Z</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}