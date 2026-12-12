export const API_BASE = 'https://majidali90121--car-price-api-fastapi-app.us-east.modal.run'

export async function predictRemote(payload, signal) {
  const res = await fetch(`${API_BASE}/predict`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal,
  })

  if (!res.ok) {
    // Show the backend's error message, not just the status code
    let detail = ''
    try {
      const err = await res.json()
      detail = typeof err.detail === 'string' ? err.detail : JSON.stringify(err.detail)
    } catch {}
    throw new Error(`API ${res.status}${detail ? `: ${detail}` : ''}`)
  }

  const json = await res.json()
  const v = Number(json.estimated_price_lakh)
  if (!Number.isFinite(v)) throw new Error('Bad API response')
  return v
}