# Focus
A Pomodoro study timer built with React and Vite. Ascent Labs internship, Project 3.

## Features
- Focus, short break and long break (after every 4 focus sessions), all configurable
- Timestamp-based countdown that survives refreshes and inactive tabs
- Daily session count and focus time, saved in localStorage
- Progress ring, optional sound and browser notification
- Responsive layout

## Technologies
React 18, JavaScript, Vite, CSS, localStorage

## Run locally
Requires Node.js 20 or newer.

    npm install
    npm run dev

Production build: `npm run build`, then `npm run preview`.

## Screenshots
_Add desktop and mobile screenshots here._

## Live demo
_Deployment link: add after deploying._

## Known limitations
- Use one tab at a time; multiple tabs can overwrite each other's data.
- Browsers may delay the completion alert in a background tab.
- Changing the system clock affects a running timer.
