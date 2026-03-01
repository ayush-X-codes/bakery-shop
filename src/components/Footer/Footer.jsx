import { useEffect, useRef, useState } from 'react'
import './Footer.css'

/* ── Scroll-reveal hook ── */
function useReveal(threshold = 0.08) {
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

/* ── Scroll-to-top visibility ── */
function useScrollTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const scrollUp = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  return [show, scrollUp]
}

/* ── SVG Icons ── */
function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  )
}
function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
    </svg>
  )
}
function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/>
      <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.978-1.413A9.953 9.953 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"/>
    </svg>
  )
}
function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.07 12 19.79 19.79 0 0 1 1 3.18 2 2 0 0 1 3 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  )
}
function MapIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s-8-5.686-8-12a8 8 0 1 1 16 0c0 6.314-8 12-8 12z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  )
}
function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9"/>
      <path d="M12 7v5l3.5 3.5"/>
    </svg>
  )
}
function ArrowUpIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none">
      <path d="M8 13V3M4 7l4-4 4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}
function SendIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" width="15" height="15">
      <path d="M14 8H2M10 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

/* ── Data ── */
const quickLinks = [
  { label: 'Home',        href: '#home'     },
  { label: 'About Us',   href: '#about'    },
  { label: 'Menu',       href: '#menu'     },
  { label: 'Reviews',    href: '#reviews'  },
  { label: 'Contact',    href: '#contact'  },
]

const orderLinks = [
  { label: 'Order on Swiggy',  href: '#' },
  { label: 'Order on Zomato',  href: '#' },
  { label: 'Call to Order',    href: 'tel:+917983082164' },
  { label: 'Get Directions',   href: 'https://maps.google.com/?q=Doon+Bakers+Dehradun' },
]

const hours = [
  { day: 'Mon – Fri', time: '8:00 AM – 9:30 PM' },
  { day: 'Saturday',  time: '8:00 AM – 9:30 PM' },
  { day: 'Sunday',    time: '8:00 AM – 9:30 PM' },
]

const socials = [
  { Icon: FacebookIcon,  href: '#', label: 'Facebook'  },
  { Icon: InstagramIcon, href: '#', label: 'Instagram' },
  { Icon: WhatsAppIcon,  href: 'https://wa.me/917983082164', label: 'WhatsApp' },
]

/* ── Wheat / brand mark SVG ── */
function BrandMark() {
  return (
    <svg className="ft-brandmark" viewBox="0 0 48 24" fill="none" aria-hidden="true">
      <path d="M24 22 C24 22 24 4 24 2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      <path d="M24 9 C21 6 17 6 15 8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      <path d="M24 9 C27 6 31 6 33 8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      <path d="M24 14 C21 11 17 11 15 13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      <path d="M24 14 C27 11 31 11 33 13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      <path d="M24 19 C22 17 19 17 17 18.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      <path d="M24 19 C26 17 29 17 31 18.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  )
}

/* ── Newsletter form ── */
function Newsletter() {
  const [email, setEmail]     = useState('')
  const [sent, setSent]       = useState(false)
  const [error, setError]     = useState(false)

  const submit = (e) => {
    e.preventDefault()
    if (!email.includes('@')) { setError(true); return }
    setSent(true)
    setError(false)
    setEmail('')
  }

  return (
    <div className="ft-newsletter">
      <p className="ft-newsletter__label">Get fresh updates</p>
      {sent ? (
        <p className="ft-newsletter__thanks">Thanks! We'll be in touch 🍞</p>
      ) : (
        <form className="ft-newsletter__form" onSubmit={submit} noValidate>
          <input
            type="email"
            value={email}
            onChange={e => { setEmail(e.target.value); setError(false) }}
            placeholder="your@email.com"
            className={`ft-newsletter__input ${error ? 'ft-newsletter__input--err' : ''}`}
            aria-label="Email address"
          />
          <button type="submit" className="ft-newsletter__btn" aria-label="Subscribe">
            <SendIcon />
          </button>
        </form>
      )}
      {error && <p className="ft-newsletter__error">Please enter a valid email.</p>}
    </div>
  )
}

/* ── Main Footer ── */
export default function Footer() {
  const [footerRef, footerVisible] = useReveal(0.05)
  const [showTop, scrollUp]        = useScrollTop()

  return (
    <>
      <footer
        ref={footerRef}
        className={`ft-footer ${footerVisible ? 'ft-footer--visible' : ''}`}
        aria-label="Site footer"
      >
        {/* Top gold accent strip */}
        <div className="ft-top-strip" aria-hidden="true" />

        <div className="ft-container">

          {/* ── Main grid ── */}
          <div className="ft-grid">

            {/* Col 1 — Brand */}
            <div className="ft-col ft-col--brand">
              <div className="ft-logo">
                <BrandMark />
                <div>
                  <span className="ft-logo__name">Bakers Heaven</span>
                  <span className="ft-logo__sub">&amp; Confectioners</span>
                </div>
              </div>
              <p className="ft-brand-desc">
                Haldwani's beloved family bakery  — handcrafting
                premium cakes, pastries, and confectionery with love every single day.
              </p>
              {/* Social icons */}
              <div className="ft-socials">
                {socials.map(({ Icon, href, label }) => (
                  <a key={label} href={href} className="ft-social-icon" aria-label={label} target="_blank" rel="noopener noreferrer">
                    <Icon />
                  </a>
                ))}
              </div>
            </div>

            {/* Col 2 — Quick Links */}
            <div className="ft-col">
              <h4 className="ft-col__heading">Quick Links</h4>
              <ul className="ft-links">
                {quickLinks.map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} className="ft-link">
                      <span className="ft-link__arrow" aria-hidden="true">›</span>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3 — Order */}
            <div className="ft-col">
              <h4 className="ft-col__heading">Order &amp; Visit</h4>
              <ul className="ft-links">
                {orderLinks.map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} className="ft-link" target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}>
                      <span className="ft-link__arrow" aria-hidden="true">›</span>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
              <Newsletter />
            </div>

            {/* Col 4 — Contact + Hours */}
            <div className="ft-col">
              <h4 className="ft-col__heading">Contact Us</h4>
              <ul className="ft-contact-list">
                <li className="ft-contact-item">
                  <span className="ft-contact-item__icon"><MapIcon /></span>
                  <span>Paltan Bazar Rd, Dhamawala BazaarLal Danth Bypass Rd, <br />Shiv Puri, Haldwani, Uttarakhand</span>
                </li>
                <li className="ft-contact-item">
                  <span className="ft-contact-item__icon"><PhoneIcon /></span>
                  <a href="tel:+917983082164" className="ft-link">+91 89388 68062</a>
                </li>
                <li className="ft-contact-item">
                  <span className="ft-contact-item__icon"><ClockIcon /></span>
                  <div>
                    {hours.map(({ day, time }) => (
                      <div key={day} className="ft-hours-row">
                        <span className="ft-hours-day">{day}</span>
                        <span className="ft-hours-time">{time}</span>
                      </div>
                    ))}
                  </div>
                </li>
              </ul>
            </div>

          </div>

          {/* ── Divider ── */}
          <div className="ft-divider" aria-hidden="true">
            <span /><span className="ft-divider__diamond" /><span />
          </div>

          {/* ── Bottom bar ── */}
          <div className="ft-bottom">
            <p className="ft-copy">
              © {new Date().getFullYear()} Bakers Heaven &amp; Confectioners. All rights reserved.
            </p>
            <p className="ft-made-with">
              Crafted with <span className="ft-heart" aria-label="love">♥</span> in Haldwani
            </p>
          </div>

        </div>
      </footer>

      {/* ── Scroll to top button ── */}
      <button
        className={`ft-scroll-top ${showTop ? 'ft-scroll-top--visible' : ''}`}
        onClick={scrollUp}
        aria-label="Scroll to top"
        type="button"
      >
        <ArrowUpIcon />
      </button>
    </>
  )
}