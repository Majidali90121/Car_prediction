import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Studio from './components/Studio.jsx'
import Insights from './components/Insights.jsx'
import Trends from './components/Trends.jsx'
import Forecast from './components/Forecast.jsx'
import DealChecker from './components/DealChecker.jsx'
import Garage from './components/Garage.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import Footer from './components/Footer.jsx'
import Backdrop from './components/Backdrop.jsx'
import Loader from './components/Loader.jsx'
import { predictRemote } from './lib/api.js'
import { DEFAULT_CAR, FALLBACK, LIMITS, MODELS, calibrate, predictLocal, toPayload } from './lib/model.js'
import { clamp } from './lib/format.js'

const GARAGE_KEY = 'gaadigauge.garage.v1'
const THEME_KEY = 'gaadigauge.theme'

const safe = {
  get: (k) => { try { return localStorage.getItem(k) } catch { return null } },
  set: (k, v) => { try { localStorage.setItem(k, v) } catch { /* storage unavailable */ } },
}

function carFromHash() {
  try {
    const q = new URLSearchParams(window.location.hash.replace(/^#\/?/, '').replace(/^.*\?/, ''))
    if (!q.has('m')) return DEFAULT_CAR
    const m = q.get('m')
    return {
      model: MODELS.some((x) => x.id === m) ? m : DEFAULT_CAR.model,
      age: clamp(parseInt(q.get('a'), 10) || 0, ...LIMITS.age),
      km: clamp(parseInt(q.get('k'), 10) || 0, ...LIMITS.km),
      cng: q.get('c') === '1' ? 1 : 0,
    }
  } catch {
    return DEFAULT_CAR
  }
}

export default function App() {
  const [car, setCar] = useState(carFromHash)
  const [coef, setCoef] = useState(FALLBACK)
  const [source, setSource] = useState('connecting')
  const [live, setLive] = useState(null) // { key, value }
  const [busy, setBusy] = useState(false)
  const [theme, setTheme] = useState(() => safe.get(THEME_KEY) || 'light')
  const [garage, setGarage] = useState(() => { try { return JSON.parse(safe.get(GARAGE_KEY) || '[]') } catch { return [] } })
  const [toast, setToast] = useState('')
  const [ready, setReady] = useState(false)
  const toastTimer = useRef(0)

  const say = useCallback((msg) => {
    setToast(msg)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2400)
  }, [])

  // Theme, loader and scroll parallax variable.
  useEffect(() => { document.documentElement.dataset.theme = theme; safe.set(THEME_KEY, theme) }, [theme])
  useEffect(() => { const t = setTimeout(() => setReady(true), 1100); return () => clearTimeout(t) }, [])
  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => document.documentElement.style.setProperty('--sy', window.scrollY.toFixed(0)))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [])

  // Calibrate a local copy of the deployed model from the live API (9 probe calls).
  // If the API is asleep or unreachable we stay usable offline and retry every 15 s.
  const connect = useCallback(
    () =>
      calibrate((p) => predictRemote(p))
        .then((c) => { setCoef(c); setSource('live') })
        .catch(() => setSource('offline')),
    [],
  )
  useEffect(() => { connect() }, [connect])
  useEffect(() => {
    if (source !== 'offline') return
    const t = setInterval(connect, 15000)
    return () => clearInterval(t)
  }, [source, connect])

  // Live prediction for the headline number (debounced, cancels stale calls).
  const key = `${car.model}|${car.age}|${car.km}|${car.cng}`
  useEffect(() => {
    if (source === 'connecting' || source === 'offline') return
    const ctrl = new AbortController()
    setBusy(true)
    const t = setTimeout(() => {
      predictRemote(toPayload(car), ctrl.signal)
        .then((value) => { setLive({ key, value }); setBusy(false) })
        .catch((e) => { if (e.name !== 'AbortError') { setSource('offline'); setBusy(false) } })
    }, 200)
    return () => { clearTimeout(t); ctrl.abort() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, source])

  // Keep the URL shareable.
  useEffect(() => {
    const h = `#m=${encodeURIComponent(car.model)}&a=${car.age}&k=${car.km}&c=${car.cng}`
    window.history.replaceState(null, '', h)
  }, [car])

  const localPrice = useMemo(() => predictLocal(coef, car), [coef, car])
  const price = Math.max(0, live && live.key === key ? live.value : localPrice)

  const save = () => {
    if (garage.some((g) => g.key === key)) return say('Already in your garage')
    const next = [{ id: Date.now(), key, car, price }, ...garage].slice(0, 8)
    setGarage(next); safe.set(GARAGE_KEY, JSON.stringify(next)); say('Saved to your garage')
  }
  const removeItem = (id) => { const n = garage.filter((g) => g.id !== id); setGarage(n); safe.set(GARAGE_KEY, JSON.stringify(n)) }
  const clearAll = () => { setGarage([]); safe.set(GARAGE_KEY, '[]') }
  const share = async () => {
    try { await navigator.clipboard.writeText(window.location.href); say('Link copied') } catch { say('Copy the address bar to share') }
  }
  const loadCar = (c) => { setCar(c); document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth' }) }

  return (
    <>
      <Loader done={ready} />
      <Backdrop />
      <Header theme={theme} onTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))} source={source} />
      <main>
        <Hero coef={coef} source={source} />
        <Studio car={car} setCar={setCar} coef={coef} price={price} source={source} busy={busy} onSave={save} onShare={share} onReset={() => setCar(DEFAULT_CAR)}
          notice={source === 'offline' ? 'Backend not reachable, so this is an offline estimate. Retrying automatically.' : ''} />
        <Insights car={car} coef={coef} setCar={setCar} price={price} />
        <Trends car={car} coef={coef} setCar={setCar} price={price} />
        <Forecast car={car} coef={coef} price={price} />
        <DealChecker price={price} car={car} />
        <Garage items={garage} price={price} onLoad={loadCar} onDelete={removeItem} onClear={clearAll} />
        <HowItWorks coef={coef} />
      </main>
      <Footer />
      <div className={`toast ${toast ? 'show' : ''}`} role="status">{toast}</div>
    </>
  )
}
