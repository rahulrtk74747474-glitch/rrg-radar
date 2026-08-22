# RRG Radar

First-version Relative Rotation Graph app prototype for Indian market sector and stock rotation analysis.

## What is included

- 5m, 15m, 1h, 4h, daily, weekly, monthly, and yearly RRG views.
- All-sectors view.
- Sector drill-down to see stock-level RRG placement.
- Preset universes:
  - NIFTY 50
  - Bank Nifty
  - NIFTY Midcap 150 seed list
  - Custom editable symbols
- Editable custom chart list with local browser storage.
- Smooth RRG tail curves.
- Selected-symbol detail panel showing the 20-bar tail used for the active timeframe.
- Simulated RS-Ratio and RS-Momentum values for UI testing.
- No login, no real credentials, no API keys, and no live financial data in this first version.

## Run locally

On Windows PowerShell, start the app and open it automatically with one command:

```powershell
powershell -ExecutionPolicy Bypass -File .\start-rrg.ps1
```

Stop the local server with:

```powershell
powershell -ExecutionPolicy Bypass -File .\stop-rrg.ps1
```

Or start it normally on any supported operating system:

```bash
npm run start
```

Then open:

```text
http://127.0.0.1:4173
```

Run static checks:

```bash
npm run check
```

## Live data plan

The public app should not call Angel One SmartAPI directly because mobile/web app bundles can be inspected. The safe flow is:

1. App asks our backend for symbols and historical candles.
2. Backend authenticates with Angel One SmartAPI using `.env` secrets.
3. Backend normalizes daily/weekly/monthly/yearly price history.
4. Backend calculates or returns RS-Ratio, RS-Momentum, and tail history.
5. App renders the RRG chart without ever seeing SmartAPI secrets.

Useful future backend routes:

```text
GET /api/universes
GET /api/history?symbol=RELIANCE&timeframe=weekly
POST /api/rrg
```

## Index universe source plan

Current constituents change over time, so the production app should refresh official constituent CSVs instead of hardcoding lists.

- NIFTY 50 CSV: `https://nsearchives.nseindia.com/content/indices/ind_nifty50list.csv`
- NIFTY Midcap 150 CSV: `https://nsearchives.nseindia.com/content/indices/ind_niftymidcap150list.csv`

Bank Nifty and sector lists should be refreshed the same way from NSE/Nifty index pages or from the licensed market-data provider.

## Play Store safety notes

- Keep this as an education/charting app, not investment advice.
- Add a clear disclaimer before release.
- Complete Play Console financial features declaration.
- Add privacy policy and data safety declaration.
- Use backend-only secrets.
- Add AdMob only after the UI is stable, with careful placement and frequency limits.

## Next build step

Build the backend adapter for Angel One SmartAPI, then replace simulated chart values with real historical OHLC-derived RRG calculations.
