# Tiny Habitat

Game version 0.68.0 · Phase 68 · 29 December 2026

Tiny Habitat is a portrait-first pixel art pet game, played at https://zetabun.github.io/tiny-habitat/. Players catch critters, build the tiny ecosystem each one needs, breed pairs and help real species recover.

**Read this page first, and only this page.** Then use the table to open just the code, notes and tests for your task. Do not read all of `src` or the whole history.

## How to find things

- The game is written in `src`, one file for each area. `node tools/build.cjs` joins them into `dist/index.html`, the one page players open. **Edit `src`, never `dist/index.html`**, then build.
- `head -qn1 src/*.js` says what each file is for. The largest is about 650 lines.
- `node tools/build.cjs --where rainBarrel` finds a function or constant. Give it the line number from a test error to find the line in `src`.
- Print one function: `awk '/^(async )?function rainBarrel\(/{p=1} p{print FNR": "$0} p&&/^}/{exit}' src/water.js`
- Notes are in `docs/HISTORY.md`, newest first. Read one section: `awk '/^## /{p=/^## Phase 34 /} p' docs/HISTORY.md`
- Newer notes win over older ones, and the code wins over both.

| Task | Files in `src` | Start at | Notes | Suites |
| --- | --- | --- | --- | --- |
| Drawing basics: text, boxes, buttons, sprites | draw sprites | `rect` `txt` `textBlock` `frame` `btn` `art` `spr` `modalBox` | Phase 6 | shelf phase391 |
| Critter art, coats, markings, eyes | looks sprites | `petSprite` `furOf` `markArt` `lids` `palette` | Phase 36, Phase 28 | phase360 phase6 |
| Adding a critter | critters-data behaviour supplies-data | `species` `profiles` `sites` | docs/NEW-CRITTER.md | phase7 phase16 phase49 phase492 |
| How critters move and behave | tank-view behaviour watching | `motion` `roam` `specialArt` `profiles` `routine` | Phase 4.6, Phase 4.9 | phase46 phase49 phase52 |
| Needs, growth, sleep, time away | time | `advance` `drain` `thrive` `comfort` `sleepAt` `resumeWorld` | Phase 42, Phase 24 patch 1, Phase 7 patch 1 | check phase420 phase71 phase132 phase14 |
| Feeding, drinking, live bait | care bait | `giveMeal` `mealRows` `giveDrink` `drinkFrom` `feedView` `jarView` `baitNewsView` | Phase 66, Phase 34, Phase 5.1 | phase660 phase340 phase341 phase342 phase242 phase51 phase47 |
| Tank contents, plants, grounds | supplies-data building temperature | `stock` `furnishings` `place` `canPlace` `stats` `grounds` | Phase 38.1, Phase 4.7 | phase381 phase5 check phase4 |
| Home rewards, tank coins, ways to earn | home-rewards earning visitors | `checkHomes` `homePrizes` `digTime` `earnRows` `WELCOME` | Phase 68, Phase 67 | phase680 phase670 |
| What a tank needs, and hints | habitat-fit hints | `homeStep` `basicsView` `bayFit` `guideStep` `eggNeeds` | Phase 19, Phase 4.9 patch 2 | phase19 phase492 |
| Tank temperature, heaters, Sun shelf | temperature bays | `degrees` `tempRange` `heatParts` `climateView` `sunView` | Phase 26, Phase 27 | phase260 phase270 |
| Water tanks, filters, fish | water-tank habitat-fit building | `fillTank` `wetPlace` `changeWater` `cloudRate` `fishArt` `riverScene` `bayFit` | Phase 49, Phase 48, Phase 46 | phase490 phase480 phase460 |
| Moonlight lamp, tanks at night | moonlamp moonlit tank-floor tank-view | `lampLit` `buyLamp` `lampView` `lampGlow` `moonlight` | Phase 40 | phase400 phase17 |
| Tank sizes, camera, large rack | camera bays saves | `enlarge` `moveLens` `rackScene` `large` | Phase 20, Phase 21 | phase20 phase201 phase21 |
| Bays and the Bays screen | bays | `bays` `bayView` `bayGoal` `cabinetRow` | Phase 13, Phase 34.2 | phase13 phase6 phase350 |
| Catching, traps, wildlife map | trapping traits map supplies-data | `setTrap` `chances` `chanceBy` `trapBar` `rollCritter` `mapView` `sites` | Phase 49, Phase 43, Phase 8, Phase 33 | phase430 phase8 phase52 phase5 phase243 phase244 |
| Balance, pacing, tips while away | time visitors | `visitTip` `advance`, `tools/balance.cjs` | Phase 52, Phase 42, Phase 14, Phase 33 | phase520 phase420 phase14 phase242 |
| Rare plants, their graphs and Moonlit blooms, seed for the town | rare-plants plant-life visitors | `growBeds` `tendRare` `sendRare` `plantStory` `moonBloom` `townCall` | Phase 63, Phase 62 | phase630 phase620 |
| Garden critters, pots by the door, garden bait, plants no shop sells | garden-life back-garden | `hideCritter` `scoopUp` `potUp` `liftPot` `rustle` `yardFindView` `pottingView` `noteStrip` `yardHelpView` | Phase 60.1, Phase 60 | phase600 |
| Crows: trust, daily food, finds, treasures, tank gifts that are never sold | crows back-garden | `feedCrows` `pickGift` `takeGift` `crowScene` `crowsView` `treasuresView` `validCrows` | Phase 59 | phase590 |
| The Back Garden: plots, daily jobs, wild guests, and the basket that must never become coins | back-garden building store | `yard` `workPlot` `takeGathered` `squareBasket` `yardGuests` `garden` `paintYard` | Phase 58 | phase580 |
| Living terrariums: self-sown cover, ageing wood, tiny life | terrarium time tank-floor water-tank | `liveOn` `growTurf` `growOlder` `lifeParts` `easing` `agedArt` `livingView` `lookBackView` | Phase 57 | phase570 |
| Shoals, and everyone who lives in a tank: use `residents(t)`, never `[t.pet,t.mate]` | shoal pairs time water-tank | `canJoin` `fillIn` `leadShoal` `shoalAt` `shoalView` | Phase 56 | phase560 |
| Water plants, pond book, cuttings, fish and plant help, water toys, snails, shrimps | water-plants pond-book water-life water-tank helpers | `plantFacts` `takeCutting` `pondScene` `helpRows` `helpHint` `toys` `waterCrew` | Phase 65, Phase 64, Phase 56 | phase651 phase650 phase640 phase560 |
| Large hiding places and backdrops in water tanks | hideouts water-tank building | `hideouts` `hideArt` `hideSpot` `scenes` `useScene` `footprint` | Phase 51 | phase510 |
| River and Lake, the water side of the map | supplies-data map trapping | `areaOpen` `wetSpot` `fishPool` `sideSign` `riverside` `lakeside` | Phase 49 | phase490 |
| Areas: Wetland, Orchard, Heather hill, shore, Deep wood | supplies-data map trapping old-stories | `areas` `hexTile` `seaAt` `deepWood` `taleTime` | Phase 7, Phase 11, Phase 16, Phase 18, Phase 24 | phase7 phase11 phase16 phase18 phase24 |
| The habit each extra kind has of its own | signatures watching fieldbook | `signatures` `signPoint` `signArt` `observe` `seenSign` | Phase 41 | phase410 |
| The habit each fish has of its own | signatures fish-habits water-tank habits | `signatures` `swimSpot` `swimRoute` | Phase 50 | phase500 |
| The habit each of the first twenty species has of its own | signatures habits behaviour | `signatures` `habitArt` `signTurn` `signPage` `signAnywhere` | Phase 45 | phase450 |
| Family trees, what was passed down, longest line | family-tree traits incubator | `treeFor` `joinTree` `growTree` `treeView` `passedRows` `claimLine` | Phase 44, Phase 32 | phase440 |
| Weather, seasons, night critters | weather scenery collections-data map | `weatherAt` `seasonOf` `seasonFinds` `nightView` | Phase 25, Phase 30, Phase 24 patch 1 | phase250 phase300 phase241 |
| Nature Weeks, their small games, stamps, Noticeboard | weeks-data nature-weeks week-trips play | `weekThemes` `checkWeek` `weekStep` `visitorsOut` `giveStamp` `tripView` `goalsView` | Phase 54, Phase 53 | phase540 phase530 |
| Pairs, eggs, incubator, families | pairs traits incubator | `pairStatus` `courtship` `childOf` `hatchCup` `raise` `breedingView` | Phase 48, Phase 31, Phase 32, Phase 33, Phase 9 | phase81 phase9 phase310 phase320 phase330 phase480 |
| The four kinds of spider, lizard, butterfly, frog, stickleback, minnow and bullhead | sprites time traits fieldbook conservation | `breeds` `kindOf` `rollBreed` `kinOf` `sortsView` | Phase 50, Phase 38, Phase 39 | phase500 phase380 phase390 |
| Moonlit critters, album, statues | moonlit | `moonChance` `moonRewards` `albumView` `moonFace` | Phase 17, Phase 16 | phase17 phase16 |
| Conservation status, native maps, graphs | real-life-data conservation | `redList` `nature` `statusMeaning` `storyAt` `rangeMap` `historyView` | Phase 61, Phase 37, Phase 10 | phase610 phase370 phase10 phase14 |
| Reserve, releases, notices, habitat work | real-life-data reserve conservation | `notices` `rescues` `releaseResident` `countsFor` `reserveView` `doWork` | Phase 10, Phase 39, Phase 41 | phase10 phase14 phase390 phase410 |
| Cards, Field book, photos | cards fieldbook photos looks | `cardInfo` `folderView` `keepsakePage` `profileLeaf` `coatBeads` `capture` `syncPhotos` | Phase 47, Phase 23, Phase 39, Phase 6 patch 1 | phase470 phase23 phase61 phase45 |
| Counter, visitors and their stories | counter shopfront visitors stories | `room` `roomWall` `customerArt` `visitorView` `serve` | Phase 63.2, Phase 29, Phase 13.1 | phase632 phase131 phase290 phase48 |
| Shop floor, furniture | shop-floor shop-data | `interior` `shopPieces` `furnishArt` `sideTank` | Phase 12 | phase12 phase13 phase671 |
| Buying supplies, rain barrel, helpers | store water helpers | `store` `aisles` `rainBarrel` `barrelView` `buyHelper` | Phase 28, Phase 27, Phase 9 | phase280 phase391 phase201 phase9 |
| Front page, About, Credits | menus | `aboutView` `creditsView` | Phase 52.1, Phase 48, docs/SOURCES.md | phase521 phase480 phase22 |
| Games with a critter, and what they pay | play | `winGame` `playRest` `PLAYWAIT` | Phase 48 | phase480 |
| Menus, bottom bar, tabs, Back | menus menus-open bays screen | `nav` `menuGroups` `menuInfo` `hubBox` `goBack` | Phase 35, Phase 15, Phase 18 patch 1 | phase15 phase181 phase350 |
| First day, tutorial, keeper | hints menus keeper store | `firstHour` `cosyHint` `firstShop` `firstBuild` `nextGoal` `keeperView` | Phase 63.1, Phase 62.1, Phase 24 patch 3 | phase631 phase621 phase19 phase22 phase243 phase244 |
| Music, sounds, tunes, volumes | sound fanfares settings | `compose` `theme` `playMusic` `fx` `fanfare` `revealSound` `soundView` | Phase 61, Phase 41, Phase 39 | phase610 phase390 phase410 phase48 |
| Saves, backups, offline play | saves spare offline | `valid` `validExtras` `loadSave` `restoreWorld` `save` `keepSpare` `offlineView` | Phase 55, Phase 54.2, Phase 35.1, Phase 13.2, docs/GAME.md | phase550 phase542 oldsaves phase351 phase132 phase61 phase45 |

## Rules that always hold

**Look and wording**
- Everything is pixel art drawn on one canvas. Use the helpers above. Never scale an icon up to fill a scene.
- Text in a panel stays within 92 pixels of the middle, and inside its box. Every button stays on the screen at 320 by 568 and larger.
- Write in plain, friendly British English for all ages. Never write Mabel: use `keeperName()`. Never write a bay number yourself: use `bayName(i)`.
- A species is a secret until it is found. Check `met(kind)` before showing its name.
- Facts about real animals need a real source that a paid game may use, listed in `docs/HISTORY.md`. Read `docs/SOURCES.md` first. Never guess one.

**What the user has decided**
- Tiny Habitat will be a commercial game. Follow `docs/SOURCES.md` for facts, maps, art, sound and names.
- Critters are caught, never given. Nothing dies. Elders return to the wild and are remembered.
- Most critters sleep from 9 pm to 9 am, and night critters the other way round. Sleeping critters cannot be fed.
- Feeding uses the player's own bait, plants and water. Foraged scraps and a sip of water are always free.
- One good visit a day keeps every critter well. Hunger, thirst and mess only harm health after `WARN_HOURS`.
- Traps count up and never show the time left. Their odds climb over three hours, and no page may give away the catch.
- A family is never forgotten when somebody leaves. Anything that removes a critter for good must call `leaveTree` (`remind` and `setFree` do).
- Weather sounds must be continuous (`weatherAir`). Never build them from repeated `hiss` bursts, which sound like sweeping. Show rarity as "1 in 11" with `oneIn`, never as a bare percentage.
- A wrong temperature makes a critter uncomfortable and pauses growing and pairing. It never makes it ill.
- The music has one theme that repeats, so that players remember it. Keep the hook in `theme`, and keep the quiet between pieces.
- A water tank (`t.water` is 1) is only for fish, and fish live nowhere else. Cloudy water makes them uncomfortable, never ill. Fish are never thirsty.
- The moonlight lamp is an optional purchase for one tank. It only helps the player see, and never changes light, warmth or comfort.
- Bay 2 costs 150 coins and has no waiting time. The first rain barrel is bought. Catch dew was removed and stays out.
- Names are typed on the game's own keyboard. Never use `prompt`, `alert`, `confirm` or a text input.
- New menus open one at a time, each with a short introduction.
- Each save lives on one device, never in a cloud.

**Code and saves**
- Players must get one self-contained page that works offline and loads nothing.
- Old saves must keep working. New save fields are optional, checked in `valid` or `validExtras`, and filled in by `restoreWorld`. Never rename a saved key. Add to the end of a list whose positions are saved, such as `species`, `stock`, `cardIds` and `areas`.
- All of `src` is one script. Names are shared by every file, so run `--where` before adding one. A new file goes in `ORDER` in `tools/build.cjs`.
- `loadSave` runs once, at the end of `input.js`, after every file has loaded. Never check a save before that.
- `advance` moves time on, for play and for time away. Never pay a reward from a drawing function.
- A new panel goes in `wildViews`, and in `noTank` if it works without a tank. A new menu needs a `menuInfo` rule.

## Standing release rule

1. Change `src` with small edits, then run `node tools/build.cjs`.
2. Set `VERSION` in `src/version.js`, `dist/version.json`, the version line above and the README title to the same number.
3. Add a page at the top of `CHANGES`: the version, a short title, and one to six plain lines about what players will notice.
4. Add a section at the top of `docs/HISTORY.md` with the rules the next person needs. Update this page if a decision, name or suite changes.
5. Add or extend a suite. Its first line says what it covers. Put it in the table.
6. Look at the changed screens in a real browser, on a small and a tall phone.
7. Run `node tools/keep-save.cjs` for `oldsaves`, then `node tools/test.cjs --twice`. Everything must pass both times.
8. Commit code, notes and tests together, then push `main`. GitHub runs every suite again, shared between four machines, and the browser checks, and publishes only if all pass. Check that the live `version.json` has the new number.

## Tests

- `node tools/test.cjs` runs every suite side by side. `node tools/test.cjs phase81 phase9` runs only those. While working, run the suites in the table, then everything before a release.
- Suites use a stand-in canvas, so they cannot judge how things look or sound.
- `node tools/browser.cjs chromium webkit` plays the built game in real browsers: closing, updating, going offline, photos, backups and damaged saves. Run it before a release, and add a check there for anything that depends on the browser itself. Webkit is Safari's engine, but not an iPhone.
- The runner also stops on text that leaves its box, or under 7 units below a page's last button (`tools/spill.cjs`).
- **No test may depend on today's date.** Set `Date.now` in every run. To check: `faketime '2027-02-20 03:00:00' node phase47.cjs`.
- `guide.cjs` checks this page: every file, name, section and suite in the table must exist, and every suite must be listed. It also fails if `dist` was not built from `src`.

## More detail

- `docs/GAME.md`: how the game plays today, the save format, what the older suites cover and later work.
- `docs/HISTORY.md`: what changed and why.
- `docs/NEW-CRITTER.md`: everything a new critter needs.
- `docs/SOURCES.md`: what a commercial game may use, and what is still to settle.
- `Tiny Habitat Game Design Document.pdf`: the original long plan.
