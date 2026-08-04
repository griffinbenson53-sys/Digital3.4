import ScrollReveal from './ScrollReveal'

const stats = [
  { value: '100%', label: 'Client Satisfaction' },
  { value: '24/7', label: 'Support Available' },
]

export default function About() {
  return (
    <section id="about" style={{ background: '#fff', padding: '80px 0' }}>
      <div className="container">
        {/* Two-col layout */}
        <div style={styles.grid}>
          <div style={styles.left}>
            <span style={styles.eyebrow}>About Us</span>
            <h2 style={styles.title}>
              Building Digital Solutions That Drive Real Business Growth
            </h2>
            <p style={styles.body}>
              Digital 3.4 Technologies is a full-service digital agency specializing in web development, business systems, and AI automation. We transform how businesses operate by creating custom digital solutions that streamline processes, enhance customer experiences, and unlock new revenue opportunities.
            </p>
            <p style={styles.body}>
              From sleek websites and powerful web applications to intelligent automation systems and custom business tools — we build technology that adapts to your business, not the other way around. Our team combines technical expertise with business strategy to deliver solutions that actually move the needle.
            </p>
            <p style={styles.body}>
              Whether you're a startup looking to establish your digital presence or an established business ready to scale through automation, we're here to turn your vision into reality.
            </p>
            <button
              className="btn-primary"
              style={{ marginTop: '32px' }}
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
            >
              Start Your Project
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
                "We don't just build websites and apps — we create digital ecosystems that help businesses thrive in the modern marketplace."
              </p>
              <p style={styles.accentAuthor}>— Digital 3.4 Technologies Team</p>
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
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  accentQuote: {
    fontSize: '16px',
    fontWeight: '300',
    color: '#fff',
    lineHeight: '1.7',
    fontStyle: 'italic',
  },
  accentAuthor: {
    fontSize: '12px',
    fontWeight: '500',
    color: '#808080',
    letterSpacing: '0.06em',
  },
}
