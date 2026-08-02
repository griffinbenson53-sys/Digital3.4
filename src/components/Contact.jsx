import { useState } from 'react'
import { supabase } from '../lib/supabase'
import contactBg from '../assets/Contact_Hero_Background.jpg'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)

    try {
      const { error } = await supabase
        .from('contact_messages')
        .insert({
          name: form.name,
          email: form.email,
          phone: form.phone || null,
          company: form.company || null,
          message: form.message,
          status: 'unread'
        })

      if (error) throw error

      setSent(true)
      setForm({ name: '', email: '', phone: '', company: '', message: '' })
    } catch (error) {
      console.error('Error submitting contact form:', error)
      alert('Failed to send message. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" style={styles.section}>
      {/* Background image */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'url(' + contactBg + ')',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        opacity: 0.95,
        zIndex: 0,
      }} />
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.75) 100%)',
        zIndex: 0,
      }} />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={styles.grid}>
          <div style={styles.left}>
            <span style={styles.eyebrow}>Support</span>
            <h2 style={styles.title}>Need Help?</h2>
            <p style={styles.body}>
              Have questions or need support? Send us a message and we'll get back to you within 24 hours.
            </p>
            <p style={{ ...styles.body, fontSize: '14px', marginTop: '16px', color: '#a0a0a0' }}>
              To order packages or services, please <a href="/login" style={{ color: '#fff', textDecoration: 'underline' }}>login to your client dashboard</a>.
            </p>
            <div style={styles.infoBlock}>
              <p style={styles.infoLabel}>Email</p>
              <p style={styles.infoValue}>hello@digital34.tech</p>
            </div>
            <div style={styles.infoBlock}>
              <p style={styles.infoLabel}>Response Time</p>
              <p style={styles.infoValue}>Within 24 hours</p>
            </div>
          </div>

          <div style={styles.right}>
            {sent ? (
              <div style={styles.successBox}>
                <p style={styles.successTitle}>Message Received.</p>
                <p style={styles.successSub}>We'll be in touch within 24 hours.</p>
                <button className="btn-primary" style={{ marginTop: '24px' }} onClick={() => setSent(false)}>
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={styles.form}>
                <div style={styles.row} className="form-row">
                  <div style={styles.field}>
                    <label style={styles.label} htmlFor="name">Name *</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      style={styles.input}
                    />
                  </div>
                  <div style={styles.field}>
                    <label style={styles.label} htmlFor="email">Email *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      style={styles.input}
                    />
                  </div>
                </div>
                <div style={styles.row} className="form-row">
                  <div style={styles.field}>
                    <label style={styles.label} htmlFor="phone">Phone</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+265 999 123 456"
                      style={styles.input}
                    />
                  </div>
                  <div style={styles.field}>
                    <label style={styles.label} htmlFor="company">Company</label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      value={form.company}
                      onChange={handleChange}
                      placeholder="Your company"
                      style={styles.input}
                    />
                  </div>
                </div>
                <div style={styles.field}>
                  <label style={styles.label} htmlFor="message">Tell us about your project *</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Describe your business challenge or goal..."
                    rows={5}
                    style={{ ...styles.input, resize: 'vertical' }}
                  />
                </div>
                <button
                  type="submit"
                  className="btn-primary"
                  style={{ width: '100%', marginTop: '8px' }}
                  disabled={loading}
                >
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

const styles = {
  section: {
    position: 'relative',
    background: '#f9f9f9',
    padding: '80px 0',
    overflow: 'hidden',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '80px',
    alignItems: 'start',
  },
  left: {},
  eyebrow: {
    display: 'inline-block',
    fontSize: '11px',
    fontWeight: '700',
    letterSpacing: '0.18em',
    textTransform: 'uppercase',
    color: '#808080',
    marginBottom: '20px',
  },
  title: {
    fontSize: 'clamp(26px, 3.5vw, 40px)',
    fontWeight: '900',
    letterSpacing: '-0.02em',
    color: '#fff',
    lineHeight: '1.15',
    marginBottom: '20px',
  },
  body: {
    fontSize: '15px',
    color: '#a0a0a0',
    lineHeight: '1.8',
    marginBottom: '40px',
  },
  infoBlock: { marginBottom: '20px' },
  infoLabel: {
    fontSize: '11px',
    fontWeight: '700',
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: '#606060',
    marginBottom: '4px',
  },
  infoValue: {
    fontSize: '15px',
    fontWeight: '500',
    color: '#fff',
  },
  right: {},
  form: { display: 'flex', flexDirection: 'column', gap: '20px' },
  row: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' },
  field: { display: 'flex', flexDirection: 'column', gap: '8px' },
  label: {
    fontSize: '12px',
    fontWeight: '600',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: '#404040',
  },
  input: {
    width: '100%',
    padding: '14px 16px',
    fontSize: '14px',
    border: '1px solid #e0e0e0',
    background: '#fff',
    color: '#000',
    outline: 'none',
    fontFamily: 'inherit',
    appearance: 'none',
    WebkitAppearance: 'none',
  },
  successBox: {
    background: '#000',
    padding: '48px 40px',
    textAlign: 'center',
  },
  successTitle: {
    fontSize: '28px',
    fontWeight: '900',
    color: '#fff',
    marginBottom: '12px',
  },
  successSub: {
    fontSize: '15px',
    color: '#808080',
  },
}
