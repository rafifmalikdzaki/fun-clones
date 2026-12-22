# 01 — Tokens

Baseten’s public site is a white canvas, black type, hairline rules, and a small set of brand greens. Start here before any layout.

## Color

Live pages sit on `#ffffff` with near-black text. Secondary copy is a desaturated green-gray, not a cool dashboard gray. Rules are pale green-gray, around `#e3eae1`. Brand green `#19e76e` is rare and used for emphasis. The **Log in** chip uses the pale fill `#f1f5f0`.

This clone stores those values in `src/styles/app.css` as `--bg`, `--ink`, `--muted`, `--line`, `--green`, and `--soft`.

## Type

The live face is **Beausite Classic**, a commercial grotesque. This clone cannot ship that file. It uses **Schibsted Grotesk**, an open grotesque, and then matches the live metrics:

- Home H1 is about 104px, weight 400, tracking about `-0.03em`, line-height near 1
- Inner page H1 is 80px
- Pricing H1 is 56px
- Body is regular, not bold
- Labels are small and uppercase with wide tracking

Geist Mono is the live supporting face for data. Pricing tables in the clone use tabular numbers even when the mono file is not loaded.

## Space and hairlines

The page grid is wide, near 1368px, so the home canvas can sit almost full-bleed. Sections are separated by space and 1px rules. Cards are not drop-shadowed. Primary buttons are 36px split controls: a label cell and a chevron cell, with no corner radius.

The first reconstruction rule: if a heading is bold, or a button is a rounded pill, it is probably wrong.

Next: [02-layout.md](./02-layout.md)
