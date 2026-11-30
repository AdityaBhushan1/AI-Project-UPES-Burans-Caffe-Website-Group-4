import { useCallback, useEffect, useRef, useState } from 'react'
import { MENU, MENU_COUNT } from '../data/menu'
import { SITE } from '../data/site'
import { clamp, lerp, isFinePointer, prefersReduced, rupees } from '../lib/utils'
import ItemArt from './ItemArt'
import '../styles/menuboard.css'

/**
 * The board.
 *
 * At rest it sits back, tilted and slightly scaled down. Hovering brings it
 * forward and pulls it gently toward the pointer. Hovering an item name
 * floats a glass tag — illustration, name, price — that trails the cursor
 * and hides the moment the pointer leaves that name.
 */
export default function MenuBoard() {
  const boardRef = useRef(null)
  const tagRef = useRef(null)
  const pointer = useRef({ x: 0, y: 0, tx: 0, ty: 0 })
  const pull = useRef({ x: 0, y: 0, cx: 0, cy: 0 })
  const rafRef = useRef(0)

  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(null) // drives visibility
  const [shown, setShown] = useState(null) // retains content through the fade
  const [fine, setFine] = useState(true)

  useEffect(() => {
    setFine(isFinePointer() && !prefersReduced())
  }, [])

  // keep the last item mounted while the tag fades out
  useEffect(() => {
    if (active) setShown(active)
  }, [active])

  const clear = useCallback(() => setActive(null), [])

  /* the tag must never outlive the pointer leaving the page or the board */
  useEffect(() => {
    if (!fine) return
    const onLeaveWindow = () => {
      setActive(null)
      setOpen(false)
    }
    const onBlur = () => onLeaveWindow()
    document.addEventListener('pointerleave', onLeaveWindow)
    window.addEventListener('blur', onBlur)
    window.addEventListener('scroll', clear, { passive: true })
    return () => {
      document.removeEventListener('pointerleave', onLeaveWindow)
      window.removeEventListener('blur', onBlur)
      window.removeEventListener('scroll', clear)
    }
  }, [fine, clear])

  const onMove = useCallback((e) => {
    const board = boardRef.current
    if (!board) return
    const r = board.getBoundingClientRect()
    pointer.current.tx = e.clientX
    pointer.current.ty = e.clientY
    pull.current.x = clamp((e.clientX - (r.left + r.width / 2)) / r.width, -0.5, 0.5)
    pull.current.y = clamp((e.clientY - (r.top + r.height / 2)) / r.height, -0.5, 0.5)
  }, [])

  useEffect(() => {
    if (!fine) return
    const frame = () => {
      const p = pointer.current
      p.x = lerp(p.x, p.tx, 0.16)
      p.y = lerp(p.y, p.ty, 0.16)

      const tag = tagRef.current
      if (tag) {
        const w = tag.offsetWidth || 276
        const h = tag.offsetHeight || 160
        const x = clamp(p.x + 26, 12, window.innerWidth - w - 12)
        const y = clamp(p.y - h / 2, 12, window.innerHeight - h - 12)
        tag.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`
      }

      const board = boardRef.current
      if (board) {
        const want = open ? 1 : 0
        pull.current.cx = lerp(pull.current.cx, pull.current.x * want, 0.07)
        pull.current.cy = lerp(pull.current.cy, pull.current.y * want, 0.07)
        board.style.setProperty('--px', `${(pull.current.cx * 13).toFixed(2)}px`)
        board.style.setProperty('--py', `${(pull.current.cy * 13).toFixed(2)}px`)
        board.style.setProperty('--rx', `${(-pull.current.cy * 2.1).toFixed(2)}deg`)
        board.style.setProperty('--ry', `${(pull.current.cx * 2.8).toFixed(2)}deg`)
      }
      rafRef.current = requestAnimationFrame(frame)
    }
    rafRef.current = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(rafRef.current)
  }, [fine, open])

  return (
    <section className="menu" id="menu" data-tint="28,15,11">
      <div className="wrap">
        <div className="chap">
          <b>01</b>
          <i />
          <span>The board</span>
        </div>
        <div className="sec-head">
          <h2 className="rev">
            <span className="ln"><span>Everything we</span></span>
            <span className="ln"><span>make, on one card.</span></span>
          </h2>
          <p className="sec-note">
            {MENU_COUNT} things. Hover the board to bring it forward, then hover any
            name to see it. Prices include tax and there is no service charge —
            the box on the counter is for the staff and it is split evenly.
          </p>
        </div>
      </div>

      <div className="board-stage">
        <div
          ref={boardRef}
          className={`board${open ? ' open' : ''}`}
          onPointerEnter={() => fine && setOpen(true)}
          onPointerLeave={() => {
            setOpen(false)
            setActive(null)
          }}
          onPointerMove={fine ? onMove : undefined}
        >
          <header className="board-head">
            <div className="board-rule" />
            <p className="board-deva deva">{SITE.deva}</p>
            <h3 className="board-name">{SITE.name}</h3>
            <p className="board-sub sign">
              Camel’s Back Road · Landour · {SITE.altitude} · Est. {SITE.since}
            </p>
            <div className="board-rule" />
          </header>

          <div className="board-cols" onPointerLeave={clear}>
            {MENU.map((group) => (
              <section className="board-group" key={group.id}>
                <h4 className="board-group-head">
                  <span className="num mono">{group.numeral}</span>
                  <span className="sign">{group.title}</span>
                </h4>
                <p className="board-group-sub">{group.sub}</p>
                <ul className="board-items">
                  {group.items.map((item) => (
                    <li key={item.slug}>
                      <button
                        type="button"
                        className={`board-item${active?.slug === item.slug ? ' hot' : ''}`}
                        onPointerEnter={() => setActive(item)}
                        onPointerLeave={clear}
                        onFocus={() => setActive(item)}
                        onBlur={clear}
                        aria-label={`${item.name}, ${rupees(item.price)}`}
                      >
                        <span className="bi-name">{item.name}</span>
                        <span className="bi-dots" aria-hidden="true" />
                        <span className="bi-price mono">{rupees(item.price)}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <footer className="board-foot">
            <span className="hand">Buransh only while the bottles last</span>
            <span className="mono">Tax included · no service charge</span>
          </footer>

          <span className="board-hint sign" aria-hidden="true">
            {open ? 'Hover a name' : 'Hover the board'}
          </span>
        </div>
      </div>

      {/* the glass tag */}
      {fine && (
        <div ref={tagRef} className={`tag${active ? ' on' : ''}`} aria-hidden="true">
          {shown && (
            <>
              <div className="tag-art">
                <ItemArt slug={shown.slug} alt="" />
              </div>
              <div className="tag-body">
                <p className="tag-deva deva">{shown.deva}</p>
                <h5 className="tag-name">{shown.name}</h5>
                <p className="tag-note mono">{shown.note}</p>
                <p className="tag-taste">{shown.taste}</p>
                <p className="tag-price mono">{rupees(shown.price)}</p>
              </div>
            </>
          )}
        </div>
      )}

      {/* touch fallback — no hover required */}
      {!fine && (
        <div className="wrap">
          <div className="touch-grid">
            {MENU.flatMap((g) => g.items).map((item) => (
              <article className="touch-card" key={item.slug}>
                <ItemArt slug={item.slug} alt="" />
                <div>
                  <h5>{item.name}</h5>
                  <p className="mono">{item.note}</p>
                  <p className="touch-price mono">{rupees(item.price)}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
