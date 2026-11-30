import { useEffect, useRef, useState } from 'react'
import { STEPS } from '../data/site'
import { clamp, prefersReduced } from '../lib/utils'

export default function Method() {
  const sec = useRef(null)
  const [step, setStep] = useState(0)
  const lock = useRef(0)

  useEffect(() => {
    if (prefersReduced()) return
    const el = sec.current
    if (!el) return
    el.style.height = `${100 + (STEPS.length - 1) * 58}svh`
    let raf = 0
    const frame = () => {
      if (performance.now() > lock.current) {
        const span = el.offsetHeight - window.innerHeight
        const p = clamp(-el.getBoundingClientRect().top / (span || 1), 0, 1)
        setStep(Math.round(p * (STEPS.length - 1)))
      }
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    const onResize = () => {
      el.style.height = `${100 + (STEPS.length - 1) * 58}svh`
    }
    addEventListener('resize', onResize, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('resize', onResize)
    }
  }, [])

  const jump = (i) => {
    setStep(i)
    lock.current = performance.now() + 900
    const el = sec.current
    if (!el || prefersReduced()) return
    const span = el.offsetHeight - window.innerHeight
    const y = el.offsetTop + (i / Math.max(1, STEPS.length - 1)) * span * 0.98
    window.__scrollToY ? window.__scrollToY(y) : window.scrollTo({ top: y })
  }

  return (
    <section className="method" id="method" ref={sec} data-tint="36,26,20">
      <div className="method-pin">
        <div className="wrap">
          <div className="chap">
            <b>02</b>
            <i />
            <span>How the decoction happens</span>
          </div>

          <div className="method-grid">
            <div className="step-rail">
              {STEPS.map((s, i) => (
                <button
                  key={s.ix}
                  type="button"
                  className={`step-btn${i === step ? ' on' : ''}`}
                  onClick={() => jump(i)}
                >
                  <em className="mono">{String(i + 1).padStart(2, '0')}</em>
                  {s.title.split(',')[0]}
                </button>
              ))}
            </div>

            <div className="step-pane">
              {STEPS.map((s, i) => (
                <article key={s.ix} className={`step-card${i === step ? ' on' : ''}`}>
                  <span className="ix mono">
                    {s.ix} — {s.time}
                  </span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  <dl className="step-spec">
                    {s.spec.map(([k, v]) => (
                      <div key={k}>
                        <dt>{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              ))}
            </div>
          </div>

          <div className="step-dots">
            {STEPS.map((s, i) => (
              <button
                key={s.ix}
                type="button"
                className={`step-dot${i === step ? ' on' : ''}`}
                onClick={() => jump(i)}
                aria-label={`Step ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
