import { useState, useEffect, useCallback } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import { LogOut, LayoutDashboard, FileText, ShoppingCart, Package, X, Plus, Minus, Trash2, Menu } from 'lucide-react'
import './Dashboard.css'

export default function Dashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [activeView, setActiveView] = useState('overview')
  const [services, setServices] = useState([])
  const [cart, setCart] = useState([])
  const [orders, setOrders] = useState([])
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(false)
  const [selectedService, setSelectedService] = useState('')
  const [customServiceName, setCustomServiceName] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const packages = [
    {
      id: 'pkg-basic',
      name: 'Basic Package',
      tag: 'Attract & Nurture',
      desc: 'For startups and service businesses wanting to build a professional brand and capture leads automatically.',
      features: [
        'Performance Website',
        'AI Customer Service Bot (Lead Qualifier)',
        '3 Email Welcome & Nurture Automation Sequence',
      ],
      price: 0, // Custom pricing
      category: 'Package',
    },
    {
      id: 'pkg-standard',
      name: 'Standard Package',
      tag: 'Systemize & Scale',
      desc: 'For established businesses with 5 to 20 employees drowning in operational chaos and spreadsheets.',
      features: [
        'Custom CRM or DMS (your choice)',
        'Core Workflow Automation (Contract to Invoice)',
        'Internal AI Assistant trained on your SOPs',
      ],
      price: 0,
      category: 'Package',
      highlight: true,
    },
    {
      id: 'pkg-enterprise',
      name: 'Enterprise Package',
      tag: 'Your Entire Business Brain',
      desc: 'For funded startups or companies launching a completely new, tech-enabled service line.',
      features: [
        'Custom Web Application (client portal)',
        'Full Suite of AI Agents (Customer Service + Ops)',
        'Custom LMS or DMS',
        'End to End Email & Process Automation',
      ],
      price: 0,
      category: 'Package',
    },
  ]

  const loadServices = useCallback(async () => {
    const { data } = await supabase
      .from('services')
      .select('*')
      .eq('is_active', true)
      .order('category')
    if (data) setServices(data)
  }, [])

  const loadOrders = useCallback(async () => {
    if (!user) return
    const { data } = await supabase
      .from('orders')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
    if (data) setOrders(data)
  }, [user])

  const loadProjects = useCallback(async () => {
    if (!user) return
    const { data } = await supabase
      .from('projects')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
    if (data) setProjects(data)
  }, [user])

  useEffect(() => {
    loadServices()
    loadOrders()
    loadProjects()
    
    // Subscribe to real-time updates for services
    const servicesSubscription = supabase
      .channel('services-changes')
      .on('postgres_changes',
        { event: '*', schema: 'public', table: 'services' },
        () => {
          loadServices()
        }
      )
      .subscribe()
    
    // Subscribe to orders and projects updates if user exists
    let ordersSubscription, projectsSubscription
    if (user) {
      ordersSubscription = supabase
        .channel('orders-changes')
        .on('postgres_changes',
          { event: '*', schema: 'public', table: 'orders', filter: `user_id=eq.${user.id}` },
          () => {
            loadOrders()
          }
        )
        .subscribe()
      
      projectsSubscription = supabase
        .channel('projects-changes')
        .on('postgres_changes',
          { event: '*', schema: 'public', table: 'projects', filter: `user_id=eq.${user.id}` },
          () => {
            loadProjects()
          }
        )
        .subscribe()
    }
    
    // Cleanup subscriptions
    return () => {
      servicesSubscription.unsubscribe()
      if (ordersSubscription) ordersSubscription.unsubscribe()
      if (projectsSubscription) projectsSubscription.unsubscribe()
    }
  }, [loadServices, loadOrders, loadProjects, user])

  async function handleSignOut() {
    await supabase.auth.signOut()
    navigate('/')
  }

  function addToCart(service) {
    const existing = cart.find(item => item.id === service.id)
    if (!existing) {
      setCart([...cart, { ...service, quantity: 1 }])
    }
  }

  function handleAddService() {
    if (selectedService === 'other') {
      if (!customServiceName.trim()) {
        alert('Please enter a service name')
        return
      }
      const customService = {
        id: `custom-${Date.now()}`,
        name: customServiceName,
        category: 'Custom',
        tagline: 'Custom service request',
        price: 0,
        is_custom: true
      }
      setCart([...cart, { ...customService, quantity: 1 }])
      setCustomServiceName('')
      setSelectedService('')
    } else if (selectedService) {
      const service = services.find(s => s.id === selectedService)
      if (service) {
        addToCart(service)
        setSelectedService('')
      }
    }
  }

  function removeFromCart(serviceId) {
    setCart(cart.filter(item => item.id !== serviceId))
  }

  function updateQuantity(serviceId, delta) {
    setCart(cart.map(item => {
      if (item.id === serviceId) {
        const newQty = Math.max(1, item.quantity + delta)
        return { ...item, quantity: newQty }
      }
      return item
    }))
  }

  const totalAmount = cart.reduce((sum, item) => sum + ((item.price || 0) * item.quantity), 0)
  const hasCustomServices = cart.some(item => item.is_custom || item.is_package)

  async function handleCheckout() {
    if (cart.length === 0) return
    
    setLoading(true)
    try {
      // Get admin WhatsApp number
      const { data: settings } = await supabase
        .from('admin_settings')
        .select('whatsapp_number, business_name')
        .single()

      // Create order
      const orderData = {
        user_id: user.id,
        client_email: user.email,
        services: cart.map(item => ({
          service_id: item.id,
          service_name: item.name,
          price: item.price || 0,
          quantity: item.quantity,
          is_custom: item.is_custom || false,
          is_package: item.is_package || false
        })),
        total_amount: totalAmount,
        status: 'pending',
        notes: hasCustomServices ? 'Contains custom service requests - pricing to be discussed' : null
      }

      const { data: order, error } = await supabase
        .from('orders')
        .insert(orderData)
        .select()
        .single()

      if (error) throw error

      // Build WhatsApp message
      const serviceList = cart.map(item => {
        if (item.is_package) {
          return `• ${item.name} (Package) x${item.quantity} - Custom Quote`
        }
        if (item.is_custom) {
          return `• ${item.name} (Custom Request) x${item.quantity} - Price TBD`
        }
        return `• ${item.name} (${item.category}) x${item.quantity} - $${((item.price || 0) * item.quantity).toFixed(2)}`
      }).join('%0A')
      
      const customNote = hasCustomServices ? '%0A⚠️ Contains custom services - pricing to be discussed' : ''
      
      const message = `🎯 NEW ORDER from ${settings?.business_name || 'Digital 3.4'}%0A%0A` +
        `📧 Client: ${user.email}%0A` +
        `💰 Total: $${totalAmount.toFixed(2)}${customNote}%0A%0A` +
        `📦 Services:%0A${serviceList}%0A%0A` +
        `Order ID: ${order.id}`

      const whatsappUrl = `https://wa.me/${settings?.whatsapp_number}?text=${message}`
      
      // Open WhatsApp
      window.open(whatsappUrl, '_blank')
      
      // Clear cart and reload orders
      setCart([])
      await loadOrders()
      setActiveView('orders')
    } catch (error) {
      alert('Failed to create order. Please try again.')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  async function handleDeleteOrder(orderId) {
    if (!confirm('Are you sure you want to delete this order?')) return
    
    try {
      const { error } = await supabase
        .from('orders')
        .delete()
        .eq('id', orderId)
      
      if (error) throw error
      
      await loadOrders()
    } catch (error) {
      alert('Failed to delete order. Please try again.')
      console.error(error)
    }
  }

  if (!user) return null

  return (
    <div className="dashboard-page">
      {/* Mobile Overlay */}
      {mobileMenuOpen && <div className="dashboard-overlay" onClick={() => setMobileMenuOpen(false)} />}
      
      {/* Mobile Header */}
      <div className="dashboard-mobile-header">
        <button className="dashboard-hamburger" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          <Menu size={24} />
        </button>
        <Link to="/" className="dashboard-mobile-logo">
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: '1.1' }}>
            <span style={{ fontSize: '12px', fontWeight: '800', letterSpacing: '0.12em', lineHeight: '1', marginBottom: '3px', color: '#fff' }}>
              DIGITAL <span className="dashboard-logo-accent">3.4</span>
            </span>
            <span style={{ fontSize: '8px', fontWeight: '300', letterSpacing: '0.2em', color: '#606060', lineHeight: '1' }}>
              TECHNOLOGIES
            </span>
          </div>
        </Link>
      </div>

      {/* Sidebar */}
      <aside className={`dashboard-sidebar ${mobileMenuOpen ? 'open' : ''}`}>
        <Link to="/" className="dashboard-sidebar-logo">
          <span className="dashboard-logo-top">
            DIGITAL <span className="dashboard-logo-accent">3.4</span>
          </span>
          <span className="dashboard-logo-bottom">TECHNOLOGIES</span>
        </Link>
        <nav className="dashboard-nav">
          {[
            { icon: LayoutDashboard, label: 'Overview', view: 'overview' },
            { icon: Package, label: 'Packages', view: 'packages' },
            { icon: Package, label: 'Services', view: 'services' },
            { icon: ShoppingCart, label: 'Orders', view: 'orders' },
            { icon: FileText, label: 'Projects', view: 'projects' },
          ].map(item => (
            <button 
              key={item.label} 
              className={`dashboard-nav-item ${activeView === item.view ? 'active' : ''}`}
              onClick={() => {
                setActiveView(item.view)
                setMobileMenuOpen(false)
              }}
            >
              <item.icon size={18} strokeWidth={1.5} />
              <span>{item.label}</span>
              {item.view === 'services' && cart.length > 0 && (
                <span className="dashboard-nav-badge">{cart.length}</span>
              )}
            </button>
          ))}
        </nav>
        <button className="dashboard-signout" onClick={handleSignOut}>
          <LogOut size={18} strokeWidth={1.5} />
          <span>Sign Out</span>
        </button>
      </aside>

      {/* Main */}
      <main className="dashboard-main">
        {/* Overview */}
        {activeView === 'overview' && (
          <>
            <div className="dashboard-header">
              <div>
                <p style={styles.greeting}>Welcome back</p>
                <h1 style={styles.userEmail}>{user?.email}</h1>
              </div>
            </div>

            <div style={styles.statsGrid}>
              <div style={styles.statCard}>
                <Package size={24} style={{ color: '#000' }} />
                <div>
                  <p style={styles.statValue}>{orders.length}</p>
                  <p style={styles.statLabel}>Total Orders</p>
                </div>
              </div>
              <div style={styles.statCard}>
                <FileText size={24} style={{ color: '#000' }} />
                <div>
                  <p style={styles.statValue}>{projects.length}</p>
                  <p style={styles.statLabel}>Active Projects</p>
                </div>
              </div>
              <div style={styles.statCard}>
                <ShoppingCart size={24} style={{ color: '#000' }} />
                <div>
                  <p style={styles.statValue}>{cart.length}</p>
                  <p style={styles.statLabel}>Items in Cart</p>
                </div>
              </div>
            </div>

            {projects.length === 0 && orders.length === 0 && (
              <div style={styles.emptyState}>
                <Package size={48} style={{ color: '#c0c0c0', marginBottom: '16px' }} />
                <p style={styles.emptyTitle}>Ready to get started?</p>
                <p style={styles.emptySub}>
                  Browse our services and build your custom package.
                </p>
                <button 
                  className="btn-primary" 
                  style={{ marginTop: '24px' }}
                  onClick={() => setActiveView('services')}
                >
                  Browse Services
                </button>
              </div>
            )}
          </>
        )}

        {/* Packages View */}
        {activeView === 'packages' && (
          <>
            <div style={styles.header}>
              <div>
                <h1 style={styles.pageTitle}>Choose a Package</h1>
                <p style={styles.pageDesc}>Select a complete solution tailored to your needs</p>
              </div>
            </div>

            <div style={styles.servicesGrid}>
              {packages.map(pkg => (
                <div key={pkg.id} style={{
                  ...styles.serviceCard,
                  ...(pkg.highlight ? { background: '#000', border: '1px solid #000' } : {})
                }}>
                  {pkg.highlight && (
                    <div style={{
                      position: 'absolute',
                      top: '-12px',
                      left: '24px',
                      background: '#fff',
                      color: '#000',
                      fontSize: '10px',
                      fontWeight: '700',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      padding: '4px 12px',
                      border: '1px solid #e0e0e0',
                    }}>
                      Most Popular
                    </div>
                  )}
                  <div>
                    <h3 style={{
                      ...styles.serviceName,
                      color: pkg.highlight ? '#fff' : '#000'
                    }}>
                      {pkg.name}
                    </h3>
                    <p style={{
                      fontSize: '13px',
                      color: pkg.highlight ? '#a0a0a0' : '#606060',
                      marginBottom: '16px',
                      lineHeight: '1.6',
                      borderBottom: pkg.highlight ? '1px solid #222' : '1px solid #e0e0e0',
                      paddingBottom: '16px',
                    }}>
                      {pkg.desc}
                    </p>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
                      {pkg.features.map((f, i) => (
                        <li key={i} style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '8px',
                          fontSize: '13px',
                          color: pkg.highlight ? '#c0c0c0' : '#404040'
                        }}>
                          <span style={{ color: pkg.highlight ? '#fff' : '#000', marginTop: '2px' }}>✓</span>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <p style={{
                      ...styles.servicePrice,
                      color: pkg.highlight ? '#fff' : '#000'
                    }}>
                      Custom Quote
                    </p>
                  </div>
                  <button
                    className={pkg.highlight ? 'btn-white' : 'btn-primary'}
                    style={{ width: '100%', marginTop: 'auto' }}
                    onClick={() => addToCart({ ...pkg, is_package: true })}
                    disabled={cart.some(item => item.id === pkg.id)}
                  >
                    {cart.some(item => item.id === pkg.id) ? 'In Cart' : 'Add to Cart'}
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Services View */}
        {activeView === 'services' && (
          <>
            <div style={styles.header}>
              <div>
                <h1 style={styles.pageTitle}>Build Your Package</h1>
                <p style={styles.pageDesc}>Select services and add them to your cart</p>
              </div>
              {cart.length > 0 && (
                <div style={styles.cartSummary}>
                  {hasCustomServices && (
                    <p style={styles.customNote}>Includes custom services</p>
                  )}
                  <p style={styles.cartTotal}>
                    {totalAmount > 0 ? `$${totalAmount.toFixed(2)}` : 'Custom Quote'}
                  </p>
                  <button 
                    className="btn-primary"
                    onClick={handleCheckout}
                    disabled={loading}
                  >
                    {loading ? 'Processing...' : `Checkout (${cart.length})`}
                  </button>
                </div>
              )}
            </div>

            {/* Service Selector */}
            <div style={styles.serviceSelector}>
              <div style={styles.selectorRow} className="dashboard-selector-row">
                <select 
                  value={selectedService} 
                  onChange={(e) => setSelectedService(e.target.value)}
                  style={styles.serviceDropdown}
                  className="dashboard-service-select"
                >
                  <option value="">-- Select a Service --</option>
                  {services.map(service => (
                    <option key={service.id} value={service.id}>
                      {service.name}
                    </option>
                  ))}
                  <option value="other">Other (Custom Service)</option>
                </select>
                
                {selectedService === 'other' && (
                  <input
                    type="text"
                    value={customServiceName}
                    onChange={(e) => setCustomServiceName(e.target.value)}
                    placeholder="Describe your custom service..."
                    style={styles.customInput}
                    className="dashboard-custom-input"
                  />
                )}
                
                <button 
                  className="btn-primary dashboard-add-btn"
                  onClick={handleAddService}
                  disabled={!selectedService || (selectedService === 'other' && !customServiceName.trim())}
                >
                  <Plus size={16} /> Add to Cart
                </button>
              </div>
            </div>

            {/* Cart Items */}
            {cart.length > 0 && (
              <div style={styles.cartSection}>
                <h2 style={styles.cartTitle}>Your Package ({cart.length} items)</h2>
                <div style={styles.cartItems}>
                  {cart.map(item => (
                    <div key={item.id} style={styles.cartItem}>
                      <div style={styles.cartItemInfo}>
                        <h3 style={styles.cartItemName}>
                          {item.name}
                          {item.is_custom && <span style={styles.customBadge}>Custom</span>}
                          {item.is_package && <span style={{...styles.customBadge, background: '#0066ff'}}>Package</span>}
                        </h3>
                        <p style={styles.cartItemCategory}>{item.category}</p>
                        <p style={styles.cartItemPrice}>
                          {item.is_custom ? 'Price to be discussed' : `$${item.price?.toFixed(2)} each`}
                        </p>
                      </div>
                      <div style={styles.cartControls}>
                        <button 
                          style={styles.qtyBtn}
                          onClick={() => updateQuantity(item.id, -1)}
                        >
                          <Minus size={14} />
                        </button>
                        <span style={styles.qtyDisplay}>{item.quantity}</span>
                        <button 
                          style={styles.qtyBtn}
                          onClick={() => updateQuantity(item.id, 1)}
                        >
                          <Plus size={14} />
                        </button>
                        <button 
                          style={styles.removeBtn}
                          onClick={() => removeFromCart(item.id)}
                        >
                          <X size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {cart.length === 0 && (
              <div style={styles.emptyCart}>
                <ShoppingCart size={48} style={{ color: '#c0c0c0', marginBottom: '16px' }} />
                <p style={styles.emptyTitle}>Your cart is empty</p>
                <p style={styles.emptySub}>
                  Select services from the dropdown above to build your custom package
                </p>
              </div>
            )}
          </>
        )}

        {/* Orders View */}
        {activeView === 'orders' && (
          <>
            <div style={styles.header}>
              <h1 style={styles.pageTitle}>My Orders</h1>
            </div>

            {orders.length === 0 ? (
              <div style={styles.emptyState}>
                <ShoppingCart size={48} style={{ color: '#c0c0c0', marginBottom: '16px' }} />
                <p style={styles.emptyTitle}>No orders yet</p>
                <button 
                  className="btn-primary"
                  onClick={() => setActiveView('services')}
                >
                  Browse Services
                </button>
              </div>
            ) : (
              <div style={styles.ordersList}>
                {orders.map(order => (
                  <div key={order.id} style={styles.orderCard}>
                    <div style={styles.orderHeader}>
                      <div>
                        <p style={styles.orderId}>Order #{order.id.slice(0, 8)}</p>
                        <p style={styles.orderDate}>
                          {new Date(order.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      <div style={styles.orderHeaderRight}>
                        <span style={{
                          ...styles.statusBadge,
                          ...(order.status === 'accepted' && styles.statusAccepted),
                          ...(order.status === 'completed' && styles.statusCompleted)
                        }}>
                          {order.status}
                        </span>
                        {order.status === 'pending' && (
                          <button 
                            style={styles.deleteOrderBtn}
                            onClick={() => handleDeleteOrder(order.id)}
                            title="Delete order"
                          >
                            <Trash2 size={16} />
                          </button>
                        )}
                      </div>
                    </div>
                    <div style={styles.orderServices}>
                      {order.services.map((svc, i) => (
                        <p key={i} style={styles.orderService}>
                          • {svc.service_name} x{svc.quantity}
                          {svc.is_custom && <span style={styles.customBadgeSmall}> CUSTOM</span>}
                          {svc.is_package && <span style={{...styles.customBadgeSmall, background: '#0066ff'}}> PACKAGE</span>}
                        </p>
                      ))}
                    </div>
                    <p style={styles.orderTotal}>
                      Total: {order.total_amount > 0 ? `$${order.total_amount}` : 'Custom Quote'}
                    </p>
                    {order.notes && (
                      <p style={styles.orderNotes}>{order.notes}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* Projects View */}
        {activeView === 'projects' && (
          <>
            <div style={styles.header}>
              <h1 style={styles.pageTitle}>My Projects</h1>
            </div>

            {projects.length === 0 ? (
              <div style={styles.emptyState}>
                <FileText size={48} style={{ color: '#c0c0c0', marginBottom: '16px' }} />
                <p style={styles.emptyTitle}>No active projects</p>
                <p style={styles.emptySub}>
                  Your projects will appear here once your orders are accepted by the admin.
                </p>
              </div>
            ) : (
              <div style={styles.projectsGrid}>
                {projects.map(project => (
                  <div key={project.id} style={styles.projectCard}>
                    <div style={styles.projectHeader}>
                      <h3 style={styles.projectTitle}>{project.title}</h3>
                      <span style={styles.statusBadge}>{project.status}</span>
                    </div>
                    <p style={styles.projectDesc}>{project.description}</p>
                    <div style={styles.progressBar}>
                      <div 
                        style={{
                          ...styles.progressFill,
                          width: `${project.progress}%`
                        }}
                      />
                    </div>
                    <p style={styles.progressText}>{project.progress}% Complete</p>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  )
}

const styles = {
  page: {
    display: 'flex',
    minHeight: '100vh',
    background: '#f9f9f9',
  },
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0, 0, 0, 0.5)',
    zIndex: 150,
  },
  mobileHeader: {
    display: 'none',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    background: '#000',
    padding: '16px',
    alignItems: 'center',
    gap: '16px',
  },
  hamburger: {
    background: 'none',
    border: 'none',
    color: '#fff',
    cursor: 'pointer',
    padding: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mobileLogoLink: {
    textDecoration: 'none',
  },
  mobileLogoText: {
    color: '#fff',
    fontSize: '14px',
    fontWeight: '800',
    letterSpacing: '0.12em',
  },
  sidebar: {
    width: '240px',
    background: '#000',
    display: 'flex',
    flexDirection: 'column',
    padding: '32px 0',
    position: 'sticky',
    top: 0,
    height: '100vh',
    flexShrink: 0,
  },
  sidebarOpen: {
    transform: 'translateX(0)',
  },
  sidebarLogo: {
    display: 'flex',
    flexDirection: 'column',
    lineHeight: '1.1',
    color: '#fff',
    letterSpacing: '0.1em',
    padding: '0 28px',
    marginBottom: '48px',
    textDecoration: 'none',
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
    background: '#fff',
    color: '#000',
    padding: '2px 5px',
    lineHeight: '1',
    fontWeight: '800',
  },
  logoBottom: {
    fontSize: '10px',
    fontWeight: '300',
    letterSpacing: '0.2em',
    color: '#606060',
    lineHeight: '1',
  },
  sidebarNav: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    flex: 1,
    padding: '0 16px',
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 16px',
    background: 'transparent',
    border: 'none',
    color: '#808080',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    textAlign: 'left',
    transition: 'all 0.15s',
    fontFamily: 'inherit',
    position: 'relative',
  },
  navItemActive: {
    background: '#1a1a1a',
    color: '#fff',
  },
  badge: {
    marginLeft: 'auto',
    background: '#fff',
    color: '#000',
    fontSize: '10px',
    fontWeight: '700',
    padding: '2px 6px',
    borderRadius: '10px',
    minWidth: '18px',
    textAlign: 'center',
  },
  signOutBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 28px',
    background: 'transparent',
    border: 'none',
    color: '#606060',
    fontSize: '13px',
    fontWeight: '500',
    cursor: 'pointer',
    fontFamily: 'inherit',
    marginTop: 'auto',
  },
  main: {
    flex: 1,
    padding: '48px',
    overflowY: 'auto',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '48px',
    paddingBottom: '32px',
    borderBottom: '1px solid #e0e0e0',
  },
  greeting: {
    fontSize: '12px',
    fontWeight: '600',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: '#b0b0b0',
    marginBottom: '6px',
  },
  userEmail: {
    fontSize: '22px',
    fontWeight: '700',
    color: '#000',
    letterSpacing: '-0.01em',
  },
  pageTitle: {
    fontSize: '28px',
    fontWeight: '900',
    color: '#000',
    letterSpacing: '-0.01em',
    marginBottom: '6px',
  },
  pageDesc: {
    fontSize: '14px',
    color: '#808080',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '2px',
    marginBottom: '32px',
  },
  statCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    background: '#fff',
    border: '1px solid #e0e0e0',
    padding: '28px',
  },
  statValue: {
    fontSize: '32px',
    fontWeight: '900',
    color: '#000',
    marginBottom: '4px',
  },
  statLabel: {
    fontSize: '12px',
    fontWeight: '600',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: '#808080',
  },
  emptyState: {
    background: '#fff',
    border: '1px solid #e0e0e0',
    padding: '64px',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#000',
    marginBottom: '12px',
  },
  emptySub: {
    fontSize: '14px',
    color: '#808080',
    lineHeight: '1.7',
    maxWidth: '400px',
  },
  categorySection: {
    marginBottom: '48px',
  },
  categoryTitle: {
    fontSize: '18px',
    fontWeight: '800',
    color: '#000',
    marginBottom: '24px',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
  },
  servicesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '2px',
  },
  serviceCard: {
    background: '#fff',
    border: '1px solid #e0e0e0',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  serviceName: {
    fontSize: '16px',
    fontWeight: '700',
    color: '#000',
    marginBottom: '8px',
  },
  serviceTagline: {
    fontSize: '13px',
    color: '#606060',
    marginBottom: '12px',
    fontStyle: 'italic',
  },
  servicePrice: {
    fontSize: '20px',
    fontWeight: '900',
    color: '#000',
  },
  cartControls: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  qtyBtn: {
    width: '32px',
    height: '32px',
    background: '#000',
    color: '#fff',
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    fontFamily: 'inherit',
  },
  qtyDisplay: {
    fontSize: '14px',
    fontWeight: '700',
    minWidth: '24px',
    textAlign: 'center',
  },
  removeBtn: {
    marginLeft: 'auto',
    width: '32px',
    height: '32px',
    background: '#f0f0f0',
    color: '#000',
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  cartSummary: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: '12px',
  },
  cartTotal: {
    fontSize: '28px',
    fontWeight: '900',
    color: '#000',
  },
  ordersList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  orderCard: {
    background: '#fff',
    border: '1px solid #e0e0e0',
    padding: '28px',
  },
  orderHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '16px',
  },
  orderId: {
    fontSize: '14px',
    fontWeight: '700',
    color: '#000',
    marginBottom: '4px',
  },
  orderDate: {
    fontSize: '12px',
    color: '#808080',
  },
  statusBadge: {
    padding: '4px 12px',
    fontSize: '10px',
    fontWeight: '700',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    background: '#f0f0f0',
    color: '#606060',
  },
  statusAccepted: {
    background: '#d4edda',
    color: '#155724',
  },
  statusCompleted: {
    background: '#000',
    color: '#fff',
  },
  orderServices: {
    marginBottom: '16px',
  },
  orderService: {
    fontSize: '14px',
    color: '#404040',
    marginBottom: '4px',
  },
  orderTotal: {
    fontSize: '18px',
    fontWeight: '900',
    color: '#000',
    marginTop: '16px',
    paddingTop: '16px',
    borderTop: '1px solid #e0e0e0',
  },
  projectsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '2px',
  },
  projectCard: {
    background: '#fff',
    border: '1px solid #e0e0e0',
    padding: '28px',
  },
  projectHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '12px',
  },
  projectTitle: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#000',
  },
  projectDesc: {
    fontSize: '14px',
    color: '#606060',
    lineHeight: '1.6',
    marginBottom: '20px',
  },
  progressBar: {
    width: '100%',
    height: '8px',
    background: '#f0f0f0',
    marginBottom: '8px',
  },
  progressFill: {
    height: '100%',
    background: '#000',
    transition: 'width 0.3s',
  },
  progressText: {
    fontSize: '12px',
    fontWeight: '700',
    color: '#808080',
  },
  serviceSelector: {
    background: '#fff',
    border: '1px solid #e0e0e0',
    padding: '32px',
    marginBottom: '32px',
  },
  selectorRow: {
    display: 'flex',
    gap: '12px',
    alignItems: 'center',
  },
  serviceDropdown: {
    flex: '1',
    padding: '14px 16px',
    fontSize: '14px',
    fontFamily: 'inherit',
    border: '1px solid #e0e0e0',
    background: '#fff',
    color: '#000',
    cursor: 'pointer',
  },
  customInput: {
    flex: '1',
    padding: '14px 16px',
    fontSize: '14px',
    fontFamily: 'inherit',
    border: '1px solid #e0e0e0',
    background: '#fff',
    color: '#000',
    outline: 'none',
    minWidth: 0,
  },
  cartSection: {
    marginBottom: '32px',
  },
  cartTitle: {
    fontSize: '18px',
    fontWeight: '800',
    color: '#000',
    marginBottom: '24px',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
  },
  cartItems: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  cartItem: {
    background: '#fff',
    border: '1px solid #e0e0e0',
    padding: '24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '20px',
  },
  cartItemInfo: {
    flex: 1,
  },
  cartItemName: {
    fontSize: '16px',
    fontWeight: '700',
    color: '#000',
    marginBottom: '6px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  customBadge: {
    padding: '4px 10px',
    fontSize: '10px',
    fontWeight: '700',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    background: '#000',
    color: '#fff',
  },
  cartItemCategory: {
    fontSize: '12px',
    color: '#808080',
    marginBottom: '8px',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
  },
  cartItemPrice: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#404040',
  },
  emptyCart: {
    background: '#fff',
    border: '1px solid #e0e0e0',
    padding: '64px',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  customNote: {
    fontSize: '12px',
    color: '#ff6b00',
    fontWeight: '600',
    marginBottom: '4px',
  },
  customBadgeSmall: {
    padding: '2px 6px',
    fontSize: '9px',
    fontWeight: '700',
    letterSpacing: '0.08em',
    background: '#000',
    color: '#fff',
    marginLeft: '8px',
  },
  orderNotes: {
    fontSize: '12px',
    color: '#ff6b00',
    marginTop: '12px',
    fontStyle: 'italic',
  },
  orderHeaderRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  deleteOrderBtn: {
    background: 'none',
    border: 'none',
    color: '#808080',
    cursor: 'pointer',
    padding: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'color 0.15s',
  },
}
