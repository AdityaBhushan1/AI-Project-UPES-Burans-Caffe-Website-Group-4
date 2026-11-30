import '../styles/marquee.css'

/**
 * Seamless ticker — the track is rendered twice and each half
 * translates a full width, so the loop never shows a seam.
 */
export default function Marquee({ items, variant = '', speed = 34 }) {
  const track = (key) => (
    <div className="marq-t" key={key} style={{ animationDuration: `${speed}s` }}>
      {items.map((it, i) => (
        <span className="marq-i" key={i}>
          {Array.isArray(it) ? (
            <>
              {it[0]} <b>{it[1]}</b>
            </>
          ) : (
            it
          )}
        </span>
      ))}
    </div>
  )
  return (
    <div className={`marq ${variant}`} aria-hidden="true">
      {track('a')}
      {track('b')}
    </div>
  )
}

export function QuoteMarquee({ quotes, speed = 54 }) {
  const track = (key) => (
    <div className="marq-t" key={key} style={{ animationDuration: `${speed}s` }}>
      {quotes.map(([q, src], i) => (
        <span className="marq-i" key={i}>
          {q}
          <cite>{src}</cite>
        </span>
      ))}
    </div>
  )
  return (
    <div className="marq quotes" aria-hidden="true">
      {track('a')}
      {track('b')}
    </div>
  )
}
