import ScrollReveal from './ScrollReveal'

const stats = [
  { value: '24/7', label: 'AI-Powered Ops' },
  { value: '100%', label: 'Custom Solutions' },
]

export default function About() {
  return (
    <section id="about" style={{ background: '#fff', padding: '80px 0' }}>
      <div className="container">
        {/* Two-col layout */}
        <div style={styles.grid}>
          <div style={styles.left}>
            <span style={styles.eyebrow}>Who We Are</span>
            <h2 style={styles.title}>
              We Don't Sell Software.<br />We Build Your Business Infrastructure.
            </h2>
            <p style={styles.body}>
              Digital 3.4 Technologies is a Business Systems & Automation Agency. We design and deploy the digital backbone that powers how your company operates — from the website clients see, to the workflows your team runs on, to the AI layer that connects it all.
            </p>
            <p style={styles.body}>
              We don't believe in forcing businesses into off-the-shelf boxes. Every system we build is tailored to your exact process, your team, and your growth goals.
            </p>
            <button
              className="btn-primary"
              style={{ marginTop: '32px' }}
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
            >
              Work With Us
            </button>
          </div>

          <div style={styles.right}>
            {/* Stats grid */}
            <div style={styles.statsGrid}>
              {stats.map((s, i) => (
                <ScrollReveal key={s.label} delay={i * 80}>
                  <div style={{ ...styles.statCard, height: '100%' }}>
                    <p style={styles.statValue}>{s.value}</p>
                    <p style={styles.statLabel}>{s.label}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
            {/* Dark accent block */}
            <div style={styles.accentBlock}>
              <p style={styles.accentQuote}>
                "From Features to Outcomes — we lead with the business problem, not the technology."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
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
    fontSize: 'clamp(26px, 3.5vw, 42px)',
    fontWeight: '900',
    letterSpacing: '-0.02em',
    color: '#000',
    lineHeight: '1.15',
    marginBottom: '24px',
  },
  body: {
    fontSize: '15px',
    color: '#606060',
    lineHeight: '1.8',
    marginBottom: '16px',
  },
  right: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '2px',
  },
  statCard: {
    background: '#f9f9f9',
    border: '1px solid #e0e0e0',
    padding: '32px 24px',
  },
  statValue: {
    fontSize: '40px',
    fontWeight: '900',
    color: '#000',
    letterSpacing: '-0.02em',
    lineHeight: '1',
    marginBottom: '8px',
  },
  statLabel: {
    fontSize: '13px',
    fontWeight: '500',
    color: '#808080',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
  },
  accentBlock: {
    background: '#000',
    padding: '36px 32px',
  },
  accentQuote: {
    fontSize: '16px',
    fontWeight: '300',
    color: '#a0a0a0',
    lineHeight: '1.7',
    fontStyle: 'italic',
  },
}
