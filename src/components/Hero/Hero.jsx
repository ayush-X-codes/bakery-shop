import './Hero.css'

function StarIcon() {
  return (
    <svg className="db-hero__star" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
      <path
        d="M3 7.5h9M8.5 4l3.5 3.5L8.5 11"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function Hero() {
  return (
    <section className="db-hero" aria-label="Hero">

      {/* Cinematic background image */}
      <img
        src="/hero-cakes.jpg"
        alt="Artisan cakes and pastries by Doon Bakers"
        className="db-hero__bg"
      />

      {/* Multi-layer dark + gold overlay */}
      <div className="db-hero__overlay" aria-hidden="true" />

      {/* Soft blush glow — top-right corner */}
      <div className="db-hero__corner-glow" aria-hidden="true" />

      {/* Main content */}
      <div className="db-hero__content">

        {/* Social proof badge */}
        <div className="db-hero__badge">
          <div className="db-hero__stars" aria-hidden="true">
            {[...Array(5)].map((_, i) => (
              <StarIcon key={i} />
            ))}
          </div>
          <span className="db-hero__badge-text">5.0 · 675+ Happy Customers</span>
        </div>

        {/* Eyebrow */}
        <p className="db-hero__eyebrow">Haldwani's Beloved Bakery </p>

        {/* Headline — bold upright + italic gold accent */}
        <h1 className="db-hero__headline">Freshly Baked Happiness,</h1>
        <span className="db-hero__headline-italic">Every Single Day.</span>

        {/* Ornamental gold divider */}
        <div className="db-hero__divider" aria-hidden="true">
          <div className="db-hero__divider-line" />
          <div className="db-hero__divider-diamond" />
          <div className="db-hero__divider-line right" />
        </div>

        {/* Supporting copy */}
        <p className="db-hero__sub">
          Premium cakes, pastries &amp; confectionery — handcrafted
          with the finest ingredients and a whole lot of love.
        </p>

        {/* CTA buttons */}
        <div className="db-hero__ctas">
          <button className="db-btn-primary" type="button">
            Order Now <ArrowIcon />
          </button>
          <button className="db-btn-ghost" type="button">
            View Menu <ArrowIcon />
          </button>
        </div>

      </div>

      {/* Animated scroll indicator */}
      <div className="db-hero__scroll-hint" aria-hidden="true">
        <span className="db-hero__scroll-label">Scroll</span>
        <div className="db-hero__scroll-track">
          <div className="db-hero__scroll-dot" />
        </div>
      </div>

      {/* Cream bleed — transitions into next section */}
      <div className="db-hero__bottom-bleed" aria-hidden="true" />

    </section>
  )
}