import { useState } from 'react'
import { HOURS, SITE } from '../data/site'
import { splitChars } from '../lib/utils'

export default function Visit() {
  const [msg, setMsg] = useState(null)
  const today = new Date().getDay()

  const submit = (e) => {
    e.preventDefault()
    const f = e.currentTarget
    const name = f.name.value.trim()
    const phone = f.phone.value.trim()
    if (!name) {
      setMsg(['warn', 'We need a name to hold the table under.'])
      f.name.focus()
      return
    }
    if (!/^[+0-9 ()-]{8,}$/.test(phone)) {
      setMsg(['warn', 'A phone number, please — we call to confirm, we don’t email.'])
      f.phone.focus()
      return
    }
    setMsg([
      'ok',
      `Noted, ${name.split(' ')[0]} — ${f.size.value}. This demo page keeps the request in your browser and sends nothing yet.`,
    ])
  }

  return (
    <section className="visit" id="visit" data-tint="28,15,11">
      <div className="wrap">
        <div className="chap">
          <b>07</b>
          <i />
          <span>Come up</span>
        </div>
        <div className="sec-head">
          <h2 className="rev">
            <span className="ln"><span>{SITE.street}.</span></span>
          </h2>
          <p className="sec-note">
            Twelve minutes up from Kulri Bazaar, past Sisters Bazaar where the cars
            stop. Green door, tin roof, one deodar. Walk-ins always — the hold is only
            for the four tables that face the valley.
          </p>
        </div>

        <div className="visit-grid">
          <div>
            <table className="hours">
              <caption>Opening hours</caption>
              <tbody>
                {HOURS.map((h) => (
                  <tr key={h.label} className={h.days.includes(today) ? 'today' : undefined}>
                    <th scope="row">{h.label}</th>
                    <td>{h.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="addr">
              <div>
                <span>Address</span>
                <p>
                  {SITE.street}
                  <br />
                  {SITE.area}
                </p>
              </div>
              <div>
                <span>Telephone</span>
                <p>
                  <a href={SITE.phoneHref}>{SITE.phone}</a>
                </p>
              </div>
              <div>
                <span>Email</span>
                <p>
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </p>
              </div>
              <div>
                <span>Getting here</span>
                <p>Cars to Sisters Bazaar · 12 min on foot</p>
              </div>
            </div>

            <div className="map" aria-hidden="true">
              <span className="st st-1">Camel’s Back Rd</span>
              <span className="st st-2">Landour</span>
              <span className="ridge" />
              <span className="pinx" />
            </div>
          </div>

          <form className="book" onSubmit={submit} noValidate>
            <h3>Hold a table by the window</h3>
            <p>
              Four tables face the Doon valley. We keep them until ten past the
              hour — tell us when you’re coming up.
            </p>
            <div className="fields">
              <div className="field">
                <label htmlFor="vName">Name</label>
                <input id="vName" name="name" type="text" placeholder="Who should we look for?" autoComplete="name" />
              </div>
              <div className="field">
                <label htmlFor="vPhone">Phone</label>
                <input id="vPhone" name="phone" type="tel" placeholder="+91" autoComplete="tel" />
              </div>
              <div className="field">
                <label htmlFor="vDay">Day</label>
                <input id="vDay" name="day" type="date" />
              </div>
              <div className="field">
                <label htmlFor="vSize">Seats</label>
                <select id="vSize" name="size" defaultValue="2 seats">
                  <option>1 seat</option>
                  <option>2 seats</option>
                  <option>3 seats</option>
                  <option>4 seats</option>
                </select>
              </div>
              <div className="field wide">
                <label htmlFor="vNote">Anything we should know</label>
                <textarea id="vNote" name="note" placeholder="A window table, a birthday, buransh if it’s in…" />
              </div>
            </div>
            <div className="book-foot">
              <button className="btn solid" type="submit" data-cursor="send">
                <i />
                <span>
                  {splitChars('Request the table').map((s, k) => (
                    <span className="ch" key={k} style={{ transitionDelay: `${s.d}ms` }}>
                      {s.c}
                    </span>
                  ))}
                </span>
              </button>
              {msg && <p className={`book-msg ${msg[0]}`}>{msg[1]}</p>}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
