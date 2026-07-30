import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { Facebook, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react'

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Packages', href: '#packages' },
  { label: 'Products', href: '/products', isRoute: true },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
  { label: 'Client Login', href: '/login', isRoute: true },
]

export default function Footer() {
  const year = new Date().getFullYear()
  const [siteSettings, setSiteSettings] = useState(null)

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
    <footer style={styles.footer}>
      <div className="container">
        <div style={styles.top}>
          {/* Logo col */}
          <div style={styles.logoCol}>
            <p style={styles.logo}>
              <span style={styles.logoTop}>DIGITAL <span style={styles.logoAccent}>3.4</span></span>
              <span style={styles.logoBottom}>TECHNOLOGIES</span>
            </p>
            <p style={styles.tagline}>
              We build the automated systems and intelligent software that run your business, so you can focus on growth, not operations.
            </p>
          </div>

          {/* Links col */}
          <div>
            <p style={styles.colTitle}>Navigation</p>
            <ul style={styles.linkList}>
              {navLinks.map(l => (
                <li key={l.label}>
                  {l.isRoute ? (
                    <Link to={l.href} style={styles.link}>{l.label}</Link>
                  ) : (
                    <a href={l.href} style={styles.link}>{l.label}</a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Services col */}
          <div>
            <p style={styles.colTitle}>Services</p>
            <ul style={styles.linkList}>
              {[
                'Performance Websites',
                'Email Automation',
                'AI Customer Bots',
                'Custom CRM / LMS / DMS',
                'Workflow Automation',
                'AI Agents',
              ].map(s => (
                <li key={s}><a href="#services" style={styles.link}>{s}</a></li>
              ))}
            </ul>
          </div>

          {/* Newsletter col */}
          <div>
            <p style={styles.colTitle}>Stay in the Loop</p>
            <p style={styles.newsletterSub}>Get insights on automation and AI for business.</p>
            <form style={styles.emailForm} onSubmit={e => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                style={styles.emailInput}
                aria-label="Email address"
              />
              <button type="submit" style={styles.emailBtn} aria-label="Subscribe">›</button>
            </form>
          </div>
        </div>

        <div style={styles.bottom}>
          <p style={styles.copyright}>
            © {year} Digital 3.4 Technologies. All rights reserved.
          </p>
          
          {/* Social Media Icons */}
          {socialLinks.length > 0 && (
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
          )}

          <p style={styles.copyright}>
            Menu&nbsp;|&nbsp;About Us&nbsp;|&nbsp;Services&nbsp;|&nbsp;Packages&nbsp;|&nbsp;Contact
          </p>
        </div>
      </div>
    </footer>
  )
}

const styles = {
  footer: {
    background: '#000',
    padding: '80px 0 0',
  },
  top: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '48px',
    paddingBottom: '64px',
    borderBottom: '1px solid #222',
  },
  logoCol: { maxWidth: '280px' },
  logo: {
    display: 'flex',
    flexDirection: 'column',
    lineHeight: '1.1',
    marginBottom: '20px',
  },
  logoTop: {
    fontSize: '14px',
    fontWeight: '800',
    letterSpacing: '0.12em',
    color: '#fff',
    lineHeight: '1',
    marginBottom: '5px',
  },
  logoAccent: {
    display: 'inline-block',
    background: '#fff',
    color: '#000',
    padding: '2px 5px',
    lineHeight: '1',
  },
  logoBottom: {
    fontSize: '10px',
    fontWeight: '300',
    letterSpacing: '0.2em',
    color: '#606060',
    lineHeight: '1',
  },
  tagline: {
    fontSize: '13px',
    color: '#606060',
    lineHeight: '1.8',
  },
  colTitle: {
    fontSize: '11px',
    fontWeight: '700',
    letterSpacing: '0.14em',
    textTransform: 'uppercase',
    color: '#fff',
    marginBottom: '20px',
  },
  linkList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  link: {
    fontSize: '13px',
    color: '#606060',
    transition: 'color 0.2s',
  },
  newsletterSub: {
    fontSize: '13px',
    color: '#606060',
    marginBottom: '16px',
    lineHeight: '1.6',
  },
  emailForm: {
    display: 'flex',
    border: '1px solid #333',
  },
  emailInput: {
    flex: 1,
    padding: '12px 14px',
    background: 'transparent',
    border: 'none',
    color: '#fff',
    fontSize: '13px',
    fontFamily: 'inherit',
    outline: 'none',
  },
  emailBtn: {
    padding: '12px 16px',
    background: '#fff',
    color: '#000',
    border: 'none',
    fontSize: '18px',
    cursor: 'pointer',
    fontWeight: '700',
  },
  bottom: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '24px 0',
    flexWrap: 'wrap',
    gap: '12px',
  },
  copyright: {
    fontSize: '12px',
    color: '#404040',
    letterSpacing: '0.04em',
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
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    border: '1px solid #333',
    color: '#606060',
    transition: 'all 0.2s',
    cursor: 'pointer',
  },
}
