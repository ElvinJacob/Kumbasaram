# Confession Tracker — കുമ്പസാര സഹായി

A bilingual (**English / മലയാളം**) Catholic confession tracker, examination of conscience companion, and parish friend-group app—adapted from the Android app (`com.example.confessiontracker`) into a React + Capacitor Android & Web app backed by **Firebase Auth** and **Firestore**.

Your Examination of Conscience checklist and confession history stay private on your device (`localStorage`), while your nickname, avatar, spiritual status, live church status, and parish chat sync in real time with your friends.

---

## Screenshots

| Home — God's Child (≤ 14 days) | Guidance & Checklist | Warning — Devil's Child (> 30 days) |
| :---: | :---: | :---: |
| ![Home - God's Child](docs/screenshots/home-gods-child.jpg) | ![Guidance & Examination Checklist](docs/screenshots/guidance-checklist.jpg) | ![Home - Devil's Child](docs/screenshots/home-devils-child.jpg) |

---

## Features

- **Spiritual State Tracking**: Automatically calculates days elapsed since your last confession and shifts the app's theme across three states:
  - **God's Child / ദൈവത്തിന്റെ പൈതൽ** (`≤ 14 days`) — Light grace theme with countdown to drifting.
  - **Drifting to the Dark Side / ഇരുളിലേക്ക് നീങ്ങുന്നു** (`15–30 days`) — Twilight warning theme with countdown.
  - **Devil's Child / സാത്താന്റെ പൈതൽ** (`> 30 days`) — Dark crimson alert theme urging immediate confession.
- **5-Step Confession Guidance & Private Checklist**:
  - 5-step guide with an expandable 10-question Examination of Conscience checklist (with live progress counter) and expandable Act of Contrition prayer.
- **Confession History**: Log today's confession in one tap or pick any past date, view relative time (`Today`, `Yesterday`, `N days ago`), and delete entries with confirmation.
- **Firebase Sign Up & Log In**: Email/Password accounts with custom display name, emoji avatar, and Group/Parish Room Code.
- **Squad Leaderboard (Saints vs. Sinners)**:
  - Live ranking of everyone in your room from fewest days elapsed to most overdue, with funny religious titles (*"Fresh Out the Booth ✨"*, *"Certified Saint 😇"*, *"Temptation's Target 👀"*, *"Needs Holy Water ASAP 🔥"*).
  - Live church status selector (`🏠 Chilling`, `🚗 Heading to Church`, `🙏 In Confessional`).
  - **🙏 Pray** and **💧 Holy Water** nudge buttons.
- **Parish Chatrooms & Confession Invites**:
  - Browse, switch, or create parish-based chatrooms.
  - Real-time messaging and **"Invite for Confession"** cards with church/time details and one-tap **"I'm In! 🙏"** RSVPs.
- **In-App Update Notifications & Versioned Releases**:
  - Automatically checks GitHub Releases for newer `v1.0.N` APK builds and shows a one-tap update banner inside the app.
- **Instant Bilingual Toggle**: Switch between **English** and **Malayalam (മലയാളം)** at any time.

---

## Download Android APK

Grab the latest versioned `ConfessionTracker.apk` directly from [GitHub Releases](https://github.com/ElvinJacob/Kumbasaram/releases/latest).

---

## Run Locally

**Prerequisites:** Node.js 18+

```bash
npm install
npm run dev
```

---

## Firebase & CI/CD Setup

1. **Firebase Console**:
   - Enable **Authentication → Sign-in method → Email/Password**.
   - Enable **Firestore Database** and allow authenticated reads/writes on `rooms/{roomCode}` and its subcollections (`members`, `messages`).
   - *(Optional)* Override the built-in config via `.env` or GitHub Actions Secrets (`VITE_FIREBASE_*` keys listed in [.env.example](.env.example)).
2. **Versioned Android APK Builds** ([build-apk.yml](.github/workflows/build-apk.yml)):
   - Every push to `main` builds the Capacitor Android debug APK, increments `versionCode` / `versionName` (`1.0.<run_number>`), and publishes a versioned GitHub Release (`v1.0.<run_number>`).
3. **GitHub Pages** ([deploy.yml](.github/workflows/deploy.yml)):
   - Enable **Settings → Pages → Build and deployment → Source: GitHub Actions** to publish the web version at `https://elvinjacob.github.io/Kumbasaram/`.
