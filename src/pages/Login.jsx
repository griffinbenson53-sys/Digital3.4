import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { Eye, EyeOff } from 'lucide-react'
import Onboarding from '../components/Onboarding'

const Logo = () => (
  <Link to="/" style={s.logo}>
    <span style={s.logoTop}>DIGITAL <span style={s.logoAccent}>3.4</span></span>
    <span style={s.logoBottom}>TECHNOLOGIES</span>
  </Link>
)

// ── Login form ────────────────────────────────────────────────
function LoginForm({ onSwitch, onForgot }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    
    try {
      const { data, error: err } = await supabase.auth.signInWithPassword({ email, password })
      
      if (err) {
        setError(err.message)
        setLoading(false)
        return
      }

      // Check if user is an admin
      const { data: adminData } = await supabase
        .from('admin_users')
        .select('id')
        .eq('user_id', data.user.id)
        .single()

      // If admin, redirect to admin dashboard
      if (adminData) {
        navigate('/admin')
      } else {
        // Otherwise, redirect to client dashboard
        navigate('/dashboard')
      }
    } catch (error) {
      console.error('Login error:', error)
      setError('An error occurred during login')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <h1 style={s.title} className="login-title">Welcome back</h1>
      <p style={s.sub}>Sign in to access your dashboard.</p>

      {error && <div style={s.errorBox}>{error}</div>}

      <form onSubmit={handleSubmit} style={s.form}>
        <div style={s.field}>
          <label style={s.label} htmlFor="login-email">Email</label>
          <input className="login-input" id="login-email" type="email" required value={email}
            onChange={e => setEmail(e.target.value)} placeholder="your@email.com" style={s.input} />
        </div>
        <div style={s.field}>
          <div style={s.labelRow}>
            <label style={s.label} htmlFor="login-pw">Password</label>
            <button type="button" style={s.textBtn} onClick={onForgot}>Forgot password?</button>
          </div>
          <div style={s.pwWrap}>
            <input className="login-input login-input-with-icon" id="login-pw" type={showPw ? 'text' : 'password'} required value={password}
              onChange={e => setPassword(e.target.value)} placeholder="••••••••" style={{ ...s.input, paddingRight: '52px' }} />
            <button type="button" className="login-eye-btn" style={s.eyeBtn} onClick={() => setShowPw(v => !v)} aria-label="Toggle password">
              {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>
        <button type="submit" className="btn-primary"
          style={{ width: '100%', marginTop: '8px', opacity: loading ? 0.6 : 1 }} disabled={loading}>
          {loading ? 'Signing In...' : 'Sign In'}
        </button>
      </form>

      <p style={s.switchText}>
        Don't have an account?{' '}
        <button style={s.textBtn} onClick={onSwitch}>Create one</button>
      </p>
    </>
  )
}

// ── Signup form ───────────────────────────────────────────────
function SignupForm({ onSwitch, onSignedUp }) {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function set(key) {
    return e => setForm(f => ({ ...f, [key]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (form.password !== form.confirm) return setError('Passwords do not match.')
    if (form.password.length < 6) return setError('Password must be at least 6 characters.')
    setLoading(true)
    const { data, error: err } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: { data: { full_name: form.name } },
    })
    setLoading(false)
    if (err) return setError(err.message)

    // data.user may be null if email confirmation is required —
    // build a minimal user object from form data so onboarding still fires
    const user = data?.user ?? {
      id: null,
      email: form.email,
      user_metadata: { full_name: form.name },
    }
    onSignedUp(user)
  }

  return (
    <>
      <h1 style={s.title} className="login-title">Create account</h1>
      <p style={s.sub}>Get access to your client dashboard.</p>

      {error && <div style={s.errorBox}>{error}</div>}

      <form onSubmit={handleSubmit} style={s.form}>
        <div style={s.field}>
          <label style={s.label} htmlFor="signup-name">Full Name</label>
          <input className="login-input" id="signup-name" type="text" required value={form.name}
            onChange={set('name')} placeholder="John Smith" style={s.input} />
        </div>
        <div style={s.field}>
          <label style={s.label} htmlFor="signup-email">Email</label>
          <input className="login-input" id="signup-email" type="email" required value={form.email}
            onChange={set('email')} placeholder="your@email.com" style={s.input} />
        </div>
        <div style={s.field}>
          <label style={s.label} htmlFor="signup-pw">Password</label>
          <div style={s.pwWrap}>
            <input className="login-input login-input-with-icon" id="signup-pw" type={showPw ? 'text' : 'password'} required value={form.password}
              onChange={set('password')} placeholder="Min. 6 characters"
              style={{ ...s.input, paddingRight: '52px' }} />
            <button type="button" className="login-eye-btn" style={s.eyeBtn} onClick={() => setShowPw(v => !v)} aria-label="Toggle password">
              {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>
        <div style={s.field}>
          <label style={s.label} htmlFor="signup-confirm">Confirm Password</label>
          <input className="login-input login-input-with-icon" id="signup-confirm" type={showPw ? 'text' : 'password'} required value={form.confirm}
            onChange={set('confirm')} placeholder="Repeat password" style={{ ...s.input, paddingRight: '52px' }} />
        </div>
        <button type="submit" className="btn-primary"
          style={{ width: '100%', marginTop: '8px', opacity: loading ? 0.6 : 1 }} disabled={loading}>
          {loading ? 'Creating Account...' : 'Create Account'}
        </button>
      </form>

      <p style={s.switchText}>
        Already have an account?{' '}
        <button style={s.textBtn} onClick={onSwitch}>Sign in</button>
      </p>
    </>
  )
}

// ── Forgot password form ──────────────────────────────────────
function ForgotForm({ onBack }) {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const { error: err } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    })
    setLoading(false)
    if (err) return setError(err.message)
    setDone(true)
  }

  if (done) {
    return (
      <div style={s.successBox}>
        <div style={s.successIcon}>✓</div>
        <h2 style={s.successTitle}>Reset link sent</h2>
        <p style={s.successSub}>Check your inbox at <strong>{email}</strong> for a password reset link.</p>
        <button style={{ ...s.textBtn, marginTop: '24px', fontSize: '13px' }} onClick={onBack}>
          Back to Sign In
        </button>
      </div>
    )
  }

  return (
    <>
      <h1 style={s.title}>Reset password</h1>
      <p style={s.sub}>Enter your email and we'll send a reset link.</p>

      {error && <div style={s.errorBox}>{error}</div>}

      <form onSubmit={handleSubmit} style={s.form}>
        <div style={s.field}>
          <label style={s.label} htmlFor="forgot-email">Email</label>
          <input className="login-input" id="forgot-email" type="email" required value={email}
            onChange={e => setEmail(e.target.value)} placeholder="your@email.com" style={s.input} />
        </div>
        <button type="submit" className="btn-primary"
          style={{ width: '100%', marginTop: '8px', opacity: loading ? 0.6 : 1 }} disabled={loading}>
          {loading ? 'Sending...' : 'Send Reset Link'}
        </button>
      </form>

      <p style={s.switchText}>
        <button style={s.textBtn} onClick={onBack}>← Back to Sign In</button>
      </p>
    </>
  )
}

// ── Main page ─────────────────────────────────────────────────
export default function Login() {
  const [view, setView] = useState('login') // 'login' | 'signup' | 'forgot'
  const [newUser, setNewUser] = useState(null)

  // Show onboarding questionnaire after signup
  if (newUser) {
    return <Onboarding user={newUser} onComplete={() => setNewUser(null)} />
  }

  return (
    <>
      <style>{mobileStyles}</style>
      <div style={s.page}>
        <div style={s.card} className="login-card">
          <Logo />

          {/* Tabs */}
          {view !== 'forgot' && (
            <div style={s.tabs}>
              <button className="login-tab" style={{ ...s.tab, ...(view === 'login' ? s.tabActive : {}) }} onClick={() => setView('login')}>
                Sign In
              </button>
              <button className="login-tab" style={{ ...s.tab, ...(view === 'signup' ? s.tabActive : {}) }} onClick={() => setView('signup')}>
                Sign Up
              </button>
            </div>
          )}

          {view === 'login' && <LoginForm onSwitch={() => setView('signup')} onForgot={() => setView('forgot')} />}
          {view === 'signup' && <SignupForm onSwitch={() => setView('login')} onSignedUp={setNewUser} />}
          {view === 'forgot' && <ForgotForm onBack={() => setView('login')} />}

          <p style={{ textAlign: 'center', marginTop: '32px' }}>
            <Link to="/" style={{ color: '#b0b0b0', fontSize: '12px', letterSpacing: '0.04em' }}>← Back to site</Link>
          </p>
        </div>
      </div>
    </>
  )
}

const s = {
  page: {
    minHeight: '100vh',
    background: '#000',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '16px',
  },
  card: {
    background: '#fff',
    padding: '32px 24px',
    width: '100%',
    maxWidth: '460px',
  },
  logo: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    lineHeight: '1.1',
    marginBottom: '32px',
  },
  logoTop: {
    fontSize: '14px',
    fontWeight: '800',
    letterSpacing: '0.12em',
    color: '#000',
    lineHeight: '1',
    marginBottom: '5px',
  },
  logoAccent: {
    display: 'inline-block',
    background: '#000',
    color: '#fff',
    padding: '2px 4px',
    lineHeight: '1',
  },
  logoBottom: {
    fontSize: '10px',
    fontWeight: '300',
    letterSpacing: '0.2em',
    color: '#808080',
    lineHeight: '1',
  },
  tabs: {
    display: 'flex',
    borderBottom: '2px solid #e0e0e0',
    marginBottom: '32px',
  },
  tab: {
    flex: 1,
    padding: '12px',
    background: 'none',
    border: 'none',
    fontSize: '13px',
    fontWeight: '600',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: '#b0b0b0',
    cursor: 'pointer',
    fontFamily: 'inherit',
    borderBottom: '2px solid transparent',
    marginBottom: '-2px',
    transition: 'color 0.15s, border-color 0.15s',
  },
  tabActive: {
    color: '#000',
    borderBottom: '2px solid #000',
  },
  title: {
    fontSize: '24px',
    fontWeight: '900',
    color: '#000',
    letterSpacing: '-0.02em',
    marginBottom: '6px',
  },
  sub: {
    fontSize: '14px',
    color: '#808080',
    marginBottom: '28px',
  },
  errorBox: {
    background: '#fff5f5',
    border: '1px solid #fecaca',
    color: '#b91c1c',
    fontSize: '13px',
    padding: '12px 16px',
    marginBottom: '20px',
    lineHeight: '1.5',
  },
  form: { display: 'flex', flexDirection: 'column', gap: '18px' },
  field: { display: 'flex', flexDirection: 'column', gap: '7px' },
  labelRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontSize: '11px',
    fontWeight: '700',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: '#404040',
  },
  input: {
    width: '100%',
    padding: '13px 16px',
    fontSize: '14px',
    border: '1px solid #e0e0e0',
    background: '#fff',
    color: '#000',
    outline: 'none',
    fontFamily: 'inherit',
    transition: 'border-color 0.15s',
  },
  pwWrap: { 
    position: 'relative',
  },
  eyeBtn: {
    position: 'absolute',
    right: '12px',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: '#a0a0a0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '8px',
    minWidth: '40px',
    minHeight: '40px',
    WebkitTapHighlightColor: 'transparent',
  },
  textBtn: {
    background: 'none',
    border: 'none',
    color: '#000',
    fontSize: '12px',
    fontWeight: '600',
    cursor: 'pointer',
    fontFamily: 'inherit',
    padding: '0',
    textDecoration: 'underline',
    textUnderlineOffset: '3px',
  },
  switchText: {
    textAlign: 'center',
    marginTop: '24px',
    fontSize: '13px',
    color: '#808080',
  },
  successBox: {
    textAlign: 'center',
    padding: '16px 0',
  },
  successIcon: {
    width: '52px',
    height: '52px',
    background: '#000',
    color: '#fff',
    fontSize: '22px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 20px',
  },
  successTitle: {
    fontSize: '22px',
    fontWeight: '900',
    color: '#000',
    marginBottom: '10px',
  },
  successSub: {
    fontSize: '14px',
    color: '#606060',
    lineHeight: '1.7',
  },
}

// Media query styles for mobile
const mobileStyles = `
  @media (max-width: 480px) {
    .login-card {
      padding: 24px 20px !important;
    }
    
    .login-title {
      font-size: 22px !important;
    }
    
    .login-input {
      padding: 12px 14px !important;
      font-size: 16px !important;
    }
    
    .login-input-with-icon {
      padding-right: 50px !important;
    }
    
    .login-eye-btn {
      right: 8px !important;
      min-width: 44px !important;
      min-height: 44px !important;
    }
    
    .login-tab {
      font-size: 12px !important;
      padding: 10px 8px !important;
    }
  }
`
