# Tiny Habitat

Game version 0.86.0 · Phase 86 · 30 December 2026

Tiny Habitat is a portrait-first pixel art pet game, played at https://zetabun.github.io/tiny-habitat/. Players catch critters, build the tiny ecosystem each one needs, breed pairs and help real species recover.

**Read only this page first.** Then use the table to open just the code, notes and tests for your task.

## How to find things

- The game is written in `src`, one file for each area. `node tools/build.cjs` joins them into `dist/index.html`, the one page players open. **Edit `src`, never `dist/index.html`**, then build.
- `head -qn1 src/*.js` says what each file is for.
- `node tools/build.cjs --where rainBarrel` finds a function or constant. It also takes a line number from a test error.
- Print one function: `awk '/^(async )?function rainBarrel\(/{p=1} p{print FNR": "$0} p&&/^}/{exit}' src/water.js`
- Notes are in `docs/HISTORY.md`, newest first. Read one section: `awk '/^## /{p=/^## Phase 34 /} p' docs/HISTORY.md`
- Newer notes win over older ones, and the code over both.

| Task | Files in `src` | Start at | Notes | Suites |
| --- | --- | --- | --- | --- |
| Drawing basics: text, boxes, buttons, sprites | draw sprites | `rect` `txt` `textBlock` `frame` `btn` `art` `spr` `modalBox` | Phase 6 | shelf phase391 |
| Critter art, coats, markings, eyes | looks sprites | `petSprite` `furOf` `markArt` `lids` `palette` | Phase 36, Phase 28 | phase360 phase6 |
| Adding a critter | critters-data behaviour supplies-data | `species` `profiles` `sites` | docs/NEW-CRITTER.md | phase7 phase16 phase49 phase492 |
| How critters move, sleep and burrow | tank-view behaviour watching underground | `motion` `roam` `profiles` `tuckIn` `belowView` | Phase 86, Phase 4.9 | phase860 phase46 phase49 phase52 |
| Needs, growth, sleep, time away | time | `advance` `drain` `thrive` `comfort` `sleepAt` `resumeWorld` | Phase 42, Phase 24 patch 1, Phase 7 patch 1 | check phase420 phase71 phase132 phase14 |
| Feeding, live bait, cleaning, games and their pay | care bait job-feel play building | `chores` `choreDrag` `jobPop` `winGame` `playRest` `handMeal` `giveMeal` `mealRows` `giveDrink` `feedView` `jarView` | Phase 82, Phase 73, Phase 34 | phase820 phase790 phase730 phase660 phase340 phase341 phase342 phase242 phase51 phase47 |
| Tank contents, plants, grounds, special pieces | supplies-data building temperature special-pieces | `stock` `furnishings` `place` `canPlace` `stats` `grounds` `newPieces` `showRank` | Phase 79, Phase 38.1, Phase 4.7 | phase790 phase381 phase5 check phase4 |
| XP, the bar under the tank, shop ranks | experience visitors shopfront special-pieces | `xpFor` `gain` `settleXP` `xpBar` `xpDue` `ranks` `rankView` | Phase 80, Phase 79 | phase800 phase790 phase48 |
| Themed sets, home rewards, tank coins | tank-sets home-rewards earning visitors | `tankSets` `checkSets` `checkHomes` `homePrizes` `digTime` `earnRows` | Phase 74, Phase 68, Phase 67 | phase740 phase680 phase670 |
| What a tank needs, and hints | habitat-fit hints | `homeStep` `basicsView` `bayFit` `guideStep` `eggNeeds` | Phase 19, Phase 4.9 patch 2 | phase19 phase492 |
| Tank temperature, heaters, Sun shelf | temperature bays | `degrees` `tempRange` `heatParts` `climateView` `sunView` | Phase 26, Phase 27 | phase260 phase270 |
| Water tanks, filters, fish | water-tank habitat-fit building | `fillTank` `wetPlace` `changeWater` `cloudRate` `fishArt` `riverScene` `bayFit` | Phase 49, Phase 48, Phase 46 | phase490 phase480 phase460 |
| Moonlight lamp, tanks at night | moonlamp moonlit tank-floor | `lampLit` `buyLamp` `lampGlow` `moonlight` | Phase 40 | phase400 phase17 |
| Tank sizes, camera, large rack | camera bays saves | `enlarge` `moveLens` `rackScene` `large` | Phase 20, Phase 21 | phase20 phase201 phase21 |
| Bays and the Bays screen, swiping | bays | `bays` `bayView` `bayGoal` `nextTank` `tankSigns` | Phase 82, Phase 13 | phase13 phase6 phase350 phase751 |
| Catching, traps, wildlife map | trapping traits map supplies-data | `setTrap` `chances` `trapBar` `rollCritter` `mapView` `sites` | Phase 49, Phase 43, Phase 8, Phase 33 | phase430 phase8 phase52 phase5 phase243 phase244 |
| Balance, pacing, tips while away | time visitors | `visitTip` `advance`, `tools/balance.cjs` | Phase 52, Phase 42, Phase 14, Phase 33 | phase520 phase420 phase14 phase242 |
| Rare plants, their graphs, seed for the town | rare-plants plant-life visitors | `growBeds` `tendRare` `sendRare` `plantStory` `moonBloom` `townCall` | Phase 63, Phase 62 | phase630 phase620 |
| Garden critters, pots, garden bait | garden-life back-garden | `hideCritter` `scoopUp` `potUp` `pottingView` `yardHelpView` | Phase 60.1, Phase 60 | phase600 |
| Crows: trust, food, finds, treasures | crows back-garden | `feedCrows` `pickGift` `takeGift` `crowScene` `crowsView` `treasuresView` | Phase 59 | phase590 |
| The Back Garden: plots, jobs, guests, basket (never coins) | back-garden building store | `yard` `workPlot` `squareBasket` `yardGuests` `paintYard` | Phase 58 | phase580 |
| Living terrariums | terrarium time tank-floor water-tank | `liveOn` `growTurf` `growOlder` `lifeParts` `agedArt` `livingView` `lookBackView` | Phase 57 | phase570 |
| Shoals. For everyone use `residents(t)`, never `[t.pet,t.mate]` | shoal shelves pairs time water-tank | `canJoin` `leadShoal` `shoalView` `tankName` `openWho` | Phase 85, Phase 56 | phase560 phase850 |
| Water plants, pond book, help pages, water toys, snails | water-plants pond-book water-life water-tank helpers | `plantFacts` `takeCutting` `helpRows` `helpHint` `toys` `waterCrew` | Phase 65, Phase 64, Phase 56 | phase651 phase650 phase640 phase560 |
| Photo challenges, open days, year album, pictures | photo-challenges open-days wild-year pictures photos | `snaps` `snapPhoto` `fairThemes` `holdFair` `yearGain` `monthDue` `openPicture` | Phase 83, Phase 81, Phase 71, Phase 70 | phase830 phase810 phase700 phase710 |
| Wildlife surveys, comfort settings | surveys comfort trapping input | `bodySizes` `maybeKnown` `finishSurvey` `calmOn` `held` `readingGlass` | Phase 76 | phase760 |
| Rock pools, seawater | sea-tank supplies-data hideouts | `waterFits` `changeSea` `seaOnly` `sceneFor` `poolMoves` | Phase 77, Phase 78 | phase770 phase780 |
| Toys on land, pages that introduce a part | land-toys introductions water-life | `landToys` `landMove` `landToyArt` `toysReady` `intros` | Phase 69 | phase690 |
| Hiding places and backdrops in water tanks | hideouts water-tank | `hideouts` `hideArt` `hideSpot` `scenes` `useScene` | Phase 51 | phase510 |
| Map areas, Deep wood | supplies-data map trapping old-stories | `areas` `hexTile` `areaOpen` `fishPool` `seaAt` `deepWood` `taleTime` | Phase 49, Phase 24, Phase 18, Phase 16, Phase 11, Phase 7 | phase490 phase7 phase11 phase16 phase18 phase24 |
| Special habits | signatures fish-habits water-tank habits watching | `signatures` `signArt` `observe` `swimSpot` `habitArt` `signPage` | Phase 50, Phase 45, Phase 41 | phase410 phase500 phase450 |
| Family trees, what was passed down, longest line | family-tree traits incubator | `treeFor` `joinTree` `growTree` `treeView` `passedRows` `claimLine` | Phase 44, Phase 32 | phase440 |
| Weather, seasons, night critters | weather scenery collections-data map | `weatherAt` `seasonOf` `seasonFinds` `nightView` | Phase 25, Phase 30, Phase 24 patch 1 | phase250 phase300 phase241 |
| Nature Weeks, their small games, stamps, Noticeboard | weeks-data nature-weeks week-trips play | `weekThemes` `checkWeek` `weekStep` `visitorsOut` `giveStamp` `tripView` `goalsView` | Phase 54, Phase 53 | phase540 phase530 |
| Pairs, eggs, incubator, families | pairs traits incubator | `pairStatus` `courtship` `childOf` `buyIncubator` `hatchCup` `raise` | Phase 74, Phase 48, Phase 31, Phase 32, Phase 33, Phase 9 | phase81 phase9 phase310 phase320 phase330 phase480 |
| Species with four kinds | sprites time traits conservation | `breeds` `kindOf` `rollBreed` `sortsView` | Phase 50, Phase 38, Phase 39 | phase500 phase380 phase390 |
| Moonlit critters, album, statues | moonlit | `moonChance` `moonRewards` `albumView` `moonFace` | Phase 17, Phase 16 | phase17 phase16 |
| Conservation status, native maps, graphs | real-life-data conservation | `redList` `nature` `statusMeaning` `storyAt` `rangeMap` `historyView` | Phase 61, Phase 37, Phase 10 | phase610 phase370 phase10 phase14 |
| Reserve, releases, notices, habitat work | real-life-data reserve conservation | `notices` `rescues` `releaseResident` `countsFor` `reserveView` `doWork` | Phase 10, Phase 39, Phase 41 | phase10 phase14 phase390 phase410 |
| Cards, Field book, photos | cards fieldbook photos looks | `cardInfo` `folderView` `keepsakePage` `profileLeaf` `freshName` `capture` `syncPhotos` | Phase 47, Phase 23, Phase 39, Phase 6 patch 1 | phase470 phase23 phase61 phase45 phase752 |
| Counter, visitors and their stories | counter shopfront visitors stories | `room` `customerArt` `visitorView` `serve` `guestDue` | Phase 68.1, Phase 63.2, Phase 29 | phase681 phase632 phase131 phase290 phase48 |
| Shop floor, furniture | shop-floor shop-data | `interior` `roomWide` `moveCam` `shopPieces` `sideTank` | Phase 75, Phase 12 | phase750 phase12 phase13 phase671 |
| The shop: Tank, Counter, Floor, looks for sale | shop-styles store shopfront | `takeLook` `ownsLook` `decorView` | Phase 72 | phase720 |
| Supplies, rain barrel, helpers | store water helpers | `store` `aisles` `rainBarrel` `barrelView` `buyHelper` | Phase 84, Phase 28, Phase 27 | phase840 phase280 phase391 phase201 phase9 |
| Menus, bottom bar, tabs, Back, front page, Credits | menus menus-open bays screen | `nav` `menuGroups` `menuInfo` `menuName` `hubBox` `goBack` | Phase 85, Phase 52.1, Phase 35, Phase 15, docs/SOURCES.md | phase15 phase181 phase350 phase521 phase22 |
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
- Weather sounds must be continuous (`weatherAir`). Never build them from repeated `hiss` bursts. Show rarity as "1 in 11" with `oneIn`, never as a bare percentage.
- A wrong temperature makes a critter uncomfortable and pauses growing and pairing. It never makes it ill.
- The music has one theme that repeats. Keep the hook in `theme`, and the quiet between pieces.
- A water tank (`t.water` is 1) is only for `fishKinds`. Sea kinds also need `t.salt`. Cloudy water makes them uncomfortable, never ill. Fish are never thirsty.
- The moonlight lamp is optional, for one tank, and only helps players see.
- Bay 2 costs 150 coins and has no waiting time. The first rain barrel is bought. Catch dew stays out.
- XP is never lost, never bought and never earned by just waiting. A rank pays no coins.
- Names are typed on the game's own keyboard. Never use `prompt`, `alert`, `confirm` or a text input.
- New menus open one at a time, each with a short introduction.

**Code and saves**
- Players get one self-contained page that works offline and loads nothing. A save lives on one device, never in a cloud.
- Old saves must keep working. New save fields are optional, checked in `valid` or `validExtras`, and filled in by `restoreWorld`. Never rename a saved key. Add to the end of a list whose positions are saved, such as `species`, `stock`, `cardIds` and `areas`.
- All of `src` is one script. Names are shared by every file, so run `--where` before adding one. A new file goes in `ORDER` in `tools/build.cjs`.
- `loadSave` runs once, at the end of `input.js`, after every file has loaded. Never check a save before that.
- `advance` moves time on, for play and for time away. Never pay a reward from a drawing function.
- New scenery that moves goes in the `held` list in `src/comfort.js`. A new panel goes in `wildViews`, and in `noTank` if it works without a tank. A new menu needs a `menuInfo` rule. On screen, `Shop` reads Buy and `Floor` reads Shop (`menuName`).

## Standing release rule

1. Change `src` with small edits, then run `node tools/build.cjs`.
2. Set `VERSION` in `src/version.js`, `dist/version.json`, the version line above and the README title to the same number.
3. Add a page at the top of `CHANGES`: the version, a short title, and up to four plain lines about what players will notice.
4. Add a section at the top of `docs/HISTORY.md` with the rules the next person needs. Update this page if a decision, name or suite changes.
5. Add or extend a suite. Its first line says what it covers. Put it in the table.
6. Look at the changed screens in a real browser, on a small and a tall phone.
7. Run `node tools/keep-save.cjs` for `oldsaves`, then `node tools/test.cjs --twice`. Everything must pass both times.
8. Commit code, notes and tests together, then push `main`. GitHub runs every suite again, shared between four machines, and the browser checks, and publishes only if all pass. Check that the live `version.json` has the new number.

## Tests

- `node tools/test.cjs` runs every suite side by side. `node tools/test.cjs phase81 phase9` runs only those. While working, run those in the table.
- `node tools/browser.cjs chromium webkit` plays the built game in real browsers (closing, updating, offline, photos, backups). Anything only a browser can do is checked there.
- The runner also stops on text that leaves its box, or under 7 units below a page's last button.
- **No test may depend on today's date.** Set `Date.now`.
- `guide.cjs` checks this page: every file, name, section and suite in the table must exist, and every suite must be listed. It also fails if `dist` was not built from `src`.

## More detail

- `docs/GAME.md`: how the game plays today, the save format, what the older suites cover and later work.
- `docs/HISTORY.md`: what changed and why.
- `docs/NEW-CRITTER.md`: everything a new critter needs.
- `docs/SOURCES.md`: what a commercial game may use.
- `Tiny Habitat Game Design Document.pdf`: the original long plan.
