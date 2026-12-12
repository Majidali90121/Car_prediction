// Tiny stand-in for the FastAPI backend so you can try the UI without Python.
//   node tools/mock_api.mjs        ->  http://localhost:8000/predict
import http from 'node:http'

const MODEL = { Civic: 0, Alto: -8.933, 'City IVTEC': -3.721, 'Corolla GLI': -2.103, 'Cultus VXR': -8.675, 'Mehran VXR': -11.909 }
const port = Number(process.env.PORT || 8000)

http
  .createServer((req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
    if (req.method === 'OPTIONS') return res.writeHead(204).end()
    if (req.method === 'POST' && req.url === '/predict') {
      let body = ''
      req.on('data', (c) => (body += c))
      req.on('end', () => {
        try {
          const { age, km_k, cng, model } = JSON.parse(body)
          const p = 23.433 + (MODEL[model] ?? 0) - 0.679 * age - 0.012 * km_k - 0.102 * cng
          res.writeHead(200, { 'Content-Type': 'application/json' })
          res.end(JSON.stringify({ estimated_price_lakh: Math.round(p * 100) / 100 }))
        } catch {
          res.writeHead(422).end('{}')
        }
      })
      return
    }
    res.writeHead(404).end()
  })
  .listen(port, () => console.log(`mock API on http://localhost:${port}/predict`))
