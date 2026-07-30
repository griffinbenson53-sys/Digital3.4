import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { Facebook, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react'
import heroBg from '../assets/Hero_Background.jpg'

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
    { icon: Facebook, url: siteSettings?.facebook_url, label: 'Facebook' },
    { icon: Twitter, url: siteSettings?.twitter_url, label: 'Twitter' },
    { icon: Linkedin, url: siteSettings?.linkedin_url, label: 'LinkedIn' },
    { icon: Instagram, url: siteSettings?.instagram_url, label: 'Instagram' },
    { icon: Youtube, url: siteSettings?.youtube_url, label: 'YouTube' },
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
  },
  eyebrow: {
    fontSize: '12px',
    fontWeight: '600',
    letterSpacing: '0.18em',
    textTransform: 'uppercase',
    color: '#606060',
    marginBottom: '24px',
  },
  headline: {
    fontSize: 'clamp(36px, 6vw, 80px)',
    fontWeight: '900',
    lineHeight: '1.1',
    color: '#fff',
    marginBottom: '28px',
    letterSpacing: '-0.02em',
  },
  flipWrap: {
    display: 'inline-block',
    overflow: 'hidden',
    verticalAlign: 'bottom',
    borderBottom: '3px solid #fff',
    paddingBottom: '2px',
  },
  flipWord: {
    display: 'inline-block',
    transition: 'opacity 0.35s ease, transform 0.35s ease',
    whiteSpace: 'nowrap',
  },
  sub: {
    fontSize: '16px',
    fontWeight: '300',
    color: '#808080',
    lineHeight: '1.7',
    maxWidth: '540px',
    marginBottom: '40px',
  },
  actions: {
    display: 'flex',
    gap: '16px',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  scrollHint: {
    position: 'absolute',
    bottom: '32px',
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
    height: '32px',
    background: 'linear-gradient(to bottom, #000, transparent)',
    transformOrigin: 'top',
  },
  socialContainer: {
    marginTop: '48px',
    display: 'flex',
    alignItems: 'center',
    gap: '24px',
  },
  socialDivider: {
    width: '60px',
    height: '1px',
    background: '#333',
  },
  socialLinks: {
    display: 'flex',
    gap: '16px',
    alignItems: 'center',
  },
  socialIcon: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '40px',
    height: '40px',
    border: '1px solid #333',
    color: '#808080',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    background: 'rgba(0, 0, 0, 0.3)',
    backdropFilter: 'blur(10px)',
  },
}
