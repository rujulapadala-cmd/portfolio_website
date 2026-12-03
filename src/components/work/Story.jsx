import { PHASES } from '../../data/work'
import { Shot } from './Visuals'

const MOODS = ['#2F6B4F', '#A67C2D', '#B56B7C', '#5C849C', '#B86A4C', '#74658F']

function Wheel({ small }) {
  const r = 82
  const gap = 0.07
  return (
    <svg className={`sx-wheel${small ? ' sx-wheel--sm' : ''}`} viewBox="0 0 220 220" aria-hidden="true">
      {MOODS.map((c, i) => {
        const a0 = (Math.PI * 2 * i) / 6 - Math.PI / 2 + gap
        const a1 = (Math.PI * 2 * (i + 1)) / 6 - Math.PI / 2 - gap
        const p = (a, rad) => `${110 + Math.cos(a) * rad} ${110 + Math.sin(a) * rad}`
        return (
          <path
            key={c}
            d={`M ${p(a0, 52)} L ${p(a0, r)} A ${r} ${r} 0 0 1 ${p(a1, r)} L ${p(a1, 52)} A 52 52 0 0 0 ${p(a0, 52)} Z`}
            fill={c}
            fillOpacity={i === 0 ? 1 : 0.85}
          />
        )
      })}
      <circle cx="110" cy="110" r="44" fill="#13244f" stroke="#a9cff0" strokeOpacity="0.3" />
      <text x="110" y="116" textAnchor="middle" fontSize="16" fill="#eef3fb" fontFamily="Cormorant Garamond, Georgia, serif">
        Today
      </text>
    </svg>
  )
}

function Phone({ greeting = 'Good evening' }) {
  return (
    <div className="sx-phone">
      <span>MINDWELL</span>
      <em>{greeting}</em>
      <strong>How are you feeling?</strong>
      <i className="sx-btn sx-btn--solid">Check in</i>
      <u>Past check-ins</u>
    </div>
  )
}

function Diagram({ variant, caption }) {
  let body = null
  if (variant === 'before') {
    body = (
      <div className="sx-wire sx-wire--before">
        <div className="sx-wire__top"><span>MindWell</span><em>12 day streak</em></div>
        <div className="sx-wire__grid">
          {['Check in', 'Journal', 'Insights', 'Resources'].map((x) => (
            <span key={x}>{x}</span>
          ))}
        </div>
        <div className="sx-wire__warn">Don’t lose your streak</div>
      </div>
    )
  } else if (variant === 'after') {
    body = (
      <div className="sx-wire sx-wire--after">
        <span className="sx-wire__brand">MindWell</span>
        <strong>How are you feeling?</strong>
        <i className="sx-btn sx-btn--solid">Check in</i>
        <u>Past check-ins</u>
      </div>
    )
  } else if (variant === 'prototype') {
    body = (
      <div className="sx-proto">
        <Phone />
        <Wheel />
        <Phone greeting="Welcome back." />
      </div>
    )
  }
  return (
    <figure className="sx-fig">
      {body}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}

function rich(text) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : part,
  )
}

export function Lede({ project }) {
  return project.story ? <p className="sf-lede">{project.story.lede}</p> : null
}

function Block({ b }) {
  switch (b.t) {
    case 'p':
      return <p className="sx-p">{rich(b.v)}</p>
    case 'h':
      return <h4 className="sx-h">{b.v}</h4>
    case 'note':
      return <p className="sx-note">{b.v}</p>
    case 'pull':
      return <p className="sx-pull">{b.v}</p>
    case 'list':
      return (
        <ul className="sx-list">
          {b.v.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      )
    case 'olist':
      return (
        <ol className="sx-list sx-list--num">
          {b.v.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ol>
      )
    case 'chips':
      return (
        <div className="vz-chips">
          {b.label && <span>{b.label}</span>}
          <ul>
            {b.v.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      )
    case 'pair':
      return (
        <div className="sx-pair">
          {[b.left, b.right].map((s, i) => (
            <div key={s.title} className={`sx-pair__card${i ? ' sx-pair__card--on' : ''}`}>
              <h5>{s.title}</h5>
              <ul>
                {s.items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )
    case 'table':
      return (
        <div className="sx-table-wrap">
          <table className="sx-table">
            <thead>
              <tr>
                {b.head.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r) => (
                <tr key={r[0]}>
                  {r.map((c, i) => (i === 0 ? <th scope="row" key={c}>{c}</th> : <td key={c}>{c}</td>))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case 'questions':
      return (
        <ul className="sx-questions">
          {b.v.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      )
    case 'statement':
      return (
        <div className="sx-statement">
          <span>{b.label}</span>
          <p>{b.v}</p>
        </div>
      )
    case 'defs':
      return (
        <dl className="sx-defs">
          {b.v.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      )
    case 'steps':
      return (
        <ol className="sx-steps">
          {b.v.map(([tag, title, text]) => (
            <li key={tag}>
              <span>{tag}</span>
              <h5>{title}</h5>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      )
    case 'swatches':
      return (
        <ul className="sx-swatches">
          {b.v.map(([name, hex]) => (
            <li key={name}>
              <i style={{ background: hex }} />
              <strong>{name}</strong>
              <code>{hex}</code>
            </li>
          ))}
        </ul>
      )
    case 'typesample':
      return <p className="sx-type">{b.v}</p>
    case 'buttons':
      return (
        <div className="sx-buttons">
          <i className="sx-btn sx-btn--solid">Check in</i>
          <i className="sx-btn sx-btn--line">Skip for now</i>
          <i className="sx-btn sx-btn--chip"><b style={{ background: '#2F6B4F' }} /> Calm</i>
        </div>
      )
    case 'features':
      return (
        <ol className="sx-features">
          {b.v.map(([title, text], i) => (
            <li key={title}>
              <h5><em>{i + 1}.</em> {title}</h5>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      )
    case 'stats':
      return (
        <div className="cs-stats">
          {b.v.map(([value, label]) => (
            <div key={label} className="cs-stat">
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      )
    case 'shot':
      return <Shot src={b.src} alt={b.alt} caption={b.caption} light={b.light} narrow={b.narrow} />
    case 'mini':
      return (
        <ol className="sx-mini">
          {b.v.map(([n, label]) => (
            <li key={n}>
              <span>{n}</span>
              <strong>{label}</strong>
            </li>
          ))}
        </ol>
      )
    case 'diagram':
      return <Diagram variant={b.variant} caption={b.caption} />
    case 'foot':
      return (
        <footer className="sx-foot">
          {b.v.map((x) => (
            <p key={x}>{x}</p>
          ))}
        </footer>
      )
    default:
      return null
  }
}

export function StoryHeroVisual() {
  return (
    <figure className="sx-hero-visual">
      <Wheel />
    </figure>
  )
}

// A fully written case study: step chips, optional contents, then every section.
export default function Story({ project }) {
  const { sections } = project.story
  const labelOf = (s) => s.label || PHASES.find((p) => p.id === s.phase).label
  const chips = []
  sections.forEach((s) => {
    const label = labelOf(s)
    if (!chips.some((c) => c.label === label)) chips.push({ label, id: s.id })
  })
  const numbered = sections.every((s) => s.n)
  return (
    <section className="sx" id={`${project.id}-process`}>
      <header className="sx-head">
        <h3>Research process</h3>
        <ol className="rp-chips" aria-label="Process steps">
          {chips.map((c, i) => (
            <li key={c.label}>
              <a href={`#${project.id}-${c.id}`}>
                <span>{String(i + 1).padStart(2, '0')}</span> {c.label}
              </a>
            </li>
          ))}
        </ol>
        {numbered && (
          <ol className="sx-toc">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${project.id}-${s.id}`}>
                  <em>{s.n}</em> {s.toc}
                </a>
              </li>
            ))}
          </ol>
        )}
      </header>

      {sections.map((s) => (
        <article key={s.id} className="sx-sec" id={`${project.id}-${s.id}`}>
          <span className="sx-eyebrow">
            {labelOf(s)}
            {s.n ? ` · ${s.n}` : ''}
          </span>
          <h3>{s.title}</h3>
          {s.blocks.map((b, i) => (
            <Block key={i} b={b} />
          ))}
        </article>
      ))}
    </section>
  )
}
