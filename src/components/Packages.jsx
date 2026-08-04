import { useState, useEffect } from 'react'
import { Check } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import ScrollReveal from './ScrollReveal'

export default function Packages() {
  const navigate = useNavigate()
  const [packages, setPackages] = useState([])
  const [loading, setLoading] = useState(true)
  const USD_TO_MWK = 1730 // Exchange rate: 1 USD = 1730 MWK

  useEffect(() => {
    loadPackages()
    
    // Subscribe to real-time updates
    const subscription = supabase
      .channel('packages-changes')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'packages' },
        () => {
          loadPackages() // Reload when packages table changes
        }
      )
      .subscribe()
    
    // Cleanup subscription on unmount
    return () => {
      subscription.unsubscribe()
    }
  }, [])

  async function loadPackages() {
    try {
      const { data, error } = await supabase
        .from('packages')
        .select('*')
        .eq('is_active', true)
        .order('display_order')
      
      if (error) throw error
      setPackages(data || [])
    } catch (error) {
      console.error('Error loading packages:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <section id="packages" style={{ background: '#f9f9f9', padding: '80px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <p>Loading packages...</p>
        </div>
      </section>
    )
  }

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
            <ScrollReveal key={pkg.id} delay={i * 100}>
              <div
                style={{
                  ...styles.card,
                  ...(pkg.is_highlighted ? styles.cardHighlight : {}),
                  height: '100%',
                }}
              >
                {pkg.is_highlighted && (
                  <div style={styles.badge}>Most Popular</div>
                )}
                <p style={{ ...styles.tag, ...(pkg.is_highlighted ? styles.tagDark : {}) }}>
                  {pkg.tag}
                </p>
                <h3 style={{ ...styles.cardTitle, ...(pkg.is_highlighted ? styles.cardTitleDark : {}) }}>
                  {pkg.name}
                </h3>
                {pkg.promotional_price && (
                  <div style={styles.priceContainer}>
                    <p style={{ ...styles.originalPrice, ...(pkg.is_highlighted ? { color: '#808080' } : {}) }}>
                      ${(Number(pkg.price) / USD_TO_MWK).toFixed(0)} USD / MK {Number(pkg.price).toLocaleString()}
                    </p>
                    <p style={{ ...styles.price, ...(pkg.is_highlighted ? styles.priceDark : {}) }}>
                      ${(Number(pkg.promotional_price) / USD_TO_MWK).toFixed(0)} USD / MK {Number(pkg.promotional_price).toLocaleString()}
                    </p>
                    <span style={styles.saveLabel}>SAVE ${((Number(pkg.price) - Number(pkg.promotional_price)) / USD_TO_MWK).toFixed(0)} USD</span>
                  </div>
                )}
                {!pkg.promotional_price && (
                  <p style={{ ...styles.price, ...(pkg.is_highlighted ? styles.priceDark : {}) }}>
                    ${(Number(pkg.price) / USD_TO_MWK).toFixed(0)} USD / MK {Number(pkg.price).toLocaleString()}
                  </p>
                )}
                <p style={{ ...styles.cardDesc, ...(pkg.is_highlighted ? styles.cardDescDark : {}) }}>
                  {pkg.description}
                </p>
                <ul style={styles.features}>
                  {pkg.features.map((f) => (
                    <li key={f} style={styles.featureItem}>
                      <Check
                        size={16}
                        strokeWidth={2.5}
                        style={{ ...(pkg.is_highlighted ? { color: '#fff' } : { color: '#000' }), flexShrink: 0, marginTop: '2px' }}
                      />
                      <span style={{ ...styles.featureText, ...(pkg.is_highlighted ? styles.featureTextDark : {}) }}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
                <button
                  className={pkg.is_highlighted ? 'btn-white' : 'btn-primary'}
                  style={{ width: '100%', marginTop: '32px' }}
                  onClick={() => navigate('/login')}
                >
                  Get Started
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
  priceContainer: {
    marginBottom: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  originalPrice: {
    fontSize: '15px',
    fontWeight: '600',
    color: '#808080',
    textDecoration: 'line-through',
    lineHeight: '1.3',
  },
  price: {
    fontSize: '24px',
    fontWeight: '900',
    color: '#000',
    marginBottom: '4px',
    lineHeight: '1.3',
  },
  priceDark: {
    color: '#fff',
  },
  saveLabel: {
    display: 'inline-block',
    background: '#00c853',
    color: '#fff',
    fontSize: '10px',
    fontWeight: '700',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    padding: '4px 10px',
    alignSelf: 'flex-start',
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
