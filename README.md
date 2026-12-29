# Havoc

**English** | [Italiano](README.it.md)

A personal strength training log that runs in the browser and works from the iPhone Home Screen, with or without a connection. In English and Italian.

**Open the app: https://giulsms94.github.io/havoc/**

![Three screens from Havoc: today's workout with the weekly barbell, a set being logged, and an exercise animation](docs/screens-en.png)

> ### Your data stays on your phone
> Workouts, weight, heart rate, sleep, conditions and notes are saved only in your browser's storage. There is no server, no account, no analytics, no ads and no cookies. The author of the app does not receive your data and cannot see it.

## What it does

- **Today**: suggests the next workout, shows the week as plates on a barbell and a body map of what to train and what to rest
- **Log**: sets, weights, reps, notes, effort from 1 to 10, cardio in the same session
- **Plans**: builds a plan from your goal, days, time and equipment, or lets you write your own
- **Conditions**: 15 options that remove exercises using general rules
- **Progress**: goals, growth by exercise, charts and records
- **97 exercises** with an animation, instructions and the mistake to avoid

## Install it on an iPhone

1. Open the address above in Safari.
2. Tap Share, then **Add to Home Screen**.
3. Always open Havoc from that icon: Safari and the icon may keep separate data.

## Your data in detail

| Question | Answer |
|---|---|
| Where is it? | In the browser's `localStorage`, under the key `ghisa.v1`, on your device only |
| Is it encrypted? | Not by Havoc. Anyone using your unlocked phone can read it |
| How long does it stay? | Until you delete it. It is also lost if you remove the app from the Home Screen or clear website data, and the browser may clear it to free space or after a long time without use |
| How do I protect it? | **Profile, Save backup**. The file contains everything, health data included, and is not encrypted: keep it somewhere private |
| How do I delete it? | **Profile, Privacy and data, Delete all data**. Backups you saved elsewhere stay where they are |
| Can other pages read it? | In a browser, that storage is shared by every page under the same address (`giulsms94.github.io`). Havoc only touches its own entry |

Data leaves the phone only when you start it yourself:

- **Save backup** sends the file where you choose.
- **Find the video** opens YouTube, which receives the exercise name.
- **Import with Shortcuts** passes the numbers through the clipboard, which Apple may share with your other devices.

The page is hosted on GitHub Pages: when the app is downloaded, [GitHub logs the visitor's IP address](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) for security purposes. It does not receive workouts or health data. A content security policy in `index.html` stops the app from loading or sending anything to other sites on its own.

## Not a medical device

Havoc is a training log. It does not diagnose or treat anything and does not replace a doctor, physiotherapist or coach. Exercises are removed for a condition using general, cautious rules that are the same for everyone. Recovery, calories, one-rep maxes and suggested weights are estimates. If something hurts, or you feel dizzy, short of breath or uncomfortable in the chest, stop and get medical help.

## Contact

Havoc is a personal project. To reach me, write on [LinkedIn](https://www.linkedin.com/in/giulia-gurnari). GitHub issues are **public**: please do not write about your health there and do not attach your backup.

## Files

- `index.html`: the whole app
- `sw.js`: offline use and updates
- `manifest.webmanifest`, `icon*.png`, `icon.svg`: name and icons
- `licenses/`: third-party licence

## Rights and credits

Code, icons, body map, animations and texts: © 2026 GiulsMs94, [all rights reserved](LICENSE). This repository is public so that the app can be published, not to offer the code for reuse.

Headings use [Archivo](https://github.com/Omnibus-Type/Archivo), © 2020 The Archivo Project Authors, [SIL Open Font License 1.1](licenses/OFL-Archivo.txt). `index.html` embeds a reduced version with only the characters and the weight in use.

The "Few hard sets" method is inspired by Jeff Nippard's public advice. It is not one of his programmes and there is no connection with him. Walking and running calories use the ACSM equations. Apple, iPhone, YouTube, LinkedIn and GitHub are trademarks of their owners.

Changes are listed in the [changelog](CHANGELOG.md).
