# How the game works today

Background for bigger changes. Start from the table in `AGENTS.md`.

## What the game is for

Tiny Habitat is a portrait-first pixel art pet game. Start in a small pet shop by catching a first critter in the wild. Build the tiny ecosystem it needs, move it in, name it and get to know it through care, observation and play. The pleasure of zooming out is seeing the shop fill with distinct living tanks. Check-ins should be rewarding even when a player has just a minute. Leave room for quiet observation between activities.

Keep the build and care loop appealing as species are added. Reveal features gradually, and explain each one when it opens. Show what changed in the tank, the supplies, the field book or the shop. Keep the starter path affordable and allow experimentation. Nobody moves into a tank uninvited. There is no death. A resident can go exploring after 72 hours without food or water, and can be called home. At the end of a full life it returns to the wild and keeps a page in Old friends.

## What is in it (1.22.1)

- **45 species:** 24 on land, 7 freshwater fish, 6 from rock pools and 8 from far places. 17 of them come in four real kinds. Any of them can be Moonlit.
- **Places:** the Forest, Wetland, Orchard, Heather hill, Rocky shore and Old Wood, the River and the Lake. Juniper travels to the rainforest and the desert. Critters from there were born in care and never come from the wild.
- **Home:** six bays, large tanks, water and seawater tanks, the Sun shelf, living terrariums, burrows, sets, toys, gravel colours and decorations.
- **Outside the tanks:** the counter and its visitors, the shop floor, the Back Garden with its far end, its crows, and its winter feeders, snow tracks and shelter, the nature reserve, the hide and its ten wild animals.
- **How it opens up:** a choice of three starts, a short guided first home, then at most three new parts a day. The More menu shows only what is open, and one line for what comes next. The Today board leads with one good next step.
- **Things to follow:** XP and 12 ranks, the Today board, cards, the Field book, the year album, 21 animal calls to collect, photo challenges, open days, surveys, Nature Weeks, wishes and news from the wild.
- **Good neighbours:** six pairs of species that live side by side in the wild can share one tank. Either side may be a pair or a shoal, but not both. Each has its own needs, and a sleeper's share of a meal is kept until it wakes.
- **Extras:** pairs and families, the incubator, helpers, the Critter Cam, and Watch, which can be left on for hours. Tell us, in Settings, makes a report for the makers. A friend's critter can visit for a day by ticket, with a guest book and postcards (`src/pals.js`). Guests pay nothing and are never residents.
- **The ending:** once all seven corners of the reserve are green, the valley holds a party with everyone the player has helped (`src/party.js`). The shop stays open afterwards.

The help book in the game (`helpBook`) has a line for every one of these, and is the quickest way to learn how something works. The table in `AGENTS.md` leads to the code.

## The main loop

- Begin with 100 coins. The player picks one of three starts: woodland, meadow or stream. See `firstStarts`. Later tanks cost 20 coins. Spread ground, then place objects and water on the 8 by 8 grid, or 12 by 10 once a tank is enlarged. Each cell has ground and an object layer. A pond occupies a 2 by 2 footprint. Full build refunds and undo are available before the first resident. Packing and selling later returns a partial value.
- Catch a critter first, then build what it needs. The hints walk through every need of the critter in the carrier. A new species or kind pays 25 coins. See `species`, `stats`, `eggFits`, `homeStep` and `settle` for the actual rules.
- Tap the resident for its needs, name and bond. Care offers feeding, drinking, play and cleaning. Food and water are the player's own. Scraps and a sip are free. Clean and open Bays to finish the tutorial. Book → Guide offers a separate practice game.
- Every tank runs in real time and catches up on return. Need loss depends on waking hours. Most residents sleep from 9 pm to 9 am local time, and night critters the other way round. Weather and season decide who comes to traps. Nobody is fed or played with while asleep, and Forage pays instead.
- A grown critter may go back to the wild once its time with the player is full, and never goes by itself. The player picks the day, or lets it stay. A release lifts its kind on the graph.
- Chores are driven by conditions in each tank. Each has its own gesture and marker, and pays once. Three scraps yield plant food after four hours.
- Growth goes from Baby to Young to Juvenile to Adult. Settled in requires 24 comfortable hours and pays 30 coins. Bay 2 costs 150 coins plus the tank. Later bays ask for species found, never for days. See `bayGoal` and `bayCosts`.
- Keep the continuous wooden shelf with lights, nameplates, miniature live tanks, supplies in empty spaces and alerts. Every view uses the same resident and habitat state.

## Source, saves and release checks

The page players open is `dist/index.html`, built from `src` by `node tools/build.cjs`. It is a self-contained classic script with hand-authored Canvas graphics, DOM controls for labels and Web Audio. No external asset server is required. Edit the checkout of the `Zetabun/tiny-habitat` GitHub repository. Keep this guide and the Node tests at the repository root, outside the static folder. GitHub Pages serves `dist` at https://zetabun.github.io/tiny-habitat/. A push to `main` runs every root `.cjs` suite and deploys only if they all pass, using `.github/workflows/pages.yml`. If only the deploy step fails, GitHub is usually at fault. Re-run the failed job. Each attempt uploads under its own name so that works. `.openai/hosting.json` identifies the original Site and is not used by Pages. Saves belong to the browser and address, so moving between the original Site and Pages needs a Settings export and import. Keep the Pages address stable so local saves remain available.

- Persistence uses localStorage key `tinyHabitat.v1`, with photo pixels in IndexedDB and a spare copy of the save in a second database (`src/spare.js`). Settings exports and imports JSON. There is no cloud save. Keep old keys and species names stable. Check optional data with `valid` and `validExtras` before accepting a save. Initialise missing values in `restoreWorld`. Import only bounded embedded PNG photos. Preserve the stored game on failed validation. Practice must never overwrite it.
- Global state includes coins, barrel, discovered kinds, notes, awards, decor, journal, daily and weekly records and reputation. Keep cells, supplies, resident, chores, compost, placement history and clocks separate per tank. Animation, open menus, camera, audio, particles and drag state are transient.
- `advance` simulates elapsed time in steps up to 15 minutes, capped at 32 days of catch-up. Use elapsed timestamps for care and rewards. Use animation time for rendering and gestures. Keep simulation independent of frame rate. Never award money in repeated draw calls.
- Run the suites with `node tools/test.cjs`. See `AGENTS.md`.
**No test may depend on today's date.** A test that opens a save a second time must set `Date.now` for that run too. Otherwise it reads the real clock, passes for a few days and then blocks a release. To check, run the suite with the clock moved ahead, such as `faketime '2027-02-20 03:00:00' node phase47.cjs`.

The first suite covers recipes, arrival, affordability, multi-day care, departure, undo, evaporation and layout. Phase 4 covers independent chores, gestures, compost, milestones, day cycle, tutorial and second bay. Phase 4.5 covers old saves, invalid imports, traits, all starter games, photo retention and rewards, shared activities, goals, release and keepsakes. Phase 4.6 checks age boundaries, memory and migration, trust and curiosity, inspection, location shortcuts, watch gestures, six viewport sizes and independent elapsed-time habitat changes. Phase 4.7 checks all diets, soil and pond interactions, item moves, growth, hygiene, Watch time and cooldowns, log pagination, colour odds, display uniqueness, old and invalid saves, screen bounds, offline events, duplicate rewards, reload and guide version. Phase 4.8 tests customers, shop customisation, rank upgrades, payments, memories, old saves, offline catch-up, duplicate reloads, mocked audio lifecycle and standalone file dependencies. Phase 4.9 tests day and night schedules, all five greetings, trust, cooldowns, meal learning, object attachment, old and malformed saves, all ten habitat effects, sleep and missing conditions, two-bay elapsed versus active progress, repeated resume, return greetings and six viewport sizes. The shelf suite compares the actual drawing calls in two different tanks with the full views, verifies bay isolation and covers the status panel, clock clearance and tap targets at eight sizes. Phase 4.9.2 tests all 16 preference combinations per species, feeding, resting, Watch and customer answers, alerts, shelter, movement, pond relocation, bounded history, old and malformed saves, active versus offline growth at each stage, duplicate advances, confidence and new panels at six sizes. The simulation tests use a stub canvas, so they cannot establish visual or audio quality.

Test a new arrival, an older resident, Needs, Habits, Log, Mind, the clock, Habitat activity and the selected food location. Check that tapping and dragging have different outcomes in Watch, that no prompts interrupt observation and that normal controls come back on exit.

Manually check a fresh start and an older save. Use small and tall portrait screens, two distinct habitats, the shelf transition and the counter. Test dragging food, tracing a path, photographing a behaviour, reopening the photo, claiming a goal twice, exporting and reimporting, sound after interruption, and cancelling a release. Confirm release only in a disposable test save. Remove fixtures before publishing. Verify deployment status and the unchanged URL.

## Later work

Everything in the first design is in the game. New species, places and features come from the owner's wishes and from testers. Before adding a species, read `docs/NEW-CRITTER.md`: some pages need room for one more. Sale is planned for later. What must be settled first is in `docs/SOURCES.md`.
