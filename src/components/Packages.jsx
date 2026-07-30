import { Check } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

const packages = [
  {
    name: 'Basic Package',
    tag: 'Attract & Nurture',
    desc: 'For startups and service businesses wanting to build a professional brand and capture leads automatically.',
    features: [
      'Performance Website',
      'AI Customer Service Bot (Lead Qualifier)',
      '3 Email Welcome & Nurture Automation Sequence',
    ],
    cta: 'Start Growing',
    highlight: false,
  },
  {
    name: 'Standard Package',
    tag: 'Systemize & Scale',
    desc: 'For established businesses with 5 to 20 employees drowning in operational chaos and spreadsheets.',
    features: [
      'Custom CRM or DMS (your choice)',
      'Core Workflow Automation (Contract to Invoice)',
      'Internal AI Assistant trained on your SOPs',
    ],
    cta: 'Get Organized',
    highlight: true,
  },
  {
    name: 'Enterprise Package',
    tag: 'Your Entire Business Brain',
    desc: 'For funded startups or companies launching a completely new, tech-enabled service line.',
    features: [
      'Custom Web Application (client portal)',
      'Full Suite of AI Agents (Customer Service + Ops)',
      'Custom LMS or DMS',
      'End to End Email & Process Automation',
    ],
    cta: 'Go Full-Stack',
    highlight: false,
  },
]

export default function Packages() {
  return (
    <section id="packages" style={{ background: '#f9f9f9' }}>
      <div className="container">
        <div style={styles.header}>
          <span style={styles.eyebrow}>Power Packages</span>
          <h2 style={styles.title}>Basic, Standard & Enterprise</h2>
          <p style={styles.sub}>
            Bundled for clarity. Customized for your business.
          </p>
        </div>

        <div style={styles.grid}>
          {packages.map((pkg, i) => (
            <ScrollReveal key={pkg.name} delay={i * 100}>
              <div
                style={{
                  ...styles.card,
                  ...(pkg.highlight ? styles.cardHighlight : {}),
                  height: '100%',
                }}
              >
                {pkg.highlight && (
                  <div style={styles.badge}>Most Popular</div>
                )}
                <p style={{ ...styles.tag, ...(pkg.highlight ? styles.tagDark : {}) }}>
                  {pkg.tag}
                </p>
                <h3 style={{ ...styles.cardTitle, ...(pkg.highlight ? styles.cardTitleDark : {}) }}>
                  {pkg.name}
                </h3>
                <p style={{ ...styles.cardDesc, ...(pkg.highlight ? styles.cardDescDark : {}) }}>
                  {pkg.desc}
                </p>
                <ul style={styles.features}>
                  {pkg.features.map((f) => (
                    <li key={f} style={styles.featureItem}>
                      <Check
                        size={16}
                        strokeWidth={2.5}
                        style={{ ...(pkg.highlight ? { color: '#fff' } : { color: '#000' }), flexShrink: 0, marginTop: '2px' }}
                      />
                      <span style={{ ...styles.featureText, ...(pkg.highlight ? styles.featureTextDark : {}) }}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
                <button
                  className={pkg.highlight ? 'btn-white' : 'btn-primary'}
                  style={{ width: '100%', marginTop: '32px' }}
                  onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                >
                  {pkg.cta}
                </button>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

const styles = {
  header: {
    textAlign: 'center',
    marginBottom: '64px',
  },
  eyebrow: {
    display: 'inline-block',
    fontSize: '11px',
    fontWeight: '700',
    letterSpacing: '0.18em',
    textTransform: 'uppercase',
    color: '#808080',
    marginBottom: '16px',
  },
  title: {
    fontSize: 'clamp(28px, 4vw, 48px)',
    fontWeight: '900',
    letterSpacing: '-0.02em',
    color: '#000',
    marginBottom: '16px',
  },
  sub: {
    fontSize: '16px',
    color: '#808080',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2px',
  },
  card: {
    background: '#fff',
    border: '1px solid #e0e0e0',
    padding: '48px 36px',
    position: 'relative',
  },
  cardHighlight: {
    background: '#000',
    border: '1px solid #000',
  },
  badge: {
    position: 'absolute',
    top: '-14px',
    left: '36px',
    background: '#fff',
    color: '#000',
    fontSize: '11px',
    fontWeight: '700',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    padding: '4px 14px',
    border: '1px solid #e0e0e0',
  },
  tag: {
    fontSize: '11px',
    fontWeight: '700',
    letterSpacing: '0.14em',
    textTransform: 'uppercase',
    color: '#808080',
    marginBottom: '16px',
  },
  tagDark: { color: '#606060' },
  cardTitle: {
    fontSize: '22px',
    fontWeight: '800',
    color: '#000',
    marginBottom: '16px',
    lineHeight: '1.2',
  },
  cardTitleDark: { color: '#fff' },
  cardDesc: {
    fontSize: '14px',
    color: '#606060',
    lineHeight: '1.7',
    marginBottom: '32px',
    borderBottom: '1px solid #e0e0e0',
    paddingBottom: '32px',
  },
  cardDescDark: {
    color: '#808080',
    borderBottom: '1px solid #222',
  },
  features: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  featureItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
  },
  featureText: {
    fontSize: '14px',
    color: '#404040',
    lineHeight: '1.5',
  },
  featureTextDark: { color: '#c0c0c0' },
}
