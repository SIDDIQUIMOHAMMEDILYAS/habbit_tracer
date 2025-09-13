# Habit Tracker PWA — README

> A Progressive Web App (PWA) habit tracker. Includes offline storage, installable manifest, service worker, and a simple React frontend.

---

## Project overview

This repository contains a small, production-ready Habit Tracker PWA built with React (Vite), localStorage persistence, and a Service Worker for offline usage. The README below includes the full project structure and **all code files** required to run the app locally and build for production.

You can use this as a complete starting project or extract individual files into your own repository.

---

## Features

* Create, edit, and delete habits
* Track daily completions
* Simple streaks counting
* Local persistence (localStorage)
* PWA enabled (manifest.json + service worker)
* Responsive (mobile-first)
* Basic accessibility considerations

---

## Tech stack

* React (via Vite)
* JavaScript (ESM)
* Plain CSS (easy to swap for Tailwind)
* Service Worker (Workbox-free, vanilla)
* localStorage for persistence

---

## Folder structure

```
habit-tracker-pwa/
├─ package.json
├─ public/
│  ├─ index.html
│  └─ manifest.json
├─ src/
│  ├─ main.jsx
│  ├─ App.jsx
│  ├─ index.css
│  ├─ service-worker.js
│  ├─ sw-register.js
│  ├─ hooks/
│  │  ├─ useLocalStorage.js
│  │  └─ useCountdown.js
│  └─ components/
│     ├─ HabitForm.jsx
│     ├─ HabitList.jsx
│     └─ HabitItem.jsx
└─ README.md
```


## Testing & tips

* Remove data in `localStorage` to reset during testing: `localStorage.removeItem('habits:v1')`
* To test PWA install prompt: run `npm run build` and `serve -s dist`, open `http://localhost:5000` and use Chrome DevTools > Application > Manifest to inspect.
* If service worker caches stale files, update CACHE\_NAME to bust.

---

## Improvements you can make

* Add user authentication and cloud sync
* Replace localStorage with IndexedDB for larger datasets
* Add notifications and reminders (Notification + Alarms via background sync)
* Add analytics, better UI, and unit tests (Jest + React Testing Library)

---

## License

MIT

---

If you'd like, I can:

* produce a zip with this full project
* convert it to TypeScript
* add a server for sync (Express + MongoDB)

Tell me which and I'll generate it next.
# habbit_tracer
