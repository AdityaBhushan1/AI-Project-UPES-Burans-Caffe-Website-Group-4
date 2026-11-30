import { SITE } from '../data/site'
import { scrollToId } from '../hooks/useSmoothScroll'

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <div>
          <p className="foot-deva deva">{SITE.deva}</p>
          <div className="foot-mark">{SITE.name}</div>
        </div>
        <div className="foot-meta">
          <span>
            {SITE.street} Â· {SITE.area}
          </span>
          <span>Decoction daily Â· Shutters up since {SITE.since}</span>
          <a
            href="#top"
            data-cursor="top"
            onClick={(e) => {
              e.preventDefault()
              scrollToId('#top')
            }}
          >
            <span className="slide">
              <span>â†‘ Back to the top</span>
              <span>â†‘ Back to the top</span>
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}


