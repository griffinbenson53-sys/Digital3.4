import { useEffect, useRef } from 'react'

export default function ScrollReveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Reset visibility on mount so re-filtered cards animate in
    el.classList.remove('sr-visible')

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            el.classList.add('sr-visible')
          }, delay)
          observer.unobserve(el)
        }
      },
      { threshold: 0.05 }
    )

    // Small delay so the reset has time to apply before observing
    const t = setTimeout(() => observer.observe(el), 30)

    return () => {
      clearTimeout(t)
      observer.disconnect()
    }
  }, [delay])

  return (
    <div ref={ref} className={`sr-card ${className}`}>
      {children}
    </div>
  )
}
