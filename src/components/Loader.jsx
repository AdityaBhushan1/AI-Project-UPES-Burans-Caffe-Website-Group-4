import { useEffect, useRef, useState } from 'react'
import { SITE } from '../data/site'
import { clamp, prefersReduced } from '../lib/utils'
import '../styles/loader.css'

const WORDS = ['Grinding', 'Packing the filter', 'Drawing decoction', 'Boiling milk', 'Pulling']
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const FINAL = 'KAAPI KADAI'

/** Runs a good four seconds — long enough to actually watch. */
const DURATION = 4200
const HOLD = 620

export default function Loader({ onDone }) {
  const [pct, setPct] = useState(0)
  const [word, setWord] = useState(WORDS[0])
  const [mark, setMark] = useState(FINAL)
  const [gone, setGone] = useState(false)
  const finished = useRef(false)

  useEffect(() => {
    const reduce = prefersReduced()
    document.documentElement.classList.add('locked')
    const dur = reduce ? 400 : DURATION
    const t0 = performance.now()
    let raf = 0

    const finish = () => {
      if (finished.current) return
      finished.current = true
      setPct(100)
      setMark(FINAL)
      setTimeout(() => {
        setGone(true)
        document.documentElement.classList.remove('locked')
        onDone?.()
      }, reduce ? 40 : HOLD)
    }

    const tick = (now) => {
      const t = clamp((now - t0) / dur, 0, 1)
      // three-stage ease: quick to 40, a long patient middle, then a snap
      const e =
        t < 0.4
          ? (t / 0.4) * 0.42
          : t < 0.82
            ? 0.42 + ((t - 0.4) / 0.42) * 0.4
            : 0.82 + ((t - 0.82) / 0.18) * 0.18
      const v = e * 100
      setPct(v)
      setWord(WORDS[clamp(Math.floor(v / 21), 0, WORDS.length - 1)])

      if (!reduce) {
        const reveal = Math.floor((v / 100) * (FINAL.length + 3))
        let out = ''
        for (let i = 0; i < FINAL.length; i++) {
          out +=
            FINAL[i] === ' '
              ? ' '
              : i < reveal
                ? FINAL[i]
                : CHARS[(Math.random() * 26) | 0]
        }
        setMark(out)
      }

      if (t < 1) raf = requestAnimationFrame(tick)
      else finish()
    }

    raf = requestAnimationFrame(tick)
    const ceiling = setTimeout(finish, dur + 2200)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(ceiling)
      document.documentElement.classList.remove('locked')
    }
  }, [onDone])

  const digits = String(Math.round(pct)).padStart(3, '0').split('')

  return (
    <div className={`load${gone ? ' gone' : ''}`} role="status" aria-live="polite">
      <div className="load-mid">
        {/* the davara-tumbler filling as it loads */}
        <div className="load-art" aria-hidden="true">
          <svg viewBox="0 0 160 200" fill="none">
            <g opacity="0.45" stroke="var(--marigold)" strokeWidth="3.4" fill="none" strokeLinecap="round">
              <path d="M62 74 c-8 -16 8 -24 0 -40" className="lsteam" />
              <path d="M80 66 c-8 -18 8 -26 0 -44" className="lsteam lsteam-2" />
              <path d="M98 74 c-8 -16 8 -24 0 -40" className="lsteam lsteam-3" />
            </g>
            {/* tumbler */}
            <path d="M58 90 L64 166 H96 L102 90 Z" fill="#c9cdd2" />
            <path d="M58 90 L64 166 H78 L74 90 Z" fill="#ffffff" opacity="0.3" />
            <clipPath id="ltub">
              <path d="M58 90 L64 166 H96 L102 90 Z" />
            </clipPath>
            <g clipPath="url(#ltub)">
              <rect
                x="56"
                width="50"
                height="90"
                fill="#6b4423"
                y={166 - (pct / 100) * 76}
              />
              <rect
                x="56"
                width="50"
                height="2.5"
                fill="#e0b77c"
                y={166 - (pct / 100) * 76}
              />
            </g>
            <ellipse cx="80" cy="90" rx="22" ry="6" fill="#8d949c" />
            {/* davara */}
            <path d="M40 178 L48 166 H112 L120 178 Z" fill="#8d949c" />
            <ellipse cx="80" cy="178" rx="40" ry="9" fill="#c9cdd2" />
          </svg>
        </div>

        <h1 className="load-mark">{mark}</h1>
        <p className="load-tamil">{SITE.tamil}</p>

        <div className="load-pct">
          <span className="od">
            {digits.map((d, i) => (
              <span
                className="od-col"
                key={i}
                style={{ transform: `translateY(${-Number(d)}em)` }}
              >
                {'0123456789'.split('').map((n) => (
                  <i key={n}>{n}</i>
                ))}
              </span>
            ))}
          </span>
          <sup>%</sup>
        </div>
      </div>

      <div className="load-bar">
        <i style={{ width: `${pct}%` }} />
      </div>

      <div className="load-bot">
        <span>
          {SITE.street} · Est. {SITE.since}
        </span>
        <span className="load-word">{word}</span>
      </div>
    </div>
  )
}
