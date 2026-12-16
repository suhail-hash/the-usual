# The Usual: plan for version 1

Status: approved. Milestone 1 works on an iPhone (Android untested). Milestone 2 works there too. Milestones 3 and 4 are online and work on the phone. Milestone 5 is online. Milestone 6 is online and stays smooth with 100 clients on the iPhone. Milestone 7 is done: the app lives at https://the-usual-barber.pages.dev.
Design: private Figma file "The Usual".
Look to build: `design/new-look/index.html`. It replaces the Figma version of home, the usual and photos, and sets the style for the other screens.

## What it is for

Regulars say "like always" and the barber has forgotten the cut. The app finds the client by name or face and shows their usual cut in a few seconds, one-handed.

It is a free personal project with no outside requirements, built in about a day. The second goal is to learn the whole path from design to deployment, so the code should show patterns worth reusing.

## Decided

- A web app installed from a link, with its own icon, on iPhone and Android.
- All data stays on the phone. No accounts, no server, no Supabase, no domain.
- Free hosting on Cloudflare Pages.
- Languages: English, Arabic (right to left) and German.
- A splash screen and light animations.

Not in version 1: logins, syncing between devices, app stores, payments, the in-app camera (Figma screen 5), the at-the-chair screen (the usual now fits on one page), voice notes, and the computer version and landing page from the Figma "Website" page.

Version 1 fails if it is slower than asking the client, or if a barber loses clients without warning.

## Approaches considered

| Approach | Trade-off | |
|---|---|---|
| Installable web app | One codebase, free on both phones. The user adds the icon by hand on iPhone. | **Picked** |
| Native app (Expo or Capacitor) | Deeper phone access, but sharing it properly on iPhone needs Apple's paid account, plus signing setup. | Not now |
| Web app with Supabase | Syncs between devices, but adds logins, internet dependence and client photos on a server. | Not needed for one barber |

## Tech

| Job | Tool |
|---|---|
| Screens | React, TypeScript, Vite |
| Styling | Tailwind CSS, with the colours and fonts from Figma |
| Moving between screens | React Router, with `#` addresses chosen when the app was on GitHub Pages, which cannot redirect unknown paths |
| Data | IndexedDB through Dexie |
| Icon and offline use | vite-plugin-pwa |
| Animation | CSS only |
| Tests | Vitest for the data and backup code |
| Hosting | Cloudflare Pages, which tests, builds and publishes each push to `main` |

## What gets saved

- **Client:** name, created date, and a face photo only if it was changed by hand. Otherwise the front photo of their usual is used.
- **Cut:** client, date, up to four photos (front, left, back, right), settings, note, with the client pointing at the one cut that is their usual.
- **Photo:** the image and a small thumbnail, in their own table so lists stay fast.
- **Setting:** area (top, sides, fade, neckline, beard), tool, value. Values are stored language-free (a guard number, a length in millimetres, or a style name), so switching language never changes the data.
- **Preferences:** language, and the date of the last backup.

Photos are shrunk to about 1200 px before saving, roughly 200 KB each. Each client has one usual at a time.

## Architecture

Feature folders, with one direction for the code inside them:

```
screen  ->  hook  ->  repository  ->  database
(shows)    (connects)  (reads, saves)   (Dexie)
```

```
src/
  app/                 start-up, routes, splash
  features/
    clients/           home, search, add a client
      ClientsScreen.tsx
      components/      ClientCard, NextClientHero
      useClients.ts
      clientRepo.ts
    cuts/              the usual, save a cut, past cuts
      UsualScreen.tsx
      components/      SettingTile, AngleViewer
      useUsual.ts
      cutRepo.ts
      cutRules.ts      plain functions: next visit, replacing the usual
      cutRules.test.ts
    backup/            save and restore a file
    settings/          language
    install/           iPhone guide, Android button
    welcome/           what opens first, and the tour through the real app
    samples/           made-up clients for trying the app
  shared/
    db/                Dexie tables and types
    photos/            pick, shrink and show photos
    i18n/              en, ar, de
    ui/                Button, Sheet, Icon
```

| Pattern | Where | What it teaches |
|---|---|---|
| Feature folders | `features/` | Code that changes together lives together |
| Repository | `clientRepo.ts`, `cutRepo.ts` | Only these files know Dexie exists. Moving to Supabase later mostly means rewriting them |
| Custom hooks | `useClients.ts`, `useUsual.ts` | Screens ask for data without knowing where it comes from |
| Pure functions | `cutRules.ts` | Rules without screens or storage are the easiest code to test |
| Adapter | `shared/photos`, `install/` | iPhone and Android differences are hidden in one place |
| Tagged types | Setting values | TypeScript makes us handle every kind of value |

Rules:
1. Screens never import Dexie or a repository. They use hooks.
2. `shared/` never imports from `features/`.
3. `clients` may use `cuts`, never the other way round. `backup` works on the database as a whole. `clients` and `settings` may show its parts. `samples` also works on the database as a whole, and `welcome` may show parts of any feature.
4. Something moves to `shared/` only when a second feature needs it.

Left out on purpose: Redux or another state library (Dexie's live queries already refresh the screens), dependency injection, and extra "clean architecture" layers. They solve problems this app does not have.

## Rules for the builder

- **Photos:** every photo slot offers two choices: "Take a photo" (file input that opens the camera) and "Choose from your phone" (file input without it, so old photos work). When the photo is an old one, let the user set the date of the cut.
- **Camera:** use the phone's own camera through a file input. Do not build a live viewfinder: there are reports of rotated video and repeated permission questions in installed iPhone web apps.
- **Storage:** ask the phone for persistent storage. Remind the user to back up if the last backup is over two weeks old.
- **Install:** on iPhone, show the install steps before the first client is added, because Safari and the installed app store data separately. On Android, show an Install button.
- **Languages:** no text written directly in screens. Use start/end spacing, not left/right, so Arabic mirrors by itself. Photo sides (left, right) never swap. Bundle the fonts so they work offline: Bricolage Grotesque and Figtree, with Alexandria for Arabic.
- **Units:** centimetres for scissors in every language. Clipper guards show their number and millimetres.
- **Glass effect:** only for small labels and buttons lying on a photo. Never on scrolling lists or behind long text: it costs performance and is hard to read in a bright shop.
- **Motion:** only move or fade things, under 0.5 seconds. Turn it off when the phone is set to reduce motion. The splash never delays an app that is ready by more than a second.
- **Deleting a client** removes their photos and cuts too, after one confirmation.

## Security and privacy

- The public GitHub repository holds code only. Client names and photos are never sent anywhere.
- No passwords or secret keys exist in the project, so there are none to leak.
- A backup file contains names and photos, so it should be kept somewhere private.
- Anyone who can unlock the phone can open the app.
- Use only the AI-made sample faces for the demo, or photos of people who agreed.

## Milestones

Built in order. Each ends with a commit, a look at it together, and a quick try on your own phone. Each also has one thing to learn.

### 1. An icon on your phone
Project set-up, colours and fonts, splash, online at its free link.
Learn: Vite, PWA basics, automatic deployment.
- [ ] It installs on your phone and opens full screen from the icon.
- [ ] It opens in flight mode.
- [ ] A small text change, once pushed, appears on the phone.

### 2. Remember a face
Home, search, add a client with a name and photo. Texts go through the language files from the start.
Learn: repository, custom hooks, adapter.
- [ ] Camera and old photos both work, and photos appear upright.
- [ ] The client is still there after closing the app.

This comes early because the phone's camera and storage are the riskiest part.

### 3. The usual
The cut page, four photos, "Save today's cut" filled in from the usual, past cuts, edit and delete.
Learn: pure functions, tagged types, tests.
- [ ] Opening the app to seeing the usual takes under 5 seconds.
- [ ] Saving a cut as the usual replaces the old one.

### 4. Never lose a client
Save and restore a backup, with a reminder.
Learn: files, checking data before trusting it.
- [ ] Back up, delete the app, reinstall, restore: everything returns.

### 5. Three languages
English, Arabic and German, with the choice in settings.
Learn: translation and right-to-left layout.
- [ ] Arabic mirrors every screen.
- [ ] Switching language leaves the saved cut unchanged.

### 6. Finish
Install guide, empty screens, animations, sample clients for showing it, README.
Learn: final checks before a release.
- [x] Scrolling stays smooth with 100 clients.
- [ ] A fresh install makes sense without an explanation.

### 7. Move to Cloudflare Pages
Own address for the app, and the option of a private repository. Data does not follow to a new address, so move it with a backup from milestone 4.
Learn: choosing where an app lives, moving users safely.
- [ ] The app installs from the new address and the backup restores there.

If the day runs short, 1 to 4 already make a useful app.

## Needed from you

- A GitHub account signed in on this computer, and your OK for a public repository.
- Your phone. If you only have one kind, the other stays untested and the README says so.
