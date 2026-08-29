# Devin Flashcards

A flashcard app for the Devin sales-navigation deck. It runs in any browser, installs to a phone
home screen, works offline, and tracks what you know and what you keep missing.

## Studying

- **Review due cards** — the main mode. Cards come back on a spaced-repetition schedule (SM-2):
  the ones you know return in weeks, the ones you miss return in minutes.
- **Weakest cards** — drills the cards you keep getting wrong.
- **Quick 10 / The 10 Reframes / Cram whole deck / any section** — pick from the study menu.

Each card shows the question, an optional hint (the deck's "Remember" line) before you answer, and
then Answer / Remember / Redirect / Why. Rate yourself Again, Hard, Good or Easy. On a keyboard,
space reveals the answer and 1-4 rate it.

The **Progress** tab shows overall mastery, mastery per section, a ranked list of concepts you
haven't grasped, reviews per day, and your day streak. Progress lives in the browser on that device;
export/import JSON to move it to another device.

## Install on a phone

Open the site, then:

- iPhone (Safari): Share → Add to Home Screen.
- Android (Chrome): menu → Install app / Add to Home screen.

## Development

```bash
npm install
npm run dev      # local dev server
npm test         # scheduling + deck integrity tests
npm run lint
npm run build    # production build into dist/
```

## Updating the deck

The cards are generated from `deck-source.md` (the markdown deck, with `Answer` / `Remember` /
`Redirect` / `Why` sections per card). After editing it:

```bash
npm run deck     # regenerates src/data/deck.json
```

Card ids are derived from the card numbers in the source, so existing progress survives edits as
long as numbering is stable.
