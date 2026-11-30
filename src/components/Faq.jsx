import { FAQ } from '../data/site'

export default function Faq() {
  return (
    <section className="faq" id="faq" data-tint="36,26,20">
      <div className="wrap">
        <div className="chap">
          <b>06</b>
          <i />
          <span>Asked often enough to answer here</span>
        </div>
        <div className="sec-head">
          <h2 className="rev">
            <span className="ln"><span>Questions.</span></span>
          </h2>
          <p className="sec-note">
            If it isnâ€™t here, ask whoever is at the counter. They will almost
            certainly over-answer.
          </p>
        </div>

        <div className="faq-list">
          {FAQ.map((item, i) => (
            <details className="qa" key={item.q}>
              <summary>
                <span className="n mono">{String(i + 1).padStart(2, '0')}</span>
                {item.q}
                <span className="pm" aria-hidden="true" />
              </summary>
              <div className="qa-body">
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

