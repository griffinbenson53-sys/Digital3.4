import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import heroBg from '../assets/Hero_Background.jpg'

// Custom SVG Social Icons
const FacebookIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
)

const TwitterIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
  </svg>
)

const LinkedInIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
)

const InstagramIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
)

const YouTubeIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/>
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
  </svg>
)

// The rotating word sits in the middle of the headline
const WORDS = ['Systems', 'Software', 'Automation', 'AI Tools', 'Infrastructure']
const INTERVAL = 2200

export default function Hero() {
  const [index, setIndex] = useState(0)
  const [animating, setAnimating] = useState(false)
  const [siteSettings, setSiteSettings] = useState(null)

  useEffect(() => {
    const timer = setInterval(() => {
      setAnimating(true)
      setTimeout(() => {
        setIndex(i => (i + 1) % WORDS.length)
        setAnimating(false)
      }, 350)
    }, INTERVAL)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    loadSiteSettings()
  }, [])

  async function loadSiteSettings() {
    const { data } = await supabase
      .from('site_settings')
      .select('*')
      .single()
    if (data) setSiteSettings(data)
  }

  const socialLinks = [
    { icon: FacebookIcon, url: siteSettings?.facebook_url, label: 'Facebook' },
    { icon: TwitterIcon, url: siteSettings?.twitter_url, label: 'Twitter' },
    { icon: LinkedInIcon, url: siteSettings?.linkedin_url, label: 'LinkedIn' },
    { icon: InstagramIcon, url: siteSettings?.instagram_url, label: 'Instagram' },
    { icon: YouTubeIcon, url: siteSettings?.youtube_url, label: 'YouTube' },
  ].filter(link => link.url)

  return (
    <section style={styles.section}>
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'url(' + heroBg + ')',
        backgroundSize: 'cover',
        backgroundPosition: 'center top',
        backgroundRepeat: 'no-repeat',
        opacity: 0.95,
        zIndex: 0,
      }} />
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.85) 100%)',
        zIndex: 0,
      }} />

      <div className="container" style={styles.content}>
        <p className="hero-eyebrow" style={styles.eyebrow}>
          Business Systems &amp; Automation Agency
        </p>

        <h1 className="hero-headline" style={styles.headline}>
          We Build the{' '}
          <span style={styles.flipWrap}>
            <span
              style={{
                ...styles.flipWord,
                opacity: animating ? 0 : 1,
                transform: animating ? 'translateY(-16px)' : 'translateY(0)',
              }}
            >
              {WORDS[index]}
            </span>
          </span>
          <br />
          That Run Your Business.
        </h1>

        <p className="hero-sub" style={styles.sub}>
          Automated software, intelligent workflows, and AI-powered tools so you focus on growth, not operations.
        </p>

        <div className="hero-actions" style={styles.actions}>
          <button
            className="btn-primary"
            onClick={() => document.getElementById('packages').scrollIntoView({ behavior: 'smooth' })}
          >
            See Our Packages
          </button>
          <button
            className="btn-outline hero-explore"
            style={{ border: '2px solid #fff', color: '#fff', display: 'inline-block', width: 'auto' }}
            onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })}
          >
            Explore Services
          </button>
        </div>

        {/* Social Media Icons */}
        {socialLinks.length > 0 && (
          <div style={styles.socialContainer}>
            <div style={styles.socialDivider} />
            <div style={styles.socialLinks}>
              {socialLinks.map(({ icon: Icon, url, label }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={styles.socialIcon}
                  aria-label={label}
                >
                  <Icon size={18} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="hero-scroll" style={styles.scrollHint}>
        <span style={styles.scrollText}>Scroll</span>
        <div className="hero-scroll-line" style={styles.scrollLine} />
      </div>
    </section>
  )
}

const styles = {
  section: {
    position: 'relative',
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    background: '#000',
    overflow: 'hidden',
    paddingTop: '72px',
    paddingBottom: '100px',
    paddingLeft: '20px',
    paddingRight: '20px',
  },
  bg: {
    position: 'absolute',
    inset: 0,
    backgroundImage: 'url(' + heroBg + ')',
    backgroundSize: 'cover',
    backgroundPosition: 'center top',
    backgroundRepeat: 'no-repeat',
    opacity: 0.8,
    zIndex: 0,
  },
  bgOverlay: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.85) 100%)',
    zIndex: 0,
  },
  content: {
    position: 'relative',
    zIndex: 1,
    maxWidth: '760px',
    width: '100%',
  },
  eyebrow: {
    fontSize: 'clamp(10px, 2.5vw, 12px)',
    fontWeight: '600',
    letterSpacing: '0.18em',
    textTransform: 'uppercase',
    color: '#606060',
    marginBottom: 'clamp(16px, 4vw, 24px)',
  },
  headline: {
    fontSize: 'clamp(32px, 8vw, 80px)',
    fontWeight: '900',
    lineHeight: '1.15',
    color: '#fff',
    marginBottom: 'clamp(20px, 5vw, 28px)',
    letterSpacing: '-0.02em',
    wordBreak: 'break-word',
  },
  flipWrap: {
    display: 'inline-block',
    overflow: 'hidden',
    verticalAlign: 'bottom',
    borderBottom: 'clamp(2px, 0.5vw, 3px) solid #fff',
    paddingBottom: '2px',
    maxWidth: '100%',
  },
  flipWord: {
    display: 'inline-block',
    transition: 'opacity 0.35s ease, transform 0.35s ease',
    whiteSpace: 'nowrap',
  },
  sub: {
    fontSize: 'clamp(14px, 3.5vw, 16px)',
    fontWeight: '300',
    color: '#808080',
    lineHeight: '1.7',
    maxWidth: '540px',
    marginBottom: 'clamp(28px, 6vw, 40px)',
  },
  actions: {
    display: 'flex',
    gap: 'clamp(12px, 3vw, 16px)',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  scrollHint: {
    position: 'absolute',
    bottom: 'clamp(16px, 4vw, 32px)',
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '6px',
    zIndex: 2,
    pointerEvents: 'none',
    background: '#fff',
    padding: '10px 16px 14px',
  },
  scrollText: {
    fontSize: '10px',
    letterSpacing: '0.2em',
    textTransform: 'uppercase',
    color: '#000',
    whiteSpace: 'nowrap',
    fontWeight: '600',
  },
  scrollLine: {
    width: '1px',
    height: 'clamp(24px, 6vw, 32px)',
    background: 'linear-gradient(to bottom, #000, transparent)',
    transformOrigin: 'top',
  },
  socialContainer: {
    marginTop: 'clamp(32px, 8vw, 48px)',
    display: 'flex',
    alignItems: 'center',
    gap: 'clamp(16px, 4vw, 24px)',
    flexWrap: 'wrap',
  },
  socialDivider: {
    width: 'clamp(40px, 10vw, 60px)',
    height: '1px',
    background: '#333',
    flexShrink: 0,
  },
  socialLinks: {
    display: 'flex',
    gap: 'clamp(12px, 3vw, 16px)',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  socialIcon: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 'clamp(36px, 9vw, 40px)',
    height: 'clamp(36px, 9vw, 40px)',
    border: '1px solid #333',
    color: '#808080',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    background: 'rgba(0, 0, 0, 0.3)',
    backdropFilter: 'blur(10px)',
  },
}
