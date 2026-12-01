# Confession Tracker — കുമ്പസാര സഹായി

A bilingual (**English / മലയാളം**) Catholic confession tracker and examination of conscience companion, adapted from the Android app (`com.example.confessiontracker`) into a privacy-first static web app.

Every user's confession dates and language preference are stored locally in their browser's `localStorage`—no account, backend, or server required.

---

## Screenshots

| Home — God's Child (≤ 14 days) | Guidance & Checklist | Warning — Devil's Child (> 30 days) |
| :---: | :---: | :---: |
| ![Home - God's Child](docs/screenshots/home-gods-child.jpg) | ![Guidance & Examination Checklist](docs/screenshots/guidance-checklist.jpg) | ![Home - Devil's Child](docs/screenshots/home-devils-child.jpg) |

---

## Features

- **Spiritual State Tracking**: Automatically calculates days elapsed since your last confession and transitions through three states:
  - **God's Child / ദൈവത്തിന്റെ പൈതൽ** (`≤ 14 days`) — Light grace theme with countdown to drifting.
  - **Drifting to the Dark Side / ഇരുളിലേക്ക് നീങ്ങുന്നു** (`15–30 days`) — Twilight warning theme with countdown.
  - **Devil's Child / സാത്താന്റെ പൈതൽ** (`> 30 days`) — Dark crimson alert theme urging immediate confession.
- **5-Step Confession Guidance**:
  1. Examination of Conscience (expandable 10-question checklist with live progress counter)
  2. Contrition (expandable Act of Contrition prayer)
  3. Firm Purpose of Amendment
  4. Confession (Oral)
  5. Penance
- **Confession History**: Log today's confession in one tap or pick any past date, view relative time (`Today`, `Yesterday`, `N days ago`), and delete entries with confirmation.
- **Instant Bilingual Toggle**: Switch between **English** and **Malayalam (മലയാളം)** from the top bar at any time.

---

## Run Locally

**Prerequisites:** Node.js 18+

```bash
npm install
npm run dev
```

## Hosting (GitHub Pages)

This repository includes [deploy.yml](.github/workflows/deploy.yml) for automatic deployment to **GitHub Pages** on every push to `main`:

1. Open **Settings → Pages** in your GitHub repository.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. The site will build and publish at `https://elvinjacob.github.io/Kumbasaram/`.
