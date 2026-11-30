import { useEffect, useRef, useState } from 'react'
import { SITE } from '../data/site'
import { scrollToId } from '../hooks/useSmoothScroll'
import { clamp, lerp, prefersReduced, splitChars } from '../lib/utils'
import '../styles/hero.css'

const ROTATE = [
  'for whoever climbs up.',
  'at no extra charge.',
  'until the fog comes in.',
  'and the kettle stays on.',
]

/* four ridge layers, far to near — each parallaxes at its own rate */
const RIDGES = [
  {
    d: 'M0 300 L120 208 L210 268 L330 156 L430 244 L560 150 L680 238 L800 186 L900 250 L1000 208 L1200 268 L1200 400 L0 400 Z',
    fill: '#5a2a20',
    depth: 0.14,
    o: 0.55,
  },
  {
    d: 'M0 330 L150 250 L260 310 L400 214 L520 292 L660 206 L780 286 L920 232 L1060 300 L1200 252 L1200 400 L0 400 Z',
    fill: '#44201a',
    depth: 0.26,
    o: 0.8,
  },
  {
    d: 'M0 356 L140 296 L280 348 L420 268 L560 336 L700 262 L840 330 L980 288 L1120 344 L1200 308 L1200 400 L0 400 Z',
    fill: '#301511',
    depth: 0.42,
    o: 1,
  },
  {
    d: 'M0 386 L180 340 L340 382 L500 322 L660 378 L820 328 L980 380 L1140 340 L1200 366 L1200 400 L0 400 Z',
    fill: '#1e0e0b',
    depth: 0.62,
    o: 1,
  },
]

export default function Hero() {
  const heroRef = useRef(null)
  const canvasRef = useRef(null)
  const ridgeRefs = useRef([])
  const pointer = useRef({ x: 0.5, y: 0.5, cx: 0.5, cy: 0.5 })
  const [rot, setRot] = useState(0)

  /* --- petals + mist --- */
  useEffect(() => {
    const cv = canvasRef.current
    if (!cv || prefersReduced()) return
    const ctx = cv.getContext('2d')
    if (!ctx) return

    let w = 0
    let h = 0
    let raf = 0
    const petals = []
    const mist = []

    const size = () => {
      const r = cv.getBoundingClientRect()
      const dpr = Math.min(devicePixelRatio || 1, 2)
      w = Math.max(1, Math.round(r.width))
      h = Math.max(1, Math.round(r.height))
      cv.width = w * dpr
      cv.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const seed = () => {
      petals.length = 0
      mist.length = 0
      const n = Math.round(clamp(w / 42, 14, 34))
      for (let i = 0; i < n; i++) {
        petals.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 4 + Math.random() * 7,
          vy: 0.22 + Math.random() * 0.55,
          vx: -0.28 + Math.random() * 0.56,
          a: Math.random() * Math.PI * 2,
          va: -0.02 + Math.random() * 0.04,
          o: 0.3 + Math.random() * 0.5,
          hue: Math.random() > 0.55 ? '#8C0902' : '#B14A36',
        })
      }
      for (let i = 0; i < 7; i++) {
        mist.push({
          y: h * (0.35 + Math.random() * 0.6),
          x: Math.random() * w,
          w: w * (0.5 + Math.random() * 0.7),
          h: 40 + Math.random() * 110,
          v: 0.1 + Math.random() * 0.3,
          o: 0.03 + Math.random() * 0.06,
        })
      }
    }
    size()
    seed()
    const onResize = () => {
      size()
      seed()
    }
    addEventListener('resize', onResize, { passive: true })

    const draw = () => {
      ctx.clearRect(0, 0, w, h)

      // mist bands drifting sideways
      for (const m of mist) {
        m.x += m.v
        if (m.x - m.w > w) m.x = -m.w
        const g = ctx.createLinearGradient(m.x, 0, m.x + m.w, 0)
        g.addColorStop(0, 'rgba(243,231,210,0)')
        g.addColorStop(0.5, `rgba(243,231,210,${m.o})`)
        g.addColorStop(1, 'rgba(243,231,210,0)')
        ctx.fillStyle = g
        ctx.fillRect(m.x - m.w, m.y - m.h / 2, m.w * 2, m.h)
      }

      // buransh petals
      for (const p of petals) {
        p.y += p.vy
        p.x += p.vx + Math.sin(p.a) * 0.35
        p.a += p.va
        if (p.y - p.r > h) {
          p.y = -p.r * 2
          p.x = Math.random() * w
        }
        if (p.x < -20) p.x = w + 20
        if (p.x > w + 20) p.x = -20
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.a)
        ctx.globalAlpha = p.o
        ctx.fillStyle = p.hue
        ctx.beginPath()
        ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('resize', onResize)
    }
  }, [])

  /* --- ridge parallax, pointer + scroll --- */
  useEffect(() => {
    if (prefersReduced()) return
    let raf = 0
    const frame = () => {
      const p = pointer.current
      p.cx = lerp(p.cx, p.x, 0.06)
      p.cy = lerp(p.cy, p.y, 0.06)
      const sy = window.scrollY
      ridgeRefs.current.forEach((el, i) => {
        if (!el) return
        const d = RIDGES[i].depth
        const dx = (p.cx - 0.5) * 60 * d
        const dy = (p.cy - 0.5) * 22 * d + sy * d * 0.28
        el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`
      })
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [])

  /* --- word rotator --- */
  useEffect(() => {
    if (prefersReduced()) return
    const id = setInterval(() => setRot((i) => (i + 1) % ROTATE.length), 3600)
    return () => clearInterval(id)
  }, [])

  const onMove = (e) => {
    const el = heroRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    pointer.current.x = (e.clientX - r.left) / r.width
    pointer.current.y = (e.clientY - r.top) / r.height
    el.style.setProperty('--mx', `${(pointer.current.x * 100).toFixed(1)}%`)
    el.style.setProperty('--my', `${(pointer.current.y * 100).toFixed(1)}%`)
  }

  return (
    <header className="hero" id="top" ref={heroRef} onPointerMove={onMove}>
      {/* sky → ridge stack */}
      <div className="hero-sky" />
      <div className="hero-sun" />

      <div className="hero-ridges" aria-hidden="true">
        {RIDGES.map((r, i) => (
          <svg
            key={i}
            className="ridge-layer"
            viewBox="0 0 1200 400"
            preserveAspectRatio="none"
            style={{ opacity: r.o, zIndex: i }}
          >
            <path
              ref={(el) => (ridgeRefs.current[i] = el)}
              d={r.d}
              fill={r.fill}
            />
          </svg>
        ))}
      </div>

      <canvas className="hero-petals" ref={canvasRef} aria-hidden="true" />
      <div className="hero-glow" />

      {/* the watermark */}
      <span className="hero-deva deva" aria-hidden="true">
        {SITE.deva}
      </span>

      <div className="wrap hero-body">
        <div className="hero-eyebrow">
          <span className="eyebrow">Mussoorie</span>
          <i />
          <span className="eyebrow">
            <b>{SITE.altitude}</b>
          </span>
          <i />
          <span className="eyebrow">
            Since <b>{SITE.since}</b>
          </span>
        </div>

        <h1 className="shown">
          <span className="ln"><span>Two thousand metres</span></span>
          <span className="ln"><span>up, the flowers</span></span>
          <span className="ln"><span>are <em>red</em>.</span></span>
        </h1>

        <div className="hero-lower">
          <p className="hero-sub">
            Burans Cafe sits on Camel’s Back Road in Landour, where the rhododendron
            turns the ridge crimson every March. We press the petals, boil the chai
            nine minutes, and keep four tables facing the Doon{' '}
            <span className="rot" aria-label={ROTATE[0]}>
              {ROTATE.map((wd, i) => (
                <span key={wd} className={i === rot ? 'on' : undefined}>
                  {wd}
                </span>
              ))}
            </span>
          </p>

          <div className="hero-cta">
            <button className="btn solid" data-cursor="board" onClick={() => scrollToId('#menu')}>
              <i />
              <span>
                {splitChars('See the board').map((s, i) => (
                  <span className="ch" key={i} style={{ transitionDelay: `${s.d}ms` }}>
                    {s.c}
                  </span>
                ))}
              </span>
            </button>
            <button className="btn" data-cursor="map" onClick={() => scrollToId('#visit')}>
              <span>
                {splitChars('Find the door').map((s, i) => (
                  <span className="ch" key={i} style={{ transitionDelay: `${s.d}ms` }}>
                    {s.c}
                  </span>
                ))}
              </span>
            </button>
          </div>
        </div>

        <div className="hero-foot">
          <div className="hero-facts">
            <span>
              Altitude <b>{SITE.altitude}</b>
            </span>
            <span>
              Bloom <b>Mar — Apr</b>
            </span>
            <span>
              Chai <b>9 min</b>
            </span>
            <span>
              Fog <b>16:30</b>
            </span>
          </div>
          <div className="scroll-hint">
            <span className="scroll-pipe" />
            Scroll
          </div>
        </div>
      </div>

      {/* angled ribbon across the base of the hero */}
      <div className="hero-ribbon" aria-hidden="true">
        <div className="ribbon-track">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k}>
              {Array.from({ length: 6 }).map((__, i) => (
                <span key={i}>
                  Burans Cafe <i>✻</i> बुरांस <i>✻</i> Landour <i>✻</i>{' '}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </header>
  )
}
