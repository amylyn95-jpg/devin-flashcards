---
name: testing-flashcards-pwa
description: How to run and end-to-end test the devin-flashcards Vite/React PWA locally, including localStorage progress state, keyboard shortcuts, and mobile-viewport checks.
---

# Testing the devin-flashcards PWA

## Run it
- `cd <repo> && npm run dev -- --port 5173 --host` (deps are already vendored in `node_modules`; `npm install` if missing).
- No backend, no auth, no secrets. Everything is client-side.
- Open `http://localhost:5173` in Chrome.

## State
- All progress lives in localStorage key `devin-flashcards.progress.v1`
  (`{version:1, cards:{[id]:CardProgress}, history:[{date,reviews}]}`).
- A "fresh profile" = key absent. Prefer the in-app **Progress → Reset progress**
  button (confirm dialog "Erase all study progress on this device?") over clearing
  storage from devtools, so the recording shows real UI usage.
- Grading writes state synchronously via a `useEffect`, so a plain F5 is enough to
  verify persistence.

## Useful behaviours to assert (src/srs.ts, src/components/StudyView.tsx)
- Fresh deck: 67 cards / 16 sections; home shows "Review 67 due cards".
- Grade **Again** requeues the card at the end of the *session* queue, so the
  "N left" counter does NOT decrement; Hard/Good/Easy decrement it. Use a
  2-card section (e.g. "Multi-player") to prove the Again card actually reappears
  in a few clicks instead of grinding through 67 cards.
- Keyboard: Space/Enter reveals; digits 1-4 = Again/Hard/Good/Easy and are ignored
  before the answer is revealed.
- "Again" sets the card due `now + 60s`, so the home due count can tick back up a
  minute later — expect small, explainable drifts in "Cards due".
- "Concepts you haven't grasped yet" / "Shaky cards" uses
  `lapses > 0 || masteryScore < 60`, and a card graded Good once scores 55%, so the
  list legitimately contains cards that were never graded Again. Don't report that
  as a functional bug without checking `weakestCards` first.

## Mobile viewport
- Use Chrome DevTools device emulation at 390x844. `ctrl+shift+m` sent to the page
  window can be swallowed by Chrome UI — undock DevTools into its own window and
  press `ctrl+shift+m` there, or click the "Toggle device toolbar" button.
- The DevTools screencast pane can pan horizontally and make content *look* clipped
  at the viewport edge. Before reporting overflow, confirm with
  `document.documentElement.scrollWidth` vs `clientWidth` (they should both be 390).

## Devin Secrets Needed
- None.
