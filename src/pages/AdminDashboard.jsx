import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import { LogOut, Package, CheckCircle, XCircle, Edit2, Save, Mail, Settings, Users, ShoppingBag, Plus, Trash2, Image } from 'lucide-react'
import './AdminDashboard.css'

export default function AdminDashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('orders')
  const [orders, setOrders] = useState([])
  const [projects, setProjects] = useState([])
  const [messages, setMessages] = useState([])
  const [siteSettings, setSiteSettings] = useState(null)
  const [editingProject, setEditingProject] = useState(null)
  const [projectForm, setProjectForm] = useState({})
  const [editingSettings, setEditingSettings] = useState(false)
  const [settingsForm, setSettingsForm] = useState({})
  const [isAdmin, setIsAdmin] = useState(false)
  const [loading, setLoading] = useState(true)
  const [products, setProducts] = useState([])
  const [editingProduct, setEditingProduct] = useState(null)
  const [productForm, setProductForm] = useState({
    title: '',
    category: '',
    tagline: '',
    description: '',
    price: '',
    badge: '',
    image_url: '',
    demo_url: ''
  })
  const [isAddingProduct, setIsAddingProduct] = useState(false)
  const [services, setServices] = useState([])
  const [packages, setPackages] = useState([])

  useEffect(() => {
    checkAdminAccess()
  }, [user])

  async function checkAdminAccess() {
    if (!user) {
      navigate('/login')
      return
    }

    try {
      // Check if user is in admin_users table
      const { data, error } = await supabase
        .from('admin_users')
        .select('id')
        .eq('user_id', user.id)
        .single()

      if (error || !data) {
        alert('Access denied. Admin privileges required.')
        navigate('/dashboard')
        return
      }

      setIsAdmin(true)
      await loadOrders()
      await loadProjects()
      await loadMessages()
      await loadSiteSettings()
      await loadProducts()
      await loadServices()
      await loadPackages()
    } catch (error) {
      console.error('Admin check error:', error)
      navigate('/dashboard')
    } finally {
      setLoading(false)
    }
  }

  async function loadMessages() {
    const { data } = await supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false })
    if (data) setMessages(data)
  }

  async function loadSiteSettings() {
    const { data } = await supabase
      .from('site_settings')
      .select('*')
      .single()
    if (data) {
      setSiteSettings(data)
      setSettingsForm(data)
    }
  }

  async function handleMarkAsRead(messageId, status) {
    try {
      await supabase
        .from('contact_messages')
        .update({ status })
        .eq('id', messageId)
      await loadMessages()
    } catch (error) {
      alert('Failed to update message status')
      console.error(error)
    }
  }

  async function handleSaveSettings() {
    try {
      await supabase
        .from('site_settings')
        .update(settingsForm)
        .eq('id', siteSettings.id)

      setEditingSettings(false)
      await loadSiteSettings()
      alert('Settings updated successfully!')
    } catch (error) {
      alert('Failed to update settings')
      console.error(error)
    }
  }

  async function loadProducts() {
    const { data } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false })
    if (data) setProducts(data)
  }

  async function handleAddProduct() {
    try {
      const { error } = await supabase
        .from('products')
        .insert([productForm])

      if (error) throw error

      setIsAddingProduct(false)
      setProductForm({
        title: '',
        category: '',
        tagline: '',
        description: '',
        price: '',
        badge: '',
        image_url: '',
        demo_url: ''
      })
      await loadProducts()
      alert('Product added successfully!')
    } catch (error) {
      alert('Failed to add product')
      console.error(error)
    }
  }

  async function handleUpdateProduct() {
    try {
      const { error } = await supabase
        .from('products')
        .update(productForm)
        .eq('id', editingProduct)

      if (error) throw error

      setEditingProduct(null)
      setProductForm({
        title: '',
        category: '',
        tagline: '',
        description: '',
        price: '',
        badge: '',
        image_url: '',
        demo_url: ''
      })
      await loadProducts()
      alert('Product updated successfully!')
    } catch (error) {
      alert('Failed to update product')
      console.error(error)
    }
  }

  async function handleDeleteProduct(productId) {
    if (!confirm('Are you sure you want to delete this product?')) return

    try {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', productId)

      if (error) throw error

      await loadProducts()
      alert('Product deleted successfully!')
    } catch (error) {
      alert('Failed to delete product')
      console.error(error)
    }
  }

  async function loadOrders() {
    const { data } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false })
    if (data) setOrders(data)
  }

  async function loadProjects() {
    const { data } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false })
    if (data) setProjects(data)
  }

  async function loadServices() {
    const { data } = await supabase
      .from('services')
      .select('*')
      .order('category')
    if (data) setServices(data)
  }

  async function loadPackages() {
    const { data } = await supabase
      .from('packages')
      .select('*')
      .order('display_order')
    if (data) setPackages(data)
  }

  async function handleAcceptOrder(order) {
    try {
      // Update order status
      await supabase
        .from('orders')
        .update({ status: 'accepted' })
        .eq('id', order.id)

      // Create project
      const projectTitle = `Project for ${order.client_email}`
      const projectDesc = order.services.map(s => s.service_name).join(', ')

      await supabase
        .from('projects')
        .insert({
          order_id: order.id,
          user_id: order.user_id,
          title: projectTitle,
          description: projectDesc,
          status: 'planning',
          progress: 0
        })

      await loadOrders()
      await loadProjects()
      alert('Order accepted and project created!')
    } catch (error) {
      alert('Failed to accept order')
      console.error(error)
    }
  }

  async function handleRejectOrder(orderId) {
    if (!confirm('Are you sure you want to reject this order?')) return

    try {
      await supabase
        .from('orders')
        .update({ status: 'cancelled' })
        .eq('id', orderId)

      await loadOrders()
    } catch (error) {
      alert('Failed to reject order')
      console.error(error)
    }
  }

  async function handleUpdateProject() {
    try {
      await supabase
        .from('projects')
        .update(projectForm)
        .eq('id', editingProject)

      setEditingProject(null)
      setProjectForm({})
      await loadProjects()
      alert('Project updated!')
    } catch (error) {
      alert('Failed to update project')
      console.error(error)
    }
  }

  async function handleSignOut() {
    await supabase.auth.signOut()
    navigate('/')
  }

  if (!user) return null

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: '#f9f9f9' }}>
        <p style={{ fontSize: '14px', color: '#808080' }}>Loading...</p>
      </div>
    )
  }

  if (!isAdmin) return null

  const pendingOrders = orders.filter(o => o.status === 'pending')

  return (
    <div style={styles.page}>
      <aside style={styles.sidebar}>
        <Link to="/" style={styles.sidebarLogo}>
          <span style={styles.logoTop}>
            DIGITAL <span style={styles.logoAccent}>3.4</span>
          </span>
          <span style={styles.logoBottom}>ADMIN PANEL</span>
        </Link>
        <button style={styles.signOutBtn} onClick={handleSignOut}>
          <LogOut size={18} strokeWidth={1.5} />
          <span>Sign Out</span>
        </button>
      </aside>

      <main style={styles.main}>
        <div style={styles.header}>
          <h1 style={styles.pageTitle}>Admin Dashboard</h1>
        </div>

        {/* Tabs */}
        <div style={styles.tabs}>
          <button
            style={{ ...styles.tab, ...(activeTab === 'orders' ? styles.tabActive : {}) }}
            onClick={() => setActiveTab('orders')}
          >
            <Package size={16} /> Orders
          </button>
          <button
            style={{ ...styles.tab, ...(activeTab === 'projects' ? styles.tabActive : {}) }}
            onClick={() => setActiveTab('projects')}
          >
            <Users size={16} /> Projects
          </button>
          <button
            style={{ ...styles.tab, ...(activeTab === 'messages' ? styles.tabActive : {}) }}
            onClick={() => setActiveTab('messages')}
          >
            <Mail size={16} /> Messages ({messages.filter(m => m.status === 'unread').length})
          </button>
          <button
            style={{ ...styles.tab, ...(activeTab === 'settings' ? styles.tabActive : {}) }}
            onClick={() => setActiveTab('settings')}
          >
            <Settings size={16} /> Site Settings
          </button>
          <button
            style={{ ...styles.tab, ...(activeTab === 'products' ? styles.tabActive : {}) }}
            onClick={() => setActiveTab('products')}
          >
            <ShoppingBag size={16} /> Products ({products.length})
          </button>
          <button
            style={{ ...styles.tab, ...(activeTab === 'services' ? styles.tabActive : {}) }}
            onClick={() => setActiveTab('services')}
          >
            <Settings size={16} /> Services ({services.length})
          </button>
          <button
            style={{ ...styles.tab, ...(activeTab === 'packages' ? styles.tabActive : {}) }}
            onClick={() => setActiveTab('packages')}
          >
            <Package size={16} /> Packages ({packages.length})
          </button>
        </div>

        {/* Pending Orders */}
        {activeTab === 'orders' && (
          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>
              Pending Orders ({pendingOrders.length})
            </h2>
            {pendingOrders.length === 0 ? (
              <div style={styles.emptyState}>
                <Package size={32} style={{ color: '#c0c0c0', marginBottom: '12px' }} />
                <p style={styles.emptyText}>No pending orders</p>
              </div>
            ) : (
              <div style={styles.ordersList}>
                {pendingOrders.map(order => (
                  <div key={order.id} style={styles.orderCard}>
                    <div style={styles.orderHeader}>
                      <div>
                        <p style={styles.orderId}>#{order.id.slice(0, 8)}</p>
                        <p style={styles.orderEmail}>{order.client_email}</p>
                        <p style={styles.orderDate}>
                          {new Date(order.created_at).toLocaleString()}
                        </p>
                      </div>
                      <p style={styles.orderTotal}>${order.total_amount}</p>
                    </div>

                    <div style={styles.orderServices}>
                      <p style={styles.servicesLabel}>Services:</p>
                      {order.services.map((svc, i) => (
                        <p key={i} style={styles.serviceItem}>
                          • {svc.service_name} x{svc.quantity} - {svc.is_custom ? 'Price TBD' : `$${((svc.price || 0) * svc.quantity).toFixed(2)}`}
                          {svc.is_custom && <span style={styles.customBadge}> CUSTOM</span>}
                        </p>
                      ))}
                    </div>

                    {order.notes && (
                      <div style={styles.orderNotes}>
                        <p style={styles.notesLabel}>Notes:</p>
                        <p style={styles.notesText}>{order.notes}</p>
                      </div>
                    )}

                    <div style={styles.orderActions}>
                      <button
                        className="btn-primary"
                        onClick={() => handleAcceptOrder(order)}
                      >
                        <CheckCircle size={16} /> Accept
                      </button>
                      <button
                        style={styles.rejectBtn}
                        onClick={() => handleRejectOrder(order.id)}
                      >
                        <XCircle size={16} /> Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Active Projects */}
        {activeTab === 'projects' && (
          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>
              Active Projects ({projects.length})
            </h2>
            {projects.length === 0 ? (
              <div style={styles.emptyState}>
                <p style={styles.emptyText}>No active projects</p>
              </div>
            ) : (
              <div style={styles.projectsGrid}>
                {projects.map(project => (
                  <div key={project.id} style={styles.projectCard}>
                    {editingProject === project.id ? (
                      <>
                        <input
                          type="text"
                          value={projectForm.title || project.title}
                          onChange={e => setProjectForm({ ...projectForm, title: e.target.value })}
                          style={styles.input}
                          placeholder="Project Title"
                        />
                        <textarea
                          value={projectForm.description || project.description}
                          onChange={e => setProjectForm({ ...projectForm, description: e.target.value })}
                          style={{ ...styles.input, minHeight: '80px' }}
                          placeholder="Description"
                        />
                        <select
                          value={projectForm.status || project.status}
                          onChange={e => setProjectForm({ ...projectForm, status: e.target.value })}
                          style={styles.input}
                        >
                          <option value="planning">Planning</option>
                          <option value="in_progress">In Progress</option>
                          <option value="review">Review</option>
                          <option value="completed">Completed</option>
                        </select>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={projectForm.progress ?? project.progress}
                          onChange={e => setProjectForm({ ...projectForm, progress: parseInt(e.target.value) })}
                          style={styles.input}
                          placeholder="Progress %"
                        />
                        <div style={styles.editActions}>
                          <button className="btn-primary" onClick={handleUpdateProject}>
                            <Save size={16} /> Save
                          </button>
                          <button
                            style={styles.cancelBtn}
                            onClick={() => {
                              setEditingProject(null)
                              setProjectForm({})
                            }}
                          >
                            Cancel
                          </button>
                        </div>
                      </>
                    ) : (
                      <>
                        <div style={styles.projectHeader}>
                          <h3 style={styles.projectTitle}>{project.title}</h3>
                          <button
                            style={styles.editBtn}
                            onClick={() => setEditingProject(project.id)}
                          >
                            <Edit2 size={16} />
                          </button>
                        </div>
                        <p style={styles.projectDesc}>{project.description}</p>
                        <div style={styles.projectMeta}>
                          <span style={styles.statusBadge}>{project.status}</span>
                          <span style={styles.progressText}>{project.progress}%</span>
                        </div>
                        <div style={styles.progressBar}>
                          <div
                            style={{ ...styles.progressFill, width: `${project.progress}%` }}
                          />
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Contact Messages */}
        {activeTab === 'messages' && (
          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>Contact Messages ({messages.length})</h2>
            {messages.length === 0 ? (
              <div style={styles.emptyState}>
                <Mail size={32} style={{ color: '#c0c0c0', marginBottom: '12px' }} />
                <p style={styles.emptyText}>No messages yet</p>
              </div>
            ) : (
              <div style={styles.messagesList}>
                {messages.map(msg => (
                  <div key={msg.id} style={{
                    ...styles.messageCard,
                    ...(msg.status === 'unread' ? styles.messageUnread : {})
                  }}>
                    <div style={styles.messageHeader}>
                      <div>
                        <p style={styles.messageName}>{msg.name}</p>
                        <p style={styles.messageEmail}>{msg.email}</p>
                        {msg.phone && <p style={styles.messagePhone}>{msg.phone}</p>}
                        {msg.company && <p style={styles.messageCompany}>{msg.company}</p>}
                      </div>
                      <div style={styles.messageActions}>
                        <span style={{
                          ...styles.statusBadge,
                          ...(msg.status === 'read' && styles.statusRead),
                          ...(msg.status === 'replied' && styles.statusReplied)
                        }}>
                          {msg.status}
                        </span>
                        {msg.status === 'unread' && (
                          <button
                            style={styles.markReadBtn}
                            onClick={() => handleMarkAsRead(msg.id, 'read')}
                          >
                            Mark Read
                          </button>
                        )}
                      </div>
                    </div>
                    <p style={styles.messageText}>{msg.message}</p>
                    <p style={styles.messageDate}>
                      {new Date(msg.created_at).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Site Settings */}
        {activeTab === 'settings' && siteSettings && (
          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>Site Settings</h2>
            <div style={styles.settingsCard}>
              {editingSettings ? (
                <>
                  <div style={styles.settingsGroup}>
                    <h3 style={styles.settingsGroupTitle}>Contact Information</h3>
                    <div style={styles.settingsGrid}>
                      <div style={styles.inputGroup}>
                        <label style={styles.label}>Email</label>
                        <input
                          type="email"
                          value={settingsForm.contact_email || ''}
                          onChange={e => setSettingsForm({ ...settingsForm, contact_email: e.target.value })}
                          style={styles.input}
                        />
                      </div>
                      <div style={styles.inputGroup}>
                        <label style={styles.label}>Phone</label>
                        <input
                          type="tel"
                          value={settingsForm.contact_phone || ''}
                          onChange={e => setSettingsForm({ ...settingsForm, contact_phone: e.target.value })}
                          style={styles.input}
                        />
                      </div>
                      <div style={styles.inputGroup}>
                        <label style={styles.label}>Address</label>
                        <input
                          type="text"
                          value={settingsForm.contact_address || ''}
                          onChange={e => setSettingsForm({ ...settingsForm, contact_address: e.target.value })}
                          style={styles.input}
                        />
                      </div>
                    </div>
                  </div>

                  <div style={styles.settingsGroup}>
                    <h3 style={styles.settingsGroupTitle}>Social Media Links</h3>
                    <div style={styles.settingsGrid}>
                      <div style={styles.inputGroup}>
                        <label style={styles.label}>Facebook</label>
                        <input
                          type="url"
                          value={settingsForm.facebook_url || ''}
                          onChange={e => setSettingsForm({ ...settingsForm, facebook_url: e.target.value })}
                          style={styles.input}
                          placeholder="https://facebook.com/..."
                        />
                      </div>
                      <div style={styles.inputGroup}>
                        <label style={styles.label}>X (Twitter)</label>
                        <input
                          type="url"
                          value={settingsForm.twitter_url || ''}
                          onChange={e => setSettingsForm({ ...settingsForm, twitter_url: e.target.value })}
                          style={styles.input}
                          placeholder="https://x.com/..."
                        />
                      </div>
                      <div style={styles.inputGroup}>
                        <label style={styles.label}>Instagram</label>
                        <input
                          type="url"
                          value={settingsForm.instagram_url || ''}
                          onChange={e => setSettingsForm({ ...settingsForm, instagram_url: e.target.value })}
                          style={styles.input}
                          placeholder="https://instagram.com/..."
                        />
                      </div>
                      <div style={styles.inputGroup}>
                        <label style={styles.label}>WhatsApp</label>
                        <input
                          type="url"
                          value={settingsForm.whatsapp_url || ''}
                          onChange={e => setSettingsForm({ ...settingsForm, whatsapp_url: e.target.value })}
                          style={styles.input}
                          placeholder="https://wa.me/..."
                        />
                      </div>
                    </div>
                  </div>

                  <div style={styles.editActions}>
                    <button className="btn-primary" onClick={handleSaveSettings}>
                      <Save size={16} /> Save Changes
                    </button>
                    <button
                      style={styles.cancelBtn}
                      onClick={() => {
                        setEditingSettings(false)
                        setSettingsForm(siteSettings)
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div style={styles.settingsGroup}>
                    <h3 style={styles.settingsGroupTitle}>Contact Information</h3>
                    <div style={styles.settingsDisplay}>
                      <p><strong>Email:</strong> {siteSettings.contact_email}</p>
                      <p><strong>Phone:</strong> {siteSettings.contact_phone}</p>
                      <p><strong>Address:</strong> {siteSettings.contact_address}</p>
                    </div>
                  </div>

                  <div style={styles.settingsGroup}>
                    <h3 style={styles.settingsGroupTitle}>Social Media</h3>
                    <div style={styles.settingsDisplay}>
                      {siteSettings.facebook_url && <p><strong>Facebook:</strong> {siteSettings.facebook_url}</p>}
                      {siteSettings.twitter_url && <p><strong>X (Twitter):</strong> {siteSettings.twitter_url}</p>}
                      {siteSettings.instagram_url && <p><strong>Instagram:</strong> {siteSettings.instagram_url}</p>}
                      {siteSettings.whatsapp_url && <p><strong>WhatsApp:</strong> {siteSettings.whatsapp_url}</p>}
                    </div>
                  </div>

                  <button
                    className="btn-primary"
                    onClick={() => setEditingSettings(true)}
                  >
                    <Edit2 size={16} /> Edit Settings
                  </button>
                </>
              )}
            </div>
          </section>
        )}

        {/* Products Management */}
        {activeTab === 'products' && (
          <section style={styles.section}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h2 style={styles.sectionTitle}>Products ({products.length})</h2>
              <button
                className="btn-primary"
                onClick={() => {
                  setIsAddingProduct(true)
                  setProductForm({
                    title: '',
                    category: '',
                    tagline: '',
                    description: '',
                    price: '',
                    badge: '',
                    image_url: '',
                    demo_url: ''
                  })
                }}
              >
                <Plus size={16} /> Add Product
              </button>
            </div>

            {/* Add Product Form */}
            {isAddingProduct && (
              <div style={styles.productFormCard}>
                <h3 style={styles.formTitle}>Add New Product</h3>
                <div style={styles.productFormGrid}>
                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Title *</label>
                    <input
                      type="text"
                      value={productForm.title}
                      onChange={e => setProductForm({ ...productForm, title: e.target.value })}
                      style={styles.input}
                      placeholder="Product title"
                    />
                  </div>
                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Category</label>
                    <input
                      type="text"
                      value={productForm.category}
                      onChange={e => setProductForm({ ...productForm, category: e.target.value })}
                      style={styles.input}
                      placeholder="e.g., Web Development"
                    />
                  </div>
                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Price</label>
                    <input
                      type="text"
                      value={productForm.price}
                      onChange={e => setProductForm({ ...productForm, price: e.target.value })}
                      style={styles.input}
                      placeholder="e.g., $999"
                    />
                  </div>
                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Badge</label>
                    <input
                      type="text"
                      value={productForm.badge}
                      onChange={e => setProductForm({ ...productForm, badge: e.target.value })}
                      style={styles.input}
                      placeholder="e.g., Popular, New"
                    />
                  </div>
                  <div style={{ ...styles.inputGroup, gridColumn: '1 / -1' }}>
                    <label style={styles.label}>Tagline</label>
                    <input
                      type="text"
                      value={productForm.tagline}
                      onChange={e => setProductForm({ ...productForm, tagline: e.target.value })}
                      style={styles.input}
                      placeholder="Short description"
                    />
                  </div>
                  <div style={{ ...styles.inputGroup, gridColumn: '1 / -1' }}>
                    <label style={styles.label}>Description</label>
                    <textarea
                      value={productForm.description}
                      onChange={e => setProductForm({ ...productForm, description: e.target.value })}
                      style={{ ...styles.input, minHeight: '100px' }}
                      placeholder="Full product description"
                    />
                  </div>
                  <div style={{ ...styles.inputGroup, gridColumn: '1 / -1' }}>
                    <label style={styles.label}>Image URL *</label>
                    <input
                      type="url"
                      value={productForm.image_url}
                      onChange={e => setProductForm({ ...productForm, image_url: e.target.value })}
                      style={styles.input}
                      placeholder="https://example.com/image.jpg"
                    />
                  </div>
                  <div style={{ ...styles.inputGroup, gridColumn: '1 / -1' }}>
                    <label style={styles.label}>Demo URL</label>
                    <input
                      type="url"
                      value={productForm.demo_url}
                      onChange={e => setProductForm({ ...productForm, demo_url: e.target.value })}
                      style={styles.input}
                      placeholder="https://demo.example.com"
                    />
                  </div>
                </div>
                <div style={styles.editActions}>
                  <button className="btn-primary" onClick={handleAddProduct}>
                    <Save size={16} /> Save Product
                  </button>
                  <button
                    style={styles.cancelBtn}
                    onClick={() => {
                      setIsAddingProduct(false)
                      setProductForm({
                        title: '',
                        category: '',
                        tagline: '',
                        description: '',
                        price: '',
                        badge: '',
                        image_url: '',
                        demo_url: ''
                      })
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* Products Grid */}
            {products.length === 0 && !isAddingProduct ? (
              <div style={styles.emptyState}>
                <ShoppingBag size={32} style={{ color: '#c0c0c0', marginBottom: '12px' }} />
                <p style={styles.emptyText}>No products yet</p>
              </div>
            ) : (
              <div style={styles.productsGrid}>
                {products.map(product => (
                  <div key={product.id} style={styles.productManageCard}>
                    {editingProduct === product.id ? (
                      <>
                        <div style={styles.productFormGrid}>
                          <div style={styles.inputGroup}>
                            <label style={styles.label}>Title *</label>
                            <input
                              type="text"
                              value={productForm.title}
                              onChange={e => setProductForm({ ...productForm, title: e.target.value })}
                              style={styles.input}
                            />
                          </div>
                          <div style={styles.inputGroup}>
                            <label style={styles.label}>Category</label>
                            <input
                              type="text"
                              value={productForm.category}
                              onChange={e => setProductForm({ ...productForm, category: e.target.value })}
                              style={styles.input}
                            />
                          </div>
                          <div style={styles.inputGroup}>
                            <label style={styles.label}>Price</label>
                            <input
                              type="text"
                              value={productForm.price}
                              onChange={e => setProductForm({ ...productForm, price: e.target.value })}
                              style={styles.input}
                            />
                          </div>
                          <div style={styles.inputGroup}>
                            <label style={styles.label}>Badge</label>
                            <input
                              type="text"
                              value={productForm.badge}
                              onChange={e => setProductForm({ ...productForm, badge: e.target.value })}
                              style={styles.input}
                            />
                          </div>
                          <div style={{ ...styles.inputGroup, gridColumn: '1 / -1' }}>
                            <label style={styles.label}>Tagline</label>
                            <input
                              type="text"
                              value={productForm.tagline}
                              onChange={e => setProductForm({ ...productForm, tagline: e.target.value })}
                              style={styles.input}
                            />
                          </div>
                          <div style={{ ...styles.inputGroup, gridColumn: '1 / -1' }}>
                            <label style={styles.label}>Description</label>
                            <textarea
                              value={productForm.description}
                              onChange={e => setProductForm({ ...productForm, description: e.target.value })}
                              style={{ ...styles.input, minHeight: '80px' }}
                            />
                          </div>
                          <div style={{ ...styles.inputGroup, gridColumn: '1 / -1' }}>
                            <label style={styles.label}>Image URL</label>
                            <input
                              type="url"
                              value={productForm.image_url}
                              onChange={e => setProductForm({ ...productForm, image_url: e.target.value })}
                              style={styles.input}
                            />
                          </div>
                          <div style={{ ...styles.inputGroup, gridColumn: '1 / -1' }}>
                            <label style={styles.label}>Demo URL</label>
                            <input
                              type="url"
                              value={productForm.demo_url}
                              onChange={e => setProductForm({ ...productForm, demo_url: e.target.value })}
                              style={styles.input}
                            />
                          </div>
                        </div>
                        <div style={styles.editActions}>
                          <button className="btn-primary" onClick={handleUpdateProduct}>
                            <Save size={16} /> Update
                          </button>
                          <button
                            style={styles.cancelBtn}
                            onClick={() => {
                              setEditingProduct(null)
                              setProductForm({
                                title: '',
                                category: '',
                                tagline: '',
                                description: '',
                                price: '',
                                badge: '',
                                image_url: '',
                                demo_url: ''
                              })
                            }}
                          >
                            Cancel
                          </button>
                        </div>
                      </>
                    ) : (
                      <>
                        {product.image_url && (
                          <div style={styles.productImageContainer}>
                            <img
                              src={product.image_url}
                              alt={product.title}
                              style={styles.productImage}
                              onError={(e) => {
                                e.target.style.display = 'none'
                                e.target.nextSibling.style.display = 'flex'
                              }}
                            />
                            <div style={{ ...styles.productImagePlaceholder, display: 'none' }}>
                              <Image size={32} style={{ color: '#c0c0c0' }} />
                            </div>
                          </div>
                        )}
                        <div style={styles.productManageContent}>
                          <div style={styles.productManageHeader}>
                            <div>
                              <h3 style={styles.productManageTitle}>{product.title}</h3>
                              {product.category && <p style={styles.productCategory}>{product.category}</p>}
                            </div>
                            <div style={styles.productManageActions}>
                              <button
                                style={styles.editBtn}
                                onClick={() => {
                                  setEditingProduct(product.id)
                                  setProductForm({
                                    title: product.title || '',
                                    category: product.category || '',
                                    tagline: product.tagline || '',
                                    description: product.description || '',
                                    price: product.price || '',
                                    badge: product.badge || '',
                                    image_url: product.image_url || '',
                                    demo_url: product.demo_url || ''
                                  })
                                }}
                              >
                                <Edit2 size={16} />
                              </button>
                              <button
                                style={styles.deleteBtn}
                                onClick={() => handleDeleteProduct(product.id)}
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </div>
                          {product.tagline && <p style={styles.productTagline}>{product.tagline}</p>}
                          {product.description && <p style={styles.productDesc}>{product.description}</p>}
                          <div style={styles.productMeta}>
                            {product.price && <span style={styles.productPrice}>{product.price}</span>}
                            {product.badge && <span style={styles.productBadge}>{product.badge}</span>}
                          </div>
                          {product.demo_url && (
                            <a
                              href={product.demo_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={styles.demoLink}
                            >
                              View Demo →
                            </a>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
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
    justifyContent: 'space-between',
  },
  sidebarLogo: {
    display: 'flex',
    flexDirection: 'column',
    lineHeight: '1.1',
    color: '#fff',
    letterSpacing: '0.1em',
    padding: '0 28px',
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
  },
  main: {
    flex: 1,
    padding: '48px',
    overflowY: 'auto',
  },
  header: {
    marginBottom: '48px',
    paddingBottom: '32px',
    borderBottom: '1px solid #e0e0e0',
  },
  pageTitle: {
    fontSize: '28px',
    fontWeight: '900',
    color: '#000',
  },
  section: {
    marginBottom: '64px',
  },
  sectionTitle: {
    fontSize: '18px',
    fontWeight: '800',
    color: '#000',
    marginBottom: '24px',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
  },
  emptyState: {
    background: '#fff',
    border: '1px solid #e0e0e0',
    padding: '48px',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: '14px',
    color: '#808080',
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
    marginBottom: '20px',
  },
  orderId: {
    fontSize: '16px',
    fontWeight: '700',
    color: '#000',
    marginBottom: '4px',
  },
  orderEmail: {
    fontSize: '14px',
    color: '#606060',
    marginBottom: '4px',
  },
  orderDate: {
    fontSize: '12px',
    color: '#808080',
  },
  orderTotal: {
    fontSize: '24px',
    fontWeight: '900',
    color: '#000',
  },
  orderServices: {
    marginBottom: '20px',
    paddingBottom: '20px',
    borderBottom: '1px solid #e0e0e0',
  },
  servicesLabel: {
    fontSize: '12px',
    fontWeight: '700',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: '#808080',
    marginBottom: '12px',
  },
  serviceItem: {
    fontSize: '14px',
    color: '#404040',
    marginBottom: '6px',
  },
  orderActions: {
    display: 'flex',
    gap: '12px',
  },
  rejectBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px 24px',
    background: '#fff',
    border: '1px solid #e0e0e0',
    color: '#000',
    fontSize: '13px',
    fontWeight: '600',
    cursor: 'pointer',
    fontFamily: 'inherit',
    transition: 'all 0.15s',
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
  editBtn: {
    background: 'none',
    border: 'none',
    color: '#606060',
    cursor: 'pointer',
    padding: '4px',
  },
  projectDesc: {
    fontSize: '14px',
    color: '#606060',
    lineHeight: '1.6',
    marginBottom: '20px',
  },
  projectMeta: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '12px',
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
  progressText: {
    fontSize: '14px',
    fontWeight: '700',
    color: '#000',
  },
  progressBar: {
    width: '100%',
    height: '8px',
    background: '#f0f0f0',
  },
  progressFill: {
    height: '100%',
    background: '#000',
    transition: 'width 0.3s',
  },
  input: {
    width: '100%',
    padding: '12px',
    fontSize: '14px',
    border: '1px solid #e0e0e0',
    marginBottom: '12px',
    fontFamily: 'inherit',
  },
  editActions: {
    display: 'flex',
    gap: '12px',
  },
  cancelBtn: {
    padding: '12px 24px',
    background: '#fff',
    border: '1px solid #e0e0e0',
    color: '#000',
    fontSize: '13px',
    fontWeight: '600',
    cursor: 'pointer',
    fontFamily: 'inherit',
  },
  customBadge: {
    padding: '2px 6px',
    fontSize: '9px',
    fontWeight: '700',
    letterSpacing: '0.08em',
    background: '#000',
    color: '#fff',
    marginLeft: '8px',
  },
  orderNotes: {
    marginBottom: '20px',
    paddingBottom: '20px',
    borderBottom: '1px solid #e0e0e0',
  },
  notesLabel: {
    fontSize: '12px',
    fontWeight: '700',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: '#808080',
    marginBottom: '8px',
  },
  notesText: {
    fontSize: '14px',
    color: '#ff6b00',
    fontStyle: 'italic',
  },
  tabs: {
    display: 'flex',
    gap: '8px',
    marginBottom: '32px',
    borderBottom: '1px solid #e0e0e0',
    paddingBottom: '0',
  },
  tab: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px 20px',
    background: 'none',
    border: 'none',
    borderBottom: '2px solid transparent',
    fontSize: '14px',
    fontWeight: '500',
    color: '#808080',
    cursor: 'pointer',
    fontFamily: 'inherit',
    transition: 'all 0.15s',
  },
  tabActive: {
    color: '#000',
    borderBottom: '2px solid #000',
  },
  messagesList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  messageCard: {
    background: '#fff',
    border: '1px solid #e0e0e0',
    padding: '24px',
  },
  messageUnread: {
    background: '#fffbf0',
    borderLeft: '4px solid #ff6b00',
  },
  messageHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '16px',
  },
  messageName: {
    fontSize: '16px',
    fontWeight: '700',
    color: '#000',
    marginBottom: '4px',
  },
  messageEmail: {
    fontSize: '14px',
    color: '#606060',
    marginBottom: '2px',
  },
  messagePhone: {
    fontSize: '13px',
    color: '#808080',
  },
  messageCompany: {
    fontSize: '13px',
    color: '#808080',
  },
  messageActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  statusRead: {
    background: '#d4edda',
    color: '#155724',
  },
  statusReplied: {
    background: '#000',
    color: '#fff',
  },
  markReadBtn: {
    padding: '6px 12px',
    fontSize: '12px',
    fontWeight: '600',
    background: '#f0f0f0',
    border: 'none',
    cursor: 'pointer',
    fontFamily: 'inherit',
  },
  messageText: {
    fontSize: '14px',
    color: '#404040',
    lineHeight: '1.6',
    marginBottom: '12px',
  },
  messageDate: {
    fontSize: '12px',
    color: '#808080',
  },
  settingsCard: {
    background: '#fff',
    border: '1px solid #e0e0e0',
    padding: '32px',
  },
  settingsGroup: {
    marginBottom: '32px',
  },
  settingsGroupTitle: {
    fontSize: '16px',
    fontWeight: '700',
    color: '#000',
    marginBottom: '16px',
  },
  settingsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '16px',
  },
  settingsDisplay: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    fontSize: '14px',
    color: '#404040',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  label: {
    fontSize: '12px',
    fontWeight: '600',
    color: '#606060',
  },
}