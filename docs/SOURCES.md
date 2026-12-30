# What we may use

Tiny Habitat is meant to be sold. Everything in it must be ours, or free to use in a paid product. This page is a working guide, not legal advice.

## Facts about real animals

- Write facts in your own words, and check them somewhere other than the first page you found. Never copy sentences, tables, pictures, maps or whole lists.
- **Do not use as a source:** FishBase (its licence is for non-commercial use), Red List pages for anything beyond the category, or any page marked NC, "non-commercial" or "personal use".
- **Good sources:** government and agency pages (JNCC, Natural England, USGS, US Fish and Wildlife Service, state agencies), published studies, and the pages of nature charities. A study may be cited for a fact even when its text is under copyright.
- Say where a trend was measured. If no good source gives one, use `none`. Never fill a gap with a guess.
- Put the source of every new fact in that version's section of `docs/HISTORY.md`, and a new group of sources in `credits` in `src/menus.js`.

## Red List status

- We show only the category, the place and the year. The Red List terms (version 3.1) put no restriction on using the category given to a species.
- Always name the Red List as the source, as the Credits page does. Never show its logo, its maps, its text or its trend. Never bulk copy its data.
- For species that live in Britain, use JNCC's GB Red List dataset (hub.jncc.gov.uk). It is under the Open Government Licence v3, which allows commercial use as long as the Credits page keeps its exact wording: "Contains JNCC/NE/NRW/NatureScot data © copyright and database right 2026". Change the year when the data changes.
- Show the year a status was published. JNCC updates its data every six months.
- iucnredlist.org refuses automated visitors. Do not try to get round that. Look at its pages by hand.
- IUCN's terms need permission for commercial use of its data and of works built on it, but not for the category. We use only the category. Telling IUCN about the game is a courtesy, and the safest choice, but it is not required.

## Names, logos and real projects

- Red List and IUCN are names for saying where a status comes from. Never use them in the name of a card, ribbon, goal or anything else in the game.
- Never use the logo or the name of a real campaign or event as if it were ours. Big Butterfly Count and Hedgehog Highway, for example, belong to others. A story may mention that such a project exists.
- Never say or suggest that a group supports the game. The Credits page says that none of them do.

## Maps, art, music and code

- Coastlines: Natural Earth, which is public domain, through the npm package `world-atlas` (ISC licence). `tools/maps.py` builds them. Home areas are drawn by hand from written descriptions.
- Art, music and sounds added since 0.5.2 were made for this game, in code. The small pictures and letters from 0.5.1 were redrawn in 0.90.0. Nothing is loaded from elsewhere.
- Anything new from outside needs a licence that allows commercial use. Write the licence down here.

## Still to settle before the game is sold

- Look up the worldwide and European ratings by hand on iucnredlist.org. The list is in `docs/HISTORY.md`, Phase 61.
- Optional: tell IUCN how the status words are used.
- Confirm who made version 0.5.1, and with what tools. Its small pictures and lettering were redrawn in 0.90.0 (Phase 90). The Frog, the scenery drawn by code and the first code itself still build on it.
- Check that the name Tiny Habitat is free to use in the places where the game will be sold.
