const TILES = [
  ['t1', 'g-valley', 'The Doon, from table four', '06:40'],
  ['t2', 'g-glass', 'Chai in the fog', '2,005 m'],
  ['t3', 'g-bloom', 'Buransh on the ridge', 'March'],
  ['t4', 'g-deodar', 'The one deodar out front', 'always'],
  ['t5', 'g-brownie', 'Walnut brownie, 16:00', '9 km'],
  ['t6', 'g-room', 'Tin roof, one warm room', '+4 min'],
]

export default function Room() {
  return (
    <section className="room" id="room" data-tint="28,15,11">
      <div className="wrap">
        <div className="chap">
          <b>05</b>
          <i />
          <span>The room</span>
        </div>
        <div className="sec-head">
          <h2 className="rev">
            <span className="ln"><span>Four tables face</span></span>
            <span className="ln"><span>the valley, no charge.</span></span>
          </h2>
          <p className="sec-note">
            A tin roof that sings in the rain, one deodar at the door, and a wood
            stove we light from October. When the fog comes in at half four the whole
            valley disappears and nobody minds.
          </p>
        </div>

        <div className="mosaic">
          {TILES.map(([cls, art, title, meta]) => (
            <div className={`tile ${cls}`} key={cls} data-cursor="look">
              <div className={`tile-art ${art}`} />
              <div className="tile-cap">
                <h3>{title}</h3>
                <span className="t mono">{meta}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
