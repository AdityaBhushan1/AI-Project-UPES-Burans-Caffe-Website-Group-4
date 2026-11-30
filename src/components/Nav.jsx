import { useEffect, useState } from 'react'
import { SITE } from '../data/site'
import { scrollToId } from '../hooks/useSmoothScroll'
import { clamp } from '../lib/utils'

const LEFT = [
  ['#menu', 'Board'],
  ['#method', 'Buransh'],
  ['#estates', 'Hills'],
]
const RIGHT = [
  ['#ethos', 'Ethos'],
  ['#room', 'Room'],
  ['#visit', 'Visit'],
]

/**
 * Transparent over the hero; background, blur and border all ramp in
 * together off one --nav-k variable as you leave it.
 * Centre-split layout, borrowed from alexfisherdesign.ca.
 */
export default function Nav({ active }) {
  const [k, setK] = useState(0)

  useEffect(() => {
    const onScroll = () => setK(clamp((window.scrollY - 40) / 280, 0, 1))
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const link = ([href, label]) => (
    <a
      key={href}
      href={href}
      className={active === href.slice(1) ? 'on' : undefined}
      onClick={(e) => {
        e.preventDefault()
        scrollToId(href)
      }}
    >
      <span className="slide">
        <span>{label}</span>
        <span>{label}</span>
      </span>
    </a>
  )

  return (
    <nav
      className={`nav${k > 0.55 ? ' tight' : ''}`}
      style={{ '--nav-k': k.toFixed(3) }}
      aria-label="Primary"
    >
      <div className="nav-side">{LEFT.map(link)}</div>

      <a
        className="nav-mark"
        href="#top"
        onClick={(e) => {
          e.preventDefault()
          scrollToId('#top')
        }}
      >
        <span className="nav-mark-deva deva">{SITE.deva}</span>
        <span className="nav-mark-name">{SITE.name}</span>
      </a>

      <div className="nav-side end">{RIGHT.map(link)}</div>
    </nav>
  )
}
