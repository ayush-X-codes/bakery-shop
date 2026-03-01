import { useEffect, useRef, useState } from 'react'
import './Location.css'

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

/* ── Dynamic open/closed status ── */
function useOpenStatus() {
  const getStatus = () => {
    const now = new Date()
    const day = now.getDay()   // 0 = Sun
    const h   = now.getHours()
    const m   = now.getMinutes()
    const mins = h * 60 + m
    // Open daily 8:00 AM – 9:30 PM
    const OPEN  = 8 * 60       // 480
    const CLOSE = 21 * 60 + 30 // 1290
    const open = mins >= OPEN && mins < CLOSE
    const closingSoon = open && mins >= CLOSE - 60

    let nextLabel = ''
    if (!open) {
      if (mins < OPEN) nextLabel = 'Opens at 8:00 AM'
      else nextLabel = 'Opens tomorrow at 8:00 AM'
    }
    return { open, closingSoon, nextLabel }
  }
  const [status, setStatus] = useState(getStatus)
  useEffect(() => {
    const id = setInterval(() => setStatus(getStatus()), 60000)
    return () => clearInterval(id)
  }, [])
  return status
}

/* ── SVG Icons ── */
function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s-8-5.686-8-12a8 8 0 1 1 16 0c0 6.314-8 12-8 12z"/>
      <circle cx="12" cy="10" r="3"/>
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
function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9"/>
      <path d="M12 7v5l3.5 3.5"/>
    </svg>
  )
}
function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" width="15" height="15">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}
function ExternalIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" width="13" height="13">
      <path d="M7 3H3a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1V9M10 2h4v4M6 10l8-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

/* ── Hours schedule ── */
const schedule = [
  { day: 'Monday – Friday', time: '8:00 AM – 9:30 PM' },
  { day: 'Saturday',        time: '8:00 AM – 9:30 PM' },
  { day: 'Sunday',          time: '8:00 AM – 9:30 PM' },
]

const MAPS_URL   = 'https://maps.app.goo.gl/RD6SpE7f6VkkZK8N9'
const EMBED_URL  = 'https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d445649.0425660005!2d78.91057778906247!3d29.234343400000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sheaven%20bakers!5e0!3m2!1sen!2sin!4v1772364956743!5m2!1sen!2sin" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade'
const PHONE_RAW  = '+91 89388 68062'
const PHONE_DISP = '+91 89388 68062'

export default function Location() {
  const { open, closingSoon, nextLabel } = useOpenStatus()

  const [headerRef, headerVisible] = useReveal(0.2)
  const [infoRef,   infoVisible]   = useReveal(0.12)
  const [mapRef,    mapVisible]    = useReveal(0.12)

  return (
    <section className="lc-section" aria-label="Visit Doon Bakers">

      {/* Decorative background blobs */}
      <div className="lc-blob lc-blob--tl" aria-hidden="true" />
      <div className="lc-blob lc-blob--br" aria-hidden="true" />

      <div className="lc-container">

        {/* ── Header ── */}
        <header
          ref={headerRef}
          className={`lc-header ${headerVisible ? 'lc-header--visible' : ''}`}
        >
          <p className="lc-eyebrow">Find Us</p>
          <h2 className="lc-headline">
            Visit Us in<br /><em>the Heart of Haldwani</em>
          </h2>
          <p className="lc-sub">
            Walk in anytime — a warm welcome and something freshly baked is always waiting.
          </p>
          <div className="lc-rule" aria-hidden="true">
            <span /><span className="lc-rule__diamond" /><span />
          </div>
        </header>

        {/* ── Two-column grid ── */}
        <div className="lc-grid">

          {/* LEFT — contact info */}
          <div
            ref={infoRef}
            className={`lc-info ${infoVisible ? 'lc-info--visible' : ''}`}
          >

            {/* Open/Closed status pill */}
            <div className={`lc-status ${open ? (closingSoon ? 'lc-status--soon' : 'lc-status--open') : 'lc-status--closed'}`}>
              <span className="lc-status__dot" aria-hidden="true" />
              {open
                ? closingSoon ? 'Closing Soon • 9:30 PM' : 'Open Now • Closes 9:30 PM'
                : `Closed • ${nextLabel}`}
            </div>

            {/* Address card */}
            <div className="lc-card" style={{ '--delay': '0s' }}>
              <div className="lc-card__icon">
                <PinIcon />
              </div>
              <div className="lc-card__body">
                <h3 className="lc-card__title">Our Address</h3>
                <address className="lc-card__address">
                  Lal Danth Bypass Rd, Shiv Puri,<br />
                 Haldwani, Uttarakhand 
                </address>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lc-btn lc-btn--primary"
                >
                  Get Directions <ArrowIcon />
                </a>
              </div>
            </div>

            {/* Phone card */}
            <div className="lc-card" style={{ '--delay': '0.08s' }}>
              <div className="lc-card__icon">
                <PhoneIcon />
              </div>
              <div className="lc-card__body">
                <h3 className="lc-card__title">Call Us</h3>
                <p className="lc-card__detail">{PHONE_DISP}</p>
                <a
                  href={`tel:+91${PHONE_RAW}`}
                  className="lc-btn lc-btn--ghost"
                >
                  <PhoneIcon /> Call Now
                </a>
              </div>
            </div>

            {/* Hours card */}
            <div className="lc-card" style={{ '--delay': '0.16s' }}>
              <div className="lc-card__icon">
                <ClockIcon />
              </div>
              <div className="lc-card__body">
                <h3 className="lc-card__title">Business Hours</h3>
                <ul className="lc-hours">
                  {schedule.map(({ day, time }) => (
                    <li key={day} className="lc-hours__row">
                      <span className="lc-hours__day">{day}</span>
                      <span className="lc-hours__time">{time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>

          {/* RIGHT — map */}
          <div
            ref={mapRef}
            className={`lc-map-wrap ${mapVisible ? 'lc-map-wrap--visible' : ''}`}
          >
            <div className="lc-map-frame">
              <iframe
                title="Doon Bakers & Confectioners location"
                src={EMBED_URL}
                className="lc-map-iframe"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              {/* Corner accents */}
              <div className="lc-map-corner lc-map-corner--tl" aria-hidden="true" />
              <div className="lc-map-corner lc-map-corner--br" aria-hidden="true" />
            </div>

            {/* Open-in-maps pill */}
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="lc-map-cta"
            >
              <PinIcon />
              Open in Google Maps <ExternalIcon />
            </a>
          </div>

        </div>
      </div>
    </section>
  )
}