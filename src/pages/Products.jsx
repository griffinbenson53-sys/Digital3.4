import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { ArrowRight, Tag } from 'lucide-react'

const SAMPLE_PRODUCTS = [
  {
    id: 'sample-1',
    title: 'AI Lead Qualifier Bot',
    category: 'AI Tools',
    tagline: 'Qualify leads 24/7 without lifting a finger.',
    description:
      'A ready-to-deploy AI chatbot pre-trained on lead qualification logic. Drop it on your site and start converting visitors into qualified prospects automatically.',
    price: 'From $499',
    badge: 'New',
    created_at: '2026-07-01',
  },
  {
    id: 'sample-2',
    title: 'Email Nurture Starter Pack',
    category: 'Email Automation',
    tagline: '5-email welcome sequence, ready to launch.',
    description:
      'A plug-and-play email automation sequence for service businesses. Includes welcome, value, social proof, offer, and follow-up emails — pre-written and ready to customize.',
    price: 'From $299',
    badge: null,
    created_at: '2026-07-10',
  },
  {
    id: 'sample-3',
    title: 'Business Audit Dashboard',
    category: 'Reporting',
    tagline: 'See your whole business in one view.',
    description:
      'A pre-built reporting dashboard that connects to your existing tools and surfaces the KPIs that matter. No code needed — just connect and go.',
    price: 'From $799',
    badge: 'Popular',
    created_at: '2026-07-15',
  },
]

function ProductsPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [hovered, setHovered] = useState(null)
  const [searchParams] = useSearchParams()
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All')
  const navigate = useNavigate()

  useEffect(() => {
    supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        setProducts(error || !data || data.length === 0 ? SAMPLE_PRODUCTS : data)
        setLoading(false)
      })
  }, [])

  useEffect(() => {
    const category = searchParams.get('category')
    if (category) {
      setSelectedCategory(category)
    }
  }, [searchParams])

  const categories = ['All', ...new Set(products.map(p => p.category))]
  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory)

  function goToContact() {
    navigate('/')
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  return (
    <div style={s.page}>
      <div style={s.header}>
        <div className="container">
          <span style={s.eyebrow}>Digital 3.4 Technologies</span>
          <h1 style={s.title}>Our Products</h1>
          <p style={s.sub}>
            Ready-to-deploy tools and systems built for modern businesses. New products drop regularly.
          </p>
        </div>
      </div>

      <div style={s.body}>
        <div className="container">
          <div style={s.filterBar}>
            <label style={s.filterLabel}>Filter by Category:</label>
            <select 
              style={s.dropdown}
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {loading ? (
            <div style={s.loadingWrap}>
              <div style={s.spinner} />
            </div>
          ) : (
            <div style={s.grid}>
              {filteredProducts.map(function (product) {
                var isHov = hovered === product.id
                return (
                  <div
                    key={product.id}
                    style={isHov ? Object.assign({}, s.card, s.cardHov) : s.card}
                    onMouseEnter={function () { setHovered(product.id) }}
                    onMouseLeave={function () { setHovered(null) }}
                  >
                    {product.badge ? <span style={s.badge}>{product.badge}</span> : null}

                    <div style={s.cardMeta}>
                      <Tag size={12} strokeWidth={2} style={{ color: '#b0b0b0' }} />
                      <span style={s.categoryTag}>{product.category}</span>
                    </div>

                    <h2 style={s.cardTitle}>{product.title}</h2>
                    <p style={s.cardTagline}>{product.tagline}</p>
                    <p style={s.cardDesc}>{product.description}</p>

                    <div style={s.cardFooter}>
                      <span style={s.price}>{product.price}</span>
                      <button style={s.cta} onClick={goToContact}>
                        Get This <ArrowRight size={14} strokeWidth={2} />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>

      <div style={s.ctaBanner}>
        <div className="container" style={s.ctaInner}>
          <div>
            <h2 style={s.ctaTitle}>Want something built from scratch?</h2>
            <p style={s.ctaSub}>Every product can also be fully customized for your business.</p>
          </div>
          <button className="btn-white" onClick={goToContact}>Talk To Us</button>
        </div>
      </div>
    </div>
  )
}

export default ProductsPage

var s = {
  page: { background: '#fff', minHeight: '100vh' },
  header: { background: '#000', padding: '80px 0 60px' },
  body: { background: '#f9f9f9', padding: '64px 0 80px' },
  filterBar: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginBottom: '40px',
    padding: '20px 24px',
    background: '#fff',
    border: '1px solid #e0e0e0',
  },
  filterLabel: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#606060',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
  },
  dropdown: {
    padding: '10px 16px',
    fontSize: '14px',
    fontWeight: '500',
    color: '#000',
    background: '#fff',
    border: '1px solid #d0d0d0',
    borderRadius: '4px',
    cursor: 'pointer',
    fontFamily: 'inherit',
    minWidth: '200px',
    transition: 'border-color 0.2s',
  },
  eyebrow: {
    display: 'inline-block',
    fontSize: '11px',
    fontWeight: '700',
    letterSpacing: '0.18em',
    textTransform: 'uppercase',
    color: '#606060',
    marginBottom: '16px',
  },
  title: {
    fontSize: 'clamp(36px, 5vw, 64px)',
    fontWeight: '900',
    color: '#fff',
    letterSpacing: '-0.02em',
    marginBottom: '16px',
  },
  sub: {
    fontSize: '16px',
    fontWeight: '300',
    color: '#808080',
    maxWidth: '520px',
    lineHeight: '1.7',
  },
  loadingWrap: { display: 'flex', justifyContent: 'center', padding: '80px 0' },
  spinner: {
    width: '32px',
    height: '32px',
    border: '2px solid #e0e0e0',
    borderTop: '2px solid #000',
    borderRadius: '50%',
    animation: 'spin 0.7s linear infinite',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '2px',
  },
  card: {
    background: '#fff',
    border: '1px solid #e0e0e0',
    padding: '36px 32px',
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    transition: 'border-color 0.2s, box-shadow 0.2s',
  },
  cardHov: {
    border: '1px solid #000',
    boxShadow: '0 4px 24px rgba(0,0,0,0.07)',
  },
  badge: {
    position: 'absolute',
    top: '20px',
    right: '20px',
    background: '#000',
    color: '#fff',
    fontSize: '10px',
    fontWeight: '700',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    padding: '4px 10px',
  },
  cardMeta: { display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '20px' },
  categoryTag: {
    fontSize: '11px',
    fontWeight: '600',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: '#b0b0b0',
  },
  cardTitle: {
    fontSize: '20px',
    fontWeight: '800',
    color: '#000',
    lineHeight: '1.2',
    marginBottom: '8px',
    letterSpacing: '-0.01em',
  },
  cardTagline: { fontSize: '13px', color: '#808080', fontStyle: 'italic', marginBottom: '16px' },
  cardDesc: { fontSize: '14px', color: '#606060', lineHeight: '1.7', flex: 1, marginBottom: '28px' },
  cardFooter: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTop: '1px solid #e0e0e0',
    paddingTop: '20px',
  },
  price: { fontSize: '14px', fontWeight: '700', color: '#000' },
  cta: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    background: 'none',
    border: 'none',
    fontSize: '12px',
    fontWeight: '700',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: '#000',
    cursor: 'pointer',
    fontFamily: 'inherit',
    padding: '0',
  },
  ctaBanner: { background: '#000', padding: '72px 0' },
  ctaInner: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '40px',
    flexWrap: 'wrap',
  },
  ctaTitle: {
    fontSize: 'clamp(22px, 3vw, 36px)',
    fontWeight: '900',
    color: '#fff',
    letterSpacing: '-0.02em',
    marginBottom: '10px',
  },
  ctaSub: { fontSize: '15px', color: '#606060', fontWeight: '300' },
}
