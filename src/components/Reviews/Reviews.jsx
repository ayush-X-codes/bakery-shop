import { useEffect, useRef, useState, useCallback } from 'react'
import './Reviews.css'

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

/* ── Avatar palette — warm tones only ── */
const avatarColors = [
  { bg: '#e8c49a', text: '#5c3d1e' },
  { bg: '#d4b896', text: '#3a2410' },
  { bg: '#c9a07a', text: '#3a2410' },
  { bg: '#e8b96a', text: '#5c3d1e' },
  { bg: '#b8946a', text: '#fdf8f2' },
  { bg: '#f2c4a0', text: '#5c3d1e' },
]

/* ── Star SVG ── */
function StarIcon({ filled = true, size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <polygon
        points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/* ── Animated star row ── */
function StarRating({ rating, animate = false }) {
  const [filled, setFilled] = useState(animate ? 0 : rating)
  useEffect(() => {
    if (!animate) return
    let i = 0
    const t = setInterval(() => {
      i++
      setFilled(i)
      if (i >= rating) clearInterval(t)
    }, 120)
    return () => clearInterval(t)
  }, [animate, rating])

  return (
    <div className="rv-stars" aria-label={`${rating} out of 5 stars`}>
      {[...Array(5)].map((_, idx) => (
        <span
          key={idx}
          className={`rv-star ${idx < filled ? 'rv-star--filled' : 'rv-star--empty'}`}
          style={animate ? { transitionDelay: `${idx * 0.1}s` } : {}}
        >
          <StarIcon filled={idx < filled} />
        </span>
      ))}
    </div>
  )
}

/* ── Review data ── */
const reviews = [
  {
    name: 'Priya Singh',
    location: 'Rajpur Road, Haldwani',
    rating: 5,
    text: "The custom birthday cake was everything I'd imagined and more. Beautifully decorated, perfectly moist, and the whole family couldn't stop talking about it.",
    date: '2 weeks ago',
    featured: true,
    source: 'Google',
  },
  {
    name: 'Rahul Sharma',
    location: 'Clement Town, Haldwani',
    rating: 5,
    text: "Best pastries in the city, hands down. I pick up the khari every single morning — it's become part of my daily routine. Never a bad batch.",
    date: '1 week ago',
    featured: false,
    source: 'Google',
  },
  {
    name: 'Ananya Patel',
    location: 'Saharanpur Road, Haldwani',
    rating: 4,
    text: 'The cookie assortment was a perfect gift for my colleague. Beautifully boxed, generous portions, and genuinely fresh. Will definitely order again.',
    date: '3 days ago',
    featured: false,
    source: 'Google',
  },
  {
    name: 'Vikram Kumar',
    location: 'Patel Nagar, Haldwani',
    rating: 5,
    text: 'Our family has been coming here for years. My kids grow up on these pastries. That kind of consistency and quality is rare — we never go anywhere else.',
    date: '5 days ago',
    featured: false,
    source: 'Google',
  },
  {
    name: 'Neha Gupta',
    location: 'Race Course, Haldwani',
    rating: 5,
    text: 'Ordered for a corporate event and they delivered beautifully packed boxes, right on time. Everyone was impressed. The brownies were the highlight.',
    date: '1 week ago',
    featured: false,
    source: 'Google',
  },
  {
    name: 'Arjun Mehta',
    location: 'Dalanwala, Haldwani',
    rating: 5,
    text: 'From a simple tea-time snack to a wedding tier cake — they do it all with the same care. The attention to detail is what sets Doon Bakers apart.',
    date: '4 days ago',
    featured: false,
    source: 'Google',
  },
]

/* ── Quote decorative SVG ── */
function QuoteMark() {
  return (
    <svg className="rv-quote" viewBox="0 0 40 32" fill="none" aria-hidden="true">
      <path d="M0 32V19.2C0 8.533 5.333 2.133 16 0l2.4 3.733C12.533 5.6 9.067 9.867 8 16H16V32H0ZM24 32V19.2C24 8.533 29.333 2.133 40 0l2.4 3.733C36.533 5.6 33.067 9.867 32 16H40V32H24Z"
        fill="currentColor" />
    </svg>
  )
}

/* ── Single review card ── */
function ReviewCard({ review, index, parentVisible, animateStars }) {
  const color = avatarColors[index % avatarColors.length]
  return (
    <article
      className={`rv-card ${review.featured ? 'rv-card--featured' : ''} ${parentVisible ? 'rv-card--visible' : ''}`}
      style={{ '--i': index }}
    >
      {review.featured && (
        <span className="rv-card__badge">⭐ Featured Review</span>
      )}

      <QuoteMark />

      <StarRating rating={review.rating} animate={animateStars && parentVisible} />

      <p className="rv-card__text">{review.text}</p>

      <footer className="rv-card__footer">
        <div
          className="rv-avatar"
          style={{ '--av-bg': color.bg, '--av-text': color.text }}
          aria-hidden="true"
        >
          {review.name.charAt(0)}
        </div>
        <div className="rv-card__meta">
          <p className="rv-card__name">{review.name}</p>
          <p className="rv-card__location">{review.location}</p>
        </div>
        <div className="rv-card__date">{review.date}</div>
      </footer>

      {/* Google attribution */}
      <div className="rv-card__source">
        <svg className="rv-google" viewBox="0 0 24 24" aria-label="Google Review">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
        </svg>
        <span>{review.source}</span>
      </div>
    </article>
  )
}

/* ── Main component ── */
export default function Reviews() {
  const VISIBLE = 3
  const [start, setStart]         = useState(0)
  const [animating, setAnimating] = useState(false)
  const [direction, setDirection] = useState('next')
  const [animStars, setAnimStars] = useState(false)

  const [headerRef, headerVisible] = useReveal(0.2)
  const [gridRef,   gridVisible]   = useReveal(0.1)
  const [ctaRef,    ctaVisible]    = useReveal(0.25)

  /* Trigger star animation once grid is visible */
  useEffect(() => {
    if (gridVisible) setTimeout(() => setAnimStars(true), 300)
  }, [gridVisible])

  const go = useCallback((dir) => {
    if (animating) return
    setAnimating(true)
    setDirection(dir)
    setTimeout(() => {
      setStart(prev =>
        dir === 'next'
          ? (prev + 1) % reviews.length
          : (prev - 1 + reviews.length) % reviews.length
      )
      setAnimating(false)
    }, 380)
  }, [animating])

  /* Auto-advance every 5s */
  useEffect(() => {
    const t = setInterval(() => go('next'), 5000)
    return () => clearInterval(t)
  }, [go])

  const visible = Array.from({ length: VISIBLE }, (_, i) => reviews[(start + i) % reviews.length])

  const dots = reviews.map((_, i) => {
    const active = visible.some((_, vi) => reviews[(start + vi) % reviews.length] === reviews[i])
    return active
  })

  return (
    <section className="rv-section" aria-label="Customer Reviews">

      {/* Floating background blobs */}
      <div className="rv-blob rv-blob--tl" aria-hidden="true" />
      <div className="rv-blob rv-blob--br" aria-hidden="true" />

      <div className="rv-container">

        {/* ── Header ── */}
        <header
          ref={headerRef}
          className={`rv-header ${headerVisible ? 'rv-header--visible' : ''}`}
        >
          <p className="rv-eyebrow">Customer Reviews</p>
          <h2 className="rv-headline">
            Words from the<br /><em>Families We Feed</em>
          </h2>
          <p className="rv-sub">Every review is a story. Here are some of our favourites.</p>

          {/* Google rating summary */}
          <div className="rv-rating-bar">
            <svg className="rv-google rv-google--lg" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            <div className="rv-rating-bar__stars">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="rv-star rv-star--filled rv-star--sm">
                  <StarIcon size={14} />
                </span>
              ))}
            </div>
            <strong className="rv-rating-bar__score">5.0</strong>
            <span className="rv-rating-bar__count">675+ Google Reviews</span>
          </div>

          <div className="rv-rule" aria-hidden="true">
            <span /><span className="rv-rule__diamond" /><span />
          </div>
        </header>

        {/* ── Cards grid ── */}
        <div
          ref={gridRef}
          className={`rv-grid ${animating ? `rv-grid--${direction}` : ''}`}
        >
          {visible.map((review, i) => (
            <ReviewCard
              key={`${review.name}-${start}`}
              review={review}
              index={i}
              parentVisible={gridVisible}
              animateStars={animStars}
            />
          ))}
        </div>

        {/* ── Navigation ── */}
        <div className="rv-nav">
          <button
            className="rv-nav__btn"
            onClick={() => go('prev')}
            aria-label="Previous reviews"
            type="button"
          >
            <svg viewBox="0 0 16 16" fill="none">
              <path d="M10 4L6 8l4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          <div className="rv-dots" role="tablist">
            {reviews.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={dots[i]}
                aria-label={`Go to review ${i + 1}`}
                className={`rv-dot ${dots[i] ? 'rv-dot--active' : ''}`}
                onClick={() => { if (!animating) { setStart(i); setDirection('next') } }}
              />
            ))}
          </div>

          <button
            className="rv-nav__btn"
            onClick={() => go('next')}
            aria-label="Next reviews"
            type="button"
          >
            <svg viewBox="0 0 16 16" fill="none">
              <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* ── Leave a Review CTA ── */}
        <div
          ref={ctaRef}
          className={`rv-cta ${ctaVisible ? 'rv-cta--visible' : ''}`}
        >
          <p className="rv-cta__label">Enjoyed your visit?</p>
          <a
            href="https://g.page/r/doonbakers/review"
            target="_blank"
            rel="noopener noreferrer"
            className="rv-cta__btn"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Leave a Review on Google
          </a>
        </div>

      </div>
    </section>
  )
}