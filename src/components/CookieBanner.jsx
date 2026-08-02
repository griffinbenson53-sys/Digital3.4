import { useState, useEffect } from 'react'

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Check if user has already accepted cookies
    const cookieConsent = localStorage.getItem('cookieConsent')
    if (!cookieConsent) {
      // Show banner after a short delay for better UX
      setTimeout(() => setIsVisible(true), 1000)
    }
  }, [])

  function handleAccept() {
    localStorage.setItem('cookieConsent', 'accepted')
    setIsVisible(false)
  }

  function handleDecline() {
    localStorage.setItem('cookieConsent', 'declined')
    setIsVisible(false)
  }

  if (!isVisible) return null

  return (
    <div style={styles.overlay}>
      <div style={styles.banner}>
        <div style={styles.content}>
          <div style={styles.textSection}>
            <h3 style={styles.title}>We Use Cookies</h3>
            <p style={styles.description}>
              We use cookies to improve your experience on our site, analyze traffic, and personalize content. 
              By clicking "Accept All", you consent to our use of cookies.
            </p>
          </div>
          <div style={styles.actions}>
            <button style={styles.declineBtn} onClick={handleDecline}>
              Decline
            </button>
            <button style={styles.acceptBtn} onClick={handleAccept}>
              Accept All
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

const styles = {
  overlay: {
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 9999,
    padding: '16px',
    pointerEvents: 'none',
  },
  banner: {
    background: '#fff',
    border: '1px solid #e0e0e0',
    boxShadow: '0 -4px 24px rgba(0,0,0,0.1)',
    maxWidth: '1200px',
    margin: '0 auto',
    pointerEvents: 'auto',
  },
  content: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '24px',
    padding: '24px 32px',
    flexWrap: 'wrap',
  },
  textSection: {
    flex: 1,
    minWidth: '280px',
  },
  title: {
    fontSize: '16px',
    fontWeight: '700',
    color: '#000',
    marginBottom: '8px',
    letterSpacing: '-0.01em',
  },
  description: {
    fontSize: '13px',
    color: '#606060',
    lineHeight: '1.6',
    margin: 0,
  },
  actions: {
    display: 'flex',
    gap: '12px',
    flexShrink: 0,
  },
  declineBtn: {
    padding: '12px 24px',
    fontSize: '13px',
    fontWeight: '600',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    background: 'transparent',
    border: '2px solid #e0e0e0',
    color: '#404040',
    cursor: 'pointer',
    fontFamily: 'inherit',
    transition: 'all 0.15s',
    whiteSpace: 'nowrap',
  },
  acceptBtn: {
    padding: '12px 24px',
    fontSize: '13px',
    fontWeight: '600',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    background: '#000',
    border: '2px solid #000',
    color: '#fff',
    cursor: 'pointer',
    fontFamily: 'inherit',
    transition: 'all 0.15s',
    whiteSpace: 'nowrap',
  },
}
