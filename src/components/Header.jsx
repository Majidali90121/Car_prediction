const LINKS = [
  ['studio', 'Studio'],
  ['insights', 'Insights'],
  ['trends', 'Trends'],
  ['future', 'Forecast'],
  ['deal', 'Deal check'],
  ['garage', 'Garage'],
]

const STATUS = {
  live: ['live', 'Live model'],
  offline: ['offline', 'Offline estimate'],
  connecting: ['wait', 'Connecting'],
}

export default function Header({ theme, onTheme, source }) {
  const [cls, text] = STATUS[source] || STATUS.connecting
  return (
    <>
    <header className="topbar">
      <a className="brand" href="#top" aria-label="GaadiGauge home">
        <span className="brand-wheel" />
        <span className="brand-text">
          Gaadi<b>Gauge</b>
        </span>
      </a>
      <nav className="nav" aria-label="Sections">
        {LINKS.map(([id, label]) => (
          <a key={id} href={`#${id}`}>
            {label}
          </a>
        ))}
      </nav>
      <div className="top-right">
        <span className={`pill pill-${cls}`} title="Where the prices come from">
          <i /> {text}
        </span>
        <button className="icon-btn" onClick={onTheme} aria-label="Toggle light and dark theme">
          <span className={`theme-orb ${theme}`} />
        </button>
      </div>
    </header>
    {/* Phone-only dock. It lives outside the header because the header's blur
        and transform would otherwise trap position:fixed inside it. */}
    <nav className="dock" aria-label="Sections">
      {LINKS.map(([id, label]) => (
        <a key={id} href={`#${id}`}>
          {label}
        </a>
      ))}
    </nav>
    </>
  )
}
