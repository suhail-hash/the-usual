# The Usual

A regular sits down and says "like always". The barber doesn't remember what that was. This app does: it keeps a name, a few photos and the cut.

**Open it on your phone: https://the-usual-barber.pages.dev/**

## What it does

- Saves a client on one page: name, up to four photos, and how each area was cut.
- Shows the usual as soon as you tap a face, with past cuts behind it.
- Guesses who is probably next from how often they come.
- Works without internet, from its own icon, on iPhone and Android.
- Speaks English, Arabic and German, and starts in the phone's language.

## Where the data is

Only on the phone. There is no server, no login and no tracking, so nobody else can see the clients, and nobody else can bring them back either. Save a backup in the settings and keep the file somewhere else. The file isn't encrypted, so keep it private.

To try the app without real people, choose "Try it with sample clients". Their faces are made by AI. To see how the app copes with a full shop, tap the version number on the home screen five times quickly: that loads 100 of them.

## Run it

```
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm test` | Runs the tests |
| `npm run build` | Checks the types and makes the finished app in `dist` |
| `npm run preview` | Serves `dist`, including offline use |

On every push to `main`, Cloudflare Pages runs the tests and then puts the new version online.

## How it is built

React, TypeScript, Vite, Tailwind, and Dexie for the database inside the browser. Each feature has its own folder, and a screen never talks to the database directly:

```
screen  ->  hook  ->  repository  ->  database
```

The reasons behind these choices are in [docs/PLAN.md](docs/PLAN.md).
