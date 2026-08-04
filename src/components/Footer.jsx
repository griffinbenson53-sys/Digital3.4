import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

// Custom SVG Social Icons - Responsive sizes
const FacebookIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" style={{ minWidth: size, minHeight: size }}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
)

const XIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" style={{ minWidth: size, minHeight: size }}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
)

const InstagramIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" style={{ minWidth: size, minHeight: size }}>
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
)

const WhatsAppIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" style={{ minWidth: size, minHeight: size }}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
)

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Packages', href: '#packages' },
  { label: 'Products', href: '/products', isRoute: true },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
  { label: 'Client Login', href: '/login', isRoute: true },
]

const footerMobileStyles = `
  @media (max-width: 768px) {
    .footer-component {
      padding: 40px 0 0 !important;
    }
    
    .footer-top {
      gap: 32px !important;
      padding-bottom: 32px !important;
    }
    
    .footer-logo-col {
      max-width: 100% !important;
      grid-column: 1 / -1 !important;
      margin-bottom: 8px;
    }
    
    .footer-component .container > div:first-child {
      grid-template-columns: 1fr !important;
    }
    
    .footer-social {
      width: 100%;
      justify-content: center !important;
      order: 2 !important;
      margin: 8px 0;
      gap: 20px !important;
    }
    
    .footer-social a {
      border: none !important;
      padding: 8px !important;
      min-width: auto !important;
      min-height: auto !important;
      border-radius: 0 !important;
      color: #fff !important;
    }
    
    .footer-copyright,
    .footer-menu {
      width: 100%;
      text-align: center !important;
      font-size: 11px !important;
    }
    
    .footer-menu {
      order: 3 !important;
      margin-top: 8px;
    }
    
    .footer-email-form {
      flex-direction: column !important;
    }
    
    .footer-email-input {
      width: 100% !important;
      padding: 14px 16px !important;
      font-size: 16px !important;
      border-bottom: 1px solid #333 !important;
    }
    
    .footer-email-btn {
      width: 100% !important;
      padding: 14px !important;
      font-size: 16px !important;
      letter-spacing: 0.1em !important;
    }
  }
  
  @media (max-width: 480px) {
    .footer-component {
      padding: 32px 0 0 !important;
    }
    
    .footer-top {
      gap: 28px !important;
    }
    
    .footer-social {
      gap: 24px !important;
    }
  }
`

export default function Footer() {
  const year = new Date().getFullYear()
  const [siteSettings, setSiteSettings] = useState(null)
  const [email, setEmail] = useState('')
  const [subscribeStatus, setSubscribeStatus] = useState('') // '', 'loading', 'success', 'error'
  const [subscribeMessage, setSubscribeMessage] = useState('')

  useEffect(() => {
    loadSiteSettings()
    
    // Subscribe to real-time updates for site settings
    const subscription = supabase
      .channel('site-settings-changes')
      .on('postgres_changes',
        { event: '*', schema: 'public', table: 'site_settings' },
        () => {
          loadSiteSettings() // Reload when site settings change
        }
      )
      .subscribe()
    
    // Cleanup subscription
    return () => {
      subscription.unsubscribe()
    }
  }, [])

  async function loadSiteSettings() {
    const { data } = await supabase
      .from('site_settings')
      .select('*')
      .single()
    if (data) setSiteSettings(data)
  }

  async function handleSubscribe(e) {
    e.preventDefault()
    
    if (!email || !email.includes('@')) {
      setSubscribeStatus('error')
      setSubscribeMessage('Please enter a valid email address')
      return
    }

    setSubscribeStatus('loading')
    setSubscribeMessage('')

    try {
      const { error } = await supabase
        .from('newsletter_subscribers')
        .insert([{ email: email.toLowerCase().trim() }])

      if (error) {
        if (error.code === '23505') { // Unique constraint violation
          setSubscribeStatus('error')
          setSubscribeMessage('This email is already subscribed')
        } else {
          throw error
        }
      } else {
        setSubscribeStatus('success')
        setSubscribeMessage('Successfully subscribed!')
        setEmail('')
        
        // Clear success message after 5 seconds
        setTimeout(() => {
          setSubscribeStatus('')
          setSubscribeMessage('')
        }, 5000)
      }
    } catch (error) {
      console.error('Newsletter subscription error:', error)
      setSubscribeStatus('error')
      setSubscribeMessage('Something went wrong. Please try again.')
    }
  }

  const socialLinks = [
    { icon: FacebookIcon, url: siteSettings?.facebook_url, label: 'Facebook' },
    { icon: XIcon, url: siteSettings?.twitter_url, label: 'X (Twitter)' },
    { icon: InstagramIcon, url: siteSettings?.instagram_url, label: 'Instagram' },
    { icon: WhatsAppIcon, url: siteSettings?.whatsapp_url, label: 'WhatsApp' },
  ].filter(link => link.url)

  return (
    <>
      <style>{footerMobileStyles}</style>
      <footer style={styles.footer} className="footer-component">
        <div className="container">
          <div style={styles.top} className="footer-top">
            {/* Logo col */}
            <div style={styles.logoCol} className="footer-logo-col">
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
                'UI/UX Design',
                'Websites & Web Apps',
                'Web & Cloud Hosting',
                'Custom CRM, LMS & DMS',
                'AI Customer Service Bot',
                'Workflow Automation',
              ].map(s => (
                <li key={s}><a href="#services" style={styles.link}>{s}</a></li>
              ))}
            </ul>
          </div>

          {/* Packages col */}
          <div>
            <p style={styles.colTitle}>Packages</p>
            <ul style={styles.linkList}>
              {[
                'Basic Package',
                'Standard Package',
                'Enterprise Package',
              ].map(s => (
                <li key={s}><a href="#packages" style={styles.link}>{s}</a></li>
              ))}
            </ul>
          </div>
          {/* Newsletter col */}
          <div>
            <p style={styles.colTitle}>Stay in the Loop</p>
            <p style={styles.newsletterSub}>Get insights on automation and AI for business.</p>
            <form style={styles.emailForm} className="footer-email-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={styles.emailInput}
                className="footer-email-input"
                aria-label="Email address"
                disabled={subscribeStatus === 'loading'}
              />
              <button 
                type="submit" 
                style={{
                  ...styles.emailBtn,
                  opacity: subscribeStatus === 'loading' ? 0.6 : 1,
                  cursor: subscribeStatus === 'loading' ? 'not-allowed' : 'pointer'
                }} 
                className="footer-email-btn" 
                aria-label="Subscribe"
                disabled={subscribeStatus === 'loading'}
              >
                {subscribeStatus === 'loading' ? 'Subscribing...' : 'Subscribe'}
              </button>
            </form>
            {subscribeMessage && (
              <p style={{
                ...styles.subscribeMessage,
                color: subscribeStatus === 'success' ? '#00c853' : '#ff5252',
              }}>
                {subscribeMessage}
              </p>
            )}
          </div>
        </div>

        <div style={styles.bottom}>
          <p style={styles.copyright} className="footer-copyright">
            © {year} Digital 3.4 Technologies. All rights reserved.
          </p>
          
          {/* Social Media Icons */}
          {socialLinks.length > 0 && (
            <div style={styles.socialLinks} className="footer-social">
              {socialLinks.map(({ icon: Icon, url, label }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={styles.socialIcon}
                  aria-label={label}
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          )}

          <p style={styles.copyright} className="footer-menu">
            Menu&nbsp;|&nbsp;About Us&nbsp;|&nbsp;Services&nbsp;|&nbsp;Packages&nbsp;|&nbsp;Contact
          </p>
        </div>
      </div>
    </footer>
    </>
  )
}

const styles = {
  footer: {
    background: '#000',
    padding: '60px 0 0',
  },
  top: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '40px',
    paddingBottom: '48px',
    borderBottom: '1px solid #222',
  },
  logoCol: { 
    maxWidth: '280px',
    gridColumn: '1 / -1',
  },
  logo: {
    display: 'flex',
    flexDirection: 'column',
    lineHeight: '1.1',
    marginBottom: '16px',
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
    fontSize: '14px',
    color: '#808080',
    lineHeight: '1.7',
  },
  colTitle: {
    fontSize: '11px',
    fontWeight: '700',
    letterSpacing: '0.14em',
    textTransform: 'uppercase',
    color: '#fff',
    marginBottom: '16px',
  },
  linkList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  link: {
    fontSize: '14px',
    color: '#808080',
    transition: 'color 0.2s',
    display: 'inline-block',
    padding: '4px 0',
  },
  newsletterSub: {
    fontSize: '13px',
    color: '#808080',
    marginBottom: '12px',
    lineHeight: '1.6',
  },
  emailForm: {
    display: 'flex',
    border: '1px solid #333',
    maxWidth: '100%',
  },
  emailInput: {
    flex: 1,
    padding: '14px 16px',
    background: 'transparent',
    border: 'none',
    color: '#fff',
    fontSize: '14px',
    fontFamily: 'inherit',
    outline: 'none',
    minWidth: 0,
  },
  emailBtn: {
    padding: '14px 20px',
    background: '#fff',
    color: '#000',
    border: 'none',
    fontSize: '14px',
    cursor: 'pointer',
    fontWeight: '700',
    flexShrink: 0,
    minWidth: '56px',
    fontFamily: 'inherit',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
  },
  bottom: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '24px 0',
    flexWrap: 'wrap',
    gap: '16px',
  },
  copyright: {
    fontSize: '12px',
    color: '#404040',
    letterSpacing: '0.04em',
    lineHeight: '1.6',
  },
  socialLinks: {
    display: 'flex',
    gap: '12px',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  socialIcon: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    transition: 'all 0.2s',
    cursor: 'pointer',
    padding: '8px',
  },
  subscribeMessage: {
    fontSize: '12px',
    marginTop: '8px',
    fontWeight: '500',
    letterSpacing: '0.02em',
  },
}
