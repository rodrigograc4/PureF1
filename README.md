<div align="center">

<img src="frontend/public/preview.jpg" alt="" width="420" />

# PureF1

A minimal Formula 1 calendar, built your way, deployed at [**puref1.rodrigograc4.com**](https://puref1.rodrigograc4.com)

[![License: AGPL v3](https://img.shields.io/badge/License-AGPL%20v3-e10600.svg)](LICENSE)
[![Version](https://img.shields.io/github/package-json/v/rodrigograc4/PureF1?filename=frontend%2Fpackage.json&color=e10600&label=version)](frontend/package.json)

</div>

The official F1 calendar buries every session under a sponsor name, and gives
you the whole weekend whether you want it or not. PureF1 is a subscription feed
that fixes both: clean titles, and only the sessions you actually care about.

Pick what you want on the page, subscribe once, and the calendar keeps itself
up to date. Past sessions drop off on their own.

```
FORMULA 1 LOUIS VUITTON GRAND PRIX DE MONACO 2026 - Race     →     F1 Monaco GP - Race
```

## Features

- **Only the sessions you want**: races always, qualifying and practice
  optional. Sprint weekends are handled too — the sprint counts as a race and
  sprint qualifying as qualifying.
- **Clean titles**: `F1 Monaco GP - Race`, never the sponsor's name.
- **Emoji, if you like them**: 🏎️ for practice, ⏱️ for qualifying, 🏁 for
  races. Off by default.
- **Reminders on your terms**: on or off, and you choose how many minutes
  before each session.
- **A real subscription**: one link, and the calendar updates itself. Nothing
  to re-download when the season moves on.
- **Readable links**: the options live in the URL, so you can see what you
  subscribed to.

## The calendar

Races are always included, so the path only names what you add to them. Tokens
are separated by hyphens and order does not matter.

| Token      | Effect                               |
| ---------- | ------------------------------------ |
| `practice` | free practice and pre-season testing |
| `quali`    | qualifying and sprint qualifying     |
| `emoji`    | prefixes each title with an emoji    |
| `<N>min`   | reminder N minutes before (1–1440)   |

```
webcal://puref1.rodrigograc4.com/calendar.ics
webcal://puref1.rodrigograc4.com/calendar/quali.ics
webcal://puref1.rodrigograc4.com/calendar/practice-quali-emoji-30min.ics
```

An unknown token is ignored rather than rejected: a calendar somebody already
subscribed to should keep answering even if the URL has a typo.

## How it works

```
schedule.json     the whole season, in UTC — the only source of data
api/calendar.js   builds the .ics on request
vercel.json       site build + rewrites
frontend/         the site (Vite + React)
```

`schedule.json` holds the entire season, including sessions that have already
happened. Filtering out the past is done per request by the function, so the
file only changes when the season itself does.

The function makes no network calls: the schedule is bundled into it, so the
feed keeps answering even when everything else is down. Event UIDs are derived
from the season, the title and the day, which means correcting a time within
the same day updates the event in people's calendars instead of deleting it and
creating a new one.

## Running it

```
npm ci --prefix frontend
npm run dev --prefix frontend
```

At the start of a season, fill `schedule.json` with that year's sessions. Times
are UTC, `category` is `practice`, `qualifying` or `race`, and titles follow
`F1 <Name> GP - <Session>`:

```json
{
  "season": 2027,
  "created": "2027-01-15T00:00:00Z",
  "sessions": [
    {
      "summary": "F1 Australian GP - Practice 1",
      "category": "practice",
      "start": "2027-03-05T01:30:00Z",
      "end": "2027-03-05T02:30:00Z",
      "location": "Australia"
    }
  ]
}
```

## Licence

The code is licensed under the [GNU AGPL v3](LICENSE). In short: use it, change
it, host it - but if you run a modified version as a public service, its source
has to be available too.

Copyright © 2026 Rodrigo Graça.

**`schedule.json` is not covered by that licence.** It is a Formula 1 session
schedule, which is not mine to license. It is included so the project runs, and
nothing here grants you rights over it.

## Disclaimer

PureF1 is an independent fan project and is not affiliated with Formula 1, FIA,
or Liberty Media. F1, Formula One, Formula 1, FIA Formula One World
Championship, Grand Prix and related marks are trade marks of Formula One
Licensing B.V.
