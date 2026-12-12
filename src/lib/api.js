
const fromQuery = () => {
  try {
    return new URLSearchParams(window.location.search).get('api')
  } catch {
    return null
  }
}

export const API_BASE = (fromQuery() || import.meta.env.VITE_PYTHON_API_URL ||'https://majidali90121--ml-car-price-api-fastapi-app.us-east.modal.run').replace(/\/$/, '')

export async function predictRemote(payload, signal) {
  const res = await fetch(`${API_BASE}/predict`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal,
  })
  if (!res.ok) throw new Error(`API ${res.status}`)
  const json = await res.json()
  const v = Number(json.estimated_price_lakh)
  if (!Number.isFinite(v)) throw new Error('Bad API response')
  return v
}
