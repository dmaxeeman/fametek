# Social Media Post Tracker (Facebook + Instagram)

A simple TypeScript web app (powered by Vite) for tracking social media posts.

## 1) Prerequisites

Install these tools on your local machine:

- **Node.js 20+** (or latest LTS)
- **npm** (comes with Node.js)
- Optional: **Git**

Check versions:

```bash
node -v
npm -v
```

## 2) Clone and open the project

```bash
git clone <your-repo-url>
cd fametek
```

If you already have the files locally, just open a terminal in the project folder.

## 3) Install dependencies

```bash
npm install
```

This installs `vite` and `typescript` from `package.json`.

## 4) Start development server

```bash
npm run dev
```

Vite will print a local URL, usually:

- `http://localhost:5173/`

Open that URL in your browser.

## 5) Build for production

```bash
npm run build
```

This runs:

1. Type check/compile with `tsc`
2. Build static assets with `vite build`

Output is generated in the `dist/` folder.

## 6) Preview the production build

```bash
npm run preview
```

This serves the `dist/` output locally so you can test the production bundle.

## Common troubleshooting

### `npm install` fails

- Confirm internet access from your machine.
- Verify npm registry config:

```bash
npm config get registry
```

Expected default:

- `https://registry.npmjs.org/`

If needed, reset it:

```bash
npm config set registry https://registry.npmjs.org/
```

### Port 5173 already in use

Run with another port:

```bash
npm run dev -- --port 5174
```

### Clean reinstall

```bash
rm -rf node_modules package-lock.json
npm install
```

## Project scripts

- `npm run dev` → start local dev server
- `npm run build` → type-check + production build
- `npm run preview` → preview production build
