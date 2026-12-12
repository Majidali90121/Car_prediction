// Everything the UI knows about the car-price model lives here.
// The API only returns a price, so we "calibrate" a local copy of the
// (linear) model by probing the live API once. Charts and forecasts then
// run instantly in the browser using the real, deployed coefficients.

export const MODELS = [
  { id: 'Alto', tag: 'City hatchback', color: '#ff8a3d', blurb: 'Light, thrifty, everywhere.' },
  { id: 'City IVTEC', tag: 'Family sedan', color: '#8b5cf6', blurb: 'Smooth VTEC comfort.' },
  { id: 'Civic', tag: 'Sport sedan', color: '#14b8a6', blurb: 'Premium resale heavyweight.' },
  { id: 'Corolla GLI', tag: 'Everyday sedan', color: '#3b82f6', blurb: 'The reliable all-rounder.' },
  { id: 'Cultus VXR', tag: 'Compact hatch', color: '#eab308', blurb: 'Nimble and economical.' },
  { id: 'Mehran VXR', tag: 'Budget classic', color: '#ef4444', blurb: 'Pocket-friendly legend.' },
]

export const LIMITS = { age: [0, 20], km: [0, 300000] }
export const DEFAULT_CAR = { model: 'Civic', age: 5, km: 60000, cng: 0 }

// Offline fallback used only when the API cannot be reached.
// Civic is the reference model (the backend has no Model_Civic column).
export const FALLBACK = {
  intercept: 23.433,
  age: -0.679,
  kmk: -0.012,
  cng: -0.102,
  models: {
    Civic: 0,
    Alto: -8.933,
    'City IVTEC': -3.721,
    'Corolla GLI': -2.103,
    'Cultus VXR': -8.675,
    'Mehran VXR': -11.909,
  },
}

export const toPayload = (car) => ({
  age: Math.round(car.age),
  km_k: +(car.km / 1000).toFixed(1),
  cng: car.cng ? 1 : 0,
  model: car.model,
})

export const predictLocal = (c, car) =>
  c.intercept + (c.models[car.model] ?? 0) + c.age * car.age + c.kmk * (car.km / 1000) + c.cng * car.cng

// Price (lakh) for the same car at another age / mileage, floored at zero.
export const priceAt = (c, car, patch = {}) =>
  Math.max(0, predictLocal(c, { ...car, ...patch }))

export function breakdown(c, car) {
  const base = c.intercept + c.models.Alto
  const steps = [
    { key: 'base', label: 'New Alto base', delta: base, total: true },
    { key: 'model', label: car.model, delta: (c.models[car.model] ?? 0) - c.models.Alto },
    { key: 'age', label: `Age ${car.age} yr`, delta: c.age * car.age },
    { key: 'km', label: `${Math.round(car.km / 1000)}k km`, delta: c.kmk * (car.km / 1000) },
    { key: 'cng', label: car.cng ? 'CNG kit' : 'Petrol only', delta: c.cng * car.cng },
  ]
  return { steps, total: steps.reduce((s, x) => s + x.delta, 0) }
}

// Probe the live API with 9 requests to recover the linear coefficients.
export async function calibrate(predict) {
  const b = { age: 0, km_k: 0, cng: 0, model: 'Civic' }
  const others = MODELS.map((m) => m.id).filter((id) => id !== 'Civic')
  const [p0, pa, pk, pc, ...pm] = await Promise.all([
    predict(b),
    predict({ ...b, age: 20 }),
    predict({ ...b, km_k: 300 }),
    predict({ ...b, cng: 100 }), // x100 so the API's 2-decimal rounding barely matters
    ...others.map((model) => predict({ ...b, model })),
  ])
  const models = { Civic: 0 }
  others.forEach((id, i) => (models[id] = pm[i] - p0))
  return { intercept: p0, age: (pa - p0) / 20, kmk: (pk - p0) / 300, cng: (pc - p0) / 100, models }
}
