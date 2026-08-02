import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'

const servicesMenu = [
  {
    group: 'UI/UX & Web',
    items: [
      { label: 'UI/UX Design', href: '#services' },
      { label: 'Websites & Web Apps', href: '#services' },
      { label: 'Web & Cloud Hosting', href: '#services' },
    ],
  },
  {
    group: 'Systems Development',
    items: [
      { label: 'Custom Customer Relationship Management', href: '#services' },
      { label: 'Custom Learning Management System', href: '#services' },
      { label: 'Custom Document Management System', href: '#services' },
    ],
  },
  {
    group: 'AI Solutions',
    items: [
      { label: 'AI Customer Service Bot', href: '#services' },
      { label: 'Custom AI Agent', href: '#services' },
      { label: 'Intelligent Reporting & Insights', href: '#services' },
    ],
  },
  {
    group: 'Automation',
    items: [
      { label: 'Email Automation Engine', href: '#services' },
      { label: 'Workflow & Process Automation', href: '#services' },
    ],
  },
]

const packagesMenu = [
  { label: 'Basic Package', sub: 'Attract & Nurture', href: '#packages' },
  { label: 'Standard Package', sub: 'Systemize & Scale', href: '#packages' },
  { label: 'Enterprise Package', sub: 'Your Entire Business Brain', href: '#packages' },
]

const productsMenu = [
  { label: 'All Products', category: 'All' },
  { label: 'AI Tools', category: 'AI Tools' },
  { label: 'Email Automation', category: 'Email Automation' },
  { label: 'Reporting', category: 'Reporting' },
]

function DropdownItem({ label, href, onClick }) {
  const [hovered, setHovered] = useState(false)
  return (
    <a
      href={href}
      style={{ ...dd.item, ...(hovered ? dd.itemHover : {}) }}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {label}
    </a>
  )
}

function ProductDropdownItem({ label, to, onClick }) {
  const [hovered, setHovered] = useState(false)
  return (
    <Link
      to={to}
      style={{ ...dd.prodItem, ...(hovered ? dd.prodItemHover : {}) }}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {label}
    </Link>
  )
}

function NavDropdown({ label, children, scrollTargetId }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  function close() {
    setOpen(false)
    document.getElementById(scrollTargetId)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <li ref={ref} style={{ position: 'relative' }}>
      <button
        style={styles.dropTrigger}
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        aria-haspopup="true"
      >
        {label}
        <ChevronDown
          size={12}
          strokeWidth={2.5}
          style={{ transition: 'transform 0.2s', transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}
        />
      </button>

      {open && (
        <div style={dd.panel}>
          {children({ close })}
        </div>
      )}
    </li>
  )
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState(null)
  const [mobile, setMobile] = useState(window.innerWidth <= 900)
  const navigate = useNavigate()

  useEffect(() => {
    const handler = () => setMobile(window.innerWidth <= 900)
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])

  function scrollTo(id) {
    setMenuOpen(false)
    setMobileExpanded(null)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav style={styles.nav}>
      <div className="container" style={styles.inner}>
        {/* Logo */}
        <Link to="/" style={styles.logo}>
          <span style={styles.logoTop}>DIGITAL <span style={styles.logoAccent}>3.4</span></span>
          <span style={styles.logoBottom}>TECHNOLOGIES</span>
        </Link>

        {/* Desktop links */}
        {!mobile && (
          <ul style={styles.links}>
            <li>
              <Link
                to="/"
                style={styles.link}
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                Home
              </Link>
            </li>
            {/* Services dropdown */}
            <NavDropdown label="Services" scrollTargetId="services">
              {({ close }) => (
                <div style={dd.megaPanel}>
                  {servicesMenu.map(group => (
                    <div key={group.group} style={dd.group}>
                      <p style={dd.groupLabel}>{group.group}</p>
                      {group.items.map(item => (
                        <DropdownItem key={item.label} label={item.label} href={item.href} onClick={close} />
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </NavDropdown>

            {/* Packages dropdown */}
            <NavDropdown label="Packages" scrollTargetId="packages">
              {({ close }) => (
                <div style={dd.panel}>
                  {packagesMenu.map(pkg => (
                    <a
                      key={pkg.label}
                      href={pkg.href}
                      style={dd.pkgItem}
                      onClick={close}
                    >
                      <span style={dd.pkgLabel}>{pkg.label}</span>
                      <span style={dd.pkgSub}>{pkg.sub}</span>
                    </a>
                  ))}
                </div>
              )}
            </NavDropdown>

            <li><a href="#about" style={styles.link}>About</a></li>
            {/* Products dropdown */}
            <NavDropdown label="Products" scrollTargetId="products">
              {({ close }) => (
                <div style={dd.panel}>
                  {productsMenu.map(item => (
                    <ProductDropdownItem
                      key={item.label}
                      label={item.label}
                      to={`/products?category=${item.category}`}
                      onClick={close}
                    />
                  ))}
                </div>
              )}
            </NavDropdown>
            <li><a href="#contact" style={styles.link}>Contact</a></li>
          </ul>
        )}

        {/* Desktop CTA */}
        {!mobile && (
          <div style={styles.actions}>
            <button className="btn-outline" style={{ padding: '8px 18px', fontSize: '11px' }} onClick={() => navigate('/login')}>
              Client Login
            </button>
            <button className="btn-primary" style={{ padding: '8px 18px', fontSize: '11px' }} onClick={() => scrollTo('contact')}>
              Get Started
            </button>
            <button 
              style={{ 
                padding: '8px 18px', 
                fontSize: '11px',
                background: '#000',
                color: '#fff',
                border: '1px solid #000',
                fontWeight: '600',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                fontFamily: 'inherit',
                transition: 'all 0.15s'
              }} 
              onClick={() => navigate('/admin/login')}
            >
              Admin
            </button>
          </div>
        )}

        {/* Mobile hamburger */}
        {mobile && (
          <button style={styles.hamburger} onClick={() => setMenuOpen(o => !o)} aria-label="Toggle menu">
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        )}
      </div>

      {/* Mobile menu */}
      {mobile && menuOpen && (
        <div style={styles.mobileMenu}>
          <Link
            to="/"
            style={styles.mobileLink}
            onClick={() => { setMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
          >
            Home
          </Link>
          {/* Services accordion */}
          <div style={styles.mobileGroup}>
            <button style={styles.mobileAccordion} onClick={() => setMobileExpanded(mobileExpanded === 'services' ? null : 'services')}>
              <span>Services</span>
              <ChevronDown size={14} style={{ transition: 'transform 0.2s', transform: mobileExpanded === 'services' ? 'rotate(180deg)' : 'rotate(0deg)' }} />
            </button>
            {mobileExpanded === 'services' && (
              <div style={styles.mobileSubList}>
                {servicesMenu.map(group => (
                  <div key={group.group}>
                    <p style={styles.mobileSubGroup}>{group.group}</p>
                    {group.items.map(item => (
                      <a key={item.label} href={item.href} style={styles.mobileSubItem} onClick={() => scrollTo('services')}>
                        {item.label}
                      </a>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Packages accordion */}
          <div style={styles.mobileGroup}>
            <button style={styles.mobileAccordion} onClick={() => setMobileExpanded(mobileExpanded === 'packages' ? null : 'packages')}>
              <span>Packages</span>
              <ChevronDown size={14} style={{ transition: 'transform 0.2s', transform: mobileExpanded === 'packages' ? 'rotate(180deg)' : 'rotate(0deg)' }} />
            </button>
            {mobileExpanded === 'packages' && (
              <div style={styles.mobileSubList}>
                {packagesMenu.map(pkg => (
                  <a key={pkg.label} href={pkg.href} style={styles.mobileSubItem} onClick={() => scrollTo('packages')}>
                    <span>{pkg.label}</span>
                    <span style={{ fontSize: '11px', color: '#a0a0a0', display: 'block' }}>{pkg.sub}</span>
                  </a>
                ))}
              </div>
            )}
          </div>

          <a href="#about" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>About</a>
          
          {/* Products accordion */}
          <div style={styles.mobileGroup}>
            <button style={styles.mobileAccordion} onClick={() => setMobileExpanded(mobileExpanded === 'products' ? null : 'products')}>
              <span>Products</span>
              <ChevronDown size={14} style={{ transition: 'transform 0.2s', transform: mobileExpanded === 'products' ? 'rotate(180deg)' : 'rotate(0deg)' }} />
            </button>
            {mobileExpanded === 'products' && (
              <div style={styles.mobileSubList}>
                {productsMenu.map(item => (
                  <Link 
                    key={item.label} 
                    to={`/products?category=${item.category}`} 
                    style={styles.mobileSubItem} 
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
          
          <a href="#contact" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Contact</a>

          <button className="btn-outline" style={{ width: '100%', marginTop: '8px' }} onClick={() => { setMenuOpen(false); navigate('/login') }}>
            Client Login
          </button>
          <button className="btn-primary" style={{ width: '100%', marginTop: '8px' }} onClick={() => scrollTo('contact')}>
            Get Started
          </button>
          <button 
            style={{ 
              width: '100%', 
              marginTop: '8px',
              padding: '12px 24px',
              background: '#000',
              color: '#fff',
              border: '1px solid #000',
              fontWeight: '600',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              fontFamily: 'inherit',
            }} 
            onClick={() => { setMenuOpen(false); navigate('/admin/login') }}
          >
            Admin Login
          </button>
        </div>
      )}
    </nav>
  )
}

const dd = {
  panel: {
    position: 'absolute',
    top: 'calc(100% + 12px)',
    left: '0',
    background: '#fff',
    border: '1px solid #e0e0e0',
    minWidth: '220px',
    zIndex: 200,
    boxShadow: '0 8px 32px rgba(0,0,0,0.10)',
  },
  megaPanel: {
    position: 'absolute',
    top: 'calc(100% + 12px)',
    left: '-40px',
    background: '#fff',
    border: '1px solid #e0e0e0',
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '0',
    zIndex: 200,
    boxShadow: '0 8px 32px rgba(0,0,0,0.10)',
    minWidth: '640px',
  },
  group: {
    padding: '24px 20px',
    borderRight: '1px solid #f0f0f0',
  },
  groupLabel: {
    fontSize: '10px',
    fontWeight: '700',
    letterSpacing: '0.14em',
    textTransform: 'uppercase',
    color: '#b0b0b0',
    marginBottom: '14px',
  },
  item: {
    display: 'block',
    fontSize: '13px',
    fontWeight: '400',
    color: '#404040',
    padding: '7px 0',
    borderBottom: '1px solid transparent',
    transition: 'color 0.15s',
  },
  itemHover: {
    color: '#000',
    fontWeight: '500',
  },
  pkgItem: {
    display: 'block',
    padding: '16px 20px',
    borderBottom: '1px solid #f0f0f0',
    transition: 'background 0.15s',
  },
  pkgLabel: {
    display: 'block',
    fontSize: '13px',
    fontWeight: '600',
    color: '#000',
    marginBottom: '3px',
  },
  pkgSub: {
    display: 'block',
    fontSize: '11px',
    color: '#a0a0a0',
    letterSpacing: '0.06em',
  },
  prodItem: {
    display: 'block',
    padding: '14px 20px',
    fontSize: '13px',
    fontWeight: '400',
    color: '#404040',
    borderBottom: '1px solid #f0f0f0',
    transition: 'background 0.15s, color 0.15s',
  },
  prodItemHover: {
    background: '#f9f9f9',
    color: '#000',
    fontWeight: '500',
  },
}

const styles = {
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    background: '#fff',
    borderBottom: '1px solid #e0e0e0',
  },
  inner: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: '72px',
    gap: '32px',
  },
  logo: {
    display: 'flex',
    flexDirection: 'column',
    lineHeight: '1.1',
    color: '#000',
    whiteSpace: 'nowrap',
  },
  logoTop: {
    fontSize: '14px',
    fontWeight: '800',
    letterSpacing: '0.12em',
    lineHeight: '1',
    marginBottom: '5px',
  },
  logoAccent: {
    display: 'inline-block',
    background: '#000',
    color: '#fff',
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
  links: {
    display: 'flex',
    listStyle: 'none',
    gap: '32px',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  link: {
    fontSize: '13px',
    fontWeight: '500',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    color: '#000',
  },
  dropTrigger: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    background: 'none',
    border: 'none',
    fontSize: '13px',
    fontWeight: '500',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    color: '#000',
    cursor: 'pointer',
    padding: '0',
    fontFamily: 'inherit',
  },
  actions: {
    display: 'flex',
    gap: '12px',
    alignItems: 'center',
  },
  hamburger: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '4px',
    display: 'flex',
    alignItems: 'center',
  },
  mobileMenu: {
    display: 'flex',
    flexDirection: 'column',
    padding: '8px 24px 24px',
    borderTop: '1px solid #e0e0e0',
    gap: '0',
    background: '#fff',
  },
  mobileGroup: {
    borderBottom: '1px solid #f0f0f0',
  },
  mobileAccordion: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    background: 'none',
    border: 'none',
    padding: '14px 0',
    fontSize: '14px',
    fontWeight: '500',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    color: '#000',
    cursor: 'pointer',
    fontFamily: 'inherit',
  },
  mobileSubList: {
    paddingBottom: '12px',
    paddingLeft: '12px',
  },
  mobileSubGroup: {
    fontSize: '10px',
    fontWeight: '700',
    letterSpacing: '0.14em',
    textTransform: 'uppercase',
    color: '#b0b0b0',
    margin: '12px 0 6px',
  },
  mobileSubItem: {
    display: 'block',
    fontSize: '13px',
    color: '#404040',
    padding: '7px 0',
  },
  mobileLink: {
    fontSize: '14px',
    fontWeight: '500',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    color: '#000',
    padding: '14px 0',
    borderBottom: '1px solid #f0f0f0',
    display: 'block',
  },
}
