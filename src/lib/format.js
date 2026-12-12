export const lakh = (n) => (Number.isFinite(n) ? Math.max(0, n) : 0).toFixed(2)
export const signed = (n, d = 2) => (n >= 0 ? '+' : '−') + Math.abs(n).toFixed(d)
export const pkr = (lakhValue) =>
  'Rs ' + Math.round(Math.max(0, lakhValue) * 100000).toLocaleString('en-US')
export const kmText = (km) => Number(km).toLocaleString('en-US') + ' km'
export const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
