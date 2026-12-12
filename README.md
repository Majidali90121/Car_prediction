# GaadiGauge - used-car price site (React + pure CSS 3D)

A React front end for your FastAPI `POST /predict` car-price model.
No UI libraries, no chart libraries, no 3D libraries: every 3D effect
(turntable car, rolling odometer digits, 3D model dial, flip cube, 3D bars,
flip cards, spinning coin) is plain CSS 3D transforms in **one stylesheet**:
`src/styles/app.css`.

## Run it

```bash
npm install
cp .env.example .env        # set VITE_API_URL to your FastAPI address
npm run dev                 # http://localhost:5173
```

No Python handy? `npm run mock-api` starts a stand-in API on port 8000.
To point the site at any backend without rebuilding, add `?api=https://your-api` to the URL.

## Backend: one required change

Your `main.py` had no CORS middleware, so a browser on another origin
(localhost:5173, Vercel...) is blocked. `backend/main.py` is your code plus:

```python
from fastapi.middleware.cors import CORSMiddleware
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])
```

In production, replace `"*"` with your site URL.

## What is on the page

| Section | What it does |
|---|---|
| Hero | 3D turntable car, mouse parallax, rolling tyres on a moving road |
| Studio | 3D model dial (arrows / keys / click), age + mileage sliders and number boxes, 3D flip CNG switch, **rolling 3D odometer price**, PKR value, live price from `/predict` |
| Why this price | Waterfall build-up, biggest drag / boost, **3D bar chart** (tap a bar to switch model), full coefficient table |
| Trends | Price vs age and vs mileage for all models, hover scrubber, click to move your car |
| Forecast (new) | Value over the next 10 years with adjustable km/year, "keep it for N years" |
| Deal check (new) | Type a seller's asking price, get a gauge verdict + offer / walk-away prices |
| Garage (new) | Save up to 8 cars (kept in the browser), compare, reload |
| Extras | Shareable link (state lives in the URL hash), light/dark theme, offline fallback, auto-retry, phone layout with a bottom dock, `prefers-reduced-motion` support |

## How the numbers work

The API returns only a price. On load the app sends 9 probe requests and
recovers the model's linear coefficients (Civic is the reference model, since
your backend has no `Model_Civic` column). Charts, forecast and breakdown then
run instantly in the browser. The big headline price always comes from a real
`/predict` call, so it can differ from a chart value by 0.01 lakh because the
API rounds to 2 decimals. If the API is unreachable, built-in coefficients
(read from your dummy screenshots) are used and the badge shows "Offline estimate".
If your real model is not linear, the charts become approximations.

## Files

```
src/App.jsx               state, API calls, garage, share link
src/lib/model.js          models, calibration, breakdown maths
src/lib/api.js            POST /predict
src/components/*.jsx      one file per section / 3D piece
src/styles/app.css        the single stylesheet (tokens, 3D, media queries)
backend/main.py           your API + CORS
tools/mock_api.mjs        stand-in API for trying the UI
```

Deploy: `npm run build` -> upload `dist/` (Vercel/Netlify), set `VITE_API_URL`.
