import { PRINCIPLES } from '../data/site'

/** The × strike device — a negative crossed out, then what we do instead. */
export default function Ethos() {
  return (
    <section className="ethos" id="ethos" data-tint="36,26,20">
      <div className="wrap">
        <div className="chap">
          <b>04</b>
          <i />
          <span>Things we decided against</span>
        </div>
        <div className="sec-head">
          <h2 className="rev">
            <span className="ln"><span>A short list of</span></span>
            <span className="ln"><span>what we don’t do.</span></span>
          </h2>
          <p className="sec-note">Most of these cost us money. We are fine with that.</p>
        </div>

        <div className="ethos-grid">
          {PRINCIPLES.map((p) => (
            <div className="sx" key={p.no}>
              <span className="no">
                <span className="x">×</span>
                <s>{p.no}</s>
              </span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
