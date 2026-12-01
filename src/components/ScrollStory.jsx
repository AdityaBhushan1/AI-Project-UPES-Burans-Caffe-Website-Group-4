import { useEffect, useRef, useState } from 'react'
import { clamp, prefersReduced } from '../lib/utils'

// Each scene is a chapter in one continuous, scroll-controlled film.
const SCENES = [
  {
    no: '01', label: 'THE INVITATION', title: ['Some moments', 'deserve to', 'slow down.'],
    body: 'Leave the day at the door. There is a warmer kind of time waiting here.',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1600&q=74',
    alt: 'Warmly lit coffee and café still life', tag: 'THE BURANS EXPERIENCE', note: 'TAKE A BREATH', kind: 'cup',
  },
  {
    no: '02', label: 'THE ORIGIN', title: ['It starts with', 'the little', 'things.'],
    body: 'The aroma. The texture. The first promise of something made with care.',
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1600&q=74',
    alt: 'Roasted coffee beans in warm dramatic light', tag: 'ROOTED IN THE HILLS', note: 'THE AROMA · THE TEXTURE', kind: 'beans',
  },
  {
    no: '03', label: 'THE CRAFT', title: ['Made slowly.', 'Made with', 'care.'],
    body: 'The steep, the pour, the pause. Nothing worth savouring needs to be rushed.',
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=1600&q=74',
    alt: 'Barista preparing a carefully made coffee', tag: 'A MOMENT IN THE MAKING', note: 'POUR · PAUSE · REPEAT', kind: 'pour',
  },
  {
    no: '04', label: 'THE PAUSE', title: ['And suddenly,', 'there is', 'nowhere else.'],
    body: 'A warm cup between your hands. A little light on the table. The world can wait.',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1600&q=74',
    alt: 'A cup of coffee in gentle morning light', tag: 'MAKE ROOM FOR A MOMENT', note: 'STAY FOR A SIP', kind: 'steam',
  },
  {
    no: '05', label: 'THE EXPERIENCE', title: ['More than coffee.', 'A place to', 'belong.'],
    body: 'For long conversations, quiet corners, mountain air, and one more thing from the menu.',
    image: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1600&q=74',
    alt: 'Inviting café interior with warm natural light', tag: 'YOUR CORNER IN THE HILLS', note: 'GOOD THINGS HAPPEN HERE', kind: 'room',
  },
  {
    no: '06', label: 'THE INVITATION BACK', title: ['Your moment', 'is waiting.'],
    body: 'Come in for a cup. Stay because it feels like your place.',
    image: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=1600&q=74',
    alt: 'Coffee served on a wooden café table', tag: 'BURANS CAFE · MUSSOORIE', note: 'COME AS YOU ARE', kind: 'last',
  },
]

function words(lines) {
  return lines.map((line, lineIndex) => (
    <span className="story-title-line" key={`${line}-${lineIndex}`}>
      {line.split(' ').map((word, wordIndex) => (
        <span className="story-word-mask" key={`${word}-${wordIndex}`}>
          <span className="story-word" style={{ '--word-delay': `${(lineIndex * 3 + wordIndex) * 55}ms` }}>{word}</span>
        </span>
      ))}
    </span>
  ))
}

export default function ScrollStory() {
  const sectionRef = useRef(null)
  const sceneRefs = useRef([])
  const [activeScene, setActiveScene] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const reduced = prefersReduced()
    let raf = 0
    let lastScene = -1

    const update = () => {
      const rect = section.getBoundingClientRect()
      const travel = Math.max(1, section.offsetHeight - window.innerHeight)
      const p = reduced ? 0 : clamp(-rect.top / travel, 0, 0.99999)
      section.style.setProperty('--story-progress', String(p))

      const index = Math.min(SCENES.length - 1, Math.floor(p * SCENES.length))
      const local = p * SCENES.length - index
      if (index !== lastScene) {
        lastScene = index
        setActiveScene(index)
      }
      const progressFill = section.querySelector('.story-progress > span')
      const progressBar = section.querySelector('.story-progress')
      if (progressFill) progressFill.style.transform = `scaleX(${p})`
      if (progressBar) progressBar.setAttribute('aria-valuenow', String(Math.round(p * 100)))

      sceneRefs.current.forEach((node, i) => {
        if (!node) return
        const start = i / SCENES.length
        const end = (i + 1) / SCENES.length
        const t = clamp((p - start) / (end - start), 0, 1)
        // A short overlap keeps scene changes cinematic instead of hard-cut.
        const enter = clamp(t * 4.2, 0, 1)
        const leave = clamp((1 - t) * 4.2, 0, 1)
        let opacity = Math.min(enter, leave)
        if (i === 0) opacity = clamp((t + 0.04) * 4, 0, 1) * clamp((1.08 - t) * 4, 0, 1)
        if (i === SCENES.length - 1) opacity = clamp((t + 0.04) * 4, 0, 1)
        node.style.setProperty('--scene-t', String(t))
        node.style.setProperty('--scene-opacity', String(opacity))
        node.style.setProperty('--scene-shift', `${(1 - t) * 5 - t * 2}vh`)
        node.style.setProperty('--scene-scale', String(1.12 - t * 0.075))
        // Keep the scene itself fixed: translating it exposes image edges.
        node.style.setProperty('--scene-x', '0px')
        node.style.pointerEvents = opacity > 0.4 ? 'auto' : 'none'
      })
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(() => { update(); raf = 0 })
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section className="scroll-story cinematic-story" id="story" ref={sectionRef} data-tint="36,26,20" aria-label="The Burans Cafe story">
      <div className="story-pin">
        <div className="story-ambient story-ambient-one" aria-hidden="true" />
        <div className="story-ambient story-ambient-two" aria-hidden="true" />
        <div className="story-film-grain" aria-hidden="true" />
        <div className="story-topline wrap">
          <span className="eyebrow"><b>THE BURANS EXPERIENCE</b></span>
          <span className="story-count mono"><span>{SCENES[activeScene].no}</span> <i>/</i> 06</span>
        </div>

        <div className="story-film" aria-label="Scroll through the Burans Cafe story">
          {SCENES.map((item, i) => (
            <article
              className={`story-scene story-scene-${item.kind}${activeScene === i ? ' is-current' : ''}`}
              key={item.no}
              ref={(node) => { sceneRefs.current[i] = node }}
              aria-hidden={activeScene !== i}
            >
              <div className="story-photo-wrap" aria-hidden="true">
                <img className="story-photo" src={item.image} alt="" loading={i === 0 ? 'eager' : 'lazy'} decoding="async" />
                <div className="story-photo-shade" />
                <div className="story-photo-wash" />
              </div>
              <div className="story-copy">
                <div className="story-kicker mono"><span className="story-kicker-dot" />{item.label}</div>
                <h2>{words(item.title)}</h2>
                <p className="story-body">{item.body}</p>
                <div className="story-signature mono"><span className="signature-rule" />{item.tag}</div>
              </div>
              <div className="story-art-details" aria-hidden="true">
                <span className="story-side-note mono">{item.note}</span>
                <span className="story-index-big">{item.no}</span>
              </div>
              <div className="story-floating-elements" aria-hidden="true">
                <span className="coffee-bean bean-one" /><span className="coffee-bean bean-two" /><span className="coffee-bean bean-three" />
                <span className="coffee-drop drop-one" /><span className="coffee-drop drop-two" />
                <span className="steam steam-one" /><span className="steam steam-two" /><span className="steam steam-three" />
                <span className="story-ring ring-one" /><span className="story-ring ring-two" />
              </div>
              {i === 0 && <span className="story-photo-label mono">MUSSOORIE · 2,005 M</span>}
              {i === 2 && <span className="story-pour-line" aria-hidden="true" />}
              {i === 3 && <span className="story-steam-hero" aria-hidden="true"><i /><i /><i /></span>}
              {i === 4 && <div className="story-gallery-corner mono">A TABLE / A VIEW / A LITTLE TIME</div>}
              {i === 5 && <div className="story-actions"><a className="story-action story-action-primary" href="#menu">Explore the menu <span>↗</span></a><a className="story-action" href="#visit">Find us <span>↗</span></a></div>}
            </article>
          ))}
        </div>

        <div className="story-bottom wrap">
          <span className="story-scroll-hint mono">SCROLL TO FEEL THE STORY <span className="story-scroll-arrow">↓</span></span>
          <div className="story-progress" role="progressbar" aria-label="Story progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
            <span />
          </div>
          <a className="story-skip" href="#menu">SKIP TO THE MENU ↗</a>
        </div>
      </div>
    </section>
  )
}
