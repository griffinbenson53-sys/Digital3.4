import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { Eye, EyeOff } from 'lucide-react'

export default function ResetPassword() {
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const [validSession, setValidSession] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    // Supabase puts the access token in the URL hash on redirect
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) setValidSession(true)
    })
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (password !== confirm) return setError('Passwords do not match.')
    if (password.length < 6) return setError('Password must be at least 6 characters.')
    setLoading(true)
    const { error: err } = await supabase.auth.updateUser({ password })
    setLoading(false)
    if (err) return setError(err.message)
    setDone(true)
    setTimeout(() => navigate('/dashboard'), 2500)
  }

  return (
    <div style={s.page}>
      <div style={s.card}>
        <Link to="/" style={s.logo}>
          <span style={s.logoTop}>DIGITAL <span style={s.logoAccent}>3.4</span></span>
          <span style={s.logoBottom}>TECHNOLOGIES</span>
        </Link>

        {done ? (
          <div style={s.successBox}>
            <div style={s.successIcon}>✓</div>
            <h2 style={s.successTitle}>Password updated</h2>
            <p style={s.successSub}>Redirecting you to your dashboard...</p>
          </div>
        ) : !validSession ? (
          <div style={s.successBox}>
            <h2 style={s.successTitle}>Invalid or expired link</h2>
            <p style={s.successSub}>Please request a new password reset link.</p>
            <Link to="/login" style={{ ...s.textLink, display: 'inline-block', marginTop: '20px' }}>
              Back to Login
            </Link>
          </div>
        ) : (
          <>
            <h1 style={s.title}>Set new password</h1>
            <p style={s.sub}>Choose a strong password for your account.</p>

            {error && <div style={s.errorBox}>{error}</div>}

            <form onSubmit={handleSubmit} style={s.form}>
              <div style={s.field}>
                <label style={s.label} htmlFor="new-pw">New Password</label>
                <div style={s.pwWrap}>
                  <input id="new-pw" type={showPw ? 'text' : 'password'} required
                    value={password} onChange={e => setPassword(e.target.value)}
                    placeholder="Min. 6 characters" style={{ ...s.input, paddingRight: '48px' }} />
                  <button type="button" style={s.eyeBtn} onClick={() => setShowPw(v => !v)} aria-label="Toggle">
                    {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <div style={s.field}>
                <label style={s.label} htmlFor="confirm-pw">Confirm Password</label>
                <input id="confirm-pw" type={showPw ? 'text' : 'password'} required
                  value={confirm} onChange={e => setConfirm(e.target.value)}
                  placeholder="Repeat password" style={s.input} />
              </div>
              <button type="submit" className="btn-primary"
                style={{ width: '100%', marginTop: '8px', opacity: loading ? 0.6 : 1 }} disabled={loading}>
                {loading ? 'Updating...' : 'Update Password'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

const s = {
  page: {
    minHeight: '100vh',
    background: '#000',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px',
  },
  card: {
    background: '#fff',
    padding: '48px',
    width: '100%',
    maxWidth: '440px',
  },
  logo: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    lineHeight: '1.1',
    marginBottom: '36px',
  },
  logoTop: {
    fontSize: '14px', fontWeight: '800', letterSpacing: '0.12em',
    color: '#000', lineHeight: '1', marginBottom: '5px',
  },
  logoAccent: {
    display: 'inline-block', background: '#000', color: '#fff',
    padding: '2px 4px', lineHeight: '1',
  },
  logoBottom: {
    fontSize: '10px', fontWeight: '300', letterSpacing: '0.2em',
    color: '#808080', lineHeight: '1',
  },
  title: { fontSize: '24px', fontWeight: '900', color: '#000', marginBottom: '6px', letterSpacing: '-0.02em' },
  sub: { fontSize: '14px', color: '#808080', marginBottom: '28px' },
  errorBox: {
    background: '#fff5f5', border: '1px solid #fecaca', color: '#b91c1c',
    fontSize: '13px', padding: '12px 16px', marginBottom: '20px', lineHeight: '1.5',
  },
  form: { display: 'flex', flexDirection: 'column', gap: '18px' },
  field: { display: 'flex', flexDirection: 'column', gap: '7px' },
  label: { fontSize: '11px', fontWeight: '700', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#404040' },
  input: {
    width: '100%', padding: '13px 16px', fontSize: '14px',
    border: '1px solid #e0e0e0', background: '#fff', color: '#000',
    outline: 'none', fontFamily: 'inherit',
  },
  pwWrap: { position: 'relative' },
  eyeBtn: {
    position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)',
    background: 'none', border: 'none', cursor: 'pointer', color: '#a0a0a0',
    display: 'flex', alignItems: 'center', padding: '0',
  },
  successBox: { textAlign: 'center', padding: '16px 0' },
  successIcon: {
    width: '52px', height: '52px', background: '#000', color: '#fff',
    fontSize: '22px', display: 'flex', alignItems: 'center',
    justifyContent: 'center', margin: '0 auto 20px',
  },
  successTitle: { fontSize: '22px', fontWeight: '900', color: '#000', marginBottom: '10px' },
  successSub: { fontSize: '14px', color: '#606060', lineHeight: '1.7' },
  textLink: { fontSize: '13px', color: '#000', fontWeight: '600', textDecoration: 'underline' },
}
