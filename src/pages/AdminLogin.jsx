import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { Shield, Mail, Lock, AlertCircle } from 'lucide-react'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function handleLogin(e) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // Sign in with Supabase
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (signInError) {
        console.error('Sign in error:', signInError)
        throw signInError
      }

      console.log('User signed in:', data.user.email)

      // Check if user is admin
      const { data: adminData, error: adminError } = await supabase
        .from('admin_users')
        .select('id')
        .eq('user_id', data.user.id)
        .single()

      console.log('Admin check result:', { adminData, adminError })

      if (adminError || !adminData) {
        // Sign out non-admin user
        await supabase.auth.signOut()
        
        if (adminError?.code === 'PGRST116') {
          setError('Admin table not found. Please run quick_admin_setup.sql in Supabase.')
        } else if (adminError?.code === '42P01') {
          setError('Admin users table does not exist. Run quick_admin_setup.sql first.')
        } else {
          setError(`Not an admin user. Contact administrator to grant access. (Error: ${adminError?.message || 'No admin record found'})`)
        }
        setLoading(false)
        return
      }

      // Admin verified, redirect to admin dashboard
      console.log('Admin verified, redirecting...')
      navigate('/admin')
    } catch (err) {
      console.error('Login error:', err)
      setError(err.message || 'Invalid admin credentials')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.iconWrapper}>
            <Shield size={32} strokeWidth={1.5} style={{ color: '#fff' }} />
          </div>
          <div style={styles.logoWrapper}>
            <span style={styles.logoTop}>
              DIGITAL <span style={styles.logoAccent}>3.4</span>
            </span>
            <span style={styles.logoBottom}>ADMIN ACCESS</span>
          </div>
        </div>

        {/* Form Card */}
        <div style={styles.card}>
          <h1 style={styles.title}>Admin Login</h1>
          <p style={styles.subtitle}>
            Restricted access for authorized personnel only
          </p>

          {error && (
            <div style={styles.errorBox}>
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} style={styles.form}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>
                <Mail size={14} style={{ marginRight: '8px' }} />
                Admin Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@digital34.com"
                required
                style={styles.input}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>
                <Lock size={14} style={{ marginRight: '8px' }} />
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                required
                style={styles.input}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary"
              style={{ width: '100%', marginTop: '8px' }}
            >
              {loading ? 'Authenticating...' : 'Access Admin Panel'}
            </button>
          </form>

          <div style={styles.divider}>
            <span style={styles.dividerLine} />
            <span style={styles.dividerText}>or</span>
            <span style={styles.dividerLine} />
          </div>

          <Link to="/login" style={styles.clientLink}>
            <span>Client Login →</span>
          </Link>
        </div>

        {/* Footer */}
        <div style={styles.footer}>
          <Link to="/" style={styles.backLink}>
            ← Back to Home
          </Link>
          <p style={styles.footerText}>
            Need admin access? Contact system administrator
          </p>
        </div>
      </div>
    </div>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #000 0%, #1a1a1a 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
  },
  container: {
    width: '100%',
    maxWidth: '440px',
  },
  header: {
    textAlign: 'center',
    marginBottom: '32px',
  },
  iconWrapper: {
    width: '64px',
    height: '64px',
    background: 'rgba(255, 255, 255, 0.1)',
    border: '2px solid rgba(255, 255, 255, 0.2)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 24px',
    backdropFilter: 'blur(10px)',
  },
  logoWrapper: {
    display: 'flex',
    flexDirection: 'column',
    lineHeight: '1.1',
    color: '#fff',
  },
  logoTop: {
    fontSize: '18px',
    fontWeight: '800',
    letterSpacing: '0.12em',
    lineHeight: '1',
    marginBottom: '6px',
  },
  logoAccent: {
    display: 'inline-block',
    background: '#fff',
    color: '#000',
    padding: '2px 6px',
    lineHeight: '1',
    fontWeight: '800',
  },
  logoBottom: {
    fontSize: '11px',
    fontWeight: '300',
    letterSpacing: '0.2em',
    color: 'rgba(255, 255, 255, 0.6)',
    lineHeight: '1',
  },
  card: {
    background: '#fff',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    padding: '48px 40px',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
  },
  title: {
    fontSize: '28px',
    fontWeight: '900',
    color: '#000',
    marginBottom: '8px',
    letterSpacing: '-0.01em',
  },
  subtitle: {
    fontSize: '13px',
    color: '#808080',
    marginBottom: '32px',
    letterSpacing: '0.02em',
  },
  errorBox: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    background: '#fff5f5',
    border: '1px solid #feb2b2',
    color: '#c53030',
    padding: '14px 16px',
    marginBottom: '24px',
    fontSize: '13px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    display: 'flex',
    alignItems: 'center',
    fontSize: '12px',
    fontWeight: '700',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: '#000',
  },
  input: {
    padding: '14px 16px',
    fontSize: '14px',
    border: '1px solid #e0e0e0',
    background: '#fff',
    fontFamily: 'inherit',
    transition: 'border-color 0.15s',
  },
  divider: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    margin: '32px 0 24px',
  },
  dividerLine: {
    flex: 1,
    height: '1px',
    background: '#e0e0e0',
  },
  dividerText: {
    fontSize: '12px',
    color: '#808080',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
  },
  clientLink: {
    display: 'block',
    textAlign: 'center',
    padding: '14px',
    background: '#f9f9f9',
    border: '1px solid #e0e0e0',
    fontSize: '13px',
    fontWeight: '600',
    color: '#000',
    transition: 'all 0.15s',
    textDecoration: 'none',
  },
  footer: {
    marginTop: '32px',
    textAlign: 'center',
  },
  backLink: {
    display: 'inline-block',
    fontSize: '13px',
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: '12px',
    textDecoration: 'none',
    transition: 'color 0.15s',
  },
  footerText: {
    fontSize: '12px',
    color: 'rgba(255, 255, 255, 0.4)',
  },
}
