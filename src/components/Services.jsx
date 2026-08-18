import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Globe, Mail, Bot, Users, BookOpen, FolderOpen, Zap, BrainCircuit, BarChart3, ArrowRight, Paintbrush, Search } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

const categories = ['All', 'UI/UX', 'WEB DEVELOPMENT', 'SYSTEMS DEVELOPMENT', 'AI', 'AUTOMATION', 'HOSTING']

const services = [
  {
    id: 1,
    category: 'UI/UX',
    icon: Paintbrush,
    name: 'UI/UX Design',
    tagline: 'Interfaces people actually enjoy using.',
    description:
      'We design clean, intuitive interfaces grounded in user research and brand strategy. From wireframes to high-fidelity prototypes, every screen is crafted to reduce friction and drive action.',
    features: ['User research & personas', 'Wireframing & prototyping', 'Design systems', 'Figma handoff', 'Usability testing'],
    tech: 'Figma · Adobe XD · Framer · Maze',
    badge: 'Popular',
  },
  {
    id: 2,
    category: 'WEB DEVELOPMENT',
    icon: Globe,
    name: 'Websites & Web Apps',
    tagline: 'Turn visitors into paying customers.',
    description:
      'High-converting, lightning-fast websites and custom web applications built to look stunning on every device. We design with purpose and every element drives action.',
    features: ['Mobile-first design', 'SEO optimized', 'CMS integration', 'Custom animations', 'Analytics setup', 'API development', 'Database management'],
    tech: 'Next.js · React · Webflow · WordPress',
    badge: 'Popular',
  },
  {
    id: 11,
    category: 'HOSTING',
    icon: Globe,
    name: 'Web Hosting',
    tagline: 'Fast, secure, and always online.',
    description:
      'Enterprise-grade hosting solutions for your websites and applications. From shared hosting to dedicated cloud servers — we handle the infrastructure so you can focus on your business.',
    features: ['99.9% uptime guarantee', 'Daily backups', 'SSL certificates included', 'Cloud scalability', '24/7 monitoring', 'Email hosting', 'Domain management'],
    tech: 'AWS · DigitalOcean · Cloudflare · cPanel',
    badge: null,
  },
  {
    id: 3,
    category: 'AUTOMATION',
    icon: Mail,
    name: 'Email Automation Engine',
    tagline: 'Nurture leads while you sleep.',
    description:
      'Intelligent email flows that welcome new subscribers, recover abandoned leads, and build relationships through personalized sequences triggered by real user behavior.',
    features: ['Welcome sequences', 'Abandoned cart recovery', 'Behavioral triggers', 'A/B testing', 'Analytics dashboard'],
    tech: 'Klaviyo · ActiveCampaign · SendGrid · Mailchimp',
    badge: null,
  },
  {
    id: 4,
    category: 'AI',
    icon: Bot,
    name: 'AI Customer Service Bot',
    tagline: '24/7 support trained on your business.',
    description:
      'A custom AI chatbot that answers complex questions, qualifies leads, books appointments, and provides instant support all trained entirely on your own knowledge base.',
    features: ['Custom knowledge base', 'Lead qualification', 'Appointment booking', 'Handoff to human', 'Multi-platform deploy'],
    tech: 'Custom GPTs · Voiceflow · Botpress · Zapier AI',
    badge: 'Popular',
  },
  {
    id: 5,
    category: 'SYSTEMS DEVELOPMENT',
    icon: Users,
    name: 'Custom Customer Relationship Management',
    tagline: 'Your sales process, fully digitized.',
    description:
      'A CRM built around your exact workflow — track deals, automate follow-ups, manage contacts, and get full pipeline visibility without forcing your team into an off-the-shelf box.',
    features: ['Custom pipeline stages', 'Automated follow-ups', 'Deal tracking', 'Team permissions', 'Reporting dashboard'],
    tech: 'Supabase · React · Custom API integrations',
    badge: null,
  },
  {
    id: 6,
    category: 'SYSTEMS DEVELOPMENT',
    icon: BookOpen,
    name: 'Custom Learning Management System',
    tagline: 'Turn your expertise into scalable revenue.',
    description:
      'A branded learning platform where you can sell courses, train employees, and track progress. Video lessons, quizzes, certificates, and drip content all under your brand.',
    features: ['Video hosting', 'Quizzes & assessments', 'Progress tracking', 'Auto certificates', 'Paychangu payments'],
    tech: 'Supabase · React · Paychangu · Custom video player',
    badge: null,
  },
  {
    id: 7,
    category: 'SYSTEMS DEVELOPMENT',
    icon: FolderOpen,
    name: 'Custom Document Management System',
    tagline: 'End the chaos of shared drives.',
    description:
      'A secure, cloud-based document system with version control, role-based permissions, and smart search. Store, collaborate, and share files without losing track of anything.',
    features: ['Version control', 'Role permissions', 'Smart search', 'Expiry reminders', 'Audit trail'],
    tech: 'Supabase Storage · React · Custom access controls',
    badge: null,
  },
  {
    id: 8,
    category: 'AUTOMATION',
    icon: Zap,
    name: 'Workflow & Process Automation',
    tagline: 'Connect your tools. Kill the busywork.',
    description:
      'We map your existing processes and automate the repetitive parts. When one app does something, it triggers a chain of events across your entire stack with zero manual effort.',
    features: ['Multi-app connections', 'Error handling', 'Custom logic', 'Monitoring dashboard', 'Documentation'],
    tech: 'Make.com · Zapier · n8n · Custom webhooks',
    badge: null,
  },
  {
    id: 9,
    category: 'AI',
    icon: BrainCircuit,
    name: 'Custom AI Agent',
    tagline: 'A digital employee that never stops.',
    description:
      'A purpose-built AI agent that handles a specific, complex job end to end. From processing invoices to generating weekly reports. It runs the task while you focus on strategy.',
    features: ['Multi-step reasoning', 'Tool use & function calling', 'Scheduled runs', 'Human approval gates', 'Audit logs'],
    tech: 'GPT-4o · LangChain · CrewAI · Custom pipelines',
    badge: 'New',
  },
  {
    id: 10,
    category: 'AI',
    icon: BarChart3,
    name: 'Intelligent Reporting & Insights',
    tagline: 'Stop guessing. Start knowing.',
    description:
      'Automated dashboards that pull live data from every corner of your business, then use AI to deliver a plain-English summary of what happened and what to do next.',
    features: ['Live data pulls', 'AI-written summaries', 'Custom KPIs', 'Scheduled reports', 'Multi-source aggregation'],
    tech: 'Google Analytics · Stripe · Supabase · GPT-4o',
    badge: null,
  },
]

export default function Services() {
  const [active, setActive] = useState('All')
  const [query, setQuery] = useState('')
  const [hovered, setHovered] = useState(null)
  const navigate = useNavigate()

  function goToLogin() {
    navigate('/login')
  }

  const filtered = services.filter(s => {
    const matchesCategory = active === 'All' || s.category === active
    const q = query.toLowerCase()
    const matchesQuery = !q ||
      s.name.toLowerCase().includes(q) ||
      s.tagline.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      s.category.toLowerCase().includes(q)
    return matchesCategory && matchesQuery
  })

  return (
    <section id="services" style={{ padding: 0 }}>
      {/* Header */}
      <div style={styles.header}>
        <div className="container">
          <span style={styles.eyebrow}>What We Do</span>
          <h2 style={styles.title}>Our Services</h2>
          <p style={styles.sub}>
            Custom-built systems for every layer of your business.
          </p>
          <div style={styles.filters} className="services-filters">
            {categories.map(cat => (
              <button
                key={cat}
                className="services-filter-btn"
                style={{ ...styles.filterBtn, ...(active === cat ? styles.filterBtnActive : {}) }}
                onClick={() => setActive(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div style={styles.searchWrap} className="services-search-wrap">
            <Search size={16} style={styles.searchIcon} />
            <input
              type="text"
              placeholder="Search services..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              style={styles.searchInput}
              aria-label="Search services"
            />
            {query && (
              <button style={styles.clearBtn} onClick={() => setQuery('')} aria-label="Clear search">
                ×
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Cards */}
      <div style={{ background: '#fff', padding: '2px 0 80px' }}>
        <div className="container" style={styles.grid}>
          {filtered.length === 0 && (
            <div style={styles.emptyState}>
              <p style={styles.emptyTitle}>No services match "{query}"</p>
              <button style={styles.clearLink} onClick={() => { setQuery(''); setActive('All') }}>
                Clear search
              </button>
            </div>
          )}
          {filtered.map((svc, i) => {
            const Icon = svc.icon
            const isHovered = hovered === svc.id
            return (
              <ScrollReveal key={svc.id} delay={i * 80}>
                <div
                  style={{ ...styles.card, ...(isHovered ? styles.cardHovered : {}), height: '100%' }}
                  onMouseEnter={() => setHovered(svc.id)}
                  onMouseLeave={() => setHovered(null)}
                >
                  {svc.badge && <span style={styles.badge}>{svc.badge}</span>}

                  {/* Service Image */}
                  {svc.image_url && (
                    <div style={styles.imageContainer}>
                      <img 
                        src={svc.image_url} 
                        alt={svc.name}
                        style={styles.serviceImage}
                      />
                    </div>
                  )}

                  <div style={styles.cardTop}>
                    <div style={{ ...styles.iconWrap, ...(isHovered ? styles.iconWrapHovered : {}) }}>
                      <Icon size={22} strokeWidth={1.5} />
                    </div>
                    <span style={styles.categoryTag}>{svc.category}</span>
                  </div>

                  <h3 style={styles.cardTitle}>{svc.name}</h3>
                  <p style={styles.cardTagline}>{svc.tagline}</p>
                  <p style={styles.cardDesc}>{svc.description}</p>

                  <ul style={styles.featureList}>
                    {svc.features.map(f => (
                      <li key={f} style={styles.featureItem}>
                        <span style={styles.featureDot} />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div style={styles.cardFooter}>
                    <button style={styles.cardCta} onClick={goToLogin}>
                      Get This <ArrowRight size={14} strokeWidth={2} />
                    </button>
                  </div>
                </div>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

const styles = {
  header: {
    background: '#fff',
    padding: '80px 0 60px',
    textAlign: 'center',
    borderBottom: '1px solid #e0e0e0',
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
    fontSize: 'clamp(36px, 5vw, 64px)',
    fontWeight: '900',
    color: '#000',
    letterSpacing: '-0.02em',
    marginBottom: '16px',
  },
  sub: {
    fontSize: '16px',
    fontWeight: '300',
    color: '#808080',
    maxWidth: '480px',
    lineHeight: '1.7',
    marginBottom: '40px',
    margin: '0 auto 40px',
  },
  filters: {
    display: 'flex',
    gap: '4px',
    flexWrap: 'wrap',
    justifyContent: 'center',
    width: '100%',
  },
  filterBtn: {
    padding: '10px 22px',
    fontSize: '12px',
    fontWeight: '600',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    background: 'transparent',
    border: '1px solid #e0e0e0',
    color: '#808080',
    cursor: 'pointer',
    fontFamily: 'inherit',
    transition: 'all 0.15s',
    flexShrink: 0,
    whiteSpace: 'nowrap',
  },
  filterBtnActive: {
    background: '#000',
    border: '1px solid #000',
    color: '#fff',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '2px',
    paddingTop: '2px',
  },
  card: {
    background: '#fff',
    border: '1px solid #e0e0e0',
    padding: '36px 32px',
    position: 'relative',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    display: 'flex',
    flexDirection: 'column',
  },
  cardHovered: {
    border: '1px solid #000',
    boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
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
  imageContainer: {
    width: '100%',
    height: '200px',
    overflow: 'hidden',
    marginBottom: '24px',
    background: '#f5f5f5',
  },
  serviceImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  cardTop: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '24px',
  },
  iconWrap: {
    width: '48px',
    height: '48px',
    background: '#f0f0f0',
    color: '#000',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background 0.2s, color 0.2s',
  },
  iconWrapHovered: {
    background: '#000',
    color: '#fff',
  },
  categoryTag: {
    fontSize: '10px',
    fontWeight: '700',
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: '#b0b0b0',
  },
  cardTitle: {
    fontSize: '18px',
    fontWeight: '800',
    color: '#000',
    lineHeight: '1.25',
    marginBottom: '6px',
  },
  cardTagline: {
    fontSize: '13px',
    fontWeight: '500',
    color: '#808080',
    marginBottom: '16px',
    fontStyle: 'italic',
  },
  cardDesc: {
    fontSize: '14px',
    color: '#606060',
    lineHeight: '1.7',
    marginBottom: '24px',
  },
  featureList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    marginBottom: '28px',
    flex: 1,
  },
  featureItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    fontSize: '13px',
    color: '#404040',
  },
  featureDot: {
    width: '4px',
    height: '4px',
    background: '#000',
    borderRadius: '50%',
    flexShrink: 0,
  },
  cardFooter: {
    borderTop: '1px solid #e0e0e0',
    paddingTop: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: '12px',
  },
  cardCta: {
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
    whiteSpace: 'nowrap',
    padding: '0',
  },
  searchWrap: {
    position: 'relative',
    marginTop: '24px',
    maxWidth: '420px',
    display: 'flex',
    alignItems: 'center',
    margin: '24px auto 0',
  },
  searchIcon: {
    position: 'absolute',
    left: '14px',
    color: '#808080',
    pointerEvents: 'none',
  },
  searchInput: {
    width: '100%',
    padding: '13px 40px 13px 42px',
    fontSize: '14px',
    background: '#fff',
    border: '1px solid #e0e0e0',
    color: '#000',
    fontFamily: 'inherit',
    outline: 'none',
  },
  clearBtn: {
    position: 'absolute',
    right: '14px',
    background: 'none',
    border: 'none',
    color: '#808080',
    fontSize: '18px',
    cursor: 'pointer',
    lineHeight: '1',
    padding: '0',
  },
  emptyState: {
    gridColumn: '1 / -1',
    padding: '80px 0',
    textAlign: 'center',
  },
  emptyTitle: {
    fontSize: '16px',
    color: '#808080',
    marginBottom: '16px',
  },
  clearLink: {
    background: 'none',
    border: 'none',
    fontSize: '13px',
    fontWeight: '600',
    color: '#000',
    cursor: 'pointer',
    fontFamily: 'inherit',
    textDecoration: 'underline',
    textUnderlineOffset: '3px',
  },
}
