# J.A.R.V.I.S. — Starter project

This is the first, local-only interface for your personal assistant.

## What works now
- Responsive tablet-friendly dashboard
- Live clock and greeting
- Simple built-in commands (time, date, focus tip, hello, help)
- Browser speech output when supported
- Optional speech recognition when supported by the browser
- Notes stored in this browser using localStorage

## What is not connected yet
- No online AI model is connected.
- No API key is included.
- Notes stay in this browser and are not encrypted or synced.
- Browser speech recognition support varies. Text input always remains available.

## Run it
Open `index.html` in a modern browser. For microphone access and installable PWA behavior, publish it over HTTPS (for example, GitHub Pages).

## Next stage
Add a small backend (Cloudflare Worker) and store the AI provider key as a server-side secret. Never put API keys in `index.html`, JavaScript files, or a public repository.

## Safety
Do not store passwords, financial details, private documents, or other sensitive information in this demo.
