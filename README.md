# PureF1 🏎️

A minimal Formula 1 calendar, built your way: [puref1.rodrigograc4.com](https://puref1.rodrigograc4.com)

Clean titles, no sponsor names, and only the sessions you want. Subscribe once
and the calendar keeps itself up to date.

```
FORMULA 1 LOUIS VUITTON GRAND PRIX DE MONACO 2026 - Race  →  F1 Monaco GP - Race
```

## Calendar links

Races are always included. Add options to the path, separated by hyphens:

| Option     | Adds                                 |
| ---------- | ------------------------------------ |
| `practice` | practice sessions                    |
| `quali`    | qualifying and sprint qualifying     |
| `emoji`    | an emoji before each title           |
| `<N>min`   | a reminder N minutes before (1–1440) |

```
webcal://puref1.rodrigograc4.com/calendar.ics
webcal://puref1.rodrigograc4.com/calendar/practice-quali-emoji-30min.ics
```

## Running locally

```
npm ci --prefix frontend
npm run dev --prefix frontend
```

## Disclaimer

PureF1 is an independent fan project and is not affiliated with Formula 1, FIA,
or Liberty Media. F1, Formula One, Formula 1, FIA Formula One World
Championship, Grand Prix and related marks are trade marks of Formula One
Licensing B.V.
