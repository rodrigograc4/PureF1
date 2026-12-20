<div align="center">

# PureF1 🏎️

A minimal Formula 1 calendar, built your way, deployed at [**puref1.rodrigograc4.com**](https://puref1.rodrigograc4.com)

[![License: MIT](https://img.shields.io/badge/License-MIT-e10600.svg)](LICENSE)
[![Version](https://img.shields.io/github/package-json/v/rodrigograc4/PureF1?filename=frontend%2Fpackage.json&color=e10600&label=version)](frontend/package.json)

</div>

The official F1 calendar buries every session under a sponsor's name, and gives
you the whole weekend whether you want it or not. PureF1 is a calendar
subscription that fixes both: clean titles, and only the sessions you actually
care about. Pick what you want, subscribe once, and your calendar app keeps it
up to date for the rest of the season.

```
FORMULA 1 LOUIS VUITTON GRAND PRIX DE MONACO 2026 - Race  →  F1 Monaco GP - Race
```

## Features

- **Only the sessions you want**: races are always in, qualifying and practice
  are yours to add. Sprint weekends are covered too: the sprint counts as a
  race, sprint qualifying as qualifying, and pre-season testing as practice.
- **Clean titles**: `F1 Monaco GP - Race`, never the sponsor's name, with the
  country as the location.
- **Emoji, if you like them**: 🏎️ for practice, ⏱️ for qualifying and 🏁 for
  races. Off by default.
- **Reminders on your terms**: none at all, or as many minutes before each
  session as you choose, from 1 to 1440.
- **A real subscription**: one link that your calendar app checks on its own.
  Changes to the schedule reach you without doing anything, and sessions that
  have already happened drop off.
- **Readable links**: your choices live in the URL, so you can always tell what
  a calendar is subscribed to.
- **Works with any calendar app**: Apple Calendar, Google Calendar, Outlook or
  anything else that reads `.ics` subscriptions.

## Interface

### Home

<img src="docs/screenshot-home.png" alt="The PureF1 home page" width="100%" />

The page opens with what PureF1 does and why. The bar across the top stays in
place as you scroll and always shows the next race weekend, its country and its
dates, with a shortcut to the calendar builder on the right.

### Calendar builder

<img src="docs/screenshot-calendar.png" alt="The calendar builder" width="100%" />

Each switch adds something to your calendar: emoji, practice, qualifying and a
reminder with the number of minutes you want. Races are always on. Practice
can only be added together with qualifying, since a calendar with practice but
no qualifying is not one anybody asks for, and turning qualifying off takes
practice with it.

The link below the switches updates as you go. **Subscribe to Calendar** opens
it in your calendar app, and the copy button is there for apps that want the
link pasted in by hand. On the right, a preview shows how a session will look
in your calendar next to how the official calendar names it.

## Calendar links

Races are always included, so the path only names what you add to them.
Options are separated by hyphens and order does not matter.

| Option     | Adds                                 |
| ---------- | ------------------------------------ |
| `practice` | practice sessions and testing        |
| `quali`    | qualifying and sprint qualifying     |
| `emoji`    | an emoji before each title           |
| `<N>min`   | a reminder N minutes before (1-1440) |

```
webcal://puref1.rodrigograc4.com/calendar.ics
webcal://puref1.rodrigograc4.com/calendar/quali.ics
webcal://puref1.rodrigograc4.com/calendar/practice-quali-emoji-30min.ics
```

An unknown option is ignored rather than rejected, so a calendar somebody has
already subscribed to keeps working even if its link has a typo.

## Privacy

PureF1 collects nothing. There is no account, no cookies, no analytics and no
tracking of any kind. Your choices are not stored anywhere: they live only in
the link you subscribe to.

Your calendar app fetches that link now and then to look for changes, which is
how every calendar subscription works. Like any web server, the host may keep
standard logs of those requests (IP address, user agent, requested page). That
is the host's doing, not the app's, and is covered by their own privacy policy.

## Running it locally

Requires Node 20.19 or later, which is what Vite 7 needs.

```bash
git clone https://github.com/rodrigograc4/PureF1.git
cd PureF1
npm ci --prefix frontend
npm run dev --prefix frontend
```

| Command                             | What it does                           |
| ----------------------------------- | -------------------------------------- |
| `npm run dev --prefix frontend`     | Development server with hot reload     |
| `npm run build --prefix frontend`   | Production build into `frontend/dist/` |
| `npm run preview --prefix frontend` | Serves the production build locally    |
| `npm run lint --prefix frontend`    | ESLint over the site                   |

The development server only serves the site. The calendar links are answered
by a Vercel Function, so to try those locally run `vercel dev` from the root
of the repository instead.

## Deploying your own copy

Import the repository into Vercel and the defaults do the rest.
[vercel.json](vercel.json) already holds the build settings and the rewrites
that turn `/calendar.ics` and `/calendar/<options>.ics` into calls to the
function. No environment variables are needed.

## Tech stack

React 19, Vite 7 and Tailwind CSS 4 for the site, Material Icons for the few
icons it uses, and a single Vercel Function in plain JavaScript for the
calendar. The function has no dependencies and makes no network requests:
everything it needs is bundled with it.

## Project layout

```
api/
└── calendar.js   Builds the .ics for each request
frontend/
├── public/       Wordmark, icon and social preview image
└── src/
    ├── components/   Navbar, calendar builder, texts and footer
    └── pages/        The home page
docs/             Screenshots for this README
schedule.json     The season's sessions, in UTC
vercel.json       Build settings and calendar rewrites
```

Every event gets an id derived from the season, its title and its day. If a
session moves to a different time on the same day, calendar apps update the
event they already have instead of deleting it and adding a new one.

## Disclaimer

PureF1 is an independent fan project and is not affiliated with Formula 1, FIA,
or Liberty Media. F1, Formula One, Formula 1, FIA Formula One World
Championship, Grand Prix and related marks are trade marks of Formula One
Licensing B.V.

## License

[MIT](LICENSE) © 2026 Rodrigo Graça
