import { useCallback, useEffect, useRef, useState } from 'react'

import Loader from './components/Loader'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import ScrollRail from './components/ScrollRail'
import SectionTransition from './components/SectionTransition'
import Hero from './components/Hero'
import Marquee, { QuoteMarquee } from './components/Marquee'
import MenuBoard from './components/MenuBoard'
import ScrollStory from './components/ScrollStory'
import Method from './components/Method'
import Estates from './components/Estates'
import Ethos from './components/Ethos'
import Room from './components/Room'
import Faq from './components/Faq'
import Visit from './components/Visit'
import Footer from './components/Footer'

import { TICKER, PRESS } from './data/site'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { useReveal } from './hooks/useReveal'
import { lerp, prefersReduced } from './lib/utils'

const REVEAL_SEL =
  '.chap, .sec-head, .row, .sx, .hours, .addr, .map, .book, .qa, .tile, .foot-in > *'

const XT_SECTIONS = [
  { id: 'menu', label: 'The board' },
  { id: 'method', label: 'The buransh' },
  { id: 'estates', label: 'The hills' },
  { id: 'ethos', label: 'Our way' },
  { id: 'room', label: 'The room' },
  { id: 'visit', label: 'Come up' },
]

export default function App() {
  const [ready, setReady] = useState(false)
  const [active, setActive] = useState('top')
  const tint = useRef([28, 15, 11])

  useSmoothScroll(ready)
  useReveal(REVEAL_SEL, [ready])

  /* section-to-section background tint */
  useEffect(() => {
    if (!ready) return
    const reduce = prefersReduced()
    let raf = 0
    const frame = () => {
      const secs = document.querySelectorAll('[data-tint]')
      let want = [28, 15, 11]
      const mid = window.innerHeight * 0.5
      for (const s of secs) {
        const r = s.getBoundingClientRect()
        if (r.top <= mid && r.bottom >= mid) {
          want = s.dataset.tint.split(',').map(Number)
          break
        }
      }
      tint.current = tint.current.map((c, i) => lerp(c, want[i], reduce ? 1 : 0.06))
      document.documentElement.style.setProperty(
        '--tint',
        tint.current.map((c) => Math.round(c)).join(',')
      )
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [ready])

  const onDone = useCallback(() => setReady(true), [])
  const onActive = useCallback((id) => setActive(id), [])

  return (
    <>
      <Loader onDone={onDone} />
      <div className="grain" />
      <Cursor />

      <a className="skip" href="#main">
        Skip to content
      </a>

      <Nav active={active} />
      <ScrollRail onActive={onActive} />
      <SectionTransition ids={XT_SECTIONS} />

      <main id="main">
        <Hero />
        <Marquee items={TICKER} variant="teal" speed={38} />
        <ScrollStory />
        <MenuBoard />
        <Method />
        <Estates />
        <Ethos />
        <Room />
        <QuoteMarquee quotes={PRESS} />
        <Faq />
        <Visit />
      </main>

      <Footer />
    </>
  )
}
