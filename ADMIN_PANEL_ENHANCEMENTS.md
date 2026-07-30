# Admin Panel Enhancements

## Setup Steps

### 1. Run Database Script
Run `supabase/admin_features.sql` in Supabase SQL Editor to create:
- `contact_messages` table - stores contact form submissions
- `site_settings` table - stores website contact info and social links

### 2. What's Already Updated

✅ **Contact Form** - Now saves to database (`digital34/src/components/Contact.jsx`)
✅ **Admin Dashboard** - Has state management for messages and settings

### 3. Features to Add to Admin Dashboard

The AdminDashboard (`digital34/src/pages/AdminDashboard.jsx`) needs these additions in the main content area:

#### A. Messages Tab (after projects section)
```jsx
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
```

#### B. Site Settings Tab (after messages section)
```jsx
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
                  onChange={e => setSettingsForm({...settingsForm, contact_email: e.target.value})}
                  style={styles.input}
                />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Phone</label>
                <input
                  type="tel"
                  value={settingsForm.contact_phone || ''}
                  onChange={e => setSettingsForm({...settingsForm, contact_phone: e.target.value})}
                  style={styles.input}
                />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Address</label>
                <input
                  type="text"
                  value={settingsForm.contact_address || ''}
                  onChange={e => setSettingsForm({...settingsForm, contact_address: e.target.value})}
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
                  onChange={e => setSettingsForm({...settingsForm, facebook_url: e.target.value})}
                  style={styles.input}
                  placeholder="https://facebook.com/..."
                />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Twitter</label>
                <input
                  type="url"
                  value={settingsForm.twitter_url || ''}
                  onChange={e => setSettingsForm({...settingsForm, twitter_url: e.target.value})}
                  style={styles.input}
                  placeholder="https://twitter.com/..."
                />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>LinkedIn</label>
                <input
                  type="url"
                  value={settingsForm.linkedin_url || ''}
                  onChange={e => setSettingsForm({...settingsForm, linkedin_url: e.target.value})}
                  style={styles.input}
                  placeholder="https://linkedin.com/..."
                />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Instagram</label>
                <input
                  type="url"
                  value={settingsForm.instagram_url || ''}
                  onChange={e => setSettingsForm({...settingsForm, instagram_url: e.target.value})}
                  style={styles.input}
                  placeholder="https://instagram.com/..."
                />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>YouTube</label>
                <input
                  type="url"
                  value={settingsForm.youtube_url || ''}
                  onChange={e => setSettingsForm({...settingsForm, youtube_url: e.target.value})}
                  style={styles.input}
                  placeholder="https://youtube.com/..."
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
              {siteSettings.twitter_url && <p><strong>Twitter:</strong> {siteSettings.twitter_url}</p>}
              {siteSettings.linkedin_url && <p><strong>LinkedIn:</strong> {siteSettings.linkedin_url}</p>}
              {siteSettings.instagram_url && <p><strong>Instagram:</strong> {siteSettings.instagram_url}</p>}
              {siteSettings.youtube_url && <p><strong>YouTube:</strong> {siteSettings.youtube_url}</p>}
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
```

### 4. Add Required Styles

Add these to the styles object at the bottom of AdminDashboard.jsx:

```javascript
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
```

### 5. Summary of Admin Features

After implementing these changes, admins will be able to:

✅ **Accept/Reject Orders** - Already implemented
✅ **Manage Projects** - Already implemented  
✅ **View Contact Messages** - New: See all contact form submissions
✅ **Mark Messages as Read/Replied** - New: Update message status
✅ **Edit Site Settings** - New: Update contact info and social media links
✅ **Track Unread Messages** - New: Badge shows unread count in tab

All features use proper RLS policies ensuring only admins can access them.
