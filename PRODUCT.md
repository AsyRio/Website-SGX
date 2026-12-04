# Product

<!-- impeccable:product-schema 1 -->

Source of detail: `docs/PRD Website SGX Esport Semarang.pdf` (4 December 2026). Data findings: `docs/m0-verifikasi-data.md`.

## Platform

web

## Stack

Next.js App Router with TypeScript, static pages built from JSON files in the repo, deployed to Vercel; a Dockerfile for local development. The M1 skeleton and daily data job exist (`app/`, `data/`, `scripts/`); the real pages are not built yet. The older `site/index.html` is plain HTML on GitHub Pages.

## Users

- Primary: outsiders judging SGX within seconds (prospective sponsors, esports teams, tournament organizers).
- SGX players who want an accurate card they can share.
- SGX management, who update players, tournaments and contacts by editing data files.
- The wider Tekken community, and fighting-game fans around Semarang who may join.

## Product Purpose

One shareable public link that introduces SGX Esport Semarang: its Tekken 8 players, community dashboard, tournament history, profile and official contacts, with a way to join. Version 1 succeeds when the player catalog is complete, data is at most a day old, and the site stays up when Wavu Wank does not.

## Positioning

Player ratings and ranks come from recorded Wavu Wank match data, looked up by Tekken ID and snapshotted daily, not typed in by hand.

## Operating Context

- Often opened on a phone from a WhatsApp or Instagram message.
- Version 1 pages: Beranda, Dashboard, Katalog pemain, Detail pemain, Turnamen, About, Kontak.
- Only a daily job talks to Wavu Wank; visitors read a saved snapshot.

## Capabilities and Constraints

- Player card: image of the character holding the highest Season 3 rank, name, highest rating with its character, highest Season 3 rank.
- The name shown for a player is the `name` set in `data/players.json`, not the in-game name (decided 4 December 2026).
- Written consent from the listed players is confirmed by the owner, who also approves publishing Tekken IDs (4 December 2026). The PRD's rule against showing them as page text has not been changed.
- When several characters tie at the highest rank, the one with the highest rating is the card character (decided 4 December 2026; replaces the PRD's most-played tie-break).
- "ELO" in the interface is Wavu Wank's Glicko-2 rating and must be labelled as such, not as an official game rank.
- Only players who gave written consent appear. Tekken ID is never shown as text.
- Pages with player data show the update date, the Season 3 label and a Wavu Wank link.
- Footer states the site is not affiliated with or endorsed by Bandai Namco. No Tekken or Bandai Namco logos.
- No login, admin panel, online registration, English version or other games in version 1.
- Open: dashboard quotes, tournament data, whether to show the contact email.

## Brand Commitments

- Team name: SGX Esport Semarang (the logo reads "SGX eSports").
- All visible text in Bahasa Indonesia.
- The official logo and its colors must be kept: `assets/SGX.png`.

## Evidence on Hand

- Official logo: `assets/SGX.png` (5708x3900).
- Data for 13 players: `data/snapshot.json` (roster in `data/players.json`).
- Images for 43 characters: `public/characters/`.
- Address: Jl. Setiabudi No. 5C, Semarang. Chair: Alfero Putra Attala. Instagram: @sgxesports.
- Not yet in the project: tournament records and posters, quotes, player consents. Do not invent them.
- Per-character Season 3 game counts are incomplete: counted only from `gamesCountedSince` in the snapshot. Do not show them as season totals.

## Product Principles

- An outsider understands who SGX is within seconds.
- Show only what the data supports, with its date and source.
- Consent before display.
- Maintainable by editing data files, not code.
- The official identity is followed, not reinterpreted.

## Accessibility & Inclusion

WCAG 2.2 AA text contrast, everything usable by keyboard, charts with a text equivalent. Mobile-first from 360 px wide.
