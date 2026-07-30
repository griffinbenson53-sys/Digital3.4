export default function CTA() {
  return (
    <section style={styles.section}>
      <div className="container" style={styles.inner}>
        <div style={styles.left}>
          <h2 style={styles.title}>
            Let's Build Your<br />Business Backbone.
          </h2>
          <p style={styles.sub}>
            Tell us where the chaos is. We'll design a system that fixes it.
          </p>
        </div>
        <div style={styles.right}>
          <button
            className="btn-white"
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
          >
            Talk To Us
          </button>
        </div>
      </div>
    </section>
  )
}

const styles = {
  section: {
    background: '#000',
    padding: '80px 0',
  },
  inner: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '40px',
    flexWrap: 'wrap',
  },
  left: { flex: 1, minWidth: '280px' },
  title: {
    fontSize: 'clamp(28px, 4vw, 48px)',
    fontWeight: '900',
    color: '#fff',
    letterSpacing: '-0.02em',
    lineHeight: '1.1',
    marginBottom: '16px',
  },
  sub: {
    fontSize: '16px',
    color: '#808080',
    fontWeight: '300',
  },
  right: { flexShrink: 0 },
}
