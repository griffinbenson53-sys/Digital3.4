import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { ChevronRight, ChevronLeft, Check } from 'lucide-react'

const STEPS = [
    {
        id: 'business',
        title: 'Tell us about your business.',
        sub: 'This helps us understand where you are right now.',
        fields: [
            { key: 'business_name', label: 'Business Name', type: 'text', placeholder: 'e.g. Acme Corp', required: true },
            {
                key: 'industry', label: 'Industry / Sector', type: 'select', required: true,
                options: ['E-commerce', 'Real Estate', 'Consulting / Professional Services', 'Education & Training',
                    'Healthcare', 'Finance & Accounting', 'Hospitality & Events', 'Technology / SaaS',
                    'Construction & Trades', 'Non-profit', 'Other'],
            },
            {
                key: 'team_size', label: 'Team Size', type: 'select', required: true,
                options: ['Just me', '2-5 people', '6-15 people', '16-50 people', '50+ people'],
            },
            {
                key: 'business_stage', label: 'Business Stage', type: 'select', required: true,
                options: ['Idea / Pre-launch', 'Early stage (0-1 year)', 'Growing (1-3 years)', 'Established (3+ years)', 'Scaling / Expanding'],
            },
        ],
    },
    {
        id: 'challenges',
        title: "What's your biggest challenge right now?",
        sub: 'Select all that apply.',
        fields: [
            {
                key: 'challenges', label: '', type: 'multiselect', required: true,
                options: [
                    'I need a professional website or web app',
                    "I'm losing leads because I don't follow up fast enough",
                    'My team drowns in repetitive manual tasks',
                    'I have no system to manage clients or sales pipeline',
                    'I want to sell courses or training online',
                    'Document management is chaotic',
                    'I want AI to handle customer enquiries 24/7',
                    'I need better data and reporting to make decisions',
                    'I want to automate my marketing emails',
                    'I want to build an AI agent for a specific business process',
                ],
            },
        ],
    },
    {
        id: 'services',
        title: 'Which services interest you?',
        sub: "Pick everything you'd like to explore.",
        fields: [
            {
                key: 'services_interest', label: '', type: 'multiselect', required: true,
                options: [
                    'Performance Website or Web App',
                    'Email Automation Engine',
                    'AI Customer Service Bot',
                    'Custom CRM',
                    'Custom LMS (Learning Platform)',
                    'Custom DMS (Document Management)',
                    'Workflow & Process Automation',
                    'Custom AI Agent',
                    'Intelligent Reporting & Dashboards',
                ],
            },
        ],
    },
    {
        id: 'budget',
        title: "What's your investment range?",
        sub: 'This helps us recommend the right package.',
        fields: [
            {
                key: 'budget_range', label: 'Estimated Budget', type: 'select', required: true,
                options: ['Under $1,000', '$1,000 - $3,000', '$3,000 - $7,500', '$7,500 - $15,000', '$15,000+', 'Not sure yet'],
            },
            {
                key: 'timeline', label: 'Desired Start Timeline', type: 'select', required: true,
                options: ['ASAP', 'Within 1 month', '1-3 months', '3-6 months', 'Just exploring'],
            },
        ],
    },
    {
        id: 'referral',
        title: 'One last thing — how did you find us?',
        sub: "We'd love to know.",
        fields: [
            {
                key: 'referral_source', label: 'Where did you hear about us?', type: 'select', required: true,
                options: ['Google Search', 'Social Media (Instagram / Facebook)', 'LinkedIn', 'Twitter / X',
                    'Referred by a friend or colleague', 'Existing client referral', 'YouTube', 'Online Ad',
                    'Blog or article', 'Other'],
            },
            {
                key: 'referral_detail', label: 'Anything else? (optional)', type: 'textarea',
                placeholder: 'e.g. "John Smith recommended you" or "Saw your post on LinkedIn"', required: false,
            },
        ],
    },
]

export default function Onboarding({ user, onComplete }) {
    const [step, setStep] = useState(0)
    const [answers, setAnswers] = useState({})
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState('')
    const [done, setDone] = useState(false)
    const navigate = useNavigate()

    const current = STEPS[step]
    const isLast = step === STEPS.length - 1
    const progress = (step / STEPS.length) * 100

    function setValue(key, value) {
        setAnswers(prev => ({ ...prev, [key]: value }))
    }

    function toggleMulti(key, option) {
        const prev = answers[key] || []
        const next = prev.includes(option) ? prev.filter(v => v !== option) : [...prev, option]
        setValue(key, next)
    }

    function stepIsValid() {
        return current.fields.every(f => {
            if (!f.required) return true
            const val = answers[f.key]
            if (f.type === 'multiselect') return Array.isArray(val) && val.length > 0
            return val && val.toString().trim() !== ''
        })
    }

    function next() {
        if (!stepIsValid()) { setError('Please complete all required fields before continuing.'); return }
        setError('')
        setStep(s => s + 1)
    }

    function back() {
        setError('')
        setStep(s => s - 1)
    }

    async function submit() {
        if (!stepIsValid()) { setError('Please complete all required fields.'); return }
        setError('')
        setSaving(true)

        if (user?.id) {
            const payload = {
                user_id: user.id,
                email: user.email,
                full_name: user.user_metadata?.full_name || '',
                ...answers,
                challenges: answers.challenges || [],
                services_interest: answers.services_interest || [],
            }
            const { error: dbErr } = await supabase.from('client_onboarding').insert([payload])
            if (dbErr) console.error('Onboarding save error:', dbErr.message)
        }

        setSaving(false)
        setDone(true)
    }

    // ── Done screen ───────────────────────────────────────────
    if (done) {
        return (
            <div style={s.overlay}>
                <div style={s.modal}>
                    <div style={s.doneWrap}>
                        <div style={s.doneIcon}>✓</div>
                        <h2 style={s.doneTitle}>You're all set!</h2>
                        <p style={s.doneSub}>
                            Thanks for sharing. We'll review your responses and get back to you soon.
                        </p>
                        <button
                            className="btn-primary"
                            style={{ marginTop: '32px' }}
                            onClick={() => { onComplete(); navigate('/dashboard') }}
                        >
                            Go to Dashboard
                        </button>
                        <p style={{ marginTop: '16px', fontSize: '12px', color: '#b0b0b0' }}>
                            Or check your email to confirm your account first.
                        </p>
                    </div>
                </div>
            </div>
        )
    }

    // ── Questionnaire ─────────────────────────────────────────
    return (
        <div style={s.overlay}>
            <div style={s.modal}>
                {/* Progress bar */}
                <div style={s.progressTrack}>
                    <div style={{ ...s.progressFill, width: `${progress}%` }} />
                </div>

                {/* Step counter */}
                <div style={s.stepCount}>
                    <span style={s.stepNum}>{step + 1}</span>
                    <span style={s.stepTotal}> / {STEPS.length}</span>
                </div>

                {/* Content */}
                <div style={s.content} key={step}>
                    <h2 style={s.title}>{current.title}</h2>
                    <p style={s.sub}>{current.sub}</p>

                    {error && <div style={s.errorBox}>{error}</div>}

                    <div style={s.fields}>
                        {current.fields.map(field => (
                            <div key={field.key} style={s.field}>
                                {field.label && <label style={s.label}>{field.label}</label>}

                                {field.type === 'text' && (
                                    <input
                                        type="text"
                                        value={answers[field.key] || ''}
                                        onChange={e => setValue(field.key, e.target.value)}
                                        placeholder={field.placeholder}
                                        style={s.input}
                                    />
                                )}

                                {field.type === 'textarea' && (
                                    <textarea
                                        value={answers[field.key] || ''}
                                        onChange={e => setValue(field.key, e.target.value)}
                                        placeholder={field.placeholder}
                                        rows={3}
                                        style={{ ...s.input, resize: 'vertical' }}
                                    />
                                )}

                                {field.type === 'select' && (
                                    <select
                                        value={answers[field.key] || ''}
                                        onChange={e => setValue(field.key, e.target.value)}
                                        style={s.input}
                                    >
                                        <option value="">Select an option...</option>
                                        {field.options.map(o => (
                                            <option key={o} value={o}>{o}</option>
                                        ))}
                                    </select>
                                )}

                                {field.type === 'multiselect' && (
                                    <div style={s.chips}>
                                        {field.options.map(o => {
                                            const selected = (answers[field.key] || []).includes(o)
                                            return (
                                                <button
                                                    key={o}
                                                    type="button"
                                                    style={{ ...s.chip, ...(selected ? s.chipSelected : {}) }}
                                                    onClick={() => toggleMulti(field.key, o)}
                                                >
                                                    {selected && <Check size={12} strokeWidth={3} style={{ flexShrink: 0 }} />}
                                                    {o}
                                                </button>
                                            )
                                        })}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Navigation */}
                <div style={s.nav}>
                    {step > 0 ? (
                        <button style={s.backBtn} onClick={back}>
                            <ChevronLeft size={16} /> Back
                        </button>
                    ) : (
                        <div />
                    )}

                    {isLast ? (
                        <button
                            className="btn-primary"
                            style={{ opacity: saving ? 0.6 : 1, display: 'flex', alignItems: 'center', gap: '8px' }}
                            onClick={submit}
                            disabled={saving}
                        >
                            {saving ? 'Saving...' : 'Finish'}
                            {!saving && <ChevronRight size={16} />}
                        </button>
                    ) : (
                        <button
                            className="btn-primary"
                            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                            onClick={next}
                        >
                            Continue <ChevronRight size={16} />
                        </button>
                    )}
                </div>

                {/* Skip */}
                <div style={s.skipWrap}>
                    <button style={s.skipBtn} onClick={() => { onComplete(); navigate('/dashboard') }}>
                        Skip for now
                    </button>
                </div>
            </div>
        </div>
    )
}

const s = {
    overlay: {
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.92)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '24px',
    },
    modal: {
        background: '#fff',
        width: '100%',
        maxWidth: '600px',
        maxHeight: '90vh',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
    },
    progressTrack: {
        height: '4px',
        background: '#e0e0e0',
        flexShrink: 0,
    },
    progressFill: {
        height: '100%',
        background: '#000',
        transition: 'width 0.4s ease',
    },
    stepCount: {
        padding: '24px 40px 0',
        display: 'flex',
        alignItems: 'baseline',
    },
    stepNum: {
        fontSize: '32px',
        fontWeight: '900',
        color: '#000',
        lineHeight: '1',
    },
    stepTotal: {
        fontSize: '16px',
        color: '#c0c0c0',
        fontWeight: '400',
    },
    content: {
        padding: '16px 40px 0',
    },
    title: {
        fontSize: 'clamp(20px, 3vw, 26px)',
        fontWeight: '900',
        color: '#000',
        letterSpacing: '-0.02em',
        lineHeight: '1.2',
        marginBottom: '6px',
    },
    sub: {
        fontSize: '14px',
        color: '#808080',
        marginBottom: '24px',
        lineHeight: '1.6',
    },
    errorBox: {
        background: '#fff5f5',
        border: '1px solid #fecaca',
        color: '#b91c1c',
        fontSize: '13px',
        padding: '10px 14px',
        marginBottom: '16px',
    },
    fields: { display: 'flex', flexDirection: 'column', gap: '20px' },
    field: { display: 'flex', flexDirection: 'column', gap: '8px' },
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
        appearance: 'none',
        WebkitAppearance: 'none',
    },
    chips: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '8px',
    },
    chip: {
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        padding: '9px 16px',
        fontSize: '13px',
        fontWeight: '500',
        border: '1px solid #e0e0e0',
        background: '#fff',
        color: '#404040',
        cursor: 'pointer',
        fontFamily: 'inherit',
        transition: 'all 0.15s',
        lineHeight: '1.3',
        textAlign: 'left',
    },
    chipSelected: {
        background: '#000',
        border: '1px solid #000',
        color: '#fff',
    },
    nav: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '28px 40px 16px',
    },
    backBtn: {
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        background: 'none',
        border: 'none',
        fontSize: '13px',
        fontWeight: '600',
        color: '#808080',
        cursor: 'pointer',
        fontFamily: 'inherit',
    },
    skipWrap: {
        textAlign: 'center',
        padding: '0 40px 24px',
    },
    skipBtn: {
        background: 'none',
        border: 'none',
        fontSize: '12px',
        color: '#c0c0c0',
        cursor: 'pointer',
        fontFamily: 'inherit',
        textDecoration: 'underline',
        textUnderlineOffset: '3px',
    },
    doneWrap: {
        padding: '56px 40px',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
    },
    doneIcon: {
        width: '56px',
        height: '56px',
        background: '#000',
        color: '#fff',
        fontSize: '24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '24px',
    },
    doneTitle: {
        fontSize: '28px',
        fontWeight: '900',
        color: '#000',
        marginBottom: '12px',
        letterSpacing: '-0.02em',
    },
    doneSub: {
        fontSize: '15px',
        color: '#606060',
        lineHeight: '1.7',
        maxWidth: '380px',
    },
}
