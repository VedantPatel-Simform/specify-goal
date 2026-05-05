# Quickstart — Minimalist URL Shortener

Run locally (development):

1. Enter project folder and install deps:

```bash
cd backend
npm install
```

2. Start in dev mode (requires `ts-node-dev`):

```bash
npm run dev
```

3. Examples

Create a short link:

```bash
curl -X POST http://localhost:3000/shorten -H 'Content-Type: application/json' -d '{"url":"https://example.com"}'
```

Visit a short link in a browser: open `http://localhost:3000/<token>`

Notes: Data is stored in-memory and will be lost on service restart.
