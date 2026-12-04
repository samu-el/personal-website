---
title: 'Trivia Streak'
blurb: 'A daily trivia habit: the same five questions for everyone each day, a streak to keep, and a weekly league that promotes and relegates.'
period: '2026'
weight: 92
kind: 'Product'
role: 'Sole author'
status: 'Live'
stack: ['JavaScript', 'Node.js', 'PostgreSQL', 'PWA', 'Docker', 'Vercel']
tags: ['Game', 'Habit', 'Offline']
repoPrivate: true
demo: 'https://trivia.smr.et'
# A phone-first PWA: on a desktop viewport it is one narrow column.
device: 'phone'
featured: true
stats:
  - { label: 'Questions', value: '~90,900' }
  - { label: 'Topics', value: '84 in 18 categories' }
  - { label: 'Leagues', value: 'Bronze to Diamond' }
---

Five trivia questions a day, a streak to keep and a weekly league to climb.

## What it is

Today's five is the same set for every player on a date, one question from each of five topics, all
hand-picked or moderated. Any five-question round keeps the streak alive, and freezes cover missed
days. XP comes from right answers, speed and runs, and feeds a weekly table that settles each Monday:
the top move up a tier, the bottom move down.

Beyond the daily set: endless and three-lives runs per topic with personal bests, Easy, Mixed or Hard
difficulty, a review queue that brings back what you got wrong, friends by code or link, achievements,
and results shared as an image. Questions come from a hand-picked set plus Open Trivia DB,
OpenTriviaQA, AI2 ARC, TruthfulQA and Wikidata facts. Player reports take a question out of play
until an admin clears it.

Guests play without an account; Google sign-in keeps a streak across devices. With no API the app
plays offline and keeps progress in the browser.

## Stack

- **App**: a static, installable PWA in plain JavaScript, with the game rules as pure functions
  shared with the tests.
- **API**: Node.js over PostgreSQL. Each player action is one of a short allowlist of database
  functions, run in a transaction under row level security, so answers are checked on the server
  and never reach the browser first.
- **Hosting**: the front end on Vercel, the API and database in Docker Compose on a VPS.

## Links

- Live: [trivia.smr.et](https://trivia.smr.et)
