---
title: 'PR Dojo'
blurb: 'Code review practice: realistic pull requests with planted bugs, reviewed in a GitHub-style interface and graded line by line by Claude.'
period: '2026'
weight: 93
kind: 'Product'
role: 'Sole author'
status: 'Live'
stack: ['TypeScript', 'Next.js', 'React', 'Claude API', 'Vercel']
tags: ['Code review', 'Education', 'AI']
repoPrivate: true
demo: 'https://pr-dojo.smr.et'
featured: true
stats:
  - { label: 'Catalog', value: '579 PRs' }
  - { label: 'Stacks', value: '11, Python to Elixir' }
  - { label: 'Grader', value: 'Claude' }
---

A dojo for reviewing pull requests.

## What it is

Each practice PR is a realistic diff with planted problems: security holes, races, N+1 queries,
stale closures, cache leaks, style nits. You review it the way you would on GitHub: comment on a
line, label it (Critical, Major, Minor, Cleanup, Nitpick, Question, Praise), then finish with
Comment, Approve or Request changes.

The grader replies to each comment inline (correct, partially correct, not an issue, valid but not
in the key), points at what you missed on the exact line, and scores the review: severity-weighted
coverage of the planted issues, the right verdict, and a penalty per false positive.

The catalog has 579 PRs in 24 categories across 11 stacks: Python, JS / TS, Go, Rust, JVM, .NET,
Ruby, PHP, mobile, C / C++ and Elixir. 305 are curated at three difficulties per framework. 274 are
real pull requests from open-source projects such as netbox, saleor, excalidraw, vite and hono: the
diff as first sent to review, and an answer key built from what reviewers made the authors change.

## Stack

- **App**: Next.js and React, in TypeScript, with Primer Octicons and Shiki for the GitHub look.
- **Grading**: the Claude API, with a line-proximity fallback when no key is set.
- **Content**: practice PRs as files in the repository, validated by a schema before they ship.

## Links

- Live: [pr-dojo.smr.et](https://pr-dojo.smr.et)
