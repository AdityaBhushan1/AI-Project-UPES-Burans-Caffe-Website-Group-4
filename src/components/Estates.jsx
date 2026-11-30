import { useState } from 'react'
import { ESTATES } from '../data/site'

export default function Estates() {
  const [i, setI] = useState(0)

  return (
    <section className="estates" id="estates" data-tint="27,19,16">
      <div className="wrap">
        <div className="chap">
          <b>03</b>
          <i />
          <span>Where the beans come from</span>
        </div>
        <div className="sec-head">
          <h2 className="rev">
            <span className="ln"><span>Five estates,</span></span>
            <span className="ln"><span>paid before harvest.</span></span>
          </h2>
          <p className="sec-note">
            Coffee reached India in the 1600s when Baba Budan carried seven beans
            home from Mocha and planted them on a hill in Chikmagalur. We buy from
            that hill and four others, in person, once a year.
          </p>
        </div>

        <div className="org-grid">
          <div>
            {ESTATES.map((e, k) => (
              <div
                key={e.name}
                className={`row${k === i ? ' on' : ''}`}
                onPointerEnter={() => setI(k)}
                onFocus={() => setI(k)}
                tabIndex={0}
              >
                <span className="n mono">{String(k + 1).padStart(2, '0')}</span>
                <h3>{e.name}</h3>
                <span className="meta mono">{e.meta}</span>
                <span className="arrow">→</span>
              </div>
            ))}
            <p className="sec-note estates-note">
              Nothing here came through a broker. Every price on the sack is above
              the local mandi rate — usually by about a third — and we write the
              estate name on the board because the estate did the work.
            </p>
          </div>

          <div className="org-panel" aria-hidden="true">
            {ESTATES.map((e, k) => (
              <div key={e.name} className={`org-lay ${e.art}${k === i ? ' on' : ''}`}>
                <div className="org-cap">
                  <h4>{e.name}</h4>
                  <p className="mono">
                    {e.state} · {e.meta}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
