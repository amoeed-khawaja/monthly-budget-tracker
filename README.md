# Monthly Budget Tracker (Daddy Budget)

A mobile-first monthly house budget tracker inspired by Digital Khata, built for simple day-to-day expense and income logging. Data is stored locally in the browser so you can use it without a backend.

## Features

- Login-protected dashboard with home, reports, add record, and settings
- Local persistence via `localStorage`
- React Router client-side navigation
- Optimized for small screens and straightforward workflows

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- npm (included with Node.js)

### Install and run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

### Demo login

| Field    | Value    |
|----------|----------|
| Username | `shahid` |
| Password | `123`    |

After a successful login, the session is stored in `localStorage` until you log out or clear site data.

## Scripts

| Command           | Description              |
|-------------------|--------------------------|
| `npm run dev`     | Start development server |
| `npm run build`   | Production build to `dist` |
| `npm run preview` | Preview production build |

## Deploy on Vercel

1. Push this repository to GitHub and import the project in [Vercel](https://vercel.com/new).
2. **Framework preset:** Vite
3. **Build command:** `npm run build`
4. **Output directory:** `dist`
5. Deploy. Client-side routes are handled via `vercel.json` rewrites to `index.html`.

No environment variables are required for the default local-storage setup.

## License

Private project — use as needed for personal or household budgeting.
