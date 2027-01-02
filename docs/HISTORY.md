# What changed, and why

Newest first. Newer notes win over older ones, and the code wins over both. Start from the table in `AGENTS.md`.

## Phase 122.1 · No more paw prints

Reported in play: the first trap in the woods said "Look, tiny paw prints!", and then held a snail. A row of paws led to the trap, the map showed a paw for a full trap and for fresh tracks, and none of it knew who was coming.

- **The rule.** Nothing on the way to a catch may show or mention paws, tracks or feet. It has to be true of a slug, a butterfly and a fish, and it may not give away the catch. `phase1210` checks all three starts, the map, the odds and the carrier.
- **What replaced them.** `stirLeaf` is a leaf, or grass in the meadow, that moves on the way to the trap. A full trap on the map card has the blinking eyes of the trap page. `signLens` marks the spot with fresh signs. The function is still called `freshTracks`.
- **Nearby.** Lines about one animal lost their paw too: a tank waiting for somebody, calling a critter home, the Critter Cam, families and the notice board. The paw is still the general picture for critters in menus and help, and real tracks in the snow are still tracks.
- On the odds page the old words ran under the sun and cloud pictures. They are shorter now.

## Phase 122 · Winter in the garden

Three quiet things for the cold months, at the far end of the garden. They keep the garden's rules: no coins, no daily jobs, nothing lost by being away. All of it is in `winter-garden.js`, and is explained once by `newWinterView`, on a visit from September to April or from the Winter page of the garden shop.

- **Feeders, not a bird table.** The plan said bird table. Research changed that: the RSPB found that flat surfaces spread illness, and its shops stopped selling bird tables. So food hangs up. Do not add a flat table. The RSPB also asks people to put seed and peanuts away from May to October, so `foodRests` does the same. They come back in November by themselves. Food costs nothing and never runs out.
- **Six birds.** `feedFoods` says which food brings whom. They are ordinary garden guests, in `yardGuests` and `callers`, so the guest book, their pages and their XP need nothing extra.
- **Tracks.** `layTracks` puts one set down on a winter visit, and it stays until somebody has looked. Kinds that are not solved yet come first, so six visits are enough. A wrong guess costs nothing. The daily tidying waits until the tracks have been looked at, as raking would spoil them.
- **The shelter.** Two fillings, three sleepers each, on days 1, 4 and 9 of winter (`DENDAYS`). Who came is worked out from the date it was filled, so a player who was away all winter still meets them in spring. Looking is what ends the story, as with the nest box. It cannot be moved while somebody is asleep. The player's own critters still never hibernate.
- **XP.** 15 for each bird, track and sleeper, once each: 270 in all, over a whole winter or more.
- **Facts.** RSPB: how to help garden birds, what to feed and when. Woodland Trust: feeding winter birds, animal tracks in snow, coal tit, nuthatch. BBC Wildlife and Countryfile: tracks and trails. Natural History Museum: how to make a log pile. RHS, Gardeners' World and Kent Wildlife Trust: who shelters where. BTO: food hiding, garden counts. Read for facts only, and put in our own words.

## Phase 121 · A clearer first week

A new player met up to twelve new parts on day one, most of them in the first hour. Now the first home comes first, and the rest arrives a few at a time.

- **Three a day.** `DAYNEW` is how many new parts may open in a day, which starts at 5 as it does in the garden. `newToday` counts the introductions shown today and the places opened under More (`state.menus.day` and `count`). `UNCOUNTED` lists what never counts: whatever is about the screen in front of the player, or has waited all game. Until the Today board is known, `menuRoom` keeps one place for it. `soonSay` turns "very soon" into "another day" when today is full, so a closed door never promises too much. A hint or link that leads somewhere still opens it at once.
- **The order.** `INTROFIRST` puts what gives most to do and earn first: wishes, open days, tank sets, trips, surveys. With the old order, the limit cost a regular player about 7% of their XP in the first week.
- **The More menu.** `openTiles` leaves out what is shut, and `drawerNext` gives one line for what opens next. The tabs inside a hub still show their locks.
- **The Today board.** The first row is a button, "A good next step", unless everything on the board is only on its way. Its words wrap at 120, not 124, so the row's height must use the same number.
- **The first pages.** `beginner` is true until the first home is finished. The basics, welcome and care pages leave out what cannot be used yet. The first catch has no trait bars. The map sets the first trap itself (`layTrap`), because there is nothing to choose. The map and Care show live bait, the carrier and helpers only once they are open.
- **Saves.** A day is saved as a full date such as "Wed Jul 08 2026", 15 letters long. The first version of the check allowed 11, which would have refused every new save. `phase1210` saves a real date.
- **Balance.** Simulated days with `NEWS=on` open things as the game does, and count them: `NEWS=on START=wood node tools/balance.cjs 14 2`. Day one went from 9 to 12 new parts to 8 or 9, about five of them the tutorial's own places, and later days from as many as 6 to 5 at most. Bays 2 and 3 open on the same days as before, and XP after two weeks is within a few percent.

## Phase 120.2 · Faster drawing that looks the same

Most busy screens take about half the time to draw, and look exactly the same. Water tanks and the party gain less.

- **Joined pixels.** `spr`, `txt`, `oval` and `plate` drew one `rect` for each pixel. `blocksOf` turns a picture into blocks of one colour, once, and those are drawn instead. This is only exact while every edge falls on a whole pixel of the screen, so `joins` checks the size, the canvas and the transform. Turned or growing pictures, bold text, and anything that replaces `rect` still draw pixel by pixel.
- **Copied scenery.** `copyOf` keeps small pictures of things that never move: ferns, vines, wallpaper, floor tiles, and the inside of the tanks on the shop floor. A picture is made the second time it is drawn, its key must name everything that changes its look, and the store holds `COPYMOST` of them.
- **The ground.** `groundEdges` and `frontage` are now part of the pictures that `still` keeps for each tank. `edgeKey` says when they change. The glints on damp soil move, so `wetGlints` draws them every time.
- **Drawing calls in a frame, before and after, on a full save:** shelves 29,700 to 10,700, a planted tank 19,200 to 4,700, a water tank 9,900 to 5,000, the shop floor 15,800 to 6,400, the counter 11,600 to 8,000, the garden 7,400 to 4,100. On a computer slowed down four times, with no graphics chip, the shelves went from 119 to 64 ms and a planted tank from 65 to 30 ms. Real phones were not measured.
- **How it was checked.** The same moments were drawn by 1.20.1 and by this version, with the clock and the dice held still, and every pixel was compared: each page, tank and room, at four hours of the day, two widths, with and without bolder text, shapes and calm scenery, and the pictures players can keep.
- `duoLine` keeps the first page about good neighbours to two lines. Long names ran into the list below.
- `phase1202` has a small canvas with real pixels. It compares every sprite, letter and oval with the old way of drawing them, and checks that copied scenery fits its box.

## Phase 120.1 · Checks after the big updates

A check of everything added from 1.16.0 to 1.20.0, and of how those parts meet.

- **The ticket page.** `palAsk` stayed set when the page was closed with its cross, so `draw` opened it again. `dismiss` clears it. `palLink` tells the player when a ticket was used before, and does not open the page.
- **Families behind a neighbour.** `nestFor`, `seekFor`, `meantFor` and `duoPair` only looked at the family in front. They now look at `tank.side` as well. `hatchCup` brings the parents forward for their baby, but waits while that tank is being played in or cleaned. `sideTip` says that only the pair in front has eggs.
- **Room for everybody.** A neighbour only kept clear of the one in front, so with three or more in a tank two could share a spot, one hidden behind the other (6.6% of checks, now 0.3%). `makeRoom` keeps everyone clear of those before them in `viewsOf`, and whoever is up clear of every sleeper. A sleeper no longer slides when somebody walks by.
- **The Critter Cam.** `camSays` went by the front animal's hours for both.
- **How it was checked.** Random play on saves with four shared tanks, with extra checks that nobody vanishes, appears twice or is awake while asleep. A ticket and a postcard sent between two browsers, Chromium and WebKit. Four weeks of simulated play for each start: nothing stalls. The valley party is a long goal: keen players had 2 to 4 notices after 28 days, and others up to 2 green corners.

## Phase 120 · Good neighbours

The last of the four ideas: two species in one tank. Code in `src/neighbours.js`.

- **Who may share.** Only the six pairings in `neighbourly`, each one true in the wild, in the same kind of tank, with at least two degrees of temperature in common. Anything else stays apart.
- **How it is kept.** The family in front is still `tank.pet`, `mate` and `shoal`, so older code keeps working. The neighbour is `tank.side`, with the same fields. `swapSide` exchanges the two. `residents` lists everybody, `family` only the front, `sideFolk` only the side.
- **Limits.** One side may be a pair or a shoal, never both. Only the front can have an egg, and nobody changes places while there is an egg or a baby.
- **Needs.** A newcomer is only let in when the tank suits it (`eggFits`). After that each side's comfort is judged by its own list.
- **Meals and sleep.** A snail is up at night and a woodlouse by day, so one meal is given to those awake, and a sleeper's share waits in `pet.later` until it wakes (`keepShare`, `wakeMeal`). Nobody is woken, and a sleeper does not join in play. Helpers do the same.
- **Drawing.** `viewsOf` gives every resident a view of the tank to be drawn from. A neighbour digs, plays and sleeps as its own kind does (`digHome`, `rootOf`).
- **What it gives.** 25 XP the first time for each pairing, kept in `state.good`. No coins.
- **Saves.** `tank.side`, `tank.gone.side`, `pet.later` and `state.good` are optional and checked on loading.

Sources for the pairings: leaf litter and its decomposers, Frontiers for Young Minds 2022 (snails, woodlice, earthworms); log piles, Natural History Museum and RHS (woodlice, stag beetles); nettle patches, the Wildlife Trusts (ladybirds, butterflies); stony streams, Natural England, Ecology of the Bullhead, and JNCC S1163 (minnows, bullheads). Only facts were used, in our own words.

## Phase 119 · The valley party

The third of the four ideas: a proper ending that does not end the game. Code in `src/party.js`.

- **When.** All seven notices are finished (`valleyHealed`), so all seven corners of the reserve are green. The two rare rescues do not count, because they depend on luck. Shops that finished earlier are invited as soon as they load (`party` in `intros`).
- **The evening** is a scene of its own, `party`, drawn over `paintValley`, which the reserve walk now shares. Ellis speaks in `partyLines`, and each line is made from the save: the first critter, the first release, the townspeople helped and the number set free. A line is left out when the save does not hold it.
- **The guests** are the townspeople from `town` and the shop's own past residents from `state.friends`, then one for each species in `state.reserve.homes`. A guest from a friend comes too, if one is staying.
- **The closing names** (`rollLines`) roll by, or turn page by page in calm mode. They can be skipped. The real credits stay in Settings, Credits.
- **What it gives.** 150 XP, once, and the `valleyoak` decoration. It pays no coins. The party can be held again from the reserve page or by asking Ellis, and a repeat gives nothing.
- **No page opens by itself** during the party. Cards and prizes wait until it is over.
- **Saves.** `state.reserve.party` is optional and holds the time of the first party.
- The balance tool now reports when the first and fourth corners turn green, and when the party opens.

## Phase 118 · Guests from friends

The second of the four ideas: a critter of a friend's visits this shop for a day, without accounts or a server. Code in `src/pals.js`.

- **The ticket** is a code of about 30 signs inside an ordinary message. `ticketCode` packs the kind, the colours and markings, the name, the keeper's name, one of eight fixed notes and a number of its own, five bits to a sign, with two signs to check the rest. Letters that look alike are left out. A species is stored as `palMark` of its name, so adding species never breaks an old ticket. Nothing else can be written in it, so a stranger cannot send words.
- **Sending** uses the share menu, or the clipboard. The message holds a link when the game runs on the web. The code stands behind `#visit=`, which a browser never sends to a server.
- **Receiving.** `palTake` reads a ticket out of any text that holds one. `palLink` does the same for a link, at the start or while the game is open. On an iPhone a link opens in the browser, whose shop is kept apart from the one on the Home Screen, so `palAskView` offers to copy the ticket for that one.
- **The day.** One guest at a time, three waiting, each ticket once. The guest sits on a cushion on the shop floor, or in a bowl, for 24 hours. It meets a resident from the same world, water or land, or the keeper. Nobody wakes a sleeping guest.
- **Postcards** go back the same way (`cardCode`), and show both critters.
- **Nothing is paid.** Anyone can make tickets without end, so a guest gives no coins, XP, species, kinds, cards or Moonlit finds, and is never a resident. The first one brings the `pillarbox` decoration.
- **Saves.** `state.pals` is optional, and `validPals` checks every word in it, as it came from somebody else.
- It opens with 4 species and 3 visitors helped (`pals`). A ticket works before that, and waits for the first resident of a new shop.

## Phase 117 · Critter calls, and no hurry to say goodbye

Critter calls, the first of four ideas agreed with the user, with four things the user asked for along the way.

- **Calls.** `src/calls.js` holds 21 calls as short scores played by the game's own sound, so nothing was recorded or borrowed. A call is heard from a critter in the tank, a garden bird or a guest at the hide, when that animal would really make it: awake, warm enough, or asleep for the dormouse. A note shows beside the singer, and a tap opens its page with the score, what it means and a button to hear it again. In Watch and at the hide no page opens. Calls are collected in the Field book, open after the introduction, and pay no coins or XP. The old made-up sounds are skipped for an animal that has a real call.
- **Only the named kind has one.** `voices` is keyed by `idOf`, as a pool frog does not sound like a common frog. Hints say what has to be true. The dart frog and the seahorse make small sounds only, and their pages say so.
- **Gifts.** `musicbox` for 4 calls and `gramophone` for 12.
- **Nobody has to go.** The user did not want a critter to be sent back to the wild. `growOld` only marks `farewell`, and nothing retires by itself any more, at home or away. A page comes once (`letgo`, `readyNewsView`) to say it may go now, and how. `p.stays` is set by Let it stay, and quietens every reminder (`freeToGo`).
- **What a release does.** `liftView` shows the line with and without the player's releases, to a month ahead, from the release page and the help book. It says that it is a story and not a real count.
- **Sleepers.** `startGame` opens no game with somebody asleep. Without more, a player who only comes in the evening would lose those coins, so Forage pays what a game would while the critter sleeps, with the same rest and daily limit, and counts for the goal.
- **First catch.** The page says what it dislikes, and that dislikes will help to choose who comes later on.
- `phase1170` checks all of it. Phases 8, 10, 201, 320 and 560 no longer expect anybody to leave after three days.

Sources for the calls: Froglife, Wildlife Online and Naturalis (common frog purring croak, toad release call, tree frog heard over a kilometre); Hedgehog Street (courting hedgehogs huff for hours); National Trust, PTES and Wildlife Online (dormouse whistling in its sleep); Ladich, and Frontiers in Zoology 2013 (bullhead knocks); Briffa and others (hermit crab shell rapping); BTO (wood mouse at 30 to 65 kHz); PeerJ 7648 (dyeing dart frog has no advertisement call); Behavioral Ecology and Sociobiology, s00265-011-1268-1 (peacock butterfly hiss); Colson 1998 (seahorse clicks when feeding); RSPB and BTO (robin, song thrush, wren, barn owl); University of Oxford (badger churr). Only facts were used, never recordings or wording.

## Phase 116.1 · Fewer visitors, and no clock

The user asked for shop visits to be a little less frequent, without a timer for the next one.

- **The queue.** Somebody sets off for the shop every `CALLEVERY` (5 hours) and up to `CALLERS` (4) wait, so playing once a day misses nobody. `callersDue` counts them from `street.since`, which is optional: without it the queue is full. They come in one at a time, 3 to 6 uneven minutes apart, or about two minutes while two or more still wait (`calmGap`). Without that, `tools/balance.cjs` showed a short daily visit losing a third of its visitor coins. Six a day is still the most. The first three visitors of a new shop follow each other after 90 seconds, as the shop floor waits for them.
- **No clock.** `waitLabel` says Quiet for now. Never show when the next visitor is due.
- **Pay.** Every request pays 5 more, and a visit gives 30 XP instead of 20, so that a day of visits is worth about the same.

## Phase 116 · Tell us

The user asked for a way for testers to report problems, and where a report should go. There is no server, and the repository is public, so nobody's address may stand in the game.

- **Where it goes.** `sendReport` opens the share menu of the phone, so a tester sends it in the chat they already use. Without a share menu it copies the words, and without a clipboard it saves a file. `REPORTFORM` in `src/report.js` can hold the address of a private form later. It must end where the words go.
- **What is in it.** `reportText`: version, device, day, counts, the last pages, the slowest pages, comfort choices and errors. Never a name. The player may add a picture of the screen from before Settings (`takeScreen`), and the game itself without photos (`reportGame`). That file is plain text, because Android refuses to share JSON. Rename it to .json, and Import save opens it.
- **Errors** are kept in `tinyHabitat.troubles`, never in the save. Five at most, each once per version with a count. `at` is the line and column in `dist/index.html`.
- **A page that fails.** `loop` calls `drawSafely`, never `draw`. After three bad frames the page closes, and after six the tank comes back. The error is thrown again on its own, so the browser checks still see it.
- The keeper asks about an error once (`tellTip`), and for ideas once between the second and fourth day.
- New game is now half as wide in Settings, with About beside it.
- **Bait tanks.** A tester's page of growing worms never said what they were for. `bedView` now says so at every step: food, and fishing once `livebait` has been introduced.

## Phase 115.1 · Every guide checked

The user asked for a check of all introductions and guides, old and new. Every introduction, help page, menu note, tip and quoted number was read against the code.

- **The queue of introductions.** `introQueue` puts what is on the screen just now first (`INTROFIRST`). A player with one visit a day could see only one introduction a day, and gentle fish care once came two weeks after its first job. Once three are waiting and the first day is over, a second may follow after `CATCHUP`. There are never three in `PACE`. Three simulated weeks from each start: most now come within four days of being ready.
- **Reasons that are true.** `introShut` says "Opens very soon" when a page only waits its turn. It used to ask for species that had been found already. `hideShut` names the first thing that is really missing.
- **Late game.** `nextDoor` goes on after the last menu and area: the hide, trips, then the desert. `tripTip` reminds somebody who put Juniper's page away, until the first trip to each place, and only when it can be paid for.
- **Help book.** New lines: Buried finds, Your counter, Things that help.
- **Names.** Two wishes still said "the shop" for the Buy menu.
- `phase950` checks all of this, for every introduction there is.

## Phase 115 · The hide

The last of the three ideas planned with the user: somewhere quiet to watch wild animals that are never kept. Code in `src/lookout.js` (the scene, album and rules) and `src/wild-guests.js` (the ten animals and their pictures).

- **Opening.** `lookoutReady`: `HIDENEED` (14) species found and the reserve walked in. Until then the hut stands boarded up beside the warden's hut, and says what it needs.
- **The view** is wider than the window. A slow drag or the arrows turn it. A tap on the view, or a drag faster than 300 a second, scares the guest for `HIDEBACK` seconds, and then the same guest returns. Every button is quiet.
- **Visits.** `guestStep` walks a guest through come, calm, act and go. Somebody with a photo still to take stays longer, and is likelier to come (`pickGuest`). Nobody comes twice in a row. Somebody can come in every season, hour and weather; a test checks all of them.
- **Nothing is owed.** No traps, timers or daily jobs, and no coins. Each first photo is worth 15 XP (`xpFor.wild`), 20 in all. No page opens by itself there, and the guest waits while a page is open.
- **Hints, not names.** The album shows when to look for an animal that has not been photographed, and never its name.
- **Rewards.** Binoculars for 4 animals and a wooden otter for 12 photos.
- **Saves.** `state.lookout` is optional: `{at,got:{id:{n,first,a,b}}}`. Each photo is a date, a season and a time of day, and the picture is drawn from those.
- **Sources, status.** Otter, badger and roe deer least concern, water vole and red squirrel endangered: Mammal Society red list for Great Britain, 2020. Kingfisher and barn owl green, osprey amber: Birds of Conservation Concern 5, 2021 (BTO, JNCC). Starling red: the same list. Brown hare least concern: IUCN Red List, year not shown.
- **Sources, habits.** Mammal Society, PTES, Woodland Trust and Badger Trust (otter's ears and nose, badger's bedding carried backwards, water vole's plop); NatureScot and Scottish Wildlife Trust (roe deer); RSPB, BTO, Wildlife Trusts and Barn Owl Trust (birds); GWCT and Nature, 1984 (boxing hares are usually a female and a male).

## Phase 114 · The desert

The second place for Juniper, as planned with the user.

- **Opening.** `desertReady`: two trips home from the rainforest. It has its own introduction, called `desert` like the place. `placeOpen(r)` is the rule for any later place. With more than one open, the trip page shows a sign for each.
- **Price and time.** The same as any later trip. The short, cheap first trip is only for the very first one.
- **Dry homes.** `dryPlants` (aloe, saltbush, marigold) count as watered at all times. `dryLife` kinds (scorpion, jerboa, desert beetle) get their water from their food, so their homes need no dish.
- **Cool nights.** `nightCool(t)` takes `NIGHTCOOL` (8) degrees off what a tank with a desert lamp shows at night. It is only for show: needs, moods, eggs and perfect homes always use `stats(t).deg`. Every page that shows a temperature uses `feltDeg` or the same rule, and the green range moves with it.
- **The beetle on its back** is the ordinary sprite with its rows reversed, so its look and markings stay the same animal.
- **What a kind needs** is cut to four lines on the trip pages. The lamp covers the warmth of anybody with more.
- **Maps.** `sahara`, `nile` and `southwest`, and six more country codes at the end of `mapCodes`. Earlier maps did not change.
- **Tank sets.** The Land page had outgrown the screen with the Rainforest set in 1.13.0: its last row lay behind the buttons. `setPage` gives sets from far places (`setFar`) a page of their own.
- **Asking.** A wish for somebody from one place is kept while Juniper visits the other.
- **Sources, critters.** Central bearded dragon: least concern; Australian Museum and Toronto Zoo (size, arm wave, beard, colour). Lesser Egyptian jerboa: least concern, IUCN Red List 2021; Animal Diversity Web (size, spiral burrow, never drinks, food), Mammal Diversity Database and Plazi (countries). Blue death-feigning beetle: not evaluated; Oregon Zoo, Phoenix Zoo and Cincinnati Zoo (size, wax, plays dead, lifespan, first bred 2018). Egyptian tortoise: critically endangered, IUCN Red List 2003; EAZA care guidelines and the IUCN tortoise specialist group (size, about 7,500 left, range, zoo breeding programme).
- **Not used, because sources disagree or are thin:** how far a jerboa leaps, whether it blocks its burrow, and that the tortoise is most active in cool months.
- **Sources, postcards and gifts.** Smithsonian and PBS Nova (humming dunes), Smithsonian National Zoo (fennec), Library of Congress (camel hump), US National Park Service (saguaro arms at 50 to 70 years, seeds that wait for rain, gypsum roses), Live Science (cold nights), Curtin University (Libyan desert glass, about 29 million years).

## Phase 113 · Trips to far places

The user asked for late expeditions: pay gold, wait about 12 hours, and get critters from another part of the world that need a special tank. The rainforest is the first place.

- **Who goes.** A friend of the shop called Juniper, so the keeper stays at work. Juniper visits rescue centres that breed rare critters. Nobody is ever taken from the wild, and the pages say so.
- **Opening.** `tripsReady`: `TRIPNEED` (18) species found, which a steady player reaches in the second week. It has its own introduction.
- **Price and time.** The first trip costs `TRIPFIRST` and takes an hour. Later ones cost `TRIPPAY` and take 12 hours, also while the game is closed. Only one is out at a time.
- **Nothing is given away.** No page says who is coming until the crate is open. All four can be looked at beforehand, with what they need and what it costs.
- **Who comes.** `tripPick`: first anybody not met yet, so the first four trips bring four kinds. After that the one asked for, then a match for somebody who lives alone. The first three trips also bring a decoration that cannot be bought.
- **Far critters.** `farHome(k)` is true for them. They have no map area, no trap odds, no dislike and no place in the egg basket. Their goods (`fromAfar` in `src/store.js`) are on sale after the first trip, and every one of them needs a mist machine.
- **Saves.** `state.trips` is optional, and every part of it is checked by `validTrips`. A critter from a trip has `trip` with the name of the place.
- **Order of files.** `expedition` comes after `reserve-walk`, because both add a face to `looks` and the earlier places in that list are fixed.
- **Sources, critters.** Dyeing dart frog: IUCN Red List 2010, least concern. Rojas 2014, and Pašukonis and others 2019 (fathers carry tadpoles). Panther chameleon: IUCN Red List 2011, least concern. WWF (size), Teyssier and others 2015, Nature Communications (colour crystals), Ketter Katz and Katzir 2015 (eyes), Louisville Zoo (drinks drops). Giant leaf insect: not evaluated, UC Davis Bohart Museum (size). Giant African millipede: not evaluated, Henry Vilas Zoo (size, legs).
- **Sources, postcards and gifts.** National Geographic (rain takes up to ten minutes), Smithsonian Tropical Research Institute (leafcutter ants), University of Wisconsin–Madison (sloths climb down about once a week), PMC4841846 (morpho blue), Rainforest Alliance (kapok height, Brazil nuts), Brookfield Zoo (toucan beak). Cocoa pods hold 20 to 60 beans.

## Phase 112.3 · Keep somebody away

The user found it annoying to keep catching the same critter, and asked for something each kind dislikes.

- **Items.** `keepAway` in `src/keep-away.js` has one for each of the 35 kinds that can be caught: name, picture, reason. A new kind needs a row, or `phase1123` fails. Each costs `AWAY` (25) coins once and is never used up, so it is not a chore.
- **Use.** `state.wild.away` holds `own` and `pick`. `awayFor(spot, trap)` is the kind kept away there, or ''. `chances` gives that kind a weight of 0. The catch chance, the Moonlit chance and partner trips stay as they were. It never works where only one kind lives.
- **Learning.** A dislike is known once the kind is met. Every new catch says it, apart from the very first critter, and so does Its basics, opened from the Field book. A repeat catch has a link to keep that kind away.
- **Opening.** `awayReady`: a second catch of the same kind, or more than five species. The trap page then has a fourth row.
- **Reasons must be true.** One that comes from a test says so. Sources: Hollingsworth and others 2002, Nature (caffeine, snails). Schüder, Port and Bennison 2003 and 2004 (garlic, slugs). Fischer and others 2018, J. Econ. Entomol. (mint oil, garden spiders). Ward and others 1997, Animal Behaviour (badger scent, hedgehogs). Navarro-Castilla and Barja 2014, Ethology (fox scent, wood mice). Vowles and Kemp 2021 (light, eels). Doumbia and others 1998, Oecologia (ladybird tracks; a 2007 study saw little effect, so the line says "may"). Gaffin and others 2012, Animal Behaviour (UV, scorpions). Eliassen and others 2015 (lumpfish, smooth surfaces). Candolin 1999 (red sticklebacks). Hegge and others (trout and char). The horseshoe whip snake study of 2022 in the Balearics (Moorish gecko). The rest is general natural history.

## Phase 112.2 · Less waiting

Testers disliked long waits, so every timer in the game was read through. Waits of hours and the traps were left alone.

- `STAY` is 3 days (it was 5) before an adult can be released. `FAMILY` is 36 hours (48). Growing up still takes 5 good days.
- Pots, flower beds, herbs and mini meadows take 2 days (3), `HEAPTIME` 1 (2), `CUTWAIT` 2 (3), `TOWNGROW` 3 (5), `FAIRREST` 2 (3).
- Rare plants: a packet each day (2), a step in 36 hours or 2 days (2 or 3), seed in 2 days (3). All eight take about three weeks.
- A save may hold a baby that has been with its parents for up to two days. The check in `traits.js` still accepts that, and `restoreWorld` cuts it to `FAMILY`.
- Fourteen simulated days for each start: first releases come up to four days sooner, and coins and ranks stay much as they were.

## Phase 112.1 · More tanks, sooner

Testers felt that the next tank took ten days. Until fishing opened, the bay 4 card only said to play with one critter on ten days.

- **No bay waits on the calendar.** From bay 3, `BAYNEED` is the number of species in the field book: 5, 7, 10 and 15. Keep it that way.
- Two kinds of fish or a Best friend still open bay 4 without the seven species, so nobody lost progress. The card mentions fish only once they can be kept.
- Bay 3 costs 300 coins, not 400. Simulated players who visit once a day had the species days before they had the coins.
- A Best friend still takes ten days and keeps its award.

## Phase 112 · Leave Watch on

Watch can stay open for hours, as a kind of screensaver.

- **Awake.** `stayAwake` asks for a screen wake lock when Watch opens, when the page comes back, and every 20 seconds if the phone took it away. `letSleep` gives it back. A phone that cannot is told so on the intro page (`canStay`).
- **At rest.** After `RESTAFTER` seconds without a tap only the clock is left (`watchRests`), frames come more slowly, and the night is dimmed. `restShift` moves the picture by a dot or two each minute so that nothing stays in one place. One tap wakes it, the next one leaves. Both taps cover the whole screen, as before.
- **Every tank.** After a minute at rest it goes round the tanks that have somebody with a name (`nextWatch`), unless `state.watch.stay`. It waits for a moment to end and for a coin to be taken.
- **Nothing opens in Watch.** Pages that open by themselves all check `watching`. Keep it so.
- **Rare moments.** `oddMoments` holds 18. Each has a title, words, a hint, when it can happen and a picture. The first comes after a minute, then every 5 to 12 minutes of watching, and half as often once everything possible has been seen. Something must be possible at every hour of the year. To add one, add a row, and only say what is true of that hour and season.
- **No pay.** Moments and time spent give no coins and no XP, so nobody has to leave a screen on. Seeing a new habit still gives its XP once, as it always has. The album, pictures and two decorations are the reward.
- **`state.watch`** is optional: `got`, `left`, `secs`, `stay`. A moment keeps what its picture needs (`castOf`), so it looks the same after the critter has gone.
- On leaving, `watchedView` shows what happened. `longwatch` introduces it once, to anybody who has used Watch.

## Phase 111 · Live bait for fishing

Bugs from the jars can be used with the rod and the net.

- **In lists and in saves.** On the trap page live bait follows the three shop baits, so `lureID` 3 to 5 is worms, aphids and flies (`isLive`, `lureOf`, `lureLeft`). What is set keeps an ordinary `bait` (2) plus the optional `live` 0 to 2, because a save allows only three baits. `baitOf(z)` names what was used.
- **Fishing only.** `fitLure` puts a basket back on shop bait, and `setTrap` and the save check both refuse live bait anywhere else.
- **Balance.** The catch rate equals the best shop bait for that spot. Live bait only changes who comes: `LIVEFOND` for those who like it, `LIVENEW` for a species not met yet, and `rollBreed` doubles kinds not found yet. Nobody's share ever becomes nothing. The Moonlit chance is the same. Shop bait is as good as it was.
- **Who likes what** comes from `eats` in `baitKinds`. Aphids had no fish there, so `liveFans` names the two smallest. Minnows also take insects that fall in from the land (Larraun River diet study; FishBase).
- **Told once** by `livebaitnews`, when there is a rod, a fish has been met, a jar holds something and nothing is set.

## Phase 110 · The fishing rod

Fish are caught with a rod, and shore animals with a net. Only the way of bringing them home is new: the timer, the odds and the bait are still the trap's.

- **One save, no change.** Both are trap `FISHTRAP` (3). `kitAt(trap, spot)` says which one it is: `shoreSpot` spots have the net, the others the rod. Nothing in a save was renamed, and a fish trap that was out carries on as a line.
- **Words.** Anything that speaks about what is out asks `saysAt(w.set)`. Never write "your trap" where it could be a rod or a net.
- **Reeling.** `reelTime` runs from the main loop while the page is open. `far` goes from 1 to 0 and `strain` from 0 to 1. Good play takes about 10 to 20 seconds.
- **Nobody gets away.** A slip only adds time, holding the button all the way still works, leaving the page loses nothing, and "Reel it in for me" does it all. Keep it so.
- **No hints.** The pulls come from the time of the cast and the shape in the water is always the same, so neither can give the catch away. The suite plays every kind and compares.
- **Told once.** `rodnews` opens at once in a game that had the trap, from `rodDue`. Buying the rod, or starting at the stream, marks it as told. The help book opens the same page as "How to fish".
- **`floatAt`** holds where the float lands in each picture. A new spot with fish needs an entry, or it lands on the bank.
- **Calm movement** used to hide a trap in the picture of its spot, because the picture stood still before the trap had landed. Fixed for both.
- **The Critter Cam in Buy.** It was only sold under Explore, after an introduction that waits its turn behind many others, so an older save could go a long time without seeing it. The Extras aisle now begins with a door to it (`aisleDoors`, `openCamShop`), at once in any settled shop. Opening it counts as the introduction. Until it can be bought the door says what opens it (`camWait`).
- **Sources.** Hooks without barbs are advised by nidirect (Northern Ireland) and the Environment Agency, and come out more easily.

## Phase 109 · Rock pools of the world

The six groups of the shore had one kind each. They now have four, which makes eighteen new kinds and ends the plan that began with Phase 108.

- **Same pattern.** `breeds` grew at its end, so older numbers and cards did not move. Art is in `sprites.js`, words in `real-life-data.js`, habits in `signatures.js` and `fish-habits.js`.
- **Short names.** A key such as `Velvet crab` or `Pacific lumpsucker` is short enough for cards and lists. The full English name is the second item in `redList`. `lowName` knows which ones start with a place or a person.
- **`moonName`** falls back to the first word, such as Snakelocks, and never to the name of another kind.
- **Anemones and starfish never pair**, whatever the kind, and `isLoner` takes the group, so give it `baseOf(id)`. `lonerFacts` has a line for five of them.
- **Eyes.** Anemones and starfish have plain dark eyes with no white, like the first of their group. White in them looks sleepy.
- **Beat frames** are made from the first frame at the end of `sprites.js`, and their closed eyes too.
- **Three close maps**, `southafrica`, `australia` and `tropics`, from `tools/maps.py`. A kind of one coast covers few cells. Give a very small home a ring (`@`).
- **A bug from before.** A critter set free with no name is remembered by its species. Beadlet anemone and hazel dormouse are longer than the 12 letters the save check allowed, so that save was refused. `NAMEFIT` is the limit for such names now, which also repairs those saves.
- **Suites.** Painting the garden behind the tank was most of the work in the slow suites. Three of them now paint it once for each size and season.
- **Statuses, as published.** Red List: starlet VU 1996 (T14500A4440023, the one shown), sunflower star CR 2021, Knysna seahorse EN 2017, White's seahorse EN 2017, big-belly seahorse LC 2017, Pacific spiny lumpsucker LC 2024, tompot blenny LC 2011 (T185128A86636193), Montagu's blenny LC 2014 (T185165A1774973), butterfly blenny LC 2014. European Red List of Marine Fishes: Atlantic spiny lumpsucker DD 2015. No assessment found: edible, velvet and Sally Lightfoot crabs, snakelocks (only the Mediterranean has one) and dahlia anemones, cushion and ochre stars, smooth lumpsucker. The strawberry anemone was left out, because we could not confirm its European status.
- **Sources: crabs.** Edible: MarLIN (pits dug for razor shells: Hall 1991). Velvet: The Wildlife Trusts. Sally Lightfoot: Galapagos Conservation Trust.
- **Sources: anemones.** Snakelocks: Marine Conservation Society, MarLIN, Scottish Wildlife Trust. Dahlia: MarLIN, Sussex Wildlife Trust. Starlet: MarLIN, Animal Diversity Web.
- **Sources: blennies.** Tompot: The Wildlife Trusts, and Naylor and Jacoby on faces and nests. Montagu's: The Wildlife Trusts. Butterfly: records of nests under empty shells near Plymouth.
- **Sources: starfish.** Cushion: MarLIN, Marine Conservation Society. Ochre: National Park Service, Oregon Coast Aquarium. Sunflower: Oregon State University for the counts, University of Washington for the young ones raised.
- **Sources: lumpsuckers.** Pacific spiny: University of Washington and Birch Aquarium on the glow. Smooth: studies of the Bering Sea.
- **Sources: seahorses.** Project Seahorse for the morning dance, NSW Department of Primary Industries and the Australian Museum for White's, a study of two places at Port Stephens from 2009 to 2015, South African National Parks for Knysna, Animal Diversity Web for the big-belly.

## Phase 108 · Twelve more fish

Perch, crucian carp, Arctic char and eels had one kind each. They now have four, like the other fish (`sprites.js`, `real-life-data.js`, `signatures.js`, `fish-habits.js`).

- **Where they go.** `breeds` grew at its end, so the numbers of older kinds and cards did not move. Each kind has a card and each group a card for all four. The sets of rare plants and water plants are still last.
- **`lowName`.** Use it for a name inside a sentence. It keeps the capital of a place, as in American eel or Arctic char. `toLowerCase` does not.
- **The Kinds page** shows `SORTTABS` groups at a time, with arrows that go round. `openSorts(kind)` opens at the right five. More groups need no new layout.
- **Two close maps**, `asia` and `newzealand`, and a country code for Taiwan, which goes last in `mapCodes`. `tools/maps.py` makes them all.
- **Eels never pair**, whatever the kind. Skip them in a check of pairs. `lonerFacts` has a story for each: the Sargasso Sea for the European and American eel (an American one with a tag swam 2,400 km there: Nature Communications 2015), west of the Mariana Islands just before a new moon for the Japanese eel (Tsukamoto and others, PLoS ONE 2014 and Nature Communications 2011), and a place nobody has found for the longfin (Department of Conservation, NIWA).
- **Goldfish.** A pet goldfish let go does harm, and its page says so. The release page therefore gives it a closed pond and repeats the warning.
- **Words that belong to one kind.** Lines written for a group were often true only of its first kind. `kindSays` holds what a kind says about itself, and `wildLife` can have a row for a kind that lives somewhere else (`lifeOf`). Read every shared line again when a group gains a kind.
- **Dark fish.** A coat only colours the letters in `palette`, so a dark species needs `j`, `l` and `m` with its own `tints`, not `b` and `c`.
- **Statuses, as published.** British list of 2023, from the GB Red List data of June 2026: ruffe and tench, Least Concern. Red List: yellow perch LC 2013, goldfish LC 2013, brook trout LC 2024, bull trout VU 1996 (still the one shown), longfin eel EN 2019 (T197276A154802213), gengoro-buna EN 2019 (T166137A210023750), Japanese eel EN 2020 (T166184A176493270), American eel EN 2023 (T191108A129638652), asprete CR 2024 (T19740A137285480), Windermere charr CR 2024 (T135427A137332975).
- **Sources: perch group.** Ruffe: Canal & River Trust, Penn State Sea Grant, Freshwater Biological Association. Yellow perch: US Fish and Wildlife Service and the wildlife agencies of Wisconsin, Minnesota, West Virginia and Michigan. Asprete: LIFE 99 NAT/RO/006429, Agent Green, and Romania Insider for the counts of 2022, 2025 and 2026.
- **Sources: carp group.** Tench: The Wildlife Trusts, Wisconsin Sea Grant. Goldfish: Ontario's Invading Species Awareness Program, and PNAS 2020 on a thousand years of breeding. Gengoro-buna: National Museum of Nature and Science in Tokyo, Lake Biwa Environmental Research Institute.
- **Sources: char group.** Brook trout: Eastern Brook Trout Joint Venture, US Geological Survey, Connecticut, Michigan and Virginia. Windermere charr: Freshwater Biological Association, UK Centre for Ecology & Hydrology, Frost 1977, Baroudy. Bull trout: US Fish and Wildlife Service, Washington Department of Fish and Wildlife.
- **Sources: eels.** American: US Fish and Wildlife Service, National Park Service. Japanese: Hasegawa and others 2024 in Current Biology (young eels back out of a fish's stomach, tail first), a study of 597 wild eels for the sizes, Nippon.com for the catch of young eels. Longfin: Department of Conservation and NIWA in New Zealand.

## Phase 107 · Gravel colours and gentle fish care

Asked for together: gravel in other colours, gravel that needs a clean now and then, and other everyday fish care (`fish-care.js`).

- **Colours.** `gravelLook` has nine, each with four inks or more. `state.gravels` holds the ones bought, and `t.stones` the one in use. Both are optional. A colour belongs to the whole tank and changes only how `gravel` tiles are drawn, in water and on land, so every rule still counts plain gravel.
- **Three jobs.** `Sift`, `Rinse` and `Prune`. `t.upkeep` counts hours with a fish in the tank. Only one waits in a tank at a time, and `CAREREST` hours pass after each. That comes to about one every two days.
- **Never a chore.** They do not cloud the water or lower anything. `dueJobs` leaves them out of alerts, the Today board and the keeper's first hints. Use it, not `t.chores`, for anything that nags.
- **A new job** needs a row in `chores`, its name in the list in `saves.js`, its look in `gentleArt`, and words in `gentleWords` and `gentleSays`.

## Phase 106 · Castles and decorations

Players asked for more things to put in a tank, for some of them to be earned, and for castles that fish can sleep in (`decorations.js`).

- **Three ways to get one.** Of the 36 new pieces, 13 are on sale once any tank has had a resident, 11 open with a shop rank, and 12 are rewards. Every start gets the same number of land pieces, and fewer but suitable ones for a shop with only fish.
- **Nothing needs them.** No species asks for one, no set uses one and no favourite is one of them. A few add a little light, cover or greenery, and the words in the shop name the same amount.
- **Rewards.** `decorPrizes` has the deed, how many, and a count that reads what the save already knows. `checkPrizes` runs with the clock. Each is earned once. The first piece is free, lives in `state.prizes.own` and can never be sold, and more can be bought after that. They pay no coins and no XP.
- **Older saves.** `state.prizes` is optional. The first time the clock runs, everything already earned comes at once, on one page.
- **Locks in Buy.** Once the shop has settled in, locked pieces stay on the shelf, after the open ones, in the order they open. `locked`, `lockWord`, `lockAbout` and `lockButton` say what opens each. Before that they are hidden, so a first shop stays simple.
- **Fish homes.** `fishHomes` adds to `hideouts`: the picture is drawn behind the fish and again in front, without its dark inside. A new one needs an opening with at least 3 dark pixels each way round its `dx`, `dy`.
- **Beds.** `den` scores a place to sleep by its position in `dens`, so a longer list used to push a burrow above a critter's favourite bed. The favourite bed now always wins, and fish homes score last.
- **The Decor aisle** is the fifth tab. Pebbles, lanterns, special pieces and news keepsakes moved there from Extras. Six tabs do not fit, so the views behind a tank are a tile in it (`aisleDoors`).

## Phase 105 · Choose your start

A new player picks who to meet first, and the first hour follows that choice. Everything else stays open to everybody (`first-start.js`).

- **The three.** `firstStarts`: the woodland floor (leaf litter, willow basket), the sunny meadow (clearing, silk net) and the clear stream (brook, fish trap). Each has a place, a trap on loan and the kinds the first catch can be. The page shows a type of critter and never says who will come.
- **In the save.** `state.start` is optional. Without it, a game behaves as it always did, so nothing changes for anybody who is already playing. Changing your mind before the first trap is free (`Choose again`).
- **The order of the map is the same for everybody.** Areas open by how many species are known, and three to seven can be met in the forest from any start, so no number had to change. `phase1050` walks each start, species by species, to all of them, and checks that the shop sells what each one needs by the time it can be caught.
- **Fish.** `fishOpen` is true from the first day for a stream start. The others still wait for `FISHNEED` species. The first tank of a stream start is full of water for no extra cost (`firstTank`). A second fish needs a water tank as well as bay 2, so hints and the carrier name the whole price (`roomCost`). Water items that arrive later in the game are on the shelf as soon as fish are open.
- **The second and third species.** `leanTrip` sends the next trap back to the chosen place until three species are known, and only for the easy ones in `finds`. It went on for longer at first, and in the simulation a meadow game then took twice as long to open the Wetland. `landTip` tells a stream player about life on land.
- **Visitors.** Theo is happy with clear water instead of a dish. Ada buys the spare plant that suits the tank (`spareOf`). Everybody's request can be met by a shop with only fish.
- **A fault that was live.** Opening the map counted as the first trip. Anybody who closed the game before setting the trap came back without the sure first catch. `restoreWorld` puts this right, also for games it had already happened to.
- **Balance.** `START=wood|meadow|stream node tools/balance.cjs`. First homes cost 49 to 69 of the first 125 coins. All three open bay 2 and the Wetland within about a day of each other. A stream game opens bay 3 up to three days later and is a little ahead in XP.

## Phase 104.1 · A quality check

Random play from real, busy saves, and ten simulated weeks for each kind of player.

- **An egg left alone.** A hungry pair goes exploring after three days and its egg stays in the nest, so `t.brood` can be there with no `t.pet`. `boardRows` read the name of nobody, and the Today board failed. It now takes the name from `t.gone`. Anything that reads `t.brood` must allow for this.
- **Ways to earn XP.** The list gains a row with each part of the game that opens, and a full one was taller than a phone. It turns over after `XPROWS`.
- **Its basics for fish.** Opened from the Field book, the page stopped at the first thing missing from a dry tank, so every fish and shore animal listed only its tank. `bookNeeds` gives the whole list.
- **A turned phone.** `resize` moves the places of a game that is under way.
- **Balance.** Nothing was changed. In 40 first weeks for each kind of player nobody got stuck: the unluckiest had bay 2 by day 2 and bay 3 by about day 7. Over ten weeks an everyday player finds all 36 species by day 30 and reaches the last rank by day 33. Habitat work in the reserve takes spare coins for about eight weeks, even for the keenest player.

## Phase 104 · New faces, new stories

The first six stories are over in about two weeks, and then nobody at the counter had anything new to say. Three more regulars now follow (`newcomers.js`).

- **Who.** Otis drives the last bus and stops for toads. Pia the postie asks a whole lane to open its fences for hedgehogs. Nell records night sounds for the radio. They have places 6, 7 and 8 in `locals`, `yarns` and `giftKeys`. The shopkeeper is now `KEEPER` (9) and Ellis is `ELLIS` (11) in `looks`.
- **When.** `FACESAT`: three finished stories, then four, then five. Nobody needs all six, as some favours are easy to leave. In the two-week check the first calls on about day 6 for an everyday player. Each also waits for a first chapter from the one before, so an old save with all six finished meets them one at a time. The first has a page (`facesnews`) among the introductions, the others a short message. The newcomer is always the next to call.
- **In the save.** `state.street.regulars` has one count for everybody who calls. It starts with six and grows (`widen`), together with the lists in `yarn`, which must be as long. `caller` goes round all of them. There are still six visits a day.
- **What they ask.** Otis asks how warm somebody likes it, with the temperature page as the clue, or when it wakes. Pia asks about beds, traits and food. Nell records a critter in a tank with 65% comfort. They pay what the others pay.
- **The shopkeeper's arms.** The sleeve went straight down and the elbow stuck out below it as a shape of its own. `keeperArm` and `keeperManArm` are now whole arms, from the straight part of the sleeve to the hand, and `keeperArms` lays them over the body.
- **Sources for the stories.** Toads walk back to the pond where they hatched, and patrols carry them over the road on mild, wet evenings from February to April, towards the pond: Froglife, Toads on Roads (froglife.org) and the Royal Society of Biology (rsb.org.uk, Toads on roads). A gap of 13 by 13 cm lets a hedgehog through, and it walks one to two kilometres in a night: Hedgehog Street (hedgehogstreet.org). Twit twoo is two tawny owls, one that calls and one that answers: Woodland Trust and BTO (Tawny Owl).

## Phase 103 · Walk round the reserve

The reserve was one small picture on a page. Now it is a place like the shop and the garden (`scene` is `valley`): 800 pixels from the gate to the shore, seen one screen at a time.

- **The ground** (`reserve-land.js`) is painted once for each season and state, and the hills behind it move more slowly. Each notice has a corner (`corners`), drawn at its `popLevel` from bare earth to thriving. The shore has no notice and never changes.
- **Friends** (`castLand`). Up to three in each corner, or two on the shore: the newest, and then the others in turn, a few each day. `friendCorner` says where a kind goes. Critters let go without a name are there too. Those who have sent a family picture bring two young ones. They keep the hours of their kind, and those in `wildLife` that sleep through the winter lie in a hollow. Everything said about them comes from `wildLife`, so there are no new facts here.
- **The card** at the top says who or what was touched, without covering the place. A friend has its pictures, a corner its notice, and the warden something to say about what is going on (`wardenLines`).
- **Ellis, the warden**, was only ever mentioned before. They walk round by day, and stand by the hut for the first hour and after dark.
- **Coming home.** Somebody just let go runs from the gate to its corner, and the view goes along (`homecoming`).
- **Ways in.** More, the Wildlife map, Explore and the page after a release all call `visitReserve`. Good news still comes first. The page with the nine notices is the same as before, and is on the board by the hut. `state.reserve.walk` is when the player first came. Until then the keeper and the Today board mention it.
- It is for visiting. Nothing pays, counts or waits there.

## Phase 102.1 · Room for a fish

In the two-week check only 4 of 12 everyday players ever set up a water tank, though they caught a fish around day 3. They always had the coins. What they lacked was a free bay: the carrier was full, every new space went to a land animal, and nothing mentioned the fish that waited.

- **Bay 4** opens with two kinds of fish or a Best friend (`bayGoal`). Its price is the same. A Best friend takes ten days at least, which was a long wait just after the River opened.
- `fishWaits` is a fish in the carrier while there is no water tank at all. `fishHome` finds it a place: an empty tank with nothing in it, then a bay without a tank. It feeds the keeper's hint and the Today board. A new bay offers a water tank in the same case.
- The next goal names the two kinds of fish once the River is open. The old goal about a Best friend could no longer be reached, so it is gone.
- **Result.** The everyday player now has a water tank around day 4, and around day 8 if the hint is ignored (`TIP=off` in `tools/balance.cjs`). Species found in two weeks stay about the same.

## Phase 102 · News from the wild

Letting a critter go was the end of its story, and the saddest button in the game. Now it is the start of a second one.

- **Three pictures for each old friend**, always in this order: a place to live, a season, a family. `wildLife` in `wild-news.js` has one row for each species: where it lives, what stands beside it, its words, and whether it sleeps through the winter. A new species needs a row, and `phase1020` says so if it is missing. Each line must be true of every kind of its species.
- **When.** The first comes ten minutes in, if somebody left a day ago or more. After that there are 20 to 44 hours between pictures, and a friend waits one day, then four, then six. At most three wait to be opened. When three are waiting the reserve simply tries again later, so nothing is lost by staying away and there is nothing to keep up with.
- **Saved** in `state.post`, with the count for each friend as `f.news`. A picture holds its own copy of the friend, because old friends past sixty are forgotten and their pictures should not be.
- **Pictures are drawn, never stored.** `newsArt` uses only what is saved, so one looks the same every time. Winter sleepers are shown in a hollow under the ground. Fish use `riverScene`.
- **Rewards.** No coins. A family gives 20 XP when it is first opened, and brings one of eight keepsakes until all are found. Keepsakes do nothing in a tank, no critter needs one, and no shop sells them. They are kept in `state.post.own` and not in the garden basket, because making a basket opens the garden.
- Under Old friends, each card shows how many of its three pictures have come, and opens them.
- `phase570` now rolls fixed dice. It had failed about once in two hundred runs.

Sources. Mice awake in winter with stores in the burrow: Mammal Society, Woodland Trust. Glow-worm young: Natural History Museum, University of California Riverside firefly key. Seahorses, starfish and lumpsuckers: MarLIN, The Wildlife Trusts, Marine Conservation Society. Anemones born live: Animal Diversity Web, University of Plymouth. Slug eggs: BioKIDS, Carnegie Museum of Natural History. Scorpion mothers: San Diego Zoo, British Arachnological Society. Crucian carp under ice: Annales Zoologici Fennici. Cricket burrows: Orthoptera Recording Scheme. Left out because it could not be confirmed: where a shanny spends the winter.

## Phase 101.1 · Slow worm and leopard slug

- Two more animals for the Old Wood, in the same tables as the last two. Each of its spots keeps to four animals, which is all the trap page can list, and the Bluebell dell is now home to all four newcomers.
- **Slow worm.** It burrows (`burrowers`) and blinks as its own habit. Its tin sheet and compost heap both add warmth, so `heatParts` lists them and its favourite warmth is one step higher than usual.
- **Leopard slug.** Awake at night. Its habit is finding its way home by smell.
- `curlers` in `looks.js` lists everybody with a sleeping sprite of their own, named with `curled` at the end.
- Three pieces: tin sheet, compost heap and shelf fungi. The Moonlit album and the egg basket are now full for land. The next land critter needs a second page in both.

Sources. Official status: GB Red List dataset of June 2026, JNCC (slow worm least concern 2021, leopard slug least concern 2014). Slow worm eyelids, size and food: Natural History Museum, Wildlife Trusts, Trees for Life. Scales and burrowing, and warming up under things: BBC Wildlife, Wildlife Online, Trees for Life. Compost and winter sleep: Froglife, RSPB. Its British trend is thought to be down but is not well measured: Worcestershire biodiversity plan, Cardiff University. Ireland: Irish Wildlife Trust, BTO. Range after the species were split: Gvozdik and others 2013 and 2021. Leopard slug size, food and range: Australian Museum, Carnegie Museum of Natural History, BTO. Homing by smell: Gelperin 1974, PNAS 71, and Rollo and Wellington 1981.

## Phase 101 · The Old Wood

Players in the two-week check knew 11 to 30 of 33 species, so most had run out of new places. This one opens late, on land, and both of its animals use the below-ground and climbing work of earlier phases.

- **Area 7, `OLDAREA`, opens at 16 species** whether or not fish are open, just after the Deep wood (14) and bay 6 (15). It is on the second side of the map, so the order of the saved spots stays as it was. `LANDS` still marks where that side begins: `farSide` is true for everything on it, `wetSpot` only for the river, lake and sea. The Deep wood keeps its own rule.
- Spots 21 to 23 (`oldoak`, `copse`, `dell`) and the banner are in `old-wood.js`, with the actions of the two newcomers in `woodActs`.
- **Stag beetle.** A baby or young one is a white grub (`isGrub`, `grubArt`). Grubs live inside wood, so a trap only ever holds a grown one (`rollCritter`). It uses the burrow pages.
- **Hazel dormouse.** Asleep it uses its own sprite, `Hazel dormouse curled`.
- Four pieces come with the area: rotting log, hazel, honeysuckle and bluebells. `arrived` decides what the shop may sell, because this area does not open in the same line as the first five.
- Two land sets, Hazel copse and Beetle bank. The Moonlit album is seven across since this version, because its buttons had covered the newcomers. The halves of the sets page are no longer the same length, so use `setGroup`, never a division.

Sources. Official status: GB Red List dataset of June 2026, JNCC (stag beetle least concern 2016, hazel dormouse vulnerable 2018). Stag beetle size, grub years, cocoon in the soil, sap and soft fruit, flight and logs: PTES, Natural History Museum, Woodland Trust. Its British trend: JNCC habitats report of 2019. Where it lives: Harvey and others 2011, Insect Conservation and Diversity 4. Dormouse size, tail and food: Mammal Society, PTES, Wildlife Online. Its nest, round hole in the nut and long sleep: PTES, Woodland Trust. Down 70% since 2000 and releases since 1993: PTES. About half of the world's bluebells are in the UK: Woodland Trust, Plantlife.

## Phase 100 · Little wishes

Homes were built once and then only looked after. A wish gives a reason to look at one critter again, and to change something small for it.

- **One wish at a time in the whole shop**, `WISHGAP` (8 hours) apart. It never runs out, "Another day" puts it off, and ignoring it does nothing. It must never become a chore, so it has no mark on the Bays button and comes last among the ideas on the Today board.
- `wishes` in `wishes.js` has 15 rows. Some belong to a kind of animal (shade, leaves, flowers, moss, climbing, weed, dens), some to a personality (a corner, something new, a game, a photo, a meal by hand, a finger on the glass, quiet company), and one is a dream about its favourite toy.
- A row has `true(t,p)`, the tile that makes it come true, or `act`, for things done together, which `wishAct` reports. A wish is only offered if it can be done, is for sale, and is not already so.
- **A critter only notices while it is awake.** `wishSee` runs inside `advance`, so a wish can come true during time away, dated to the hour it woke. The Critter Cam shows it at real speed, and the away page mentions it.
- The puzzle comes first: two pictures in a bubble, what it thinks, and where it goes and looks. The hint is always there, is free, and says it plainly.
- It pays 15 XP and 5 friendship on top of the daily amount (`bondUp`), and **never coins**. The first of each sort makes a page in the scrapbook, `p.wished` keeps the last 12 of each critter, and `p.dream` is what it likes to go back to.
- The introduction waits for two bays, three species and a critter that is awake and could have a wish, in the usual queue.

## Phase 99 · A calmer first day

With no daily limit, a new player could clear the whole garden, and meet planting, pots, the far end and the crows, within minutes of the first visitor. In the two-week check the garden brought in about half of the XP of day one.

- **The garden opens with the second bay**, or a third species. A game that has already been outside keeps it open (`state.yard`).
- **The work never waits, only the bigger parts do.** `partRules` in `plot-finds.js` holds them in order: planting, the far end, crows, pots and rare plants. Each says what it needs, and how to tell that it has been seen. The next one comes once the garden is ready, the last one has been looked at, and `PARTGAP` (3 hours) has gone by.
- `state.yard.pace` holds when the last one opened, and which are open. Only a garden begun since this version has one, given by `openYard`. **A garden without it keeps the old rules**, so ask `farOpen`, `crowsCome`, `potsOpen`, `bedsOpen` or `partOpen('grow')`, never `pace` itself.
- Anything new and large in the garden should join `partRules`, and say what it is waiting for in its own words, such as "Opens soon".
- **A rest between pages.** Closing one of `restAfter` in `screen.js` sets `lull` for a minute, once the first visitor has been helped. Before that, one step follows straight on from another.
- **Fixed: a page that would not close.** The stage page was only marked as seen by its green button. The × brought it straight back. A page that opens by itself must be marked as seen in `dismiss`, never in a button.

After two weeks everybody still has about the same XP as before.

## Phase 98 · Critter Cam

Asked for: an upgrade that shows what each critter got up to since the last visit, sped up, with the big moments in real time.

- **One purchase of 180 coins films every bay for good** (`state.cam`). It is only for watching. A recap pays nothing, counts towards nothing and is never needed.
- **It shows what really happened.** `resumeWorld` calls `startCam` and `stopCam` round the usual `tick`, and `advance` calls `camFilm` after each step. A film is about fourteen stills of the tank, one more for each moment, and up to eight moments. The suite proves that the same absence ends the same with and without the cam, so **filming code must never change a tank or use a random number**.
- Moments come from the diary: anything that calls `historyEvent` while time away is worked out can appear. What makes one big is what changed in the tank (`camSign`): an egg, a baby, somebody arriving, leaving or growing up. Something new that happens while away needs only its `historyEvent`.
- A baby hatches in the incubator after its parents' tank has moved on, so it is kept apart (`joined`) and added to the stills from its own time.
- **Playing.** `camLine` gives each moment two to four seconds at real speed, and shares 6 to 16 seconds between the rest, sleep nearly three times as fast as waking. Past four days the light would flicker, so each day is shown at one hour.
- `camBack` draws an earlier moment: it sets `nowIs`, which `now()` reads, swaps that one tank in, and always puts everything back. **Only draw inside it.** If a still cannot be drawn, that bay's film is dropped.
- Films are too big for the save. They are kept beside the photos on the device under `recaps`, and only used with the save they belong to. A break of under half an hour keeps the last ones.
- A part of a recap goes on a card like any other picture (`kind:'cam'` in `pictures.js`), for a photo or a GIF of 3 or 5 seconds.
- It is introduced once there are two bays and four species. Without it, the page after a break has one quiet line about it, when there is room.

## Phase 97 · What shall grow here?

Second half of the garden work from Phase 96. Clearing and digging ended with nine tidy plots and nothing to do in them.

- **Each dug plot grows what the player chooses**: a flower bed, a veg patch, a herb corner or a mini meadow. `growPlans` in `grow-plots.js` holds the days, the harvest and the way each is picked. Choosing and changing are free. Changing a plot that is ready picks it first.
- Saved in `yard.grow`, one entry for each planted plot (`k`, `at`, `rich`). Only a plot in `yard.dug` can have one. The stage is always worked out from the clock, so nothing needs to run while the game is closed.
- **Nothing dies and nothing is lost.** Once ready, a plot waits for as long as it likes. If the basket is full it stays in the ground, and the page says so.
- **What it is for.** Flowers and herbs give pots for land tanks (`posy`, `herbpot`), which are gift only and can never be sold. Veg goes to `yard.veg`, twelve at most, and is a full meal for the kinds in `vegFor`. A long meadow makes finding a critter likelier, by 5% each for up to three. Cutting it gives grass.
- No coins. The first harvest of each kind pays 15 XP. After that it counts with the small daily things, which have a limit.
- **Sharing a plot.** A rare plant, a packet of its seed or the crows keep the middle, and whatever grows keeps to the two sides. The left 27 pixels then belong to the growing things and the rest to the other. `growSide` decides. A shared bed is drawn narrower. The packet prefers a plot with nothing in it (`packetPlot`). Empty rare beds are no longer drawn.
- The daily reminders stay as they were. A plot that is ready shows on the Today board, and on the menu only until the first harvest. Nobody is ever asked to cut a meadow.
- Four guests come for the four choices: red admiral, wood pigeon, marmalade hoverfly and slow worm.
- A new job for the hands needs a line in `workActs` **and** colours in `showPops`, or the garden stops drawing the moment the job is done.

Sources. Red admirals: Butterfly Conservation, Woodland Trust. Wood pigeons: BTO, RHS. Marmalade hoverflies: University of Exeter, Max Planck Institute of Animal Behavior. Slow worms: Natural History Museum, Woodland Trust.

## Phase 96 · Under the garden

Reported: garden work felt unrewarding, with a few seconds of cutting and then a wait until the next day.

- **There is no daily limit.** `YARDJOBS` and everything that read it are gone. `useJob` still counts the day's work in `yard.used`, only so that reminders stop once some work has been done that day. Crows, the small job to tidy and the wild corner keep their own times.
- **Every plot but the wild corner has something under it.** Once a plot is clear, its loose soil can be dug by rubbing. `plotFinds` in `plot-finds.js` holds nine finds, given in that order whichever plot is dug, so the last is always the tin box. `yard.dug` keeps the plots in the order they were dug, so **never reorder the table**. Bulbs flower in their plot, in their own season.
- The page for a find waits until no other page is open.
- **Rare plants open once all nine plots are clear and dug.** Gardens that already have beds keep them. Their loose soil is off to one side, so that the bed can still be tapped.
- **The garden bar** (`gardenPoints`) is worked out from what is saved: 27 clearing jobs, 2 for each plot dug, every project step, and 2 for each rare plant that has seeded three patches. The wild corner grows back, so it does not count. **If something new adds points, raise the last number in `gardenTiers` too**, or change what the last stage means. The suite checks it.
- **Crows and the first rare seeds come the morning after** the work that brings them (`yard.eve`, `byMorning`). Without a daily limit, everything the garden has could otherwise be introduced within ten minutes.
- Once every plot is clear, critters also hide in the plots that have been dug, and digging brings the robin. Without that a finished garden had much less to meet.
- `settleGarden` gives the gift for each stage and runs from the work itself, never from drawing. `yard.tier` is the last stage given and `yard.tierSeen` the last one shown. An older garden gets all it has earned on its first visit, on one page.
- Gifts are a bigger basket, plants, a bench, a sundial and a swing. None are coins, and none can be sold. Each find pays 15 XP and each stage 30.
- `patchSide` and `patchArt` draw the soil, `gardenLife` the butterflies and flowers that come with each stage.
- `draw.js` had no letter for a double quotation mark, so one showed as a question mark. It has now.

Sources. Marbles in bottles: Museum of Gloucester, Science Museum Group, Victorian Collections. Clay pipes: Colonial Williamsburg. Daffodils: RHS. Cyclamen: RHS, Cambridge University Botanic Garden. Snowdrops: The Wildlife Trusts. Moles: The Wildlife Trusts, Mammal Society. Toads: Woodland Trust, Bromley biodiversity plan. The initials R.B. and the drawing are made up.

## Phase 95.4 · Chins up

Reported: chins looked as if they were melting, and the shopkeeper's forearms did not belong to the body.

- **The jaws** in `scenery.js` narrowed and then spread out again along the bottom row, with a neck and a black arc drawn over the collar. Each one now ends in a rounded chin at row 31, with nothing below it. The two beards were fine. The two message box portraits in `sprites.js` had the same fault.
- **The forearms** had an outline all the way round, and both were lit like the left arm. `keeperArm` and `keeperManArm` have no outline where they meet the sleeve. They are drawn with the digits 1 to 4, which `sleeveInk` and `farSleeve` turn into the colours of each side. `sleeveDown` brings the upper arm over the back edge of the worktop, which otherwise showed as a line across the sleeve.

## Phase 95.3 · While you wait

Reported: an empty tank said to check the trap, the trap had nothing yet, and the tank said the same again.

- `whileOut` in `hints.js` speaks for an empty tank while a trap is out. It says how a ready trap shows, and in between offers the counter, a resident or the Today board. **A hint must not send anybody to a page with nothing new on it.**
- A hint whose second part is null has no arrow and cannot be tapped.
- The very first trap takes seconds, so that one still leads to the forest. A ready trap leads there from every tank, as before.
- `waitsForTrap` takes the red mark off Buy until it is known who is coming.
- The eight setup marks were drawn where the XP bar now sits. They moved into the keeper's box, or up its side on short screens.

## Phase 95.2 · Fill the bar

Asked for: an XP bar on the page for a new rank that climbs, with a sound, when the player taps Lovely!, and then a button to move on.

- `rankClimb` in `special-pieces.js` draws it. It starts empty at the rank just finished and pours in all the XP that rank took. The last gain alone would often be a pixel or two, as later ranks need thousands.
- It fills, holds, then carries on into the new rank. The `climb` tune in `fanfares.js` is timed to it, so change both together.
- It is only a picture. XP is saved as it is earned, so closing early, skipping or reloading loses nothing, and there is no new saved field.
- Ranks opened later from the list look as they did.

## Phase 95.1 · Clues that open

Asked for: the tip under a visitor's question should open the page it talks about, and bug catching should not count down to the next bug.

- `quizFor` gives `look`, a key of `cluePages`, in place of words. `openClue` shows that page for the critter in question. The first three visits show the wide tip, and later ones a Find a clue button.
- **Every clue page must hold the answer.** `phase631` opens each one and reads it. The question about a favourite bed used to send players to Habits, which says where somebody sleeps now and could be a wrong answer. It opens Personal likes instead.
- The page opens over the critter's own tank, so everything on it works. Going back returns to the visitor through `backToVisitor`, at the counter or in the same room of the shop floor. There is no way back once the visitor has been helped.
- `waitLines` stand between bugs in `huntView`. Bugs still come exactly as often. Do not bring the seconds back.

## Phase 95 · The help book

Asked for: a check that everything is explained to the player, with no gaps.

- **What the check found.** Every feature had a first-time page, a tip or a clear label, but most of those pages could never be read again. The Guide tab still described the first ten minutes. Nothing said outright what a missed meal does, when somebody leaves and how to call it back, what the five traits are for, that critters grow old, or how trap odds climb.
- `help-book.js`. `helpBook` holds 14 chapters of short rows: picture, title, up to two lines, why it is still shut, and a page with more. It is one place for all of it, so **anything new in the game needs a row**, and `phase950` fails if a menu or a one-time page has none.
- Rows are built when they are read, so numbers come from the rules and locks from the menus. A shut row says what opens it. A chapter is shut only when all its rows are.
- It opens from the Guide tab, Settings and the Today board. The Guide's old buttons (Breeding, Moonlit, Earn XP, Fish, Plants, Garden, Bait) are now links in their chapters.
- `healthHint` comes ahead of other tips, once, when somebody is unwell or has gone hungry for eight hours. `bookTips` (an elder, and the book itself) take turns with the rest. A first try gave the book every second turn until it was tapped, which crowded out the others.
- Rock pools count as open to anyone who has met a shore animal, as their one-time page never comes to somebody who caught one first.

## Phase 94 · The Today board

Asked for: one place that says what is worth doing now. Testers had mostly had trouble finding things, and hints come one at a time.

- `today.js`. `boardRows` lists everything there is to say, from readings the game already had (`bayAlert`, `eggCall`, `caller`, `nextGoal` and so on). `boardPick` keeps five at most, with a share for each group, so chores never hide good news. Each line opens the right place by itself.
- **It pays nothing, counts nothing and keeps no streak.** That was agreed with the user, who does not want a list of daily chores. Nothing is saved but when it was introduced (`state.intro.today`).
- Only open menus are mentioned. A trap shows how long it has been out, never how long is left, and never who is in it. The garden line says that someone new may be about, not who.
- When nothing needs the player or is ready for them, it says so, and offers a tank to sit and watch.
- `nextDoor` is the line at the bottom: the next shut menu in `menuInfo` order and what opens it, then the next map area.
- It opens from the keeper's picture under the tank, from More, and from the welcome back page. The words beside the keeper still do what they say. It is introduced after the first visitor and the second species.

## Phase 93 · Company in the garden

Asked for: more life in the garden, with guests that use what the player puts out. The last of three parts.

- Six more far end guests in `garden-callers.js`, nine to fifteen. Each needs one piece to be **out**, not in the shed, and its own time: house sparrow (hedge or picket fence, by day), peacock butterfly (lavender, summer days), fieldfare (apple tree, winter), common toad (compost heap, after dark except in winter), stag beetle (log pile, dusk from May to July) and wren (nest box, winter nights with no family in it).
- They are ordinary guests: 15 XP the first time, a page to read, **no coins and nothing brought**. New faces come first, as before. `callerSpot` puts each one on the thing it came for, wherever that stands.
- **Old friends** (`friendNow`): five guests from the near end, once met, may sit on a bench, fence, arch or flowers here by day. They come beside the main guest and never on its piece. They pay nothing at all.
- Nobody comes while the garden is being arranged. A page called Made for guests is shown once, from a New mark on the Guests button.
- **Sources.** Natural History Museum and Discover Wildlife (sparrows), Woodland Trust (peacock, fieldfare, toad), RSPB and British Trust for Ornithology (fieldfare, wrens), Froglife (toads and compost), People's Trust for Endangered Species and Buglife (stag beetle). All in our own words.

## Phase 92 · Things that help

Asked for: garden objects that do something, and are not only for show. The second of three parts.

- Six more pieces on a page called Useful, 265 coins in all, one of each. They live in `garden-use.js` and only work while they are out. **None pays coins, needs a visit or gets worse when left.**
- **Compost** (`state.yard.heap`). Four spare handfuls of grass or leaves, two days, one lot, and no more than three lots kept. A lot takes one day off a growing pot, once for each plant (`rich`). It is **not** for the rare beds, though the first plan said so: many wildflowers need poor soil.
- **Cold frame**: a third pot, `pots[2]`. A saved garden has two or three pots. It cannot go in the shed while something grows in it.
- **Log pile**: `LOGLUCK` adds 8 in 100 to the daily chance of a hidden critter, before winter halves it.
- **Weather vane**: starts where the map's own forecast stops, and shows three more days. Showing tomorrow again would have been no use.
- **Nest box** (`state.yard.nest`): one family each spring, from the first visit after it goes up. Nest, eggs, chicks and flown take eleven days. The chicks wait to be seen before they go, so nobody misses them. While they nest, the box cannot be moved. That is the law for a nest in use too.
- **Gnome**: `sendGnome` picks free ground each time the far end is opened. His own place is kept for arranging. Where he stands is never saved.
- The water butt from the first plan was not needed. The rain barrel by the door does that.
- **Sources.** Blue tits and wrens: British Trust for Ornithology. When to clean a box, and the law: RSPB and the Wildlife and Countryside Act 1981. Compost, log piles, cold frames and poor soil for wildflowers: RHS, Natural History Museum and Forest Research. All in our own words.

## Phase 91 · A garden of your own

Asked for: say what the garden is missing and improve it, with customising like the shop floor has. Also: the rain barrel should stand outside, and be the same barrel as the one by the counter.

- **What was missing.** Every project had a fixed place, all six could be done in about ten days, the keeper was never outside, and cleared plots made a grid of the same stone squares. This is the first of three parts. Next come pieces that do something, then guests that use what is there.
- **`state.yard.lay`** holds all of it and is absent until something changes, so older gardens look as they did. x is counted from the middle and v is thousandths of the way down, so one garden fits every screen. `layFits` is only asked when something is moved, never when a save opens: a shorter screen may bring two things a little closer.
- `farSpot` asks for the moved place first, so jobs, tidying and guests go along with a project. The path and the lamps stay where they are.
- Everything standing at the far end comes from `farThings`, back to front. The painted garden is kept as one picture. Someone walking is drawn on top, then `inFront` draws again whatever stands before them.
- Arranging shares the shop's `arranging` flag, with `far` set, so that no news page opens in the middle. It ends by itself when the far end is left.
- **18 pieces, 993 coins in all, and ten looks to buy, 525 coins.** Nothing is sold back, nothing pays, no guest needs any of it. It gives coins somewhere to go late in the game. The free Open lawn is for anyone who does not like the squares.
- The path used to open its project page when touched. Now the keeper walks there. Its look is under Projects.
- **The barrel** is `state.barrel` in both places. The right-hand window is narrower to make room for it. A water butt as a separate thing is not planned any more.
- Version 0.5.1 was made by the owner with ChatGPT, and nobody else worked on it. `docs/SOURCES.md` says so now.

## Phase 90 · Fresh pictures, clearer letters

Asked for: check where the early pictures and the lettering came from, and redraw them before the game is sold.

- **What was found.** Version 0.5.1 held 72 pictures. Its notes call them original and hand-authored, but do not say who made them. 58 were still in the game unchanged, and `tuft` and `sprig` were copies of its first moss and twigs. All 60 are now drawn afresh for this game, along with the letters, the numbers and `?` `%` `&`.
- **Same size, same colour keys.** Each new picture is exactly as wide and tall as the old one, and every letter kept its width, so no page moved. Keep it so when changing them again. The heart needs `r o i p` and the egg needs `g h w f`, because the game recolours them.
- `phase900` holds a fingerprint of each of the 72 early pictures and fails if one comes back.
- **Not redrawn: the Frog.** It was changed in 0.6.0 but is about two thirds the same as the first one. Its markings sit on exact pixels, and critters already at home must keep their look.
- **Simple shapes stay alike.** A heart, a drop or a letter H can only look so different on a grid this small.
- Scenery that is drawn by code, such as the title, the vines and the tank glass, came with 0.5.1 as well, as did the code around it.

## Phase 89 · Lights at the far end

Asked for: the second half of the garden plan. A bug hotel, a hedgehog house and lights, with a little upkeep that never becomes a chore.

- Three more `projects`, made the same way as the first three. `needs` names a project that must be finished first, and `farShut` checks it: the lights stand beside the path. They cost 90 coins in all and pay none.
- `project('lights').off` is the switch. The lamps come on by themselves after sunset. **The hawk-moth only comes when they are off**, because that is how it is: lights at night harm moths. Never add a guest that needs them on.
- **The daily tidy** (`tidyNow`). One small thing each garden day once something is built, picked from the day itself so that it never changes while someone looks. It costs no job, gives one basket thing and the usual capped XP, and has no badge or reminder. **It is never more than one, and leaving it does no harm.** `state.yard.tidy` is the day it was last done.
- The hedgehog sleeps in its house all winter. The Guests page has two pages at the far end.
- Balance, 24 runs of two weeks against 0.87.1: bays, ranks and species open on the same days. A player who only opens the game in the evening made a perfect home less often (5 of 24, was 10 of 24). That may be chance. Look again if players say homes are hard to finish.
- `heap` is a new way of working, for raking leaves over something.
- **Sources.** Red mason bee: Buglife and the Natural History Society of Northumbria. Seven-spot ladybird: Yorkshire Wildlife Trust, The Woodland Trust and GWCT. Hedgehog houses: British Hedgehog Preservation Society and RSPB. Elephant hawk-moth: The Woodland Trust and UKMoths. Garden lights: Butterfly Conservation and RHS. All in our own words.

## Phase 88 · Through the old gate

Asked for: more to do in the garden, cleaning it up and improving it, without it becoming a chore or a way to earn. Also reported: nothing explained how to get fish, and the map did not show where they live.

- **Jobs by hand** (`yard-work.js`). A place to work is a hit with `.work`: what to do, whether it is ready, and what finishes it. `paint` draws the garden as it will be, and that picture shows through wherever the finger has been, so every job looks right without art of its own. Rubbing is remembered between strokes, pulling and lifting are not. A tap only says how. `workPlot(i)` still does a whole job at once, for tests and the balance player.
- **Six jobs a day**, up from four. In two weeks of balance play the total stayed the same, about 43, because the plots run out sooner. Supplies, bays and ranks did not move.
- **The far end** (`far-garden.js`) opens at five clear plots (`FARPLOTS`) and stays open. `state.yard.far` has one entry for each project: `n` steps done, `day` of the last one, `paid` for the next, and `look`. All optional, checked by `validFar`.
- Each project takes **one step a day**, and a step is one of the day's garden jobs. Some steps cost coins and basket things, taken once and kept if the day runs out. **Projects cost 100 coins in all and never pay any.** Finishing one gives 40 XP and a line in the album.
- **Nothing there falls apart or gets dirty.** Anything added later must keep to that.
- A guest with a fifth value of `far` in `yardGuests` belongs to the far end. `guestsHere` splits the two places. The pond has a guest for every season.
- **Fish on the map.** Land spots with fish have a fish sign on their tile and two tabs, Land and Fish (`mapFish`). The Fish tab says what opens fish, then how to catch one, then sets the trap. `fishTip` leads from the news to the first catch, one thing at a time.
- **Sources.** Pied wagtail: BTO and The Wildlife Trusts. Bathing birds: RSPB and BTO. Male frogs under water in winter: Froglife. Southern hawker: British Dragonfly Society and The Wildlife Trusts. Grey heron: The Wildlife Trusts and GWCT. Clean, shallow bird baths: RSPB. Ramps in ponds: British Hedgehog Preservation Society, RSPCA and Shropshire Wildlife Trust. All in our own words.

## Phase 87.1 · A good night's rest

Reported: the garden said "Enough for today" in the morning, after gardening the night before.

- **The garden's day turned at midnight**, so four jobs at half past twelve used up the day that followed. `yardDay` now starts the day at 5 in the morning. Everything done once a day out there uses it: jobs, feeding the crows, hidden critters and seeds for visitors. Use it for anything new in the garden, not `dateKey`.
- `jobDay` puts a word in front, so a day saved by an older version never matches and nobody opens this update with no jobs. The others keep their old form: a new form would clear away a critter that is still hiding.
- The daily coins and Goals still turn at midnight, as the date does.

## Phase 87 · What lies below

Asked for: the second part of Phase 86, as long as it stays something to notice and not another job.

- `buried.js` holds the saved part. **`t.den` is one tank's burrow**: `k` the kind that dug it, `n` sleeps in it, `at` the last sleep counted, `given` finds turned up so far, `find` the one waiting. `state.under.got` holds the finds that are kept, with the time. Both are optional and checked by `validDug`. **`state.dug` is not this**: it belongs to the tank coins.
- `digOn` runs in `advance`, so time away counts the same as being there. `lastSleep` moves on when a sleep is over, and `picksOn` with that number is the same choice the tank showed, so only sleeps below count.
- A burrow takes a step at 2, 5, 9, 14 and 21 sleeps (`denSteps`). Earthworms, field mice and drakes add side tunnels, small rooms and another way up. The rest get a deeper, roomier burrow and nothing more, as in life.
- The same kind moving in takes over the old burrow. Another kind starts again. **A find that is waiting stays either way.** Emptying a tank to turn it into water clears it.
- **Finds never pay coins and are never needed.** There are eight, never the same twice, and one waits at a time for as long as it takes. One comes at each step, then one every seven sleeps (`MOREFINDS`), until there are none left for that ground. Three are only in soil, three only in sand and two in either, so all eight need both. Each gives 25 XP.
- `findSpot` looks for clear earth near the bed. It must stay off the tunnels, the caption and the button at every size.
- All eight give `digcase`, a wall piece in `digPieces`, made the same way as the pressed plants.
- **Two tabs.** GitHub's Safari check failed once on 0.86.0: the first tab took over but read a save from before the other tab's last one. It passed when run again and never failed in 24 tries here, so the cause is a likely one, not a proven one: Safari can be slow to pass a save between tabs. `lateSave` now listens for that save for four seconds after `takeOver` and carries on from it, but only if it is newer.
- **Sources.** Roman rule ending in Britain about 409 to 410: The Roman Society. Belemnites: British Geological Survey and Norfolk Museums. Shark teeth: Florida Museum and Natural History Museum. Flint arrowheads and reporting old finds: Portable Antiquities Scheme and Maritime Archaeology Trust. All in our own words.

## Phase 86 · Under the ground

Asked for: a way to see below the soil for critters that burrow, and for those with more than one place to sleep to choose each night.

- `underground.js` holds all of it. **Nothing is saved but the first-time page** (`state.intro.below`). A burrow follows from the ground in the tank and the critter's seed. It costs nothing, pays nothing and needs no care, so it can never become a chore.
- **`burrowers` lists only kinds that really dig**, by `idOf`. The first idea also had the Moorish gecko, St Piran's hermit crab and yellow-tailed scorpion. No source showed them digging: they use cracks, walls and rock pools. So they stay on top, and so do the spiders that spin webs. The field cricket was added.
- A burrow needs three tiles (`DIG`) of soil, coir or sand. With fewer, the critter sleeps on top as before and the keeper may suggest adding some.
- **`picksBelow` is the choice.** `always` kinds go down each time. The rest go down about three times in five and never do the same more than four times running. `sleepNo` counts whole sleeps, so nobody moves at midnight. In a pair the one with the lower seed decides, so swapping them changes nothing.
- `tuckIn` runs at the end of `motion`. It sets `under` and moves the sleeper to its mound, so everything that asks where a critter is agrees. **It leaves games and pictures alone** (`game`, `picturing`), so a photo still shows the critter.
- `belowView` draws the slice of ground from the tiles in each column: soil, sand, damp, stones, ponds and roots. The still part is kept by `still` under `burrowKey`, which must hold anything new that changes it. Tools, games and Watch always show the top (`belowNow`).
- Below is only for looking. Feeding, cleaning and building stay on top.
- The Home tab of a caught critter had room for four needs. A big fish that is too cold or hot has five, and the last was behind the button. The lines now close up.
- **Sources.** Earthworm: papers on *Lumbricus terrestris* from the University of Lancashire and the USDA. Ladybird spider: British Arachnological Society recording scheme. Field cricket: RSPB and Orthoptera Recording Scheme. Wood mouse: Mammal Society. Common toad: Woodland Trust, Canal & River Trust and Forestry Commission. Sand lizard: The Wildlife Trusts and Amphibian and Reptile Conservation. Scorpion: Animal Diversity Web. Hermit crab: MarLIN. The drake's barrow is from the poem *Beowulf*.

## Phase 85 · Easier to find your way

From people trying the game: they tapped Shop to get back to the shop and landed on a page for buying things, and Play in Care gave a heart where Play in Explore gave a game. Tank labels also left out everybody but the first critter.

- **Three places have new names on screen.** Shop is now Buy, Floor is now Shop, and My shop is now Rank. **The keys have not changed**, because saved games keep them: `menuName(k)` turns a key into the word to show. Labels for tapping use the shown word too. Write "Buy" in any text about getting supplies, and "shop floor" for the place.
- **The bar has seven buttons:** Buy, Care, Shop, Map, Book, Bays (or Tank) and More. The shop floor was only in More before. Map stayed on the bar, as it opens long before More does and its mark says that a trap is ready. Each button is 26 wide, about 43 points on the smallest phone. A word in one can be 24 wide at most, so an open drawer says Hide, not Close.
- The shop floor still opens at its own pace (`paced`), though it is on the bar.
- Buy has a trolley for a picture. A bag looked like the padlock on a closed button.
- **One Play.** Both Play buttons call `startGame('sport')`. The old tool, which gave a heart for a tap, is gone, and so is its card. `care(t,'play')` still does the caring, when a game is won. Hints about playing start a game as well.
- **`tankName(t,w)` is the label for a tank** everywhere: one name, both names, or the first and how many more. A long name loses its end and never pushes the other off. `openWho` lists everybody with their full names, and a tap goes to their page. A label with a small arrow opens it.

## Phase 84 · Choose your water

Asked for: with both a barrel and a jug, let the player pick which water is used.

- **`spendWater(t)` is the only place that takes a pour.** Watering, drinks, changing a water tank's water and filling the mister all call it. Each used to take from the jug first, so a full barrel gathered nothing while bought water was used up.
- `state.pour` is the player's choice, `barrel` or `jug`, and is optional. Without it the barrel goes first, because it is free and refills. `pourFrom` gives the source for the next pour. When the chosen one is empty the other steps in, and the choice is kept for when it fills again.
- `waterPick` draws the two halves, Barrel and Jug, each with its number. It only appears while both have water, so nobody is asked a question with one answer. It is on the tool card for Water and Drink, on the page of a dish, pond, plant or damp soil, and on a water tank's page.
- The barrel is shared by the whole shop. A jug belongs to one tank, so its number changes from tank to tank.

## Phase 83 · Pictures to keep

Asked for: a picture of a critter, family or month to keep in a phone's photos, and GIFs too.

- `pictures.js` holds the page and both file makers. `openPicture(kind, more)` opens it for a `critter`, `family`, `month` or `photo`. `paintCard` draws the whole card, `CARD` by `CARD` game pixels, wherever the pen is.
- **`withPen` draws the game somewhere else.** It lends out the pen, the time and the camera, sets `watching` so that no marker or sign is drawn, and always gives them back. The preview on the page uses it as well, so what is shown is what is saved.
- A close up holds still if the critter stays near one spot for the next three seconds (`strollOf`), and otherwise follows it.
- **The GIF writer is our own** (`gifMaker`), as the game loads nothing. Each frame of the game does one small step (`workGif`), then the player taps Save GIF. That second tap matters: a phone only opens the share sheet straight after a tap.
- Each frame of a GIF stores only the part that changed. Three seconds is roughly 50 to 300 KB. A GIF has 256 colours, so close ones are merged.
- An iPhone or iPad gets the share sheet, which has Save Image. Everything else gets a download.
- Nothing is sent anywhere, and a picture is not kept in the save. Only `state.wild.kept` is, so that the tip about it stops.
- It pays no coins and no XP, so nobody feels they have to.
- **Things that shuffled as the shop floor slid.** A potted fern picked its leaves from its place on the screen (`pot`), so each pixel of movement gave it new ones. Statues and the gold frame timed their sparkle the same way. Nothing in a room that slides may use its screen position as a seed or a phase. phase830 draws every piece and the room in several places and compares them.

## Phase 82 · Jobs that feel good

Asked for: a weed that comes out as you pull it, the same care for the other small jobs, no job started by a swipe between tanks, and no banner that clashes with the XP bar.

- `job-feel.js` holds every job: how it looks (`jobArt`), what the finger does (`choreDrag`), and the moment it is done (`jobPop`, `popArt`). It was part of `play.js`.
- **A job ends while the finger is still down**, as soon as it gives way (`jobRipe`). Before, nothing happened until the finger lifted. `down.spent` then ignores the rest of that touch.
- **The mess answers.** The drag keeps its path in `d.trail`, in tank coordinates. Slime, algae, fog, rake marks and long blades go where that path has been. A weed stretches with the finger, creaks at five steps, and springs back if it is let go too soon.
- Rubbing adds up over several strokes (`rubs`, never saved). It takes `RUB` of movement with at least one turn.
- Droppings and mould are still one tap. A finger that has moved more than 24 away was not a tap.
- **Swiping.** `flicked` now also counts a quick, level stroke that starts on a marker. `maybeSwipe` holds back a job that a level stroke would finish until it is clear that it is not a swipe. An unfinished try gives the hint and no longer picks up the tool. Long grass says snip back and forth, and raking says drag down, so no hint asks for the same stroke as a swipe.
- With calm motion on, one gleam marks the end of a job, and nothing flies or shakes.
- **Signs.** `tankSigns` puts the tank lights, the set plaque and the pair's heart meter in one row on the top edge of the glass. They used to hang where the XP bar now is. They cover no tile, and keep clear of a mister and a feeder. The moonlight lamp hangs a little lower below a sign.
- The weekly introduction no longer opens while a finger is down.

## Phase 81 · Year in the wild

There was plenty to do each day and little to look back on. The album is a page for every month that fills itself in, so it is never a chore.

- `wild-year.js` holds it all. `state.year.m['2026-07']` is a month, by the player's own calendar: `n` counts, `list` is its moments, `photo` its main photo.
- **`gain` writes the moments.** It takes the critter as a third argument. `gainMoments` and `thingMoments` say what counts. Visitors, goals and small daily things are left out, or a month would only be a list of those. To add a moment, add its XP name to `thingMoments`.
- A month holds `MOMENTS` moments. When it is full, things go before critters. The counts are always whole.
- **Photos.** The Book keeps four photos of each species, so the album has its own copy (`keepPhoto`), with the same id, so the pixels are stored once. `photoList` includes it, or `tidyPhotos` would delete it. Where IndexedDB is not available there is no copy, because the main save would hold the pixels twice. A better photo replaces the main one until the player picks (`own`).
- **The end of a month.** `monthDue` finds the latest finished month since `told`. Only one is ever marked, however long the player was away, and nothing is missed. It pays XP and no coins, when the page is closed (`closeMonth`), so drawing never pays.
- **Older saves.** `fillYear` runs once and uses only things with a date: first meetings, kinds, old friends, trees, sets, stamps, crow treasures, guests and photos. `from` is when that happened, and those pages say that they were pieced together. Months from before the introduction are never marked.
- Introduced a week after the first moment. It is in the Book, under My year.

## Phase 80.1 · A picture for each cleaning job

- Every job used the same yellow "!", and the card always showed the brush, so droppings, weeds and foggy glass looked alike.
- Each entry of `chores` in `building.js` now also holds the job's name for the card and the picture for its marker. The third entry is still the tool under the finger. No two markers may share a picture (`phase790` checks that).
- `mess` in `play.js` draws the marker above the mess. In the top row it stays inside the glass. A tap on the marker or on the mess picks the job. Markers stay yellow, because the hints call them yellow markers.

## Phase 80 · XP and shop ranks

Ranks used to count stars, and stars came only from visitors and goals. Now nearly everything that matters earns XP, and a bar under the tank shows how far the next rank is.

- `experience.js` holds it all. `xpFor` lists what each thing is worth and the words for it. `gain(id)` is the only way to add XP. Call it where the thing happens, next to the coins, and never from a drawing function. The two exceptions are achievement cards and spotted habits, which the game already notices while drawing and which each count once.
- Big things pay once each: a new species 60, a perfect home 60, a release 60, a finished notice 120, a first Moonlit of a species 80. A visitor pays 20 and a goal 15.
- Small things (`small` in the table: care, catches, foraging, jobs, games, photos) share a limit of `SMALLCAP` a day, kept in `dayBook.xp`. This stops a player from repeating a game for XP, as `playRest` does for coins.
- **XP is never lost and never bought.** There are no streaks and nothing for only waiting. A practice habitat earns none. A rank pays no coins.
- `ranks` in `visitors.js` has the XP for each rank. Every step is bigger than the one before (`phase800` checks that). The names, and what each rank opens, are the same as in Phase 79.

**Pace**

- `tools/balance.cjs` plays four kinds of player and lists the day each rank comes and what the XP came from. A normal player earns about 400 a day. They reach rank 2 in the first session, 4 on day 1, 6 on day 4, 7 on day 6, 8 on day 9, 10 in the third week and 12 after about five weeks. A light player takes about half as long again.
- New species pay most at the start. Later on it is visitors, releases, babies, weekly things and notices, so the last ranks never depend on one kind of play.
- If you change an amount or add a source, run 42 days again before you move a rank. Raising a rank's XP later would take a rank away from players, so only ever lower one.

**Older saves**

- `state.rep` is the old count of stars. It stays readable and nothing writes it now. `starXP` turns stars into XP at the same place between two ranks, so nobody drops a rank.
- `settleXP` runs once. It also adds up what the save has already done (`xpDone`) and keeps the larger of the two. `state.xpFrom` holds the old stars until the page that explains the change has been seen.
- To give a test shop a rank, write `state.xp=starXP(18)`, not `state.rep=18`.

**What players see**

- `xpBar` sits between the tank and the hint, and gives way while a tool is held. It opens the list of ranks. New XP shows as a small label over the tank. If a page is open, the label waits until it closes. In calm mode it does not move.
- A new player sees no bar, and no message about a rank, until they have helped their first visitor. The live bait page comes first, the XP page a minute later, and Visitors a minute after that (`phase181`).
- `xpHelpView` lists the ways to earn it. A row stays hidden until its part of the game is open. It is reached from Shop ranks and from the Guide in the Field book.

## Phase 79 · Special pieces and higher ranks

More to put in every kind of tank, and a reason to keep earning stars.

- `special-pieces.js` holds 25 pieces. Eleven are everyday ones that arrive with the second area, or with the shore. A brand-new shop is as simple as before (`phase381` checks that).
- Fourteen are special. `showRank` says which shop rank opens each. The shop shows a locked piece with its picture and its rank. `buy` refuses it, and nothing else is locked: a piece that is already owned can always be placed.
- **A special piece is never needed.** No home, favourite, set, goal or card may ask for one. `phase790` checks the sets and favourites.
- They reach the shop after a page that introduces them (`special` in `intros`), from rank 2, in old games as well.
- `pieceArt` draws them all with their feet on one line, on land and under water. Pieces that move are cases in it. The moon globe uses `moonAge`. The statue is the resident's own sprite in stone greys (`stoneSwap`).
- `stats` counts them like all furnishings, from the numbers in `newPieces`. The words of each piece must name the same numbers (`phase790`).
- Daisies are a real plant: they are in `gardenPlants` and `crops`, and butterflies drink from them.

**Ranks**

- `ranks` in `visitors.js` has twelve. The first six keep their stars and perks, so nobody loses a rank. Ranks 7 to 12 need 30, 50, 80, 120, 170 and 230 stars. Old games with many stars go straight to the rank they have earned.
- `tools/balance.cjs` shows 6 to 9 stars a day. Rank 6 comes within three days, and rank 12 after three and a half to six weeks. That is why the grandest pieces are on the later ranks.
- `rankOpens` works out what a rank opens from the lists themselves (rooms, furniture, looks, counter pieces), so the page cannot be out of date.
- A new rank sets `state.rankUp`, and its page opens at the next quiet moment. Before special pieces are introduced a new rank is only a short message, as several come on the first day. A rank pays no coins.

## Phase 78 · More from the rock pools

Three more sea animals, things to put in their tanks, and tank sets for the sea.

**The animals**

- **Starfish** is `rooted`, like the anemone, but `creepOf` lets it move on every other stop. `holdsOn` says what it sits by. A rooted animal whose habit needs something (`signatures.at`) goes there first, and shows nothing without it. It is also in `loners`; the words for that page are in `lonerFacts`.
- **Lumpsucker** is a bed fish. It hops from place to place in a wobbly arc and then holds on. The father guards the eggs beside a rock.
- **Seahorse** is the only sea animal that is not in `bedFish`. It drifts by weed and rope, and is too tall for a large hideout, so it never goes into one. The father carries the eggs in a pouch (`pouchArt`), so there is no nest on the bed and `pouchDad` is on the page about a new egg.
- `toastArt` gives a message two lines when it is wider than the phone. `phase780` checks the message of every animal's habit.
- `poolKinds` have a ' beat' picture of their own. All others get theirs worked out.
- Coats only change the letters in `palette`. The lumpsucker's red belly uses letters outside it, so it stays red.
- A trap at the Rock pool can now find five animals, so the rows on the page about chances are shorter there. Seahorses come only to the Sandy cove, and are rarest.

**Things for the tank**

- Dulse and coral weed are seaweeds (`seaPlants`). The mooring rope is drawn with them, but it does not grow. The lobster pot is a large hideout, two tiles wide. The treasure chest is a water toy, and works in fresh water too.
- Four sea sets in `tankSets`. `setGroup` is 0 for land, 1 for fresh water and 2 for the sea, and `tankSide` says which of these a tank is.

**Status and facts**

- `DD`, Data deficient, is new in `redLevels`. Its story starts halfway, like a species with no assessment.
- The map drew a green line down its left edge for some coasts, because the last square of one row counted as next to the first square of the row below. `nativeAt` now keeps to one row.

**Sources** (own words, facts only)

- Starfish: MarLIN 1194 (size, food, young) and its BIOTIC record 4137 (where it lives, arms that grow back). No Red List assessment was found.
- Lumpsucker: MarLIN 1531, the Marine Conservation Society and the Wildlife Trusts (eggs, size, sucker); European Red List 2015, Near Threatened (EUNIS 124848); COSEWIC 2017 for Canada, where it is Threatened.
- Seahorse: MarLIN 1891 and the Seahorse Trust (size, food, pouch, colour, anchors); Red List 2017, Data Deficient; protected in Britain by the Wildlife and Countryside Act 1981. It holds on to eelgrass in the wild. Eelgrass is disappearing, so the shop does not sell it.
- Nobody has a full count of any of the three, so their graphs hold still until the player helps.

## Phase 77 · Rock pools

Seawater for a water tank, and three animals from the shore. Most of it is in `src/sea-tank.js`.

**Seawater**

- `t.salt` is true in a sea tank, false in one that went back to fresh water, and missing in every other tank. `SALT` is 60 coins, once for each tank. It needs an empty water tank, and changing after that is free. Draining a sea tank makes `t.salt` false.
- `waterFits(t,k)` says if a tank holds the kind of water somebody needs. `stats` gives `sea`, and `homeFits` compares it with `isSea`. A save with river fish in the sea, or the other way round, is not valid.
- `seaOnly` and `freshOnly` in `supplies-data.js` say what belongs where (`wrongWater`). Kelp and coral stood on dry land before, and still can. What does not belong goes back to the supplies when the water changes.
- A backdrop with `sea:true` in `scenes` is only for sea tanks (`sceneFor`). Each kind of water has one that is free (`firstScene`).

**The animals**

- Sea kinds are in `seaKinds`, and also in `fishKinds` and `bedFish`, so everything about water tanks holds for them. Pages show `seaScene` behind them.
- The shore crab and the beadlet anemone have a ' beat' picture of their own (`poolArt`). An anemone sleeps closed up, as ' closed'.
- An anemone is `rooted`. It holds one rock for a while and then creeps to the next. It does its work, eats and plays with the bubbles from where it sits. It never follows a finger or goes into a large hiding place.
- An anemone is also in `loners`: its young grow inside it, and it puffs them out. The page Happy alone says so. A shore crab mother looks after the eggs, and a shanny father.
- They come only to a fish trap, at the Rock pool and the Sandy cove. `tideKinds` are easier to find at the Rock pool while the tide is out.
- Introduced once by `seaReady`: the Rocky shore is open and somebody already keeps fish.

**Sources** (own words, facts only)

- Shore crab: MarLIN species page 1497 (size, food, where it lives); the Wildlife Trusts; Naylor 1958 on its rhythm of tides in the laboratory. No Red List assessment was found.
- Beadlet anemone: MarLIN 1561 (size, blue beads, fights, young); the Wildlife Trusts. Granny was collected by John Dalyell at North Berwick in 1828 and died in Edinburgh in 1887. No Red List assessment was found.
- Shanny: MarLIN 1818 (size, food, range, eggs, air); Red List 2014, Least Concern; Oxford and Lisbon studies on how it finds its way home.
- Rock pool advice: the seashore codes of the Marine Biological Association and the Wildlife Trusts.
- Nobody has a full count of any of the three, so their graphs hold still until the player helps.

## Phase 76 · Wildlife surveys and comfort settings

About 6 in 10 catches of a keen player are a species they already have, and the carrier was usually nearly full. A survey gives those a purpose. The comfort settings are for players who find movement, small text or colours alone hard.

**Surveys** (`src/surveys.js`)

- **Who:** a wild catch of a species met before (`countable`). Never one that hatched, came from the garden, is Moonlit, or was caught as a partner. For these, Survey takes the place of Set free. When every bay is full it is the main button of a catch.
- **Pay:** 12 coins for the first three a day, then the usual 8. Meeting one again pays 20, and is limited by the traps themselves. Four rewards at 5, 15, 30 and 60 surveys come once each. `finishSurvey` is the only place that pays.
- **Meeting again:** `maybeKnown` runs once, as an ordinary trap is set. Somebody let go three or more days ago may take the place of a catch of the same species, never of a new kind or a Moonlit one. The first time is certain once three have been counted. `sid` on a critter is the id of its record. The trap page must never hint at it.
- **The guess** is real mark and recapture: the number marked, added up over the catches, divided by how often one was met again (`livesNear`). The game draws from `patchSize`, 4 to 14 animals, more as the species' story gets better, so the guess comes out right. Pages call it a guess, not a real count.
- **Sizes:** `bodySizes` holds a range for every species, inside the real size already shown in `nature`. `phase760.cjs` checks that. Most cold-blooded animals keep growing slowly. Insects with wings, spiders and mammals do not. A new species needs a line here.
- **The graph:** each species gets a small lift for a survey, once a day and eight times at most. It never ends the drift and never changes the reserve's own numbers.
- **Sources:** scientists tell newts apart by their spots, which change little over time (Mettouris and others, 2016, Ecological Research; Drechsler and others, 2015, on great crested newts). Mark and recapture: Krebs, Ecological Methodology, chapter 2.

**Comfort** (`src/comfort.js`)

- Less movement follows the phone's own setting until the player chooses. `held` paints scenery as it looks at one fixed moment. Anything that measures time from a tap must not be held. Critters always move.
- Bolder text widens each stroke by half a pixel and darkens pale inks. Letters keep their place, so nothing needs a new layout.
- Pages already fill a small phone, so larger text is a reading glass: hold a finger still for half a second. `down.glass` is then set, and lifting the finger presses nothing.
- Shapes with colours adds a tick to finished green rows (`DONEROWS`) and a tick or cross to tiles.
- A new game keeps these settings.

A tab is now never narrower than 28 (`TABMIN`), so five tabs fit under Reserve.

## Phase 75.2 · More names

The user kept seeing the same names. Every new snail was offered Pip, every frog Basil, and only 20 others came after that.

- `petNames` has over 200 names. `kindNames` gives every species eight of its own, and `moonlitNames` is for Moonlit critters. All are in `src/critters-data.js`.
- `freshName` depends only on the critter's seed, so the button does not change from frame to frame. It leaves out every name in the shop, the family trees and among old friends.
- A name has 12 letters or fewer and stands in one list only. `phase752.cjs` checks that, and that a new species has its line.
- Nobody who has a name already is renamed.

## Phase 75.1 · A check of the whole game

The user asked for another check of everything. Random play used to call the buttons directly, so it never dragged anything. This time it used real pointer events.

- **Moving an item** used a name that did not exist (`placementHint`), from the first version on. While a finger or a mouse was over a tile, the picture stopped half way and the menu below was missing. It was the only undefined name in the whole script. To look for more, run ESLint's `no-undef` rule over the script in `dist/index.html`.
- **The shelf in Bays** painted every small tank in the same frame, 8 times a second. Each one now has a turn (`shelfTurn`), so a frame paints about a third of them.
- **A pressed button** sits one line lower, so a box needs 8 lines under its lowest button, not 7. Water, a species' status, a good news page and a season find were one short.
- **`phase751.cjs`** drags, swipes, cancels and presses keys at random, always in the same order, and checks the save after every step.

## Phase 75 · Wider rooms

The user asked for more space on the shop floor and in the Sun room without changing how much is in view: the room should slide past as the keeper walks. They also asked for the live bait on show, free, on the table that was already there.

- **Width** is `roomWide(room)`: 10 tiles, and 5 more for each step in `room.wide` (none, 1 or 2). A save without it stays as it was. `WIDEN` holds the prices and ranks: 250 coins at rank 2, then 450 at rank 4, for each room. The Snug has it too, as every room uses the same code.
- **The view** is always 10 tiles. `camX` is how far it has moved to the right, and `floorPlan().l` is the left wall, so `cellPoint`, `cellAt` and `piecePoint` all follow it. Never work out a place in the room from `X` alone. `camX` is not saved.
- **`moveCam`** keeps the keeper in the middle third. A drag along the floor looks around (`panRoom`) until the keeper next walks into view. While a piece is dragged near the side, the room moves on by itself. A drag that has nowhere left to go still changes room.
- **Taps** in a wide room go through `roomHit`, which counts only the part in view, so nothing outside the frame can be tapped.
- **A visitor out of view** has an arrow at the edge (`farCall`).
- **The table** shows three pots with the real live bait once bait has opened (`baitTable`), and opens the jars. `off` on the piece brings back the jars and cuttings. Every shop starts with this table, so it costs nothing.

## Phase 74 · Tank sets and swiping

The user agreed to themed sets, and asked for a swipe between tanks, a price for the incubator, and a shop floor shelf that matches the one in Bays.

- **A set** is a ground or a water backdrop, two plants and a hiding place (`tankSets`). A tank may hold anything else as well: a set only asks for its own pieces, and at least 8 tiles of its ground. Coir counts as soil.
- **The plaque belongs to the tank as it is now** (`setOf`). The coins belong to the player: 20 for land and 30 for water, once for each set, 400 in all. `checkSets` pays with the clock from `checkHomes`' place in `building.js`, never while drawing. `state.sets` is `{done:{id:time},news:[ids]}`.
- **When it opens:** `intros.sets`, with the fourth species. A set stays locked until every piece is in the shop (`setWhy`), and the reason names the place.
- **Swiping** needs a quick, level flick (`flicked`). A slower finger on the glass still leads a curious critter. The order is the shelf, the rack, then the Sun shelf, and it goes round. Arrow keys do the same.
- **The incubator** costs 30 coins (`cupCosts[0]`). The egg waits in its nest for as long as it takes. `state.nested` marks that the first egg has come, which the incubator itself used to mean. A save from before this keeps its incubator, and one with an egg in a nest is still given one.
- **The shop floor shelf** draws the bait tanks and the incubator with `bedGlass` and `cupGlass`, the same code as Bays at half the size. Only this shelf is taller. The rack and the Sun shelf keep their height.
- **Journal, from Bond and release,** opens the species page. It used to show whichever critter of that kind was updated last, so in a pair it could show the partner. `leafWho` now holds the critter it was opened from.

## Phase 73 · Real food by hand

Bug hunt gave two snacks a win with no limit, so nobody needed live bait. The user asked for it to go, and for hand feeding to use live bait.

- **Bug hunt is gone.** Explore has Forage, Hand feed, Play and Photo.
- **Hand feed** asks `handMeal`: the free first meal, then live bait for anybody who eats it, or ripe food from the tank for plant eaters, who would otherwise never be fed by hand. It goes through `giveMeal`, so it is a full meal and uses up what it takes. It still adds a little bond and fun.
- **With nothing to give** it opens the bait jars, or the Feed page for plant eaters, and says why. The free scraps and the sip of water on the Care pages are still there, so nobody can be stuck.
- **Snacks left in an older save** (`t.snacks`) are used once there is nothing better. No more are made.
- **The daily goal and the nature week step keep the id `finds`** and now count foraging and catching young bait (`catchYoung`).

## Phase 72 · Everything in one shop

Styles used to be free with each shop rank and sat on pages of their own. Now all shopping starts from the Shop button.

- **Three parts:** `partBar` has Tank (`shop`), Counter (`decor`) and Floor (`furnish`). They keep their old panel names and are `twins`, so moving between them is never a step back. The row waits for the first home, and each part for its own menu.
- **A look is a group and a number** (`finishes`), kept as `group*10+number` in `state.looks`. Bought once with `takeLook`, then free to use for ever. `lookPrice` goes by the rank it needs: 20, 40, 60 or 80. The first of each group is free.
- **Wallpaper (1) and floors (2) are shared** by the counter and every room, all seven of them. Each place still wears its own. The counter shows wallpaper as a light tint (`roomWalls`), so that it stays quiet.
- **The night sky is never sold.** It comes from the Moonlit album. A room's own look is part of the price of the room.
- **Older saves:** `firstLooks` gives every look their rank had opened, and any already in use. It runs once, when `looks` is missing. A new game starts with an empty list from `blank`.
- **Trying on:** `wearing` sets `tryLook` and `tryDecor`, which `pick` and `fitted` ask first. It only lasts while the picture is drawn, so looking never changes the save.
- Supplies need a tank, so Tank and My supplies go back to the habitat first (`toTank`). Furniture bought anywhere goes to the shop floor.
- `phase690`, `phase700` and `phase710` made critters by chance, and 1 in 50 was Moonlit and paid its usual 100 coins. They now say `moonlit:false`.

## Phase 71 · Open days

The third feature asked for with toys and photo challenges: a reason to look after several homes at once.

- **An open day** (`src/open-days.js`) shows three tanks. `fairMarks` gives each up to 5 hearts: 1 for care, 2 for how well the home suits, 2 for the theme. A sleeping critter loses nothing.
- **Six themes** (`fairThemes`) take turns, and the next one shows while resting, so there is time to get ready. Each must be possible on land and in water, apart from Fun and games, as toys are for land.
- **Pay:** `FAIRBASE` (10) and 2 for each heart, so 40 at most, and `FAIRGOLD` (15) for the first gold of a theme. Then `FAIRREST` (3 days). It waits for the player and nothing is lost by missing one. In the balance check it is 7 to 11 coins a day.
- **`holdFair` pays as the doors open.** The walk round is only a picture of the result, so closing it or the game loses nothing.
- **Opening:** three visitors helped and a named critter in three tanks, then a page of its own (`fairnews` in `intros`). Until then the Events tile in More gives the reason.
- `state.fair` holds how many, the last time and the best hearts for each theme. It is optional.
- **Moonflowers looked as if they had to be placed.** They go up by themselves but stay in bud by day. The gift and the album now say so, and `seeDecor` goes to the tank and opens them for 12 seconds. Statues and the night sky give the reason while the shop floor is locked.
- **The balance player had stopped housing critters** since 0.67.0, as a new variable hid its list of homes. Coins from 0.67.0 to 0.70.0 measured with it past the first day or two were too low. Fixed. It now also holds open days.

## Phase 70 · Photo challenges

The second of the three features asked for with toys. A reason to use the camera, at the player's own pace.

- **Twelve challenges** (`snaps` in `src/photo-challenges.js`), in three rolls of four. Each has a name, an icon, how to do it, and a test on the critter, its pose and its tank. The next roll opens after three of the last.
- **`capture` asks `snapNow` first.** One photo can finish several. Each pays `SNAPCOINS` (8) once, so 96 in all. The result adds any rare moment bonus to the sum.
- **The camera helps:** in photo mode the name of a challenge shows while the moment counts.
- **Prints** are drawn from what `state.snaps` holds (kind, colour, seed, name and date), so they need no photo storage and survive the four photo limit in the Field book.
- **Opening:** two named critters, then a page of its own (`snapsnews` in `intros`). The Photos tab in Collection gives the reason until then. Five tabs are as wide as their names need (`tabSpot`).
- **Photo string** (`prints` in `decor`) for the first roll: the five newest prints in the shop window.
- Older photos do not count, as they never recorded what was going on.

## Phase 69 · Toys for critters on land

Asked for: toys for critters on land, then photo challenges, then open days, in phases, without breaking saves. This is the first of the three.

- **Six toys** (`landToys` in `src/land-toys.js`): ball, leaf pile, pinwheel, swing, running wheel and fountain, for 14 to 30 coins. They are ordinary items in `furnishings`, and share `toys`, `favToys`, `toyTime` and `toyJoy` with the water toys. `landFavs` gives every land species its favourite.
- **Playing:** `landPlay` takes an eight second turn in the free part of the 28 second round in `roleMotion`, for every way of moving. `landMove` says where the critter is, `landToyArt` draws the toy, and again in front of the critter. `toyTurns` keeps two critters off one toy.
- **Toys never pay coins**, and no home needs one. The one-off photo bonus is for fish only. A toy only makes fun last longer, as in water.
- **Opening:** `toysReady` is a first home reward, or four species. Until then the shop shows a locked tile under Extras that says how. A water tank never sells them.
- **Introductions** (`src/introductions.js`): `intros` lists parts of the game that each have a page of their own, shown once, for new and old saves alike. `state.intro` holds when. They come at least `PACE` (two hours) apart. A part stays open once introduced. Use this for the next new feature.
- `plural` now knows woodlice, perch, carp, char and dace.
- An older suite that plays past a first reward sets `introDue=()=>''`, as `checkHomes` is set in some.

## Phase 68.1 · Your first visitor

Asked for: help for new players who never open the shop counter, coins in Watch mode, and a check of Field book text that random play had flagged.

- **The first visitor** (`guestDue`, `firstGuestView` in `src/visitors.js`): once the Counter has opened and somebody is there, a page shows who it is, what the visit pays and where the counter is. It takes the place of the Counter row in `menuNewsView`, as the bait page does. It needs `calm` and never opens at the counter.
- If nobody has been helped it returns, up to `GUESTASKS` (3) times and at least `GUESTWAIT` (8 hours) apart. `state.menus.guest` holds the count and the time. Helping anyone ends it for good. Shops from before the menus opened in steps never see it.
- Until then Counter also gets a red mark, on More and on its tile. It stops after the first visit, or it would be there all day.
- **Watch mode:** `digReady` no longer rules it out, with the same five coins a day. `watchScene` keeps the coin above its full-screen way out, so a tap on it does not leave. Messages are drawn there too (`toastArt`).
- **The Field book was fine.** The flagged text was only under the small More menu, which opens over the page on purpose. Every species, leaf and three screen sizes were checked with it shut, and nothing overlaps.

## Phase 68 · Ways to earn

Asked for: a check of how coins feel early on, after a new player struggled to afford the second tank and felt stuck.

- **What was measured:** four kinds of beginner, minute by minute, from a new game. Before, a typical one could afford bay 2 and its tank (170 coins) after 9 to 15 hours, time away included. Nobody ran out of coins, but nothing said where to find more, and the second critter waited in the carrier.
- **Ways to earn** (`src/earning.js`): `earnRows` lists every source with its pay, ready ones first. A row that is not ready says why: closed menu, used up today, or nothing to clean. It never pays anything itself. A new source of coins needs a row, and seven rows are the most that fit.
- It opens from the short-of-coins buttons in `bayView` and `newTankView`, from the bay 2 goal and from `roomHint`.
- **The welcome tip:** the first time each of the six visitors is helped they add `WELCOME` (8) coins, inside `extraPay`, so every price shown includes it. It is a one-off, worth 48 in all. A regular still adds 2.
- **Favourite things pays 40, not 25.** The favourites can cost up to 38 coins, so it could lose money. A tank now earns 115 in all. Tanks that already earned the 25 are not topped up.
- `cosyHint` names the coins a perfect home earns, and leads to the favourites first.
- **After:** a typical beginner can afford it in about an hour. One who never opens the counter or follows a hint still needs about a day. Bay 2 stays at 150 and the tank at 20.

## Phase 67.1 · Room to stretch

Asked for: critters on the shop floor looked too big for their tanks, and the Living tank box ended abruptly under its last buttons.

- `sideTank` drew sprites at full size in tanks about 30 units wide. The shop floor now uses the finer canvas (`setGrain` 2 in `draw`) and `sideSize` draws every critter, plant and badge at half size, or two thirds where the canvas is 3 times as fine.
- `sidePlants` picks up to 8 things (12 in a wide tank), one of each kind first, and each stands at its own column and row.
- A fish tank there has air, a surface, water and a gravel bed. Fish swim at their real depth and nothing has a shadow in water.
- 23 pages left less than 7 units under their lowest button, and three ran over the edge. Their boxes are taller, and `tools/spill.cjs` now stops on any page that leaves less than 7.
- The Field book chose its height before it left a tab that is no longer there. It settles the tab first.

## Phase 67 · A perfect home

Asked for: coins for a tank that reaches 100% fit, once per tank, as a goal; a reward for maxed personal likes; both for older saves too, with a page that says so; and coins that turn up in a tank for a short time, to reward active play. Also asked for: make sure that old saves keep working.

- **The rewards** (`homePrizes`): 25 coins when all four personal likes are met and 75 at 100% habitat fit, 100 a tank in all. `checkHomes` runs with the clock (`tick`), never while drawing. It pays at once and puts a line in `state.homes.news`, which `homePrizeView` shows and `homePrizeMet` clears.
- **Once per tank:** `t.won` keeps when each was earned. It stays with the tank, so a lower fit or a new resident never pays again. An empty tank, a critter with no name or first meal, and practice never earn one.
- **Older saves:** they have no `state.homes`. The first check pays every home that qualifies at that moment and marks it `old`, and one page lists them with the total. Fit was never recorded, so a home that has slipped is paid when it gets back there.
- **Everyone can get there.** Every species was furnished with every mix of likes under the game's own rules, and all 27 reach 100%. The axolotl needs a large tank. Check this again when a species or a like changes.
- **As a goal:** both fit pages show the reward, `homeTip` is an everyday tip, and from 80% (`NEARLY`) `homeGoal` takes turns with `nextGoal` as the goal hint. It is never put inside `nextGoal`, where it hid the goals for new areas and shelves.
- **Coins in the tank** (`digTime`, called by the main loop): one every one to two minutes of looking, for 20 seconds, worth 3 to 5, five a day (`DIGS`). Its clock stops while a page is open or a tool is held. A missed coin costs nothing and does not count. They start after `settledIn`, on a tile with nothing to clean. `state.dug` holds the day and the count, and the first one has a hint.
- **Balance:** over 21 days the coins in tanks add 7 to 20 coins a day and the homes 1 to 2, and the bays open on the same days as before.
- **Old saves:** `tools/keep-save.cjs` plays three games with a finished release and keeps them in `saves/`, the three newest releases only. `oldsaves.cjs` opens each, compares what is kept, opens the pages and every tank, and opens it again a day later. Run `keep-save` for every release.

## Phase 66 · A trowel from a friend

Asked for: keep Catch bait shut a little longer, and introduce it on its own after the first guest at the shop. Also asked for: say that a wait goes on while the game is closed.

- **When it opens:** `menuInfo.Bait` opens after the first guest (`helped()`), or at three species for somebody who never helps one, or at once for a player who already owns a tool. Catch bait on the map and Tools in Wildlife supplies now follow it too. Before, only the bait shelf did, and the map offered bait from the second trap on.
- **It comes first.** `Bait` stands before the other places that open after a guest, and never waits for them (`checkMenus`, `menuShut`). They wait for it as usual, two hours at most.
- **Its own page:** `openBaitNews` gives a trowel, worth 5 coins, to a player with no tool and opens `baitNewsView`. `input.js` shows it in place of the usual card. It stays in `state.menus.news` until it is closed, so reloading brings it back. The trowel is given when the page opens, never while drawing. Nothing new is saved.
- **It is honest about the first critter.** No starter eats bugs, so the page says so by name, or names somebody at home who would love one. `baitTip` is the hint for that later on.
- **The first catch:** while nothing has been raised yet (`newToBait`), the hunt counts to two and then its main button opens a tank, with the worms chosen.
- **Again later:** the Guide tab has a Bait button.
- **Traps while the game is closed:** the trap page, the page after the first home and the tip all say so. Traps run on saved times, so it was always true.

## Phase 65.2 · Somebody is close by

Version 0.65.2. Asked for: the tutorial should not warn a new player about a wait of three hours. The first catches now say that somebody is close by, and that later ones can take a while longer. The words are in `map.js` (the first trap and the ten minute traps), `hints.js` (`firstHour`) and `menus.js` (`nextView`). The trap page still gives the chance over 3 hours, so the real time is never hidden.

Also fixed: on Wildlife supplies, a long place name ran under the Buy button of a trap that was not bought yet. `phase651.cjs` now opens the trap pages for a player who owns nothing, too.

The music was measured in a browser at the same time: it drops to 30% under a fanfare, starts back as the tune ends and is at 90% within about two seconds. There are also planned quiet spells between two pieces (`quietTime`), about 35 seconds at first and up to three minutes later.

## Phase 65.1 · A first fish, step by step

Version 0.65.1. A check of the whole game before people test it: a new player's way to a first fish and first plants, six simulated weeks, and every page looked at on a small phone.

**The way to a first fish**

- **Who a tank is for** is now `guestFor(t)` in `hints.js`, not simply the first critter in the carrier. Before, a player who had just filled a tank was told to drain it again, because a field mouse was waiting. A water tank asks for a fish, and a dry one never asks to be flooded while a water tank stands empty. Use `guestFor` for any hint about an empty tank.
- **Fill with water** is a second button in an empty tank once fish are open (`mayFlood`). Its tap area is added in `board`, after the glass, because the glass covers everything drawn before it.
- **No empty tank?** The fish page's Water tank button goes to the bays and says what to do, where it used to only say no.
- **The fish news** has beats of its own in `guideStep`, one in six until it is read. It used to be one of about 25 tips that take turns. Goals, weather, the thermometer and fish news together must leave some beats free, or the everyday tips are never seen. `phase310.cjs` checks this.
- **First amounts** read as Plant 2, and only later ones as Plant 1 more.

**Words hidden under buttons.** `phase651.cjs` opens about 12,000 pages, every kind of critter on every page about it, and fails if a line ends up under a box, a button or another line, or if a button is too narrow for its words. It found Find a partner (nearly every species), The shoal, Wildlife supplies and Tank status. When it fails, shorten the words first.

**Balance**, `tools/balance.cjs 42 3`, now with water plants and cuttings (`CUT=off` to compare): nobody fell ill or packed to leave. Coins on day 42 were 277, 500, 423 and 517, so there is always something to save for. The garden and cuttings together save 5 to 11 coins a day on supplies, and new species, bays and cards come at about the same time without them. Every kind of player opened all six bays between day 14 and day 21. A daily player had 25 of 27 species after six weeks, others all 27. Cards run from 62 to 87 of 170, so the folder lasts. No prices or odds were changed.

## Phase 65 · The pond book

Asked for: a page and a card for each pond plant, a way to grow more of them, and clearer first steps for fish and plants. It is in `src/pond-book.js`.

- **Saved in `state.pond`:** `got` (when each plant first grew fully), `cuts` (cuttings waiting), `at` (when each kind was last cut) and `told` (help pages read). All optional. `pondIds` in `collections-data.js` is the one list.
- **Filling a page:** `pondGrown` runs when a plant in water reaches 100%, also while the player is away. `pondCatchUp` counts plants that were grown before the update.
- **Cuttings are for planting, never for selling.** They are in `gathered`, count through `yardHas`, and a placed one is marked `a.picked`, just like garden things. They live in `state.pond.cuts`, not the garden basket, because a player can have a water tank long before a garden.
- **Limits:** one from each kind every 3 days (`CUTWAIT`), three waiting at most (`CUTS`), only from a plant at 100% growth and 60% health. The plant drops to 35% and grows back in a few hours. The wait belongs to the kind, so a tank full of one plant is no faster.
- **Cards** 162 to 170 are at the end of `cardIds`. There are no Moonlit pond plants, so that Moonlit stays with critters and rare garden plants.
- **Pondweed is curled pondweed.** Its page needed a real species for its status.
- **Help:** `helpRows` draws every help page, the garden's too. `helpHint` offers each page once: fish help after the first fish has a name and a meal, plant help when a plant first reaches 100%. Both stay in the Guide tab. `fishStep` speaks for an empty water tank.

Sources: curled pondweed is Least Concern in the GB Red List data of June 2026 (list of 2025). Its leaves: NatureSpot, RHS; winter buds: State of Massachusetts; stem cuttings: RHS. Crowfoot rooting at its joints: University of Washington, RHS. Duckweed budding: three papers in PubMed Central. Hornwort pieces: Maryland and West Virginia state guides, Washington State. Milfoil: Wisconsin DNR, Michigan Technological University. Yellow water-lily division: RHS, South Dakota State University, Natural England. Starwort: RHS, Washington State. Bistort: RHS, South Dakota State University and a German floodplain guide.

## Phase 64 · Water plants

Asked for: more plants for water tanks, each with a job, and a real name for the shop's Flower. Art and facts are in `src/water-plants.js`, prices and lists in `supplies-data.js`.

- **Lists:** `weedBed` is every plant rooted in the bed and `afloat` every one that floats. `weeds(c)` and `floatPlants(c)` count them. Use these, not plant names.
- **Homes only got easier.** Perch, minnows and crucian carp count any bed plant, and any floating plant is shade for a carp. A stickleback still needs two pondweed.
- **Jobs:** hornwort 1 cover, milfoil the most greenery, starwort its own carpet (`turf` `star`, takes hold most often), water-lily and bistort 1 less light. Algae already grew at half speed below 2 light, so one lily in a tank with no lamp does that. Light under water never goes below 0.
- **Favourites:** `fonds` is copied onto a new fish as `fond`. Fish from before have none and keep what they liked.
- **No frogbit.** It was on the list, but it is Vulnerable in Britain, and nothing that is disappearing is ever for sale. Bistort took its place.
- **`flower` keeps its key**, because saves hold it. Only its shown name is Primrose. Needs still say Flowers, because a star lily counts too.

Sources: all eight are Least Concern and frogbit is Vulnerable in the GB Red List data of June 2026 (list of 2025). Hornwort without roots: Oxford University Herbaria, Flora of Burren; pollen in the water: Flora of New Zealand, Fern's temperate plants. Milfoil: Wildlife Trusts, RHS, Michigan Technological University. Water-lily: Wildlife Trusts, RHS. Shade and algae: RHS, University of Florida. Starwort and newts: Canal & River Trust and two pond nurseries. Bistort: NatureSpot, First Nature, Flora of Northern Ireland. Crowfoot: RHS, Washington State. Duckweed: Wildlife Trusts, Flora of Burren. Primrose: Woodland Trust, Butterfly Conservation. All were read as search extracts, because the pages could not be opened.

## Phase 63.2 · A calmer counter

The counter looked busy: every surface was dark brown or striped, eight shelves held about twenty things, and Shop and Book were each on screen twice.

- **Light, plain walls** (`roomWall`, `roomWalls`) for the counter and the Style shop preview only. Bays and bait keep the darker `paper`. The four wallpapers keep their names and saved numbers. At night a wash dims them.
- **Fewer things:** two shelves a side at most (one on short screens), one kind of thing on each. The shelf under the drawers, the goods lying on the drawers and the seed sacks are gone, and so are the lines on the counter front.
- **Buttons:** Supplies above Water, Decor above Compost. Shop is only on the bar. The book on the worktop stays, because it is part of the scene. Drawers take the front's colour, so an awning colour still repaints both.
- The window may be taller (164 instead of 136), which uses the space the lower shelf had.

## Phase 63.1 · New player check

A new shop was played by hand from the title to bay 2, with a week's timeline beside it. The order in which places open was good and stays as it was. What was confusing:

- **Start:** the title button says Start playing. It said Choose shopkeeper, which does not sound like a beginning.
- **Finishing the first home:** the placing card says when enough is laid. Once everything needed is there (`homeReady`), the shop opens the Move in page, which has no Set free or Carrier until the first critter is home. The hint says the home is *ready*, not *just right*, because the fit is near 50% at that point.
- **Settling in** (`cosyHint`): critters move in without a drink of their own. For the first few species, one hint in three asks for a dish, then water, then a better fit. It never shows over a tool.
- **A second critter** (`roomHint`): one in the carrier with nowhere to live asks for bay 2.
- **`BAY2`** is the bay and its tank, 170 coins. Goals named 150, and a player who saved exactly that was left with an open bay and no tank. No price changed.
- **Visitors:** the first `VISITS` questions say where the answer is (`where`). The window shows `waitLabel` when nobody is there (`nextGuest`). A shut drawer has a padlock.
- **One message at a time** (`lull`, `calm`): the backup and new place messages wait a minute after another message that opened by itself. A clock that was put back never makes them wait longer.

## Phase 63 · Plants in your story

Asked for: a bigger part for wild planting, book pages, cards, Moonlit plants, and seed to give away instead of selling. New code is in `src/plant-life.js`.

- **No coins, no items, no luck**, as in Phase 62. Rare plants are never sold: some are protected from sale by law, and it would go against what the game teaches.
- **Graphs** (`plantStory`): each plant starts at its real British status and follows its real trend down. The lady's-slipper stays level, because planting holds it up. A wild patch ends the fall and adds .25 at once and .75 more over a few weeks. Three patches lift a plant about three steps. `popGraph` takes a story of its own for this. Nothing is paid for reaching a better status, unlike critters.
- **Moonlit blooms** (`moonBloom`): a new flower every three days, and one in 20 is Moonlit. It stays that way. The moment of the first flower (`f`) decides, so no dice are rolled while drawing and a reload changes nothing. Only for show.
- **Field book:** a Plants tab once the beds open. A plant page has Real life and Your plant.
- **Cards:** `plant:` cards come last in `cardIds`, so older numbers stay the same. `plantIds` in collections-data must match `rareIds`. All eight earn a set card and the pressed flowers (`plantPieces`), which are owned while `plantsMet` is eight and never saved.
- **Seed for the town** (`townCall`): after being helped, a visitor may describe a place, and one of three common flowers suits it. One gift a day, two places each, and the second waits for news of the first. A gift counts as one visit towards that visitor's story. Opens with the pots. Saved in `state.yard.town`.
- A new save field for a plant is optional. Plants from 0.62 get `f` and patch dates worked out from what they have.

The six common flowers are all Least Concern in the 2025 British list (JNCC data, June 2026). Sources: common poppy: gardenorganic.org.uk, wildlifetrusts.org. Oxeye daisy: wildlifewatch.org.uk, woodlandtrust.org.uk. Cowslip: woodlandtrust.org.uk. Red campion: first-nature.com, wlgf.org. Meadowsweet: wildlifetrusts.org. Bird's-foot trefoil: butterfly-conservation.org, sussexwildlifetrust.org.uk. Seed advice: Plantlife's Grow Your Own Wildflower Meadow guide (British seed) and bsbi.org (sown seed blurs where wild plants really grow).

## Phase 62.1 · A clearer first home

- **Only what is needed** (`firstBuild`): until the first critter moves in, the shop sells just the items it marks (`wanted`). Others can be read about but not bought. With nothing left to buy, the button goes back to the tank. Hints switched off lifts the limit.
- `wanted` always includes the next step in `homeStep`, so no first critter can get stuck. `phase621` builds a home for each of them through the shop's own buttons, on the coins a new player has.
- **Move in** has a red ring (`ringMark`) wherever it appears, and so does the needs bar once the home is ready, until the first critter is in.
- **White specks:** dust from a placed item was drawn over any page opened in the next half second. It now shows only when no page is open.

## Phase 62 · Rare plants

**Asked for as plant preservation.** Clear all nine plots and the garden gets eight beds, one for each real wild plant in `rarePlants`. The ninth plot stays with the crows. Everything is in `src/rare-plants.js` and saved in `state.yard.beds`.

- **Seeds** come one packet at a time, two days after the last was sown, from the commonest plant to the rarest. They are sent by a seed bank. The game must never suggest digging up or picking wild plants, and the list page says what the law is.
- **Care** (`tendRare`): each of three steps has a clue and four choices. The right one uses one of the day's garden jobs. A wrong one costs nothing and nothing ever dies. A step then takes two days for a vulnerable plant, three for an endangered one and four for the lady's-slipper.
- **Flowers** (`sendRare`): seed ripens every three days, up to three times, and goes to a wild patch. Patches belong to the story, like the reserve.
- **Balance:** no coins, no items, no luck, and nothing to put in a tank. The rewards are the flowers, the facts and the tune. Tending takes jobs that had little left to do. All eight take about five weeks.
- `rareTip` shows one hint at most, and only when something can be done.
- In the garden they flower all year. The page says when they flower in the wild.

Statuses and falls in range are from the 2025 Red List of British vascular plants, in JNCC's June 2026 data. The falls are over three generations. Grass-of-Parnassus (vulnerable) was looked up too, and is free for later.

Sources: JNCC GB Red List dataset (hub.jncc.gov.uk) for all eight. Marsh marigold: plantlife.org.uk, wildlifetrusts.org, floodplainmeadows.org.uk. Scabious: butterfly-conservation.org, fas.scot. Basil thyme: plantlife.org.uk, butterfly-conservation.org, suffolkbis.org.uk. Globeflower: BSBI species account. Bird's-eye primrose: BSBI Teesdale report, eprints.glos.ac.uk, yorkshiredales.org.uk, Natural England. Pasqueflower: plantlife.org.uk, Oxford Plants 400, gwct.org.uk. Spring gentian: rhs.org.uk, teesdalemercury.co.uk, gardensillustrated.com. Lady's-slipper: ywt.org.uk, plantlife.org.uk, nationalparks.uk, britishandirishbotany.org. Law: Wildlife and Countryside Act 1981, section 13.

## Phase 61 · Ta-da!

### Tunes for big moments

`src/fanfares.js` holds one short tune for each kind of big moment. Everyday taps, tools and purchases stay in `fx`, so that these feel special.

- **A find** (`revealSound`): the lid taps, then `find`, `fresh` (a new species or kind), `hatch` or `moonlit`. The taps are the same for everybody, so they never give away who is inside. Each part is heard once for each critter, however often the page is drawn. In the garden it plays as the grass parts.
- `moonlit` is the longest by far and outranks everything. Keep it the only sound of its kind.
- Also: `pair`, `goodbye` (the start of the main theme), `treasure` (crows, stories), `star` (cards, awards, pots, garden guests, week steps) and `grand` (a new bay, a rank, a better status, a stamp).
- They play in the key of the music (`keyNote`), which dips to make room, and follow the Taps volume. A smaller tune never cuts off a bigger one (`rank`).

### Every status checked

All 46 real species, in December 2026.

- **One rule for years:** the year a status was published. Some had shown the year of the assessment, and ten had none. Where a species lives wild in Britain and the British list is the newest, we show that one.
- **British lists** come from JNCC's GB Red List dataset of 9 June 2026, under the Open Government Licence v3. It allows commercial use if the wording on the Credits page is kept. All 22 we show match it. It is updated every six months, so check it again then.
- **Corrected:** the wasp spider was not evaluated here, but the 2017 review of British spiders lists it as least concern. The large blue went from endangered to near threatened in Europe in 2025. The small tortoiseshell's fall in the UK is now 87% (1976 to 2025).
- **Least concern but falling** (`statusMeaning`): the Status page says so, because a status measures the risk of dying out and not how many have gone.
- A corrected status never counts as progress in the player's story (`storyBest`).
- **Not confirmed at the source:** iucnredlist.org refuses automated visitors. Years for the worldwide and European ratings come from the citations others give, so look at those pages by hand before the game goes on sale. The seven-spot ladybird stays not evaluated: EUNIS and Buglife say so, but Wikispecies cites a least concern rating from 2014. No British or worldwide rating was found for the earthworm, hermit crab or scorpion.

Sources: JNCC GB Red List dataset (hub.jncc.gov.uk) and official statistics on UK butterflies, 1976 to 2025 (jncc.gov.uk, ukbms.org, bto.org). European Red List of Butterflies 2025 (bc-europe.eu, eea.europa.eu). First Red List for Britain's Mammals, 2020 (mammal.org.uk). European glow-worms, 2024 (buglife.org.uk). Eel: ICES advice for 2026. Crucian carp: US Fish and Wildlife Service screening, 2025. Arctic char: Freshwater Biological Association.

## Phase 60.1 · Garden help

Garden critters and pots had nothing to introduce them, least of all for players who had already seen the welcome page.

- **Messages** (`noteStrip`, `yardNotes`): one when the first critter hides, one when the pots open. `yardNote` picks at most one, critters first. Tapping the message, the critter or a pot answers it for good, saved in `state.yard.told`. Players who had already met a garden critter or used a pot are told nothing.
- The strip sits along the bottom, or at the top when the critter is in the bottom row, so it never covers what it points to.
- **Help** (`yardHelpView`): the ? button in the garden opens it at any time. Pots and crows show what opens them until they do.

## Phase 60 · Garden life

Common critters found by looking, and plants that only the garden grows. Everything is in `src/garden-life.js` and saved inside `state.yard`.

- **Finds** (`hideCritter`): at most one a day, chosen when the garden is first opened that day and saved, so opening it again changes nothing. Nobody hides on the first visit. The next one is certain. After that the chance is 25%, plus 10% for each wild plot left alone for a day, halved in winter.
- Woodlice and snails hide under logs and twigs, crickets and ladybirds in long grass, ladybirds and woodlice in leaves. They are ordinary critters with `p.yard` set. `freeFee` pays nothing when one is set free, so the garden cannot be farmed. Traps are still the only way to meet anybody else.
- **Bait:** cutting long grass can turn up an aphid for a player with the soft brush, sharing the limit of one a day with the worm under the log.
- **Pots** (`potUp`, `liftPot`): two by the door, once three plots are clear. A plant takes three days, and one wild plot must be fully grown to take it from. The four plants are in `giftOnly`: used, packed back in the basket, never bought or sold.
- **Balance:** `tools/balance.cjs 14 8`, before and after: species on day 14 were 12, 23, 12, 26 and then 11, 22, 11, 26. Bays opened on the same days.

Sources: log piles, dead wood and who lives there (rspb.org.uk, rhs.org.uk and buglife.org.uk). Long grass as shelter (rhs.org.uk, buglife.org.uk). Ladybirds in winter (rhs.org.uk, RSPB community blog). Oxeye daisy (plantlife.org.uk, wildlifewatch.org.uk). Wild strawberry (woodlandtrust.org.uk; runners from rhs.org.uk). Teasel and its water cups (PubMed 21445274). Foxglove: two-year life, bumblebees and poison (rhs.org.uk, hort.extension.wisc.edu).

## Phase 59 · The crows

**Asked for as a gentle version of a free chest on a timer.** Once six plots of the garden are clear (`CROWPLOTS`), a crow comes. It lives in `src/crows.js` and `state.crows`.

- One meal a day (`feedCrows`), free. Friendship counts days fed: 0, 3, 7, 14, 28 (`crowSteps`). It never goes down. One crow at first, standing well back, and a family of five in the end.
- Each meal may lead to one find, from 50% for a wary crow to 95% for family. `pickGift` decides it when the food goes out, so opening the game again changes nothing. It is ready 2 to 12 hours later, or half an hour the first time, and waits for ever. No countdown is shown.
- **Finds:** 12 treasures with no use but the collection (`trinkets`), a few coins, a twig, or a tank gift. The first find is always a treasure. All 12 bring a twig nest for a tank.
- **Tank gifts** (`crowGifts`) are furnishings with a price of 0. They are added to `gathered`, so they use the garden basket and cannot be sold. `buy` and `forSale` refuse them. At most two of each, and one nest.
- **Balance:** `tools/balance.cjs 28 8` gives about 3 coins a day, 1% of what a player earns. A year of daily visits (`phase590.cjs`) gives about 5 a day, and all 12 treasures after about 37 days.
- The food is mealworms, because the RSPB asks people not to put out seed or peanuts from May to October, when a disease called trichomonosis spreads.

Sources: telling faces apart, still scolding years later, and young birds joining in (nwf.org, Crows Recognizing Faces, and npr.org/transcripts/106826971, on the University of Washington mask study). Leaving things for people who feed them: many reports, little study (audubon.org, Did crows actually make these gifts). Wary of new things: 10 species in the crow family (Miller and others 2022, Current Biology). Helpers feeding chicks: carrion crows in Spain (PMC1691025, PMC4464646). Mealworms, and the pause from May to October (rspb.org.uk, bird feeding advice).

## Phase 58 · The Back Garden

**A place behind the shop** (`src/back-garden.js`, scene `yard`, saved in `state.yard`). Twelve plots of three jobs each, top job first (`yardPlan`). `YARDJOBS` is four a day. Nine plots stay clear once cleared, and are kept empty for a later feature. The three in `wildPlots` grow back one job every two days (`REGROW`). Ignoring the garden costs nothing.

**Garden things are for using, never for selling.** This was asked for, and it is what keeps the garden safe for the balance:

- They live in `state.yard.basket`, shared by every tank and apart from `t.bag`, which is what the Sell button reads. `left` adds both together, so building and hints count them.
- `place` uses a garden one first and marks the tile `a.picked`. `pack` puts a marked one back in the basket. Moving keeps the mark.
- `squareBasket` settles the basket when tiles are swapped wholesale: Undo and Refund build. Undo says no if the item is in another tank by now.
- `phase580.cjs` plays 2,400 random steps of placing, packing, moving, undoing, selling and buying, and checks that no garden item is made or lost and no coin is gained.
- The basket holds six of each kind (`BASKET`). A full basket never stops a job.

**Balance**, from `tools/balance.cjs 14 12` and the same with `GARDEN=off`: a player saves 5 to 6 coins a day on supplies out of 30 to 48. New species, bays and coins held come at the same time as before. The nine plots are clear after 6 to 8 days.

**Wild guests** (`yardGuests`) pay nothing. Each comes for its own reason, most of them because the wild corner was left alone. They show one at a time for sixteen seconds in every twenty-two.

**Opening:** under More, after the first visitor has been helped. Reserve moved to the last row of the More menu, so Garden could join Places.

Sources: robins follow gardeners and digging animals (scottishwildlifetrust.org.uk, discoverwildlife.com). Song thrushes and anvils (rspb.org.uk, woodlandtrust.org.uk). Goldfinches and teasel (bto.org goldfinch factsheet). Field voles, runways and barn owls (woodlandtrust.org.uk, barnowltrust.org.uk, ptes.org). Bumblebee nests: 36 for each hectare of garden, the highest of the habitats counted in 2004 (repository.rothamsted.ac.uk/id/eprint/15550). Long grass and butterflies: six years and about 600 gardens (butterfly-conservation.org, Studies in the long grass).

## Phase 57 · Living terrariums

**What grows by itself** (`src/terrarium.js`) is never an item. It is not in `stats()`, so it cannot change how well a habitat fits. It cannot be packed, moved into supplies or sold, and it earns no coins. `liveOn` takes one step for each hour that passes, so time away and time played give the same result.

- **Cover:** `a.turf` is the kind and `a.lush` its hours, 0 to 72. It starts on empty damp ground beside a plant of that kind (`turfFrom`), or beside cover that is already thick. Each tile has a turn every fourth day (`seedDay`), some tiles never take it (`staysBare`), and at most a third of a land tank is covered (`roomToGrow`). The first version covered nearly everything in two days, and critters were hard to see.
- Thick cover keeps weeds away, and a living crust needs no raking. Trodden paths stay short. Dry ground slowly loses its cover. Placing anything replaces it.
- **Wood and stone:** `a.age` counts damp hours and `a.grey` dry ones. The steps are at 24, 72 and 168 hours: moss, bracket fungi, seedlings. Old wood feeds the plants beside it (`richSoil`, 15% faster growth). Nothing the player placed ever disappears.
- **Tiny life:** `t.life.tiny`. Springtails need damp and old leaves, and halve the speed of mould. Water fleas need two plants. Dry tanks have the crust instead.
- **Balance:** `t.life.bal`, 0 to 100, moves at most half a point an hour towards the sum of `lifeParts`. `easing` turns it into up to 35% slower drying, dirt and clouding.
- **Look back:** `t.album` keeps up to nine pictures as short text, twelve letters for each tile, not as images. `printTank` turns one back into a tank and `shelfSurface` draws it.
- `t.life.trim` is the player's Keep it short switch. A water tank and a land tank each start afresh when one is turned into the other.

**Checked for balance** with `tools/balance.cjs 14 12`: income from each source over two weeks matches 0.56.0 for all four kinds of player.

Sources: springtails mostly eat fungi and affect how leaves break down (doi 10.3389/fenvs.2019.00052, PMC6468636). Moss settles on fallen logs first, and seedlings root in the damp layer it leaves (Woods, Maleta and Ortmann 2021, PMC8293789). Living crusts of cyanobacteria, lichens and mosses hold dry soil together and break when trodden on (usgs.gov/publications/biological-soil-crusts-soil-stabilizers). Thick water plants and cloudy, algae-filled water rarely occur together (Phillips, Willby and Moss 2016, doi 10.1016/j.aquabot.2016.04.004). The speeds are made up for the game: real logs take years.

## Phase 56 · Shoals, water toys, snails and shrimps

**Shoals** (`src/shoal.js`). A water tank with minnows holds up to six: `t.pet`, `t.mate` and up to four in `t.shoal`. Any kind of minnow can join any other, but only the same kind can pair.

- Code that means "everyone who lives here" uses `residents(t)`, never `[t.pet,t.mate]`. `mates(t)` is everyone but the one in front.
- Eggs, nests and the bond between two stay with `t.pet` and `t.mate`. When one of them leaves, `fillIn` brings the next one forward and finds it a partner. `leadShoal` waits while there is an egg or a baby.
- One meal feeds all of them. Fun falls at 0.6 of the usual rate with three or more (`joyOf`). Care ribbons pay 40% for a member of `t.shoal`, so that six fish do not pay six times over. A bay of four or more earns one more coin from each visitor.
- Each extra fish adds to `cloudRate`. A full shoal with a filter just stays clear.
- `shoalAt` moves the followers after the leader on screen. Nothing about their places is saved.

**Toys** (`src/water-life.js`): `toys` and `favToys`. A fish visits a toy on two of every eight stops, and its favourite on one more. `toyTime` finds the favourite after an hour together and keeps it in the species log as `toy`. Which toy a fish likes best is made up for the game, and the game does not present it as a fact.

**Helpers in water**: the clean-up crew are river shrimps there, and pond snails take the place of the auto-mister. `helpersFor(t)` picks the three for a tank.

**Tank history icons.** `historyEvent` and the save check now share one list, `historyIcons`. An icon that is not on it is written as a leaf. The new helpers' icons were not on it at first, and every save after their first job would have been refused.

Sources: minnows in larger shoals find food faster (Pitcher, Magurran and Winfield 1982, doi 10.1007/BF00300175) and are less timid (Magurran, Oulton and Pitcher 1985). Freshwater shrimps, *Gammarus pulex*, shred dead leaves and eat algae (doaj.org/article/b286f01ffa004b7190837c38b64448e7, infoscience.epfl.ch/record/276359). Pond snails clear algae from plants and tank walls (doi 10.1007/978-94-011-2032-6_13).

## Phase 55 · A spare save, and tests in real browsers

**The spare** (`src/spare.js`) is a second copy of the game in a database of its own, `tinyHabitat.spare`, away from the main save and the photos.

- `keepSpare` runs every ten minutes of play. It copies the text that is really in storage, and only if `readable` says it would open again. A damaged save can therefore never replace a good spare.
- `findSpare` looks once as the game opens. Nothing is written over the spare before it has finished.
- **Offered** when the main save is refused (`refusedView`) or missing (`spareView`). Opening it is always the player's choice.
- **Put aside:** a refused save is kept under `refused` when the player opens the spare, imports or starts again. It is tried at each start, and `olderView` offers it if this version can read it. The spare cannot help when a fault in the checks refuses every save, as in 0.54.1. This can, once the fault is fixed.
- A new game deletes the spare, so an old game never comes back uninvited.
- `tidyPhotos` also keeps the photos that these two copies mention.
- **Storage can slip back.** Safari can restart its storage while the game is open. The last writes vanish, and requests go unanswered. The old tab mark that comes back used to look like another tab: the game paused, and Play here loaded the older save. Now every `claim` writes a new mark, `mine` knows the one it replaced and writes its own again, and the next save restores the rest from memory. `spareWork` and `photoWork` give up after eight seconds and start a new connection.
- It protects against damage, not against losing the device or clearing the browser. Only a backup file does that.

**Real browsers** (`tools/browser.cjs`): eleven checks with real taps, a real server that can go down, and a browser that is really closed. Each has been seen to fail with the fault it looks for planted. GitHub runs them in Chromium and WebKit, and publishing waits for both.

## Faster tests (no change to the game)

- `tools/test.cjs --part 2/4` runs one of four equal shares. `pages.yml` runs the four shares on four machines at once. Publishing waits for all of them.
- `tools/spill.cjs` skips painting when a suite's screen has an empty `fillRect`, after the first 30,000 strokes. Suites that watch the drawing get every stroke. A run takes about 100 seconds instead of 200 on four cores.
- The slowest suites are listed in `test.cjs`, so each share gets some of them. Update the list when one becomes slow.

## Phase 54.2 · Saved games open again

A good save could be refused with "Save not readable" each time the page opened. The save was checked while `saves.js` was still loading, but the rules in `valid` use values from later files (`lineSteps`, `sameKind`, `SOON_MS`, `DAWN_MS`). Reading one of those too early throws, and any error counted as an unreadable save. Small cases go back to at least 0.31.0. From 0.44.0 almost every game with a family tree was refused. The save itself was never changed.

- `loadSave` now runs once, from the end of `input.js`, after every file has loaded. Never check a save earlier than that.
- The first bug hid a second. The first save of a visit ran before the page had marked itself as the copy in use, so it found the last visit's mark and showed "Open in another tab". The page now takes over before it loads the save.
- No suite had opened the page with a full save already in storage: they all checked saves after loading. `phase542.cjs` plays five real games, then opens the page with each of them four times.

## Phase 54.1 · Wildlife hero

The star card "Red List hero" is now "Wildlife hero", because the Red List is IUCN's name and belongs only where a status is explained. The card's id is still `hero`, so saved games keep it. `phase521.cjs` checks that no card uses the name.

## Phase 54 · Four more Nature Weeks

Toad Patrol, River Clean-up, Eel Run and Hedgehog Gaps. Each has a small game, which is the second step of its week.

- **`src/week-trips.js`** has the four games. `trip` is the one being played, and it is never saved. `tripInfo` has the words, `tripView` draws the frame around each scene. Winning happens in a tap (`tripWon`), never while drawing.
- **One trip a day counts**, two in all, so the step takes two visits. After that a game is just for fun and pays nothing.
- **Nobody can lose.** Toads wait at the kerb, rubbish floats round again, pieces turn for ever and gaps can be closed. The bucket only crosses when no car is passing.
- **Always solvable.** `eelRamp` lays the way first and then turns every piece. `gardens` joins all sixteen gardens at random, puts brick walls only where that way does not go, and allows one gap more than it needs.
- **When.** The order is still by week number. River Clean-up and Eel Run have `need`, and are passed over until water tanks are open, because their boost is for fish. The week that is on when a game updates carries on as it was.
- **Pace** (`tools/balance.cjs`, 42 days, 2 runs, compared with 0.53.0): the same. Nature Weeks pay about 8 coins a day, goals 21. Once a day finishes five weeks in six, more visits nearly every week. The first theme arrives on day 1 to 5, and all eight stamps take at least eight weeks.
- **Sources.** 280 groups and 156,227 toads in 2025, over two million since 1974: Froglife, Toads on Roads. Smooth newt, slow worm and otter: The Wildlife Trusts. Grass snake and barn owl: STEM Learning species texts. 699 bags and 71% plastic in 2023: Thames21 (its pages disagree about how many people and kilometres, so those are left out). Water vole burrows: PTES. Kingfisher, its own weight in fish: RSPB. Eels, 5,000 km and 1,300 volunteers: ZSL and the Thames Eel Action Plan. Heron nests counted since 1928: BTO Heronries Census. Salmon and smell: Cefas. Dipper: The Wildlife Trusts and RSPB. Hedgehogs, 2 km a night and a 13 cm gap: The Wildlife Trusts, Hedgehog Street. Robin: BTO and the Natural History Museum. Wren: BBC Wildlife.
- `phase540.cjs` covers all of this.

## Phase 53 · Nature Weeks

A weekly theme on the Noticeboard, in place of the two weekly goals that never changed. The first four themes are Butterfly Days, Night Watch, Bug Hotel and Pond Dip.

- **Where it lives.** `src/weeks-data.js` has the themes, steps, visitors, pieces and their pixel art. `src/nature-weeks.js` has the rules and pages. To add a theme, add it to `weekThemes`, `weekPieces`, `stampInks` and `weekArt`. The list is a rotation, so add at the end.
- **When.** `checkWeek` runs in `tick`. Weeks open the day after the fifth species, or at once for a game that already has more, so the news never lands on top of the other things that open around then. A week ends on Monday at midnight, local time. A first week with less than four days left runs through the next one. The theme comes from the date, so it needs no connection.
- **Introduction.** `announceWeek` shows one page, once, when nothing else is on screen and no menu news is waiting. After that a new week is one short message and a red mark on Goals, which goes when the week is opened.
- **Steps** count things players already do, through `weekStep(id)`. Each pays 20 coins, so a week pays 60, the same as the two old goals. The first step is always to spot four wild visitors on the map, two a day (`visitorsOut`). The others can be done in one visit. Finished steps are paid even if nobody claims them (`settleWeek`), and an old goal that was finished is paid when weeks open.
- **Boost.** `weekBoost(k)` doubles the trap odds of the theme's family. The green arrow and the odds page show it.
- **Stamp.** `giveStamp` adds one to `state.weeks.stamps`, opens a piece for the shop floor, and helps the species of that family that is worst off in the player's story (`helpedKind`). Its line rises by .1 now and .1 over the next weeks, half of a release. `weekHelps` allows five for one species. Weeks do not end the natural drift by themselves, and `populationAt` leaves them out.
- **Pace** (`tools/balance.cjs`, 42 days, compared with 0.52.1): species, bays and coins move at the same speed. Goals and Nature Weeks together pay about 29 coins a day, where goals paid 28. Someone who plays once a day finishes five weeks in six and has all four stamps by day 38. Three visits a day finish almost every week. The first theme arrives on day 2 to 5.
- **Sources.** Peacock and brimstone in winter: Butterfly Conservation, National Trust, Sussex Wildlife Trust. Counts since 1976, over 3,000 places, 31 of 59 species falling in the long term, small tortoiseshell down 86%: UK Butterfly Monitoring Scheme results for 2024, JNCC and Butterfly Conservation. Tawny owl duet: BTO wording by way of trail.cam, and Birdfact. Fox and a mouse squeak under snow: US National Park Service. Pipistrelle, 4 to 8 g, a 20p coin: Canal & River Trust. Its rise since 1999 and the counts since 1997: National Bat Monitoring Programme, Bat Conservation Trust and JNCC. Lights off: Yorkshire Wildlife Trust. Ladybirds in winter: Sussex Wildlife Trust, Game & Wildlife Conservation Trust. Earwig mothers: Amateur Entomologists' Society. Bee hotels, holes to 12 mm, sunny and a metre up: Woodland Trust, RSPB, Buglife, Wildlife Trusts. Young dragonflies: British Dragonfly Society. Loudest for its size, *Micronecta scholtzi*: Sueur and others 2011. Ramshorn blood: Forth Rivers Trust, The Wildlife Hub. Ghost ponds, three dug out, eight plants, 50 to 150 years: Alderton and others 2017, UCL. Mini pond: The Wildlife Trusts, RSPB, WWT.
- Left out on purpose: the claim that a pipistrelle eats 3,000 insects a night, which the People's Trust for Endangered Species doubts.
- `phase530.cjs` covers all of this.

## Phase 52.1 · Sources for a commercial game

The user decided that Tiny Habitat will be sold. `docs/SOURCES.md` has the rules that follow from that.

- **Credits** (`creditsView`, opened from About) has three pages: status words, facts, and maps. It says that nobody named there endorses the game. Add a source to `credits` when a new kind of source is used.
- **FishBase is out.** Its licence does not allow commercial use. All sixteen fish sizes were found again elsewhere and reworded. Any FishBase number in an older section below is history, not a source. The status words come from the Red List itself, and only the category is used.
- **Trends** no longer repeat the Red List's worldwide ones. Each now names the place it was measured in, or says it is not known. A new trend changes how that species' graph begins (`storyDrift`).
- **Sizes.** Stickleback 4 to 7 cm and perch to 25 cm: The Wildlife Trusts. Minnow 4 to 10 cm: The Wildlife Trusts. Bullhead: IUCN UK Peatland Programme wildlife explorer, 8 to 12 cm. Crucian carp about 20 cm: Canal & River Trust. Arctic char 25 to 80 cm: Government of Yukon. Eel, males to 45 cm: Laffaille and others (hal-00793405), Melià and others (hdl 11311/831926). Ninespine stickleback 9 cm: USGS and Alaska Natural Heritage Program. Greek stickleback to 5 cm: Wikipedia, Pungitius hellenicus. Brook stickleback 2 to 3 inches: Iowa DNR. Swamp minnow, mostly under 10 cm: PMC5179093. Fathead minnow and mottled sculpin: Missouri Department of Conservation. Blackside dace 5 to 8 cm: Virginia DWR and a Kentucky and Tennessee study. Alpine bullhead 8.5 to 10 cm: Naturalis, Fishes of the North-eastern Atlantic and Mediterranean. Lez bullhead 3.5 to 6 cm: INPN sheet 440558.
- **Trends.** Common frog: no clear signal, JNCC Article 17 report 2019 (S1213). Sand lizard: the reports for England and Wales point up, but habitat is still poor, so it says mixed. Great crested newt: Natural England, September 2026 (two in three ponds lost, down more than 40% since about 1900) and Oxford. Wood mouse: Mammal Society, stable. Hedgehog: State of Britain's Hedgehogs 2022, rural numbers down 30 to 75% since 2000. Gecko: Renet and others 2024, Herpetological Journal 34. Crucian carp: Norfolk study in Phase 49. Eel: ICES. Tree frog: RAVON, 5.5 times as many in 2021 as in 1997. Moor frog: RAVON atlas, steady from 1997 to 2007.
- **A test that failed by chance.** `phase480` watched one stickleback father, and about one in eleven wanders far enough to fail. It adds up eight now. Judge behaviour over several critters, never one.
- `phase521.cjs` covers all of this.

## Phase 52 · Tidy up

A check of the whole game after five updates about fish: a self-playing tester, every screen photographed on three screen shapes, and six simulated weeks.

- **Tips while you are away** count for the first eight hours instead of the last eight (`visitTip(t,p,end,began)`). The last eight are when the dish is empty, so a once-a-day player earned nothing from tanks in six weeks (0 coins a day, now about 50). Three visits a day went from 150 to 190.
- **Pace with fish** (middle of 6 runs, 42 days): once a day meets 12 to 13 species in two weeks and 25 in six, three visits a day 22 and all 27, many visits all 27 by day 21. Nobody runs out of coins, and nobody has more than about 1,700 after six weeks. Bays open on the same days as without fish. Nothing else needed changing.
- `tools/balance.cjs` keeps fish now: water tanks, filters, coolers and the water side of the map. Simulated players only make a water tank when a fish is waiting for a home and a small tank is empty.
- **Carrier.** Critters nap there with their eyes closed, as the panel always said. A wide one no longer touches its label.
- **Text.** `tools/spill.cjs` finds text that starts above its box as well. That showed one line about summer, the portrait on Habitat fit, and `Not named` in the family tree.
- **Who eats them?** in the bait jar shows the critters you have met first, six at most, then how many more there are.
- **Tastes in tests.** `phase460` failed about once in 8 runs, and stopped 0.51.0 from going live by itself: a char that likes rock and slab scored 75 in the smallest home. A test about habitat fit must give the critter a fixed `seed`, or try seeds 1 to 16, because `preferences` reads the last four bits.
- `phase520.cjs` covers all of this.

## Phase 51 · Hideaways

- **Six large hiding places** in `hideouts.js`, for water tanks only. Each covers two or three tiles of one row, and `footprint` knows them. The other tiles point back with `ref`, as a pond's do, so anything that asks for a free tile must check `ref` as well as `o`.
- **Fish are really inside.** The big picture is drawn behind the fish and again in front of it with the letter `n` left out (`k+' front'`). `n` is only for the dark inside, so do not use it for shading. `m.hid` lists the places a fish is in, or on the way into or out of, and `m.inside` is set while it rests in one. A visit, a greeting, a role or a tap on the glass brings it out.
- **Openings** are `dx`, `dy` from the middle of the foot, and wide enough for the largest fish.
- **Backdrops** (`scenes`) are only for looks. `state.scenes` lists the ones that were bought, for all water tanks, and `t.scene` is the one in use. `far` is painted once and kept by `still`, so nothing in it may use the clock. `near` runs every frame, so keep it small. Both must work at any width, because the shop shows small ones.
- **Moving things** in a water tank follows the rules for placing them. Before, a stone could be moved up into the open water.
- **Bug, a game that would not open again.** `transferMemory` only looked at a resident at home. When one was away exploring and its favourite item was packed or moved, its memory pointed at an empty tile, `validGone` refused the save, and the next start said the save could not be read. `mended` now removes such a memory whenever a game is opened or imported, so a game already in that state opens too. Refunding a Sun room tank also lost its `sun` mark, which could put one tank too many on the ordinary shelves. `mended` puts that back as well.
- `phase510.cjs` covers all of this.

## Phase 50 · Nine more fish

- **Kinds of fish.** `breeds` has Stickleback, Minnow and Bullhead now, three extra kinds each. They follow every rule in Phase 38. New groups go at the end of `breeds`, so card numbers never change. There are 46 real species and 152 cards.
- **`isFish` takes a kind's name** as well as a species. Tail beats are made for every kind.
- **Kinds page.** The tabs share one row however many groups there are. In the card folder the kinds have as many pages as they need (`sortPages`).
- **Sixteen habits**, one for each fish and each kind, in `fish-habits.js`. `swimSpot` picks the place and `swimRoute` is the ordinary route. `gravel` and any other ground can be named in `at`. A fish stops for its habit a little sooner than usual, because its rests are short.
- **A map of North America** (`maps.america`, from `tools/maps.py`). A range that is only one spot (`@`) has a red mark in the key.
- **Colours.** `tints` now show on the map, the Kinds page, About and the photo page as well. Before, a minnow was orange there. Every coat must change at least a third of a critter's body, so draw a new one with the letters in `coatKeys` and give it a `tints` row for its natural colours. The first drawings of the eel and the Arctic char looked the same in every coat.
- `phase500.cjs` covers all of this.
- **Status sources**, all through FishBase, which quotes the Red List: ninespine stickleback Least Concern, 9 June 2022 (3273). Greek stickleback Endangered, 14 September 2023 (10540). Brook stickleback Least Concern, 15 November 2011 (3271). Swamp minnow Least Concern, 2024 (Wikipedia, T17066A135091350, FishBase 25959 still shows 2008). Fathead minnow Least Concern, 2 July 2018 (4785). Blackside dace Endangered, 3 November 2011 (2926). Alpine bullhead Least Concern, 2 August 2023 (8419). Mottled sculpin Least Concern, 8 November 2011 (4065). Lez bullhead Critically Endangered, 4 October 2023 (49384).
- **Fact sources.** Sizes: the same FishBase pages. Greek stickleback: springs, capping and the safety stock in Cambridge S0030605323000091, hiding among plants in Wikipedia. Brook stickleback: burrowing for half an hour in animaldiversity.org and biokids.umich.edu, food at hatch.cehd.umn.edu, ranked secure by NatureServe and Canada. Swamp minnow: 73 sites in 2022 against about 100, and five of 13 releases, in Fisheries & Aquatic Life 864 and aopf-2025-0009. Fathead minnow: mdc.mo.gov, animaldiversity.org. Blackside dace: animaldiversity.org, dwr.virginia.gov. Alpine bullhead: nocturnal, but active by day in the Arctic winter, in Wikipedia. Mottled sculpin: hunting blind in link.springer.com BF00002763, eggs on the roof in mdc.mo.gov. Lez bullhead: Lefèbvre and others 2019 (borea.mnhn.fr), and the INPN sheet 440558 for guarding its shelter.
- **Habit sources.** Minnow: Magurran 1986, Behavioral Ecology and Sociobiology 19. Eel: Teichmann 1957, in Sorensen. Crucian carp: phys.org 2006-08, sciencenews.org 37040. Arctic char: DFO 40668198, gov.nl.ca. Bullhead: fishbase 2439. Perch: see Phase 49. Stickleback: see Phase 48.

## Phase 49 · River and lake

- **Two areas on the water side.** `areas` has the River (8 species) and the Lake (11) after the five on land. `LANDS` is 5 and `wetSpot(s)` says which side a spot is on. Use `areaOpen(i)` to ask about one area. `openAreas()` still counts only those on land, which open in order. The water areas also need `fishOpen()`, and stay open once visited (`wild.river`, `wild.lake`).
- **Spots 15 to 20** take only a fish trap. Their pool in `sites` is empty and `fishPools` says who lives there. `fitTrap` changes the trap when the spot changes. Code that adds up `chances` must cope with an empty pool.
- **The map has two sides.** `mapSide` picks `hexes` or `wetHexes`, and the sign in the corner (`sideSign`) turns it over. The sign appears with the fish trap, so new players see one map.
- **Four fish.** Perch wait by driftwood, crucian carp want weed, shade and sand, Arctic char need 14°C or less, so a cooler, and eels want den stones, sand and dim light. `bedFish` (bullhead, eel) stay on the bed.
- **Eels live alone** (`loners`, `isLoner`). They never pair, look for a partner or lay an egg, and `lonerView` says why. Real eels breed only in the Sargasso Sea. Code that expects every species to pair must skip them.
- **Goals** name the River before Heather hill and the Lake before the Rocky shore (`wetNext`).
- **Moonlit album.** Land and water have a page each (`albumWet`).
- **Its basics** has a button to the thermometer when the temperature is what is missing.
- `Heather hill opens at 9 species / 7 found` was too wide for the map and says `at` now.
- `phase490.cjs` covers all of this.
- **Status sources.** Eel: Critically Endangered, 2020 (ICES advice for 2026 through daera-ni.gov.uk, European Parliament briefing BRI(2024)762306, IUCN press release of April 2026). Arctic char: Least Concern, 29 August 2023 (fishbase 247), and Vulnerable in Britain and Ireland in 2011. Crucian carp: Least Concern and falling (fishbase 270). Perch: Least Concern, 27 May 2022 (fishbase 358).
- **Fact sources.** Eel: young eels reaching the North Sea were 0.7% (2025, provisional) and 1.3% (2024) of the 1960 to 1979 level (ICES). Journey of 5,000 to 10,000 km, never seen breeding in the wild: PMC9562336, frontiersin frish.2025.1580250, animaldiversity.org. Char: about 30% of 74 known Irish populations gone (review of 2007, nora.nerc.ac.uk), core.ac.uk 11020094, maine.gov. Crucian carp: 72% of Norfolk ponds lost and 17 of 18 releases alive (discovery.ucl.ac.uk 10109012), brought to England by people (PMC5415527). Perch: iucngisd.org species 548, nies.go.jp 50990e.

## Phase 48 · Fish families

- **Pairs.** `canPair` now takes fish. The same rules hold: one male and one female of the same kind. A lone fish can look for a partner like anybody else, but only with the fish trap (`seekPlan` gives trap -1 without one).
- **Together under water.** `duoSwim` places both fish, and `beside` and `swimSpot` keep them apart. The father (`eggDads`: stickleback, bullhead) stays near the nest (`nestSpot`) while an egg is there. `wetNestArt` draws a weed mound, a stone hollow or clean gravel.
- **Fish eggs in the incubator** sit in a jar of water. Damp is fresh water and turning is fanning. The rules and times are the same as for any egg, only the words differ (`eggWoe`, `nestFacts`). `eggInk` gives the colour of the eggs, which are drawn bead by bead.
- **Two fish cloud the water faster** (`cloudRate`). A filter still keeps up.
- **Front page.** One sentence says what the game is. `aboutView` says more, over a map of a real animal that changes every five seconds, and says what is made up. It also opens from Settings.
- **Coins for games.** Playing over and over paid five times in a row, within a minute or two. `playRest` now allows one paid game for each critter every three hours, and five a day in all. A game without pay still cheers the critter and counts for the goals. Explore and the end of a game say when coins come back.
- **Short screens** (Safari with its toolbar) left out the icons above Moisture, Cover, Plants, Heat and Light. `tankPanel().slim` now puts the clock and the title in one bar (`slimBar`), so the icons always fit.
- **Status leaf.** `redLinks` leads from a species page to the world map, the facts and the player's graph, for land animals and fish.
- `phase480.cjs` covers all of this.
- **Fact sources.** Minnow spawning: Wildlife Trusts, Essex Wildlife Trust, fishbase 4661. Stickleback nest, spiggin and fanning: PMC4317326, nigms.nih.gov. Bullhead father under his stone: fishbase 2439, Natural England publication 111020.

## Phase 47 · Clearer pages

- **Colour beads.** `coatBeads(k,x,y)` draws the six coats of a species, filled for those in `state.log[k].colours` (`coloursOf`). They sit on every critter card, under the title. Tapping them opens the Colour album at that species (`openColours`). Extra kinds share the colours of their species, as the album does.
- **Species page.** One row of buttons: Profile, Photos, History, Status and More, which leaves the page 241 px high. More opens `leafMenu` with Its basics, Pairs, Colours and Field book, plus Kinds for those with four. `leafMore` holds the id it is open for, and `show` closes it.
- **Profile leaf.** `profileLeaf` replaces a stack of centred lines that players could not follow ("Observed", "Yes  Zigzag dance", "Growth 2/4"). It has three headed parts: what it needs, habits to spot with a tick box each, and the ages seen. Friendship shows as hearts.
- **`homeText`** builds the home line from `eggNeeds`, so it always says the same as Its basics. `species[k][1]` is still used on cards and Tank status.
- **Quick supplies.** The row under a tank lists only what can go in that tank.
- **Tips in tests.** Each new tip makes every other tip rarer. A test that waits for one ordinary tip should watch at least 2,000 beats (phase290 and phase300 failed about once in 170 runs with fewer).
- `phase470.cjs` covers all of this.

## Phase 46 · Into the water

- **Water tanks.** `t.water` is 1 in a water tank, 0 in one that was drained again, and missing in all others. Only an empty tank of the ordinary size can change (`waterBlock`). It costs 90 coins once. Its contents go back to the supplies.
- **Where things go.** The bed is the lowest three rows of tiles and the surface is the top row (`bedTile`, `surfaceTile`). `aquatic` lists what may go in water, `waterOnly` what goes nowhere else, and `wetPlace` decides. The shop shows only what suits the tank in view (`forSale`).
- **Clean water** takes the place of damp ground. It is `100 - soiling`, so mess and fish cloud it (`cloudRate`). One day without care stays above 50%. Below that, fish are uncomfortable and stop growing, and they never fall ill. One pour clears 40 points (`changeWater`). A filter costs 80 coins and keeps up by itself.
- **Fish.** `fishKinds` holds stickleback, minnow and bullhead. `homeFits` keeps them out of dry tanks and everybody else out of water. They are never thirsty. They lived one to a tank until Phase 48. `signatures` has no fish yet.
- **Catching.** The fourth trap (`FISHTRAP`) has a pool of its own (`fishPools`): all three at the Brook, two at the Quiet pool. `dwellers(spot, trap)` gives who can come. Other traps never bring fish, so older odds stay the same. It opens once six species are known (`fishOpen`).
- **Kept up with 23 species:** 124 cards (four for each fish, before the achievements, so the numbers of later cards moved by 12), six columns in the Moonlit album, five pages of statuses. The egg basket leaves out fish.
- **Hints.** News about fish is one of the ordinary tips (`fishTip`). A first version took every second beat, which hid half of the other tips for as long as it was unread. Do not give a tip a fixed beat unless it is urgent.
- `growsFood` fell over for a food that is in no aisle. It now gives the first food.
- `phase460.cjs` covers all of this.
- **Status sources:** all three are Least Concern. Stickleback assessed 30 May 2022 (fishbase.se/summary/2420), minnow 12 January 2024 (fishbase.org/summary/4661, eunis.eea.europa.eu/species/10031), bullhead 27 July 2023 (fishbase.se/summary/2439, iucnredlist.org/species/259224371/135085385). No world trend was found for the first two, so the game says so. The bullhead's comes from Swedish rivers (HELCOM). None is among the threatened species in Britain's freshwater fish Red List (Nunn and others, 2023, doi 10.1002/aqc.4014).
- **Fact sources.** Stickleback: Wildlife Trusts, NatureServe and USGS (nas.er.usgs.gov, species 702). Minnow: Wildlife Trusts, FishBase, the Global Invasive Species Database (species 1766, on Ireland) and Wikipedia on Schreckstoff, the alarm smell found by Karl von Frisch in 1938. Bullhead: Wildlife Trusts, GWCT (October 2020), JNCC (sac.jncc.gov.uk/species/S1163), Natural England (publication 111020, on numbers in a stream) and pubmed 31893567. British bullheads are sometimes called Cottus perifretum.

## Phase 45 · Twenty true habits

- Every one of the first twenty species has a third habit, like the twelve extra kinds in Phase 41. The words and places are in `signatures`, and each is drawn by its own function in `habits.js` (`habitArt`). `only` names the gender that does it (newt and glow-worm: females).
- **When:** every eighth stop (`signTurn`), against every fourth for the extra kinds. At every fourth, some personalities never reached the one stop where they do an ordinary habit. Each of the eight stops was tried with 800 combinations of species, nature and seed. The seventh delays no ordinary habit by more than a minute.
- **Seen:** `signPage` keeps `sign` on the species page, or under `kin` for species with several kinds. Older saves need nothing.
- The hint about a habit waits until three species are known.
- `phase450.cjs` covers all twenty.
- **Sources** for the facts: woodlouse (Spencer, Journal of Experimental Biology 31, 1954), snail (Wikipedia, Cornu aspersum), cricket (Robinson, antennal grooming in PMC4632583), ladybird (Weiss, 1913, and UC Agriculture), frog (Levine, Monroy and Brainerd, Journal of Experimental Biology, 2004), sand lizard (Surrey Amphibian and Reptile Group, from an ARC advice note), peacock (PMC3518204, on eyespots and sound), hedgehog (Wildlife Online), great crested newt (Country Living, March 2021, on UK newts), glow-worm (Natural History Museum), wood mouse (Stopka and Macdonald, BMC Ecology, 2003), toad (Wikipedia, Bufo bufo), ladybird spider (Buglife), gecko (Fulgione and others, Journal of Zoology, 2014), hermit crab (Benvenuto, Sartoni and Gherardi, JMBA 83, 2003), scorpion (Gaffin and others, PMC8537158), axolotl (Lauder and Shaffer, 1985), earthworm (Darwin, 1881). The moss sprite and ember drake are from stories, and their facts say so.

## Phase 44 · Family trees

- `state.tree` holds one record for every critter that has had an egg or was born to a pair: looks, traits, generation, name, `kin` (the numbers of its parents) and `went` (when it left). A critter holds only its record number, `tid`. Records are made when an egg is laid (`kinFor`) and when it hatches (`joinTree`). Critters caught in the wild have none until then.
- Parents always have lower numbers than their young, and `validTree` insists on it, so a tree cannot loop.
- At most `TREEMAX` (400) records are kept. The oldest who have left go first. A young one whose parent has gone shows a question mark there.
- **Pages:** `treeView` (grandparents, parents, one critter, young), `passedView` and `familiesView`. They open from the family line on a critter's Traits page, from a baby's page and from Old friends. A hint points to them once.
- **Passed down** is worked out from the looks and traits, because the game never kept which parent each part came from. If both parents have it, both get a heart.
- Reaching 3, 5, 8, 12 and 20 generations pays 40, 80, 150, 250 and 400 coins (`lineSteps`). It is paid at the hatching, or on opening Families for a line from an older save. Never from a drawing function.
- **Older saves** (`growTree`): young know their parents' seeds and names, so these are matched with critters at home and with old friends. Anybody else is `faint`, known only by name and drawn as a shadow.
- **Weather sounds:** rain and wind were short bursts of noise every 1.7 seconds, which sounded like a broom. Each is now one looping noise (`weatherAir`, `airs`) whose level drifts slowly and never reaches silence. Measured in a browser, the old rain swung by 28 dB and the new by 2 dB. The random breeze in calm weather is gone.
- **Naming a critter:** "9% chance" read like the odds of something about to happen. The page now has labelled rows for colour and traits, and colours everywhere are given as "1 in 11" (`oneIn`).
- `phase440.cjs` covers all of this.

## Phase 43 · Patient traps

- **Why:** the user wanted a trap that can catch somebody at any moment within three hours, with odds that climb, and a clock that counts up. Catches already came at a hidden random moment, but the countdown to two hours hid that.
- `WINDOW_MS` is now three hours. `chances().rate` still means the chance within two hours (`RATE_MS`), so trap, bait and spot matter as before. `chanceBy(rate, ms)` is the chance after any time, and grows with the power `CLIMB` (1.5). `catchTime` turns a random number into the moment. `fullRate` is the three hour chance that pages show, 70 to 99%.
- A typical trap catches 13% of the time in the first half hour, 33% in one hour, 68% in two and 88% in three. The average wait for a catch is 55 to 92 minutes (it was 60), and far fewer traps come back empty.
- `trapOut` and `trapClock` give the time out. `trapBar` draws six steps that climb, and `trapMood` names the step. They use only the time that has passed. Quick traps say that they are sure to work.
- Empty traps set by an older version still end after two hours, and stay valid.
- Partner trips use the same curve: 85% in two hours, 97% in three.
- **New kinds and pairs.** The user asked if repeats of a different kind would make pairing harder. Only the same kind can pair, so the rule from Phase 42 (`rollBreed`) now waits while somebody of that species is `single`, at home or in the carrier. A partner trip always looks for the same kind.
- Middle of 14 simulated runs, against 0.42.0: species found by day 14 stay within one, first pairs are the same or sooner, and the first extra kind comes on day 6.6 with three visits a day (4.0 in 0.42.0, 9.8 before that).
- `phase430.cjs` covers all of this.

## Phase 42 · The first two weeks

A check of the pace after ten updates, with `tools/balance.cjs`, a played first hour and frame times. No new features.

- **Found: once-a-day players had unwell critters.** Health averaged 60, and a cricket reached 0 by day 8 although it was fed, watered and cleaned at every visit. Its dish ran dry in the day, which cancelled the protection of scraps, and a day of chores counted as filth. A full meal protected less than scraps did.
- **The rule now:** hunger and thirst only harm once `p.low` reaches `WARN_HOURS` (24), the same moment the leaving warning starts. Filth (comfort below 10) has its own count, `p.grim`, with the same limit. Three days without care still ends in an adventure. This replaces the scraps rule (`kept`) in Phase 34. `scrapAt` now only times the next scraps.
- **Found: one trap a visit was too slow for them.** They met 8 species in two weeks. The first ordinary trap of a day (`dawnTrip`) now takes up to `DAWN_MS` (two minutes) and always works. `wild.dawn` holds the day it was used, and the trap has `dawn`. A new game's first day already has two quick traps, so it starts on the second. Partner trips do not use it up. It is guaranteed inside `oddsAt`, so every page shows the right odds.
- **Found: the newer kinds came late.** The first repeat of any species with kinds now always brings another one (`rollBreed`). After that the odds are as before.
- **Found: short breaks.** While you were away opened after one minute, even with nothing to say. Under `BREAK_MS` (30 minutes) it needs an icon from `bigNews`.
- **Drawing.** Large tanks took three times as long as small ones. `still` draws an unchanging picture once per tank and copies it: the hills, the trees behind the glass and the ground. `groundKey` must hold everything the ground's look depends on. Nothing that moves or reads `T` may go inside. Frames have 35 to 50% fewer shapes, a large tank takes about a third less time, and the pictures match 0.41.0 pixel for pixel.
- The build now stops if two functions share a name, because the second quietly replaces the first.
- **The simulator** is up to date with everything since 0.34. Partners it fetches now join their mate, kinds nobody has kept get a home first, and it watches habits, buys lamps and counts cards.
- Middle of 14 simulated runs, before and after: a once-a-day player meets 12 species in two weeks (was 8), three visits a day 17 (was 15), and many visits 19 (the same). First pairs, adults and bays 2 and 4 come when they did. Everyone's health stays near 100 on one visit a day.
- Still slow, on purpose: a once-a-day player meets the first extra kind around day 14 and the first habit around day 21.
- `phase420.cjs` covers all of this.

## Phase 41 · A tune and twelve habits

- **The music has a theme.** The user asked for a repeated melody that stays in the head, in the same soft style. This replaces the note in Phase 39 that tunes hardly ever repeat. `theme` holds it bar by bar, once in four beats and once as a waltz for the shop. The hook is its first two bars.
- Every mood plays the same notes with its own speed, voice and order of parts (`moods`). Only the bridge (two of them), the quiet notes underneath and tiny differences in touch change. The voices, volumes, seasonal keys and long quiet spells are as they were. The music box in the shop plays the theme too.
- **Fixed:** the evening mood never played, because it waited for a time of day called Evening. `clockPhase` calls it Dusk.
- **Twelve habits** (`signatures`), one for each kind after the first. Every fourth stop is for the habit (`signTurn`) when the tank has a place for it, so it takes under a tenth of the time. Motion then has `action` 2, and `sign` runs from 0 to 1. Hungry, thirsty and sleeping critters do not do it.
- `signArt` draws the habit and the critter. `turned` turns a sprite by a quarter, so every pixel stays square. `p.pose` holds a butterfly's wings still.
- Seeing one sets `log[species].kin[kind].sign` to the time. The page shows a fact, or a clue about what the tank needs. The first photo of a habit pays 5 coins: `act` is 2, and `paid` holds 3, 4 or 5 for the three kinds.
- The moor frog only does it as a grown male in spring, when his skin is blue. A Moonlit one never looks blue, so it does not count.
- **Two notices for rare kinds** (`rescues`), listed after the seven in `pins`. They are plain groups with a title and a reward, so they count every release of that kind from any home, and their graphs did not change. `reserve.rescued` stops a reward being paid twice. Releases from before this version count when the reserve is next opened. The frog and butterfly notices still count these kinds as well. The next goal never waits for a rare kind unless the player follows its notice.
- `phase410.cjs` covers the theme, every habit, clues, photos, notices, goals and saves.
- Sources for the habits: zebra spider, Natural History Museum, Buglife and Animal Diversity Web. Wasp spider, The Wildlife Trusts and Buglife. Garden spider, British Arachnological Society (orb webs) and Zschokke 2010. Common lizard, wildlifeonline.me.uk and Naturalis. Wall lizard, Naturalis and Government of Jersey. Green lizard, Naturalis and lacerta.de. Small tortoiseshell, Hampshire and Isle of Wight Wildlife Trust. Large blue and swallowtail, Butterfly Conservation and ukbutterflies.co.uk. Pool frog, Amphibian and Reptile Conservation and Froglife. Tree frog, Naturalis. Moor frog, Discover Wildlife, Museum für Naturkunde Berlin and AmphibiaWeb.

## Phase 40 · Moonlight lamps

- **An optional light for one tank**, bought for 40 coins in Tank status. `t.moonlamp` is `{on}`, optional, checked by `validLamps`, and kept by Refund build and by a larger tank.
- **It only helps the player see.** Several night critters like a dim tank, so the lamp never enters `stats`, and so never changes light, warmth, comfort, growth or sleep. `phase400.cjs` compares 30 hours with and without one.
- **It shines from 9 pm to 6 am** (`lampLit`), the hours when `clockPhase` is Night. `lampGlow` replaces the night tint on the floor, and `lampRings` lights the ground under anyone who is awake. The small tank on the shop floor shows the beam too.
- It is not Moonlit. The rays and sparkles of a Moonlit critter are drawn on top, and the panel says the lamp makes nobody Moonlit.
- **One hint**, at night, for somebody who is up in a tank without a lamp. `state.lampSeen` ends it once the lamp's page has been opened.
- **A new history icon must be added to the list in `validGardenBook`**, or the save is refused when it is next opened.

## Phase 39.2 · One file for each area

- **The game is written in `src`** and joined by `tools/build.cjs` into `dist/index.html`, still one page that works offline. Older notes that say to edit `dist/index.html` mean the right file in `src`.
- **Nothing was rewritten.** All 1,793 statements kept their exact text, and everything that runs while the page loads kept its order. Only functions and plain values moved.
- **`ORDER` in `tools/build.cjs` matters.** Functions can be in any file. A value that is used while the page loads must come first.
- `dist/index.html` is still committed, because GitHub Pages serves it. `guide.cjs` fails if it was not built from `src`.

## Phase 39.1 · Neat and tidy, and a guide that is quick to use

- **`AGENTS.md` is now one short page** with a table that leads to the right code, notes and suites. This history, `docs/GAME.md` and `docs/NEW-CRITTER.md` hold the rest, word for word. "This guide" and "above" in older sections mean the old single file.
- **`tools/test.cjs`** runs the suites side by side, here and on GitHub. The publishing checks used to run one at a time and took 13 minutes.
- **`tools/spill.cjs`** makes a suite fail when text runs out of its box. A player found two such lines in Raising a family.
- **The rain barrel** (`rainBarrel`) is seen from a little above. Its boards, hoops and base bend down in the middle by the same curve as the open top. Keep that view for anything drawn beside it.
- `phase391.cjs` covers the barrel, the shop's descriptions and the pages for families and water. `guide.cjs` covers `AGENTS.md`.

## Phase 39 · Soft music

- **The game writes its own music.** There are no audio files. `compose(mood, shift)` returns a plain list of notes and is safe to test without sound. `playMusic` runs every frame and books only the notes due in the next second. `sing` plays one.
- **Moods** are in `moods`: day, evening, night, rain and shop. The mood is chosen when a piece starts and never changes halfway. The season moves the key.
- **It must never become tiring.** Tunes use five notes over soft chords, stay quiet and slow, and hardly ever repeat. A piece lasts one to two minutes. `quietTime` leaves at least 35 seconds of silence after it, and longer with each piece in one sitting. Keep those silences.
- **Three volumes** in `state.sound`: `music`, `nature` and `fx`, each from 0 to 3. The field is optional and starts at 2, 3 and 3. Every sound goes through its own gain in `buses`. Anything made inside `outdoors` uses `lane`, so calls and rain count as nature while taps and rewards count as fx. `state.muted` still closes all sound.
- **The speaker** opens the `sound` panel. The same spot then mutes everything, so tapping twice is the quick mute. Settings opens the same panel.
- The shop's music box stops the current piece and holds the next one back.
- **A page for each kind.** `detail` can hold any kind's id, such as `Pool frog`. `log[kind].kin[id]` keeps each kind's latest name and look, first day, trait and bond, and `kinOf(id)` reads it. Growth, observations, ribbons and keepsakes are still shared by the species.
- **Photos** of a species with several kinds have `sort`, and each kind keeps four. `fillKin` sorts older photos by date or name. One that cannot be worked out has no `sort` and stays with the first kind. Never guess.
- **112 cards.** `cardIds` now ends with `Pool frog:0` and so on for the twelve extra kinds, and `star:all frog` and so on for each full set. Add new cards at the end, so numbers never change. The folder shows them on a Kinds page between the species and the achievements (`starPage`).
- **Moonlit.** Each species still counts once. `moonFace(k)` is the kind that was first found Moonlit, used in the album, on its card and as its statue. `state.moon.face` records it when it is not the first kind.
- **Notices count every kind** of their species. Each graph still follows only its own kind, through `storyEvents`.
- `phase390.cjs` covers the music, volumes, sound panel, kind pages, photos, older saves, cards, Moonlit kinds and notices.

## Phase 38.1 · New ground

- **Grounds** are listed in `grounds`: soil, sand, coir, gravel and bark chips. **Use `loamy(a)` for anything that means soil.** Coir counts as soil everywhere (`c.soil` includes it), grows grass, makes humus and stays damp twice as long. Gravel takes 2°C off once four tiles are down. Every three bark tiles add 1 cover. Only soil and coir hold water. `groundInk` has the colours of each ground.
- **New plants and shelters** are ordinary `furnishings`: nettles, sage, thyme, milk-parsley, cotton grass, ivy, cork and cobbles. New stock always goes at the end of `stock` or `furnishings`, because the save check looks at the first 13 supplies by position.
- Every new plant is in at least one critter's `diets`, and phase5 insists on it.
- They go on sale with the second wildlife area (`arrivals`), so a new shop has the same eight basics as before. An item one of your critters likes best is always on sale.
- **Each extra kind has a favourite** in `kindLikes`, which takes the place of its Decor like. Where it can be, it is true to life: nettles for small tortoiseshells, thyme for large blues and milk-parsley for swallowtails, all from the sources in Phase 38. The first kinds keep their old tastes.
- A tank no more than 2°C too warm is told about gravel before a cooler. Item names shown on shop tiles must be 39 pixels wide or less.
- `phase381.cjs` covers the shop, each ground, favourites, older saves without the new bags, undo, and mixed floors at seven sizes.

## Phase 38 · Four of a kind

- **Spiders, lizards, butterflies and frogs each come in four kinds, and every kind is a real species.** `breeds` lists the three extra ones. `p.kind` is still the group (`Frog`). `p.breed` is 1 to 3 for an extra kind and is left out for the first one, so every critter from before 0.38.0 stays exactly what it was. `validGenes` turns away anything else.
- `idOf(p)` gives the id to look up in `sprites`, `redList`, `nature`, `hide`, `tints`, `groups` and `reserve.homes`. `baseOf` and `breedOf` go the other way. **Homes, food, needs, habits, games, eggs and temperature always come from `p.kind`.** A kind never needs its own care rules.
- **Names.** `kindOf(p)` is the name to show. The first kind is just "Frog" until another kind is found, and then "Common frog". Saves keep names to 12 characters, so fallbacks there use `p.kind`.
- **Finding them.** `rollBreed` always gives the first kind until that critter is known. After that any trap that can catch the critter may bring another: weight 45 for the first, 20 for each one still to find, 13 for each one found. A new kind pays 25 coins and all four pay `SORTPAY` (100) more. `state.sorts` keeps when each was found and whether it has been met Moonlit.
- **Pairs.** `sameKind` guards pairs, partners and young. The partner search brings the same kind, and young are always the kind of their parents. Coats, markings, shades and Moonlit work on every kind as they do in Phase 36.
- **Colours.** Kinds have natural colours in `tints`, which a coat replaces. A grown male moor frog is blue in spring only.
- **Reserve.** Every kind has its own status, map, facts, habitat work and graph, so there are 30 real species in `groups`. Letting one go helps that kind alone. Since 0.39.0 the seven notices count every kind of their species.
- **The Kinds screen** (`sortsView`) is the fourth tab in the Reserve. It opens at four species, with a card, once one of the four critters is known. Kinds not found yet stay secret everywhere.
- To add a kind: art of the same size as its group (and a rest pose for butterflies), `lids`, `tints`, a `hide` override if its body differs, sourced `redList` and `nature` rows, a `workNames` entry and a `reserveSpots` place. Kinds are fixed at four a group because the Kinds screen, the rewards and `rollBreed` count on it.
- `phase380.cjs` covers art, colours, chances, rewards, pairs, young, old and damaged saves, Moonlit, stories and every page at seven sizes.

| Kind | Status shown | Source, read from search results on 28 December 2026 |
| --- | --- | --- |
| Garden spider | Least concern, Germany | Rote-Liste-Zentrum. Range: araneae.nmbe.ch. Swiss fall: PMC7240396. Size: Wildlife Trusts, British Spiders |
| Wasp spider | Not evaluated | No assessment was found. Spread and size: British Arachnological Society, Buglife |
| Zebra spider | Least concern, Great Britain | British Spiders recording scheme, NBN Atlas. Facts: Kent Wildlife Trust |
| Common lizard | Least concern, 2010 | EUNIS on the Red List, Wildlife Trusts, BTO |
| Wall lizard | Least concern | EUNIS, Wikipedia. Jersey: gov.je. Diet: Urban Naturalist notes 9 |
| Green lizard | Least concern, 2009 | IUCN Mediterranean, Wikipedia. Range and Jersey: Naturalis. Reports of its trend disagree, so it says Not known |
| Small tortoiseshell | Near threatened, Europe 2025 | Butterfly Conservation Ireland on the European list. Great Britain listed it as least concern in 2022. Fall of 86%: JNCC 2024 |
| Large blue | Near threatened, Great Britain 2022 | Butterfly Conservation. It is endangered in Europe. Return: University of Oxford, Sussex Research Online |
| Swallowtail | Vulnerable, Great Britain 2022 | Butterfly Conservation, Norfolk Wildlife Trust. It is least concern in Europe |
| Pool frog | Critically endangered, Great Britain 2021 | Amphibian and Reptile Conservation. Range: AmphibiaWeb. It is least concern worldwide |
| Tree frog | Least concern | Latvian red list project page, AmphibiaWeb |
| Moor frog | Least concern, 2009 | AmphibiaWeb, Discover Wildlife |

## Phase 37 · Real lives, your story

### Fact pages

- A species page (`redView`) has three tabs. **Status** is the old Red List card, **Home** is a map of its native home, and **Facts** has its size, food and numbers. Creatures from stories have no Facts tab. Their map shows where the stories come from.
- `nature` holds it all: scientific name, size, food, trend, where that trend was measured, what is known about numbers, native home, a note, the map areas and which close-up to use. **Never guess.** Use `none` (Not known) or `mix` (Mixed news) when sources are missing or disagree.
- `maps` holds three small grids drawn by `tools/maps.py` from Natural Earth's public domain outlines. Areas are lists of country codes with optional limits. `~` marks coastal sea and `@` marks one spot. `nativeAt` decides each square and `rangeRuns` caches the result. No borders are drawn. The areas are rough sketches of published ranges, good to a country or so.
- For a species outside Europe, add a close-up in `tools/maps.py` and name it as the last item of its `nature` row.

| Critter | Trend shown | Source, read from search results on 28 December 2026 |
| --- | --- | --- |
| Woodlouse | Not known | Size: British Myriapod and Isopod Group. Range: Animal Diversity Web, Global Invasive Species Database |
| Snail | Not known | Range: Global Invasive Species Database and Wikipedia. Some genetic work suggests it began in North Africa |
| Cricket | Rising in Britain | BBC on the 1980s low. Natural England on reintroductions, though its counts of today's groups disagree. Size: orthoptera.org.uk |
| Ladybird | Steady in Britain | Buglife. Czech falls from a comparison of Czech and UK monitoring (NORA 511646). Size, North Africa and North America from general knowledge, not confirmed |
| Frog | Steady worldwide | A secondary summary of the IUCN entry. Ranavirus falls from a species summary in the same search |
| Sand lizard | Falling worldwide | Secondary factsheets quoting the IUCN. 76 releases and 65% success: Oxford University Press case study, 2012. Size: BTO guide |
| Butterfly | Mixed news | UK Butterfly Monitoring Scheme on its spread north. 2026 study of south-west France on losses. No clear UK long-term figure was found |
| Hedgehog | Falling across Europe | Mammal Society on the 2024 IUCN change. 1.55 million, 879,000 and 522,000: State of Britain's Hedgehogs and the Mammal Society |
| Newt | Falling worldwide | IUCN Red List, assessed February 2023. Ponds: AmphibiaWeb |
| Firefly | Falling in Britain | Gardiner and Didham 2020. Size: Woodland Trust |
| Field mouse | Steady worldwide | Education factsheets quoting the IUCN. 39.6 million: Mammal Society 2018, quoted by Discover Wildlife |
| Toad | Falling in Britain | Froglife, 41% since 1985. An earlier study gave 68% over 30 years. Western toads (*Bufo spinosus*) are left off the map |
| Spider | Rising in Britain | Buglife project page. Size: Danish Spiders |
| Gecko | Steady worldwide | IUCN assessment of 2008. Spread in France: Herpetological Journal 2024. Size from general knowledge, not confirmed |
| Hermit crab | Rising in Britain | Marine Biodiversity Records 2020 |
| Scorpion | Not known | Wikipedia. The Sheerness figure has no survey behind it, so call it a rough guess |
| Axolotl | Falling in the wild | IUCN 2019 through San Diego Zoo. Fewer than 1,000: Conservation International |
| Earthworm | Falling in the UK | Barnes and others 2023, all UK earthworms together. Always say "estimated" |

### Your story

- Every one of the 18 real species now has a graph. `groups` lists them: a notice where there is one, or a plain group marked `free`. **The line starts at the real status and follows the real trend.** The first release ends the drift, and every release or habitat job lifts it. `storyAt` and `storyAlone` work this out from dates in keepsakes and `workDates`, so nothing is simulated.
- Heights run from 0 to 6: the five Red List categories, then Thriving, which is the game's own. A species nobody has assessed starts halfway and the page says so. That is a starting point for the story, not a category.
- **The story never changes `redList` or `nature`.** Each graph says it is a story and not real counts, and has a Real life button. Keep both.
- Reaching a better status for the first time pays `STORYPAY` (50) coins a step. `storyCheck` finds the steps, `reserve.best` remembers them, and `reserve.ups` keeps the news until the player opens the reserve (`betterView`).
- All 18 can have habitat work. A group without a notice needs three releases first, and its dates are kept in `reserve.care`.
- The reserve's own levels are now Rare, A few, Growing and Thriving, so "Critical" only ever means the Red List category. Notices and headcounts work as before.
- `phase370.cjs` covers facts, maps, starts, trends, good news, work, older and damaged saves, and every page at seven sizes.

## Phase 36 · Every one is different

- **A look is four numbers.** `p.look` is `[pattern, marking colour, shade, detail]`, indexes into `patterns`, `inks`, `shades` and `details`. Shade 2 is the usual coat. `validLook` checks it wherever a critter is saved: tanks, carrier, eggs, old friends and scrapbook pages.
- **No look means plain, for good.** Critters from before 0.36.0 have none, look exactly as they always did, and are never given one. Traps and eggs that were already waiting get a look when they open.
- **Drawing.** `petSprite` colours the sprite with `furOf` (coat, then shade), then `markArt` paints the markings on top. The sprite itself is never changed. `p.seed%LAYOUTS` places the markings, so two Spotted critters differ. Poses drawn with their own sprite (curled hedgehog, hidden crab, stretched worm) call `markArt` too.
- **`hide` needs a row for every species:** the coat keys that can carry markings, the `body` boxes, the `mask`, the `star` and the `feet`. `phase360.cjs` fails if any pattern or detail would draw nothing, leave the body or cover most of it. The four front-facing species in `facing` are marked the same on both sides. The moss sprite has no mask.
- **Chances** are in `lookOdds`, each row out of 100. Plain is the commonest pattern and Lined the rarest. Mask is the rarest detail. Looks never change stats, prices or odds.
- **Young** take each part from one parent separately: 42% each, and 16% something new (`childLook`). A parent without a look may pass on markings it was hiding.
- **Moonlit** fur ignores coat and shade, and its markings always glow gold with a slow pulse. Masks stay dark. The real colours are kept, passed on, and shown by See its real colours.
- **The look page** (`lookView`) opens from the underlined coat line on a critter's page, in the carrier and on a baby's page.

## Phase 35.1 · Play offline

- The user asked whether an hour played without a connection could be lost when it came back. It cannot: the save has always been on the device and is never sent or fetched. This release makes the page itself open offline too. There is no cloud save, and the user plays on one device.
- `dist/sw.js` keeps the page, icons and manifest. Online, the newest page wins. With no reply, a bad reply or a wait over 2.5 seconds, the kept copy opens and the new page is kept for next time. It never touches saves. Other projects share this address, so it may only remove caches that begin with `tiny-habitat-`. `SHELF` in the game must match its cache name.
- **`dist/version.json` must hold the same version as `VERSION`** or players are never offered the update. `phase351.cjs` checks it. The game looks once an hour, offers a new version once, saves, fetches the whole page, checks it really is that version, and only then reloads.
- **Two open copies.** The newest one opened, or returned to, writes its id to `tinyHabitat.tab`. `save` checks `mine()` first, so another copy can never write. It shows Open in another tab, and `takeOver` reads the save again. Never write the main save except through `save`.
- **Play offline** is in Settings. On an iPhone or iPad the Home Screen app has its own storage, so the page walks through moving once with a backup file. `tinyHabitat.moved` is kept outside the save so it never travels with it, and brings a reminder in the old browser. A new game has Bring my game on the front page.
- In the iPhone app, Export save uses the share sheet. Cancelling it does not count as a backup.
- `WEB` is false in tests and for a page opened as a file, which turns all of this off. Service workers have not been tested on a real iPhone.

## Phase 35 · A simpler menu

- More has ten tiles instead of twenty. Nothing was taken out of the game.
- `hubs` describes the three places with tabs: **My shop** (Shop, Goals, Decor, Visitors), **Collection** (Cards, Moonlit, Finds, Friends) and **Reserve** (Reserve, Graphs, Status). A row holds the name, its `menuInfo` row, its panel, how to open it and why it may be closed. Add a tab by adding a row and using `hubBox` for its panel.
- `hubBox` replaces `modalBox` on those panels. The title and tabs stay in one place on every tab, and only the bottom edge moves. The most it can hold is `HUB` (345) tall. Tab labels for tests and screen readers end in " tab".
- `menuInfo` still has one row per tab, so tabs open one at a time in a new game as before. A tile opens with the first of its tabs and lands on the first open one. New and red marks show on the tile and on the tab.
- Tabs of one place are `twins`, so changing tab never adds a step to the Back arrow.
- The guide is only in the Field book and the daily routine is in Care. Their `menuInfo` rows stay, because saves list them.
- Choosing a card for a frame uses the same folder without tabs.
- **Empty bays.** Tapping one used to show the front page again, with a green Buy button even when the player could not pay. The user found this confusing. `newTankView` now shows the price, what they have and how many more coins they need. Opening a bay leads to it. A save left on an empty bay opens on the shelf.
- `phase350.cjs` covers all of this at seven sizes.

## Phase 34.2 · Bait in jars, and bay 2 without the wait

- The `jars` panel shows three glass jars on a shelf: soil and tunnels for worms, a sprig in water for aphids, and a twig with fruit for flies. `baitJar` draws one, and `jarLife` draws up to seven of what is inside. The paper label has the real number.
- `jarPick` is the chosen jar. `openJars` clears it, and the panel then picks a jar this resident eats from, with something in it if there is one. Tapping a jar sets `jarTap`, which makes everything inside hop.
- The card below shows who eats that bait. Species not met yet are silhouettes. Its button feeds the resident or says why it cannot. The label for screen readers and tests stays `Feed Worms`.
- **Bay 2 has no 24-hour rule any more.** The user asked for this. `bayGoal(1)` is `homeDone()`, or an earned Settled in for older saves. Simulated players open it half a day to a day sooner, and reach about as many species in two weeks.
- `madeFriends` used to ask `bayReady(1)`. It now asks for the Settled in award, so menus still open one at a time. The bay 2 goal leads to the Bays shelf until Goals is open.
- `phase342.cjs` covers every species with every jar, buying bay 2, the menus and older saves.

## Phase 34.1 · Water that goes down

- `a.w` still counts whole pours and `a.dry` is still when the next one is gone. `drinkSome` moves `a.dry` nearer by `DRINK` (half an hour) for each critter that drinks, whether by itself, by hand or at breakfast. Nothing new is saved.
- A dish for one lasts about 21 hours at 20°C instead of 24, and a little less for a pair. An hour per drink was tried first. Someone who only plays late in the evening then found thirsty critters on 65% of visits instead of 30%. With half an hour it is about 53%, with the same health.
- `waterLevel(t,a)` gives the level with its fraction. `dishLook` picks `dish`, `dishHalf` or `dishLow`, on the tank and on the item page.
- A dish can be topped up for one pour once it is at `TOPUP` (75%) or below. Ponds still take whole pours. Packing up a dish that is under half full gives no pour back.
- `waterLasts` estimates how long is left, counting the drinkers of the first dish or pond, since that is the one they use.
- `phase341.cjs` covers this. `tools/balance.cjs` reports thirst on arrival.

## Phase 34 · Real meals

Feed and Drink use what the player has. Adam asked for this, with free scraps and a sip as the safety net.

- **`care` only does the eating.** `giveMeal(t,id,i)` and `giveDrink(t)` pay first, then call it. Anything a player taps goes through those two. The pet games, the timed feeder and tests may call `care` directly.
- **`mealRows(t)`** lists the choices, and `feedView` (panel `feed`) draws them. `openFeed` is the only way in. The pick is held in `serving` until the food is put down, so nothing is used before that.
  - Live bait: a full meal, one from the jar, only for species in `baitKinds[].eats`.
  - Food from its tank: a full meal. It takes the ripe tile `foodTile` would pick, which then grows back.
  - Foraged scraps: always free, fill to `SCRAP` (55) and come round every `SCRAPWAIT` (2 hours). Hunger empties a critter from 55 in about two hours, so a longer wait would leave it with nothing.
- For a day after scraps, hunger alone does not lower health (`kept` in `thrive`). Without this, people who play once a day saw average health fall from 75 to 48. Thirst and dirt still count.
- The first meal of any critter is free and goes straight to the tank.
- **`drinkFrom(t)`** gives the next source: its dish or pond, the shop's first free drink (`state.drunk`), the barrel or a jug (Phase 84), then a sip to `SIP` (50). A scorpion drinks from its prey. `drinkNote` puts it on the Care button.
- **Breakfast** uses the same meals and water. `t.plate` holds how full each will leave them. Without one, both are full, which is how older saves read.
- **A treat** is a snack: 20% food and full fun, once every `TREATWAIT` (4 hours). It used to be a free full meal.
- A pair shares one meal and one pour. `scrapAt` is set on both, so swapping them does not reset the wait.
- `untilNext` never waits longer than one full round, so a clock that was moved back cannot lock anything.
- In simulated play the pace of collecting stayed the same. Gifts and games pay about a third to a half less, because half a meal is not enough for a gift. Growing food and raising bait earns that back. `tools/balance.cjs` counts meals and drinks by source. It never raises bait.
- `phase340.cjs` covers all of this for every species.

## Phase 33 · Families sooner

The aim is that a new player meets a pair and a baby in the first few days, before the later areas compete for attention.

- **Partner trips.** `seekPlan(t)` says whether a lone resident can look for a partner, and where. It must be a named adult, not an elder, of a species that comes to traps in an open area, and the shop must know two species. `setSeek` sets the trap with the resident's own bedding, so it uses no bait. Only a grown critter of the same species and the other gender can come.
- The first search is short (`SOON_MS`) and certain. Later ones succeed `SEEK` (85) times in 100 and take up to two hours, like any trap. `state.wild.seeks` counts them.
- `pair` on the trap, and `meant` on the catch, hold the seed of the resident it is for. `seekFor` and `meantFor` find that resident, and must cope if it has gone. `settle` clears `meant`. **Take it to...** on the catch screen and `takeHome` bring them together.
- It starts from **Find a partner** (`pairView` and `seekCard`), the heart on the trap screen, or the hint (`seekHint`). The hint only asks until a shop has had its first pair or search.
- **The first family** is quick and certain. `firstPair()` is true until the first egg, which brings the incubator. Courtship then takes `FIRSTCOURT` (2 hours), the egg is sure, and it needs `FIRSTEGG` (1 hour) in the incubator with one turn ready. Read `courtTime()` and `eggChance()`, never `COURT` or `eggOdds` alone, when showing or running courtship.
- The very first critter of a new game is already grown.
- **Areas.** Heather hill opens at 9 species, the Rocky shore at 12 and the Deep wood at 14. They were 8, 10 and 12 until 0.33.0. `state.far` keeps whatever an older save had open (5 is the Deep wood), so nothing ever closes. Ask `openAreas()` and `talesOpen()`, never the species count.
- `freshName` never suggests a name that somebody in the shop already has.
- `loop` books the next frame before it draws, so one bad frame cannot stop the game.
- In simulated play the first pair came on day 0 to 2 instead of day 5 or later. People who play a few minutes a day find about two fewer species in two weeks, because some trips look for a partner. `tools/balance.cjs` makes partner trips too.
- `phase330.cjs` covers all of this. Older pair tests give the shop an incubator first, so they check the ordinary rules.

## Phase 32 · Families

### Growing up at home

- A baby that hatches while both its parents share a tank joins them there as `t.young`, and stays for `FAMILY` (2 days). `nestFor` finds the tank. `childOf` gives an egg its parents' seeds in `folk`. Eggs from before 0.32.0 match by name.
- It goes straight to the carrier, as before, if its parents have moved apart, if it came from a wild egg, or if they already have a baby with them.
- `raise` runs inside `advance`. The baby needs nothing and nothing can harm it. Its hours count towards growing up, unless the tank is too warm or too cold for it. After a day `learnHabit` gives it a parent's habit in `learnt`. Read habits with `habitNo`, never from the seed.
- After two days `freeYoung` moves it to the carrier and marks it `flown` until the player opens it. If the carrier is full it waits with its parents, safe but no longer growing.
- The pair wait. `courting` and `pairStatus` must both say so while `t.young` is there. The player asked for this.
- A baby never stays alone. The last parent to move out or go home to the wild takes it along to the carrier, and cannot leave without room for it. Parents who go exploring take it in `t.gone.young` and bring it back.

### Showing it

- `youngAt` places the baby. It walks in a parent's footsteps 0.8 seconds behind, changes parent every 40 seconds, and hurries to catch up rather than jump. `footsteps` is not saved. The tank and the small views each keep their own.
- It naps between its parents, joins their moments and meals, and is fed by them every 30 seconds.
- `youngView` (panel `young`) is its page, with its time left, habit, growth, traits and name. `familyView` explains families once, then `state.family` is set. Open either with `openYoung`.
- The shelf seen from the shop floor is too small to show the baby.
- `phase320.cjs` follows every species for 70 seconds, then covers growing, waiting, neglect, moving out, older eggs, pages, reports and saves.

## Phase 31 · Pairs together

### Moments

- A pair shares five moments: play, a meal, sleep, the species' own way of showing affection, and a stroll side by side. `duoWays` gives each species its game, the style of its affection and that affection's name. A new species needs an entry, and no two share a name.
- `duoNow(t)` says which moment is on, from `T` alone, so the tank, the shelf and photos agree and nothing is saved. One comes round every 26 seconds (`DUO`) and lasts 9.5. New friends skip every other turn. Later steps skip every third. Photo mode skips none.
- `duoPlace` gives each of the two its place, and `joined` blends them in and out of their ordinary movement at the end of `motion`. The one with the lower seed leads, so swapping who is shown changes nothing. Keep both inside the glass, and never let them jump.
- A tap, a stroke or something to look at ends a moment gently. There are none while either is hungry, thirsty, ill or sulking, or while the player is playing a game with them.
- `beside` reads where the host would be without a moment. Do not pass it the blended position, or the partner jumps.
- `feast` brings both to the bowl after a meal or treat. It is not saved.

### Friendship

- `pals` on each critter holds its last four partners by seed, with the time spent together. It belongs to the critters, so it survives a move, and it never goes down. Nothing may lower it.
- `befriend` runs inside `advance`, so time away counts the same. It needs both fed and watered, and runs twice as fast while both have fun. `PALS` gives the steps: Close at 1 day, Inseparable at 5.
- Sleeping together and affection need Close. Side by side needs Inseparable. Each step adds 4 points to the egg chance.
- `t.closer` marks a new step for the hint and the away report until the player opens the page. Pairs from before 0.31.0 start Close if they had already tried for an egg.

### Pages and photos

- `duoView` (panel `duo`) shows one species. Open it with `openDuo`, from the pair page, the species page in the Field book, or a hint. `e.duo` lists the moments seen, `e.duoPaid` those photographed, and `e.close` the closest any pair has been.
- The first photo of each moment pays 10 coins. A photo keeps its moment in `pic.duo`.
- `phase310.cjs` checks every species frame by frame at each step of friendship, along with taps, meals, sleep, photos, pages at seven sizes and saves. It is the slowest suite, at about 45 seconds.

## 0.30.1 · Tidy-up

- **Almanac.** The map has one sign (`almanacSign`). It leads to the weather, the season and night critters, with tabs between them (`almanacTabs`). `almanac()` lists the pages that are open and which are unseen, and the sign shows at most one New mark for all of them. Add another guide page there. Do not add a second sign or button to the map.
- **One mark for each critter.** On the map, `goodMark` is a green arrow for anyone easier to catch now, for any reason (`easyNow`). The odds page gives the reasons.
- **Pacing.** In a new game, places under More with an introduction open one at a time (`paced`). The next waits until the last has been visited, or for `PACE` (two hours). `menuShut` then says which to visit first. The counter, the carrier and the incubator never wait, because the player needs them at once. A new place needs an entry in `menuInfo`, and is paced by itself.
- **Redrawn art.** Woodlouse, cricket, ladybird, sand lizard, newt, firefly, and the twigs, leaves, dish, lamp, rock and moss. A critter sprite can be up to 22 pixels wide. Its open eye is `wk` over `kk`, and `lids` closes it.

## Phase 30 · Seasons

- **Calendar.** `seasonOf(n)` follows the player's own calendar for the northern half of the world: 0 spring (March to May), 1 summer, 2 autumn, 3 winter. `seasonEnds` and `seasonKey` go with it. A winter runs over new year and has one key. Always pass a time when drawing something that is not now.
- **Look.** Land is drawn once, in summer colours, and recoloured. Wrap drawing in `inSeason(fn,s)`, and `foliage('leaf name',fn)` picks a ramp from `seasonInks`. Use `foliage('fir',fn)` for evergreens and `undyed(fn)` for skies, people and props. All of them put the colours back afterwards, even after an error. Only `rect` recolours, so draw land with helpers built on it. Critters and tanks are never recoloured.
- `drift` draws petals, seeds, leaves or snow. Cloudy spells in winter show falling snow and are called Snowy, but still count as `cloud` in the rules.
- **Favourites.** `seasonLikes` gives each species that comes to traps one season. It weighs `SEASONBOOST` (1.5) more then, next to `SKYBOOST` in `chances`. The chance of catching anybody stays the same, and nobody is ever locked to a season. A new species that comes to traps needs an entry.
- **Finds.** `seasonFinds` holds sixteen, numbered season times four plus 0 to 3. `seasonFind` is the only test for one lying on the map. It picks an open tile, waits until it is picked up, and the next comes `FINDDAYS` (3) calendar days later. Each pays `FINDPAY` coins. Missed ones come back the next year.
- **Prizes.** All four finds of a season earn its piece in `seasonPieces` (laid out like `giftPieces`, drawn by `seasonArt`) and its card.
- **Data.** `state.season` holds `got`, `at`, `seen` and `told`. It is absent until needed, and `validSeason` checks it.
- **When it opens.** The new look is for everyone. Finds, favourites, the Seasons page and the notice wait for five species (`seasonOpen`) and are off in practice.
- **On the map.** The title names the season. `seasonLine` under the map shows when it ends and opens `seasonWhyView`, which says why the land looks as it does. Both work from the first day, before the Seasons page opens.
- **Screens.** `seasonView` (panel `season`) opens from the almanac on the map, from Rare finds and from the card folder. `seasonFoundView` shows a new find.
- The card folder has two pages of achievements now: `kindPages()` is the first of them.
- Hints are shuffled afresh each round, so no tip can always fall on a beat that a goal takes.
- Tests run on a fixed date in December. `phase300.cjs` covers the other seasons, so add seasonal checks there.

## Phase 29 · Visitor stories

- Each of the six regulars has a story in four chapters (`yarns`, in `locals` order). A chapter has a name, a text, two replies and an answer to each. A text can be a function of the earlier replies, so what the player said comes back.
- **Data.** `street.yarn` holds `n` (chapters heard), `r` (the reply picked for each), `at` (visits when the last was told) and `ok` (favours done). It is absent until the first chapter, and `validStreet` checks it.
- **Pace.** Chapters open at 2, 3, 5 and 7 visits (`YARNAT`), and never more than one for each visit, so an old shop with many visits still hears them one at a time. The third also waits for a favour. `yarnReady` is the only test. Nothing is told in practice.
- **Favours** are counted by `favour[3]` and settled by `checkFavours` on every tick. A favour stays done even if the plants are moved. Add only favours that every player reaches in normal play.
- **Gifts.** `giftPieces` are laid out like `shopPieces`, owned through `yarn.n`, never bought or sold, and count towards cosy hearts. `giftArt` draws them. Tapping one opens that visitor's page.
- **Screens.** `yarnView` (panel `yarn`) tells a chapter, `yarnScene` draws its picture, and `regularView` (panel `regular`) lists the chapters to hear again. News is offered after helping someone, by a hint, and by marks on More, Visitors and Regulars.
- Write in the visitor's own words, warmly and briefly. The font has no quotation marks. Keep nature facts true: frogs are left to find a new pond by themselves, because moving them can spread illness.
- `phase290.cjs` checks that every chapter and reply fits at seven sizes, and covers the pace, favours, gifts and saves.

## Phase 28 · Redrawn people, a barrel to buy and no more dew

### People
- `looks` describes the eight walking figures: six locals in `locals` order, then the two shopkeepers. Each has its own `…Head` and `…Body`. Arms and legs are shared (`arm0` to `arm2`, `legsStand`, `legsA`, `legsB`, `legsPass`, `legsSit`). Digits in that art are placeholders for skin, hair and clothes, filled from `swap`. A new person needs a head, a body and an entry there.
- `customerArt(id,x,y,stride,dir,sit)` stands them on `y`. Id 6 is the player's shopkeeper. Pass `sit` for a seat.
- `keeperBust(x,y,man,wave)` is the shopkeeper behind a worktop. Draw it, then the worktop, then `keeperArms`. Its neck, collar and shoulders belong to the body art, so there is nothing to line up by hand.
- **Eyes are drawn by code, never in the art**, so a blink can cover exactly the eyes and nothing else. The old blink painted skin over the fringe, which looked like flickering eyebrows. `phase280.cjs` compares every frame of 30 seconds and fails if anything outside the eyes changes.
- `waveAt` starts a wave: on arriving at the counter, on being picked, and after helping someone (`cheered`).
- `keeperArt` stands the small portrait on `y`. Clip it to its frame.

### The first rain barrel
- A new game has `state.noBarrel: true`. Absent means owned, so every older save keeps its barrel. Only `restoreWorld` (for a game with no `menus`) and `beginPractice` set it.
- It is the first thing the opening lesson asks for. `firstHome` opens `barrelLesson`, which explains how it fills, where to pour and what a jug is for, then leads to the basics. Until it is bought, the first hint and `openShop` both lead back there, so nobody builds without water.
- It costs `min(25, coins)`, so an empty purse can never block a game. It arrives with three pours. Practice starts with 25 extra coins for it.
- `capacity()` is 0 without it, and neither time nor rain fills it.

### Dew
- The user asked for Catch dew to go. Do not bring it back. `restoreWorld` pours any saved `t.dew` into `t.bag.water`, and an undo saved by an older version does the same. The firefly's dewdrops are its food and stay.

### Shops start without a rug
- `firstLayout` and `starterPieces` no longer hold `moss`. It is sold in Furnish like the other rugs. Older shops keep theirs, and it can now be sold.
- `phase280.cjs` covers all of this.

## Phase 27 · The Sun shelf, a bigger rain barrel and typing in the game

### The Sun shelf
- A shelf by the glass in the Sun room, for up to three ordinary tanks. The room there is 26°C instead of 20°C (`SUNPOINTS`, three points of warmth), day and night. Only this shelf is warm: the tank shelf and the rack stay at 20°C even if the player moves them into the Sun room.
- **Data.** `t.sun` is `true` for a tank that stands there. `state.sunny` is absent or `{n}`, the number of spaces. `state.tanks` is still one flat list, and `smallTanks()`, `largeTanks()` and `sunTanks()` split it. A tank on the Sun shelf does not use a bay, so `state.slots` never counts it. `bayName` calls it **Sun 1**. Large tanks cannot go there, and enlarging one takes it to the rack.
- **Buying.** The Sun room must be open (`sunRoomOpen`). The shelf costs 200 with its first space, then 350 and 500 (`SUNSHELF`). Moving a tank either way is free and needs a free place at the other end (`moveSun`). If the new temperature would be wrong for whoever lives there, `afterMove` sets the tank's own heater or cooler again. `movedDeg` shows the result before the move. `newSunTank` starts an empty one for 20.
- Anything that changes how warm a tank is must go through `shiftWarm`, so its water keeps the share of time it had left.
- **Advice.** `heatTip` offers the other shelf only when that alone would put the temperature right and there is a space. Its item is `sunshelf`, which opens the panel.
- **Screens.** The sign on the Bays screen has three small tabs once the Sun room is open: Tank shelf, Large rack and Sun shelf. `setSide` picks which is drawn. Use it instead of setting `rackSide` or `sunSide`. `rackScene` draws both the rack and the Sun shelf. `sunView` (panel `sunshelf`) lists every ordinary tank with its temperature now and after a move.
- **Shop floor.** `sunshelf` is built in like `bays` and `rack`, but only ever stands in room 1. `settleSun` places it.
- `tempTag` puts the temperature on every tank on the Bays screen, once the thermometer is open. Blue is too cold for whoever lives there, red too warm.

### Bigger rain barrel
- `state.bigBarrel` costs 200 from bay 2 (`BARREL`). It holds seven more pours and gathers two every four hours. The price and bay come from the design document.

### Typing
- **Never use `prompt`, `alert`, `confirm` or a text input.** The user asked for every name to be typed inside the game. `askName` opens the `naming` panel with keys drawn by the game, so the device keyboard never appears. A real keyboard works too, through `nameKeyed`.
- Pass `title`, `text`, `max`, `allow` (a pattern for one character), `ideas` and `done`, and optionally `wide` (longest width), `first` (what a name may start with), `kind` or `man` for the picture. `done` runs after the panel has gone back to where it came from.
- The three names are the shopkeeper's, a critter's and the shop's.

### Tips
- The hint line used to skip some tips for good at certain list lengths. Each full round now starts one further on.
- `phase270.cjs` covers all of this. A new history icon must be added to the list in `validGardenBook`, or the save is refused.

## Phase 26 · Tank temperature

- The user asked for a thermometer on the tank, ranges that are fairly true to life, and heaters and coolers. The Sun room as a naturally warm place for tanks followed in Phase 27.
- **Degrees.** `c.warm` is still counted in points. `degrees` turns them into real ones: 16 + 2 per point, so an ordinary tank is 20°C. `stats` returns both `c.warm` and `c.deg`. Show players degrees only, never points.
- **Ranges.** `tempRange` holds a low and high for every species. `tempOff` says too cold (-1), right (0) or too hot (1). `homeFits(kind, c, critter)` is the only test for "does this home suit it": use it instead of `species[k][4]`, which now leaves out the upper limits.
- **Older homes.** Saves without `state.temps` are from before ranges. On loading, anybody whose home is outside its range gets `p.used`, the temperature they are used to, and `rangeOf` stretches to include it. Nobody's home failed because of the update. New arrivals in the same tank follow the normal range.
- **Wrong temperature.** Comfort falls to 57, as in any unsuitable home, and growing up, habitat growth and courtship pause. Health never falls because of it. The user agreed to this. Do not add illness.
- **Heater and cooler.** `t.heat` and `t.cool` belong to one tank: `{lv}` from 0 (off) to 3. A heater adds 4°C a step and costs 90, a cooler takes 2°C a step and costs 110. Only one can be on. `setClimate` changes a setting and keeps the share of time water had left. `bestLevel` picks the first setting when one is bought or moved. There are no running costs.
- **On screen.** `climateArt` draws the thermometer on the right rim and the heater or cooler on the left, outside the tiles, so they never cover one. The green band is the range of whoever lives there or is about to. `climateView` lists what warms and cools the tank (`heatParts`). Anything new with warmth needs a line there.
- **When it appears.** With the fourth species, or sooner if a resident or a guest needs heat or cool water, or the tank is too hot (`thermoOpen`). `state.temps` is 1 until the panel is opened, then 2.
- `eggNeeds` lists Warmth for the species that need special temperatures. For everyone else it adds a line only while the tank is outside their range.
- Older notes below give warmth in points. Warmth 7 was 30°C. The sand lizard and gecko now need 28°C, the hermit crab 22°C and the scorpion 24°C.
- **Where the figures come from.** Search results read on 27 December 2026, not the full pages. Care guides back the axolotl (16 to 18°C best, never above 22 to 24), the crested newt (about 15 to 20°C) and the Moorish gecko (25 to 28°C with a basking spot near 30 to 35). Studies back 20°C for the garden snail and earthworm, with lasting harm to the earthworm from 25°C, and 20 to 30°C for the field cricket. The rest are careful estimates from where each species lives. Check them before using them outside the game.
  - https://www.rvc.ac.uk/Media/Default/small-animal/documents/Axolotl%20care.pdf
  - https://www.caudata.org/triturus/tricap.html
  - https://vetverified.com/articles/moorish-gecko-the-tenacious-climber-of-the-mediterranean
- `phase260.cjs` covers every range against its rule, words and likes, everything that adds heat, both machines, ten hours at right and wrong temperatures, pairs, moving in, older homes, hints, damaged saves and the panel at seven sizes.

| Species | Range | Species | Range |
|---|---|---|---|
| Woodlouse, snail | 14-24°C | Field mouse | 15-26°C |
| Cricket | 18-32°C | Spider | 16-30°C |
| Ladybird | 15-28°C | Sand lizard, gecko | 28-34°C |
| Frog, toad, firefly, moss sprite | 12-24°C | Hermit crab | 22-32°C |
| Butterfly | 16-32°C | Scorpion | 24-36°C |
| Hedgehog | 16-26°C | Axolotl | 14-18°C |
| Newt | 12-20°C | Earthworm | 10-22°C |
| Ember drake | 36°C or more | | |

## Phase 25 · Weather

- Four kinds: sun, cloud, rain and wind. The user chose this smaller plan over a version with fog, snow and a forecast board. Seasons came later: see Phase 30.
- **When it changes.** At 9 am and 9 pm local time, when critters wake or settle. `weatherPart` numbers the spells, even by day and odd by night, and `partStart` gives the start of one. `weatherOf` deals each set of four spells as a shuffled hand, so every kind comes round within four days and none runs on. Nothing is saved, so the forecast is always right.
- **Who likes what.** `skyLikes` has one favourite for each species that comes to traps. `suits` multiplies its pull by `SKYBOOST` (3, the same as fresh tracks) in `chances`. The chance of catching anything does not change. Expect 1.3 to 2.2 times the usual odds, and check that no spot holds only one kind's fans, or the weather does nothing there. That is why the scorpion likes cloud.
- No species is ever locked to a kind of weather. The user agreed to this.
- **Nothing counts before the third species** (`weatherOpen`). The pictures still change, but odds, sign, hints and barrel wait.
- **The rain barrel.** `rainFill` fills it once for each spell of rain, seen or not. `state.wet` is the last spell counted. Weather does nothing else to tanks, food or pairs.
- **On the map.** The almanac sign opens the forecast (`weatherView`): see 0.30.1. `state.wild.sky` records that it was read. Liked species carry an arrow in the spot card, and the icon in the odds.
- **Pictures.** `weatherOver` lays shade, rain or leaves over the map, trap spots and the outdoors. `gardenView` takes a kind and a time of day, so the forecast can draw tomorrow. Windows and glass walls follow along. Rain only falls above the workbench.
- `phase250.cjs` covers 1600 spells, a year of dates, every spot, trap and bait, the barrel, all pictures at seven sizes and damaged saves.

## Phase 24 patch 4 · A quick second catch

- In a new game the second trap takes 8 to 10 minutes and always brings a species the player has not met, so the first visit has a second surprise. The user asked for this. Every later trap keeps its 2 hours and its odds.
- `soonTrip()` decides. It needs a `menus` record, one trip, one species and at most two bays, so older games never get it. `oddsAt` is `chances` with the known species taken out while that holds. Use it wherever the player sees or sets a trap.
- The trap is saved with `set.short:true`. `trapSpan` gives its length for the countdown, bar and finish time. `validWild` refuses `short` on an empty trap or one longer than `SOON_MS`.
- **Nowhere to live yet.** Bay 2 costs 150 coins, so this catch usually waits in the carrier. "Find it a home" used to end at "This bay is taken" beside "Set free". When `noHome(p)` is true, the catch screen now offers the carrier, and `roomSoon` says what bay 2 costs there, in the carrier and on the critter's Home tab.
- `phase244.cjs` covers every spot, trap and bait with five dice rolls at three times of day, the odds, closing the game, the carrier, damaged saves and seven sizes.

## Phase 24 patch 3 · A smoother first hour

- Found by playing a new save by its hints, in a browser, at 14:30, 18:30 and 22:30.
- **Visitors at the counter.** Mabel sent new players to the counter, but visitors were drawn only on the Bays screen and the shop floor, which is locked until three are helped. `windowGuest` now draws whoever `caller()` returns at the counter window, and tapping them opens the same visitor screen.
- **One place at a time.** After the first home only Map opens. `settledIn` (a second trap, second species or bay two) opens Book, Watch and Explore. `madeFriends` (a pet game, or any later milestone) opens More, Goals, Guide, Routine and Counter. A critter that is asleep counts as played with, so an evening start is never stuck. `notYet` gives the reason. Cards wait for More, because the folder is in it.
- **One hint at a time.** `firstHour` holds a single steady hint from the first home to the first visitor. The rotating hints start after that. Urgent needs still come first.
- **The second trap.** Nothing used to suggest it, though it is the longest wait. "First habitat complete!" now leads to the map, and `likelySpot` picks the open spot with the best chance of a new species.
- **Laying ground.** Dragging soil or sand lays every tile the finger crosses (`layGround`). One stroke is one undo. All other items are still placed where the finger lifts.
- `t.step` lessons are for the first home only. Later critters start at step 8, so "First habitat complete!" no longer comes back.
- The first map hides the sun and moon signs, which are explained later. The first catch says that traits can be tapped.
- Saves from 0.18.1 to 0.24.2 keep every place they had open.
- `phase243.cjs` plays the first hour day and night for three species, and covers real drags, the window at seven sizes, older saves, practice and large tanks.

## Phase 24 patch 2 · Balance check and breakfast

- **What was simulated.** `tools/balance.cjs` now plays all 20 species, six bays, the large rack, the old stories, shop furniture and habitat work. It adds an evening player who only visits after 9 pm. Rerun it after changing prices, odds, needs or sleep.
- **Found: evening players.** Patch 1 stopped feeding during sleep. For someone who only plays after 9 pm, the first adult then took 15 days instead of 7, health averaged 37% and no pair had young.
- **Breakfast.** `leaveBreakfast(t)` puts out one meal for a tank where `dozing(t)` is true and sets `t.breakfast`. `eatBreakfast` runs in `advance` at the first waking step, before the timed feeder, so it works while the game is closed. It fills food and water for everyone in the tank and counts as one feed.
- While breakfast is waiting, a sleeper rests as if fed: it heals, grows, courts (`tuckedIn`) and cannot leave. Removing that makes breakfast worse than no breakfast, because the night is when a hungry critter recovers.
- With it, the evening player matches one who visits once by day: first adult on about day 6, and average health of 66%.
- **Found: the axolotl.** Its best chance was 14%, and 10 of 16 slow players still lacked it after eight weeks. Grubs now suit it better and the best chance is 24%, the same as the hedgehog. After that, 14 of 16 had every species.
- **Found: spare coins.** Normal and keen players had bought everything by weeks six to eight, then held 8,500 to 27,000 coins. Two more stages of habitat work take 35,000 across the seven groups. `POP_TOP` rose to 230 to fit them on the graph.
- Unchanged because the pace held up: bays, helpers, large tanks, shop furniture, area unlocks, old stories and Moonlit odds.
- These are simulated players. They always build a home that suits, and they do not play well or badly at mini-games.
- `phase242.cjs` covers breakfast, rest, pairs, the feeder, damaged saves, the five stages and seven screen sizes.

## Phase 24 patch 1 · Night critters and leaving sleepers alone

- **The guide.** Panel `night` opens from **Night critters** on the Wildlife map. How it works explains the hours, the signs, trapping and sleep. Where to look lists every nocturnal species from `nightOwls()`, so a new one appears by itself. Unknown species stay "Mystery critter", including in button labels.
- **Best choice.** `bestTrip(k)` compares every open spot, trap and bait with `chances`, so fresh tracks and tides count. Go fills in all three on the trap screen. If a trap is already out it shows the map instead. Species from old stories lead to their story.
- **Signs.** `daySign` draws the moon or sun on each map card. The time of day does not change catch odds. If that ever changes, correct the guide.
- **First look.** `state.wild.owls` is set once the guide has been opened. Until then the button says New, and a sleeping day critter sometimes gives a hint. Neither shows during the first trip.
- **Sleeping critters** cannot be given food, water, treats, live bait or snacks. `dozing(t)` is the one check, used by `care`, `offerBait`, `startGame` and every button. Play, cleaning and photos still work, and the critter opens its eyes for a moment.
- **Exceptions.** `napping(p)` is false before a critter's first meal, so the first steps can always be finished. It is also false once `leaving(p)` shows its warning, so a player who only visits while it sleeps can still save it. In a pair, one that is still awake gets both of them fed.
- **Hunger while asleep** no longer lowers health, because the player cannot help. The 72 hour leaving clock still runs. Hungry and Thirsty alerts wait until it wakes.
- Sleep hours are unchanged: 9 pm to 9 am, or 9 am to 9 pm for night critters.
- `phase241.cjs` covers all of this. Tests that feed critters must set the clock, so they do not depend on the time of day they run.

## Phase 24 · The last three species and the Deep wood

The earthworm is an ordinary find at the Brook and the Moss bog. The moss sprite and ember drake come from folk tales and never come to a trap.

- **Folk tales.** Their `redList` code is `FT`, which `mythic(k)` tests. It is our own label and not a Red List category, so badges show a star, the status card shows "Not on the Red List", and visitors ask where you would find a real one. Never give either a conservation status.
- **The Deep wood** is the `tales` tile on the map. It opens at `TALES` (14) species. Below that it shows a lock, the number and the condition, like every other locked tile.
- **Old stories.** `tales` holds each story's words, checklist and how long a home must match it. The moss sprite needs 6 moss, a log and no mess for 3 days. The ember drake needs 2 hot stones, 10 warmth and a Best friend Sand lizard for 1 day. An empty tank counts.
- **Counting.** `taleTime` runs inside `advance`, so time away counts. Each tank keeps its own time in `t.tale[kind]`. It pauses while the home does not match and never goes back. Practice does not count.
- **Trails.** A finished story sets `state.tales[kind].out` and clears that count in every tank. Lights show on the map, in Mabel's hint, on the Map button and in the away report. A trail waits for as long as the player likes. `trailView` takes three steps, then `meetTale` puts the critter in the carrier. It always works, needs carrier space and can be repeated. The next visitor is always the opposite gender to the last, so a pair is possible.
- **Shared arrival.** `bringHome` adds any wild find to the carrier and records it. `collectTrap` and `meetTale` both use it.
- **Saving.** `state.tales` is absent until the wood is first visited, then `{kind:{out, n, last}}`. `validTales` runs while the script is loading, so it must stay a function declaration and use only constants defined before it.
- **Jobs.** The earthworm feeds two plants and adds a compost scrap every fourth hour. The moss sprite freshens the tank and feeds its moss and three plants. The ember drake burns away dirt and warms a plant.
- `phase24.cjs` covers the odds, lock, counting in large and small steps, pauses, trails, a full carrier, damaged saves, a cold start and seven screen sizes. Pace was checked in patch 2.

## Phase 23 · Species cards

Milestones earn collectable cards. They live in a folder and can be put on show around the shop.

- **The first 96 cards.** `cardIds` lists four for each species, `Frog:0` to `Frog:3`, then one for each achievement in `starCards`, such as `star:walker`. Phase 39 added sixteen for the kinds after these. `editions` holds their names, rarity and colours. Adding a species adds its four cards by itself, and card numbers run through the whole list.
- **Species milestones.** 0 Field card: found. 1 Keeper card: the Growing up ribbon. 2 Friend card: the Best friend ribbon. 3 Moonlit card: a Moonlit one caught or hatched. `cardInfo(id)` returns the title, what to do and the progress.
- **Achievements** read the save, so most need no counter. Only hatched eggs are counted, in `state.cards.hatched` by `hatchCount()`.
- **Saving.** `state.cards` is absent until the first card, then `{got:{id:when}, news:[ids not opened], hatched}`. A card is never taken back. `validCards` and `validHolder` run while the script is loading, so they and everything they use stay above `validReserve`.
- **Earning.** `checkCards()` runs from `draw()` a few times a second, but never in practice or before the first home is done. Older saves get everything they have earned in one banner. `cardBanner()` waits behind messages and panels, and its tap area must stay below the top buttons.
- **Folder.** Panel `cards` shows four species to a page and then the achievements. `card` is the full card, `cardhint` a missing one with its progress. Unknown species stay "Mystery card" everywhere, including button labels.
- **On show.** `cardSlots` lists the frame, gold frame, stand, board and case with how many cards each holds. A piece keeps its cards in `c`, for example `['Frog:0', null, null]`. A card can only be in one place: `hangCard` takes it down from anywhere else and `tidyCards` clears copies after Undo.
- **Menu.** More now has a fifth group, Collection: Cards, Moonlit, Finds and Friends. Status joined Records.

## Phase 22 · Choosing the shopkeeper

A new game starts by asking who runs the shop. Players pick a female or male shopkeeper and name them before the first catch.

- `state.keeper` is `{name, man}`. It is absent on saves from before 0.22, which keep Mabel until the player changes it in **Settings** or **My shop**. `unstaffed()` is true only for a brand new game.
- **Never write Mabel in game text.** Use `keeperName()`, and `keeperArt(x,y,size)` for the small portrait. The counter picks `bigMabel` or `bigKeeperMan`, and `customerArt` draws visitor 6 as the keeper. Older notes in this file say Mabel for whoever is in charge. Do not use he or she for the keeper in game text.
- Names have up to 10 letters and must fit the counter sign (`cleanKeeper`). `validKeeper` checks imported saves.
- A practice habitat borrows the real shop's keeper.

## Phase 21 · The large tank rack

Large tanks no longer share the tank shelf. They stand on their own rack, which is bought once and grows space by space.

- **`state.tanks` is still one flat list.** A tank's size (`large(t)`) says where it stands, and its place there is its position among tanks of that size. `smallTanks()` and `largeTanks()` give list positions, and `shelfTank(slot)` turns a shelf bay into a list position. `state.slots` counts only small tanks. `state.rack` is absent or `{n}`, and `rackFree()` counts empty spaces.
- **Never show `state.current+1` as a bay number.** Use `bayName(i)`, which gives **Bay 2** or **Rack 1**. Compare `smallTanks().length`, not `state.tanks.length`, with `state.slots`.
- **Opening it:** 3 bays and 8 species (`rackGoals`), then 300 coins including the first space. The second and third cost 500 and 800 (`RACK`). `enlarge(t)` needs a free space as well as `ENLARGE` coins, and moving a tank frees its shelf bay. `newLargeTank()` starts an empty one for 220.
- **Screens:** the sign on the Bays screen gains a **Large rack** or **Tank shelf** button from bay 3. `rackSide` picks which is drawn, and `changeView('bays')` follows the tank you came from. `bigRackView` (panel `bigrack`) explains and sells. `rackView` and panel `rack` belong to the live bait tanks, so keep the two apart.
- **Shop floor:** `rack` is a built-in piece like `bays` (`builtIn`). `settleRack` places it, and it can be moved but not stored or sold. Without 3 clear tiles the shop floor asks for them.
- **Old saves:** `restoreWorld` gives a rack with enough free spaces to anyone who enlarged tanks in 0.20, so `rack.n` can be as high as 6 and the rack then has pages.

## Phase 20 · Larger tanks, large ponds and the axolotl

### Tank sizes
- Any tank can grow from 8 by 8 to 12 by 10 tiles for 200 coins (`ENLARGE`), empty or lived in. `enlargeView` opens from **Tank size** on Tank status, from the basics list when a species needs it, and from one of Mabel's tips. It cannot be undone or refunded, and **Refund build** keeps the size.
- `t.cells.length` is the size: 64 or 120. Nothing else stores it. **Tiles 0 to 63 never moved.** Tiles 64 to 119 are a ring around them, from column -2 to 9 and row -1 to 8. Always use `tileCol`, `tileRow`, `tileId`, `neighbors(i,t)`, `footprint` and `tileRef`. Never do arithmetic such as `i%8` or `i+8` on a tile.
- `tilesOf(t)` lists tiles from back to front for drawing. `area(t)` gives the floor and backdrop of a tank in its own space.
- Undo history is cleared when a tank grows. A critter that moves to a small tank forgets its far tiles: `uproot`, `tidyPlaces` and the guards in `attention` and `tileName`.

### The camera
- A large tank shows whole at two thirds size inside the same frame. The canvas is then three times finer (`setGrain`), so pixels stay sharp. It returns to one in every other scene.
- `inside(fn)` draws in the tank's own space. `hit` areas made there are moved to the screen by `seen`, and their taps are turned back. Outside it, use `onScreen` and `inTank`. Raw pointer positions are always screen positions.
- The magnifier (`closeUp`) follows the critter at full size. Building always shows the whole floor. Games use full size around the centre, so their fixed positions still work. Photos follow the critter.

### Large ponds
- In a large tank, two full ponds side by side or one above the other join (`touching`, `inLake`). Together they make the tank 1 warmth cooler. If either drops below six pours they part again. Two ponds in a small tank never join.

### The axolotl
| Critter | Needs | Active | Where to look |
|---|---|---|---|
| Axolotl, Coral | A large tank, a large pond and at most 1 warmth | Night | Quiet pool, rare: 2 to 25% depending on trap and bait. Grubs in a willow basket are best |

- `swimmer` species never leave the water. `roam` picks places inside `poolOf`, and `motion` keeps every other behaviour, partner and finger trail inside it too.
- It eats water snails, water fleas and live worms, keeps the lake clean, and plays Worm wriggle.
- The colours `E`, `F` and `G` are its pinks. Coats and Moonlit recolour them.
- The Moonlit album is seven wide with room for 20 species. The Golden moon still needs sixteen. Species status has pages of ten. The egg basket holds 20.
- `phase20.cjs` covers tile positions, enlarging, saves, camera and taps at seven sizes, large ponds, the axolotl by day and night, a full large tank in every scene and the longer lists.

### 0.20.1 · Mystery, age, size and supplies
- **A species stays secret until it is found.** Use `met(kind)` before showing a name, real status or notice title (`noticeTitle`). `openRed` refuses unknown species. `phase201.cjs` opens these pages and fails if a hidden name appears.
- **Never tell the player how many days a critter has left.** `lifeLine` gives a stage of life in words, and the goodbye page says only that it will stay a little longer. The rules in `lifeSpan` have not changed.
- **Critter size.** Adults are drawn at 1.5 times their sprite (`petScale`), babies at 1 and photo time at 2. On the shelf they are two thirds. `fine(n, fn)` snaps art to the finer canvas, so sizes must give whole canvas pixels. The home scene uses a canvas grain of 2, or 3 with a large tank. The shelf uses 3.
- **Supplies.** `aisles` lists what each shop aisle sells: Basics, Homes, Plants and Extras. Add every new item to one aisle, and to `arrivals` if it comes with an area. `shelfPage` and `moreTile` add pages when an aisle, My supplies or a Furnish tab is too long. Decor counts its own pages. Open items with `openShop(k)` or `openSupplies(k)`, never by setting `tab`.

## Phase 19 · A guided first catch, species needs, Back and the change log

### One spot to start
- With `state.menus` set and nothing discovered (`oneSpot`), only the leaf litter can be chosen. `spotShut` is the one check for whether a tile is closed. The clearing and the brook open with the first catch.
- Every misty tile can be tapped. `mapPeek` holds it and `lockedCard` shows its name, what opens it, progress and the shadows of critters found only there. The number on a tile is the species count that opens it.
- The first trap screen states its spot, trap and bait with nothing to change.

### Straight to the tank
- `homeless` is a new player with a catch and no tank. Any way of closing the catch card, or the welcome button after a reload, calls `firstHome`: a free tank, the tank screen and the **basics** panel. Older saves and practice still buy their first tank.
- `needInfo` describes every label in `eggNeeds`: icon, short name, how to meet it, the supply that helps and, for a limit, how to stay under it. A new need must have a row.
- While an empty tank is being built for a carried critter (`moving`), `needsBar` replaces the status bar. It ticks off each need, pulses the next one and opens `basicsView`. When everything is ready it opens the move-in page.
- In the shop, `wanted` marks supplies that are still missing, and the Shop button opens at `nextSupply`, which asks `homeStep` so the marks and Mabel always agree.
- **Its basics** on a Field book page shows the same list for any species already met.

### Back
- `show` keeps a `trail` of panels with their page, tab and selection. `titleBar` draws a Back arrow (label **Go back**) whenever there is somewhere to return to. × always closes everything.
- List every new panel in `noTank`, `needsTank` or `needsPet` so it can be returned to, or in `oneWay` if it must not offer Back, such as a result or a question. Views that draw their own top row, like the shop, must leave room for the arrow.

### Version and change log
- `VERSION` is the only place the version is written. It shows on the first screen and in Settings. **What's new** in Settings opens `changesView`, one release per page.
- `state.read` is the last version whose page was opened. Until it matches, Settings and its button carry a red mark. New games start with it read.
- `phase19.cjs` covers all of this, including a home built from the marks for every species and a way back between every pair of screens.

## Phase 18 patch 1 · Menus that open one at a time

- A new game shows the whole bar and drawer from the start, but most buttons are locked. `menuInfo` holds one row per button: icon, a line about it, when it opens, and the reason shown until then. Every new button in `nav` or `menuGroups` needs a row, and `phase181.cjs` checks that.
- **First home:** Shop opens with the first tank, Care when a critter moves in and Bays after the first meal and tidy-up. Mabel's hints and the red pointer explain these, so they get no card or New mark.
- **After "First habitat complete!":** changed in Phase 24 patch 3. Map opens first, then Book, then More and Counter.
- **Later:** Visitors, My shop and Decor after one helped visitor, Floor after `VISITS`, Carrier and Bait at two species, Helpers at three, Eggs with a pair, Reserve with an adult and two species, Graphs with the reserve, Friends with the first goodbye.
- `checkMenus` runs in `draw` and never closes a button again. `menunews` introduces up to three places on one card and waits until no panel, game, tool or message is showing. Any place a hint takes the player to opens on arrival, so a hint can never point at a locked door.
- `state.menus` is `{open, fresh, news}`. `restoreWorld` adds it only to a game with no tanks and no species. Without it everything is open, which covers older saves and practice.
- Buttons elsewhere that lead to one of these places use `door` or `doorBtn`, so they lock and explain themselves too.
- `firstHour` gives the hints up to the first visitor, and `menuNudge` those for the next two. It sits below every urgent need.
- The welcome screen has no Bays button or clock tap. The first trip hides Supplies, Catch bait and Carrier.
- `phase181.cjs` plays the first session by its hints and covers every reason, card, New mark, older save, practice, damaged records and seven sizes.

## Phase 18 · The Rocky shore, tides and bays five and six

### The Rocky shore
- The last wildlife area opens at twelve species. Its spots are Rock pool, Sandy cove and Sunny cliff (`sites` 12 to 14). The banner is `shoreline`.
- Eight supplies fill a sixth shop tab, Shore, once the area is open: shell, driftwood, castle, thrift, kelp, coral, sea glass and bucket. Shell and castle are dens. Six tabs need short labels, and each keeps its full accessible name.

| Resident | Needs | Active | Work |
| --- | --- | --- | --- |
| Hermit crab | Sand, a shell, water and 5 warmth | Day | Beachcombing: a shell on or beside sand |
| Scorpion | Sand, two rocks, 8 warmth and no moisture | Night | Night watch: a rock and 8 warmth |

- A filled dish would make a scorpion's home too damp, so it drinks from its prey. `dryLife` and `juicy` handle this in `freeRange`, `forage` and `bayFit`. Water given by hand still works.

### Tides
- `seaAt(n)` gives the sea level from the local clock and the real moon (`moonAge`). There are two low tides in each lunar day, so they come about 50 minutes later each day. New and full moons pull hardest. It is a simple model, not a tide table for any real beach.
- Low tide is the lowest third of the curve, about four hours. It triples the weight of the hermit crab at the Rock pool, or five times around a new or full moon (`crabLuck`). A trap's catch is decided when it is set, so the tide at that moment counts.
- `tideTurns` finds the next starts and ends to the minute and remembers them for that minute. The **Tides** panel draws the next 24 hours. It opens from the shore banner and the Rock pool odds. The map tiles and the banner show the current level.

### Bays five and six
- They cost 1,100 and 1,600 coins plus the 20-coin tank, and need 10 and 15 discovered species. `bayReady` checks them, and bays still open in order.
- With more than four slots, `cabinetLayout` uses three equal rows. On small screens the bait tanks and incubator become a row of drawers (`slimRow`, under 40 pixels). The shop floor shelf also shows three full rows.

### Checks
- `phase18.cjs` covers the unlock, odds, tides against known new, full and quarter moons, both critters, a scorpion living without water, supplies, both bays, six tanks in every summary and nest list, a Golden moon earned at fourteen, and seven sizes at both tides and at night.

## Phase 17 · The Moonlit collection

### Odds
- `moonChance()` is 2% for the first 20 wild catches without a Moonlit one, then rises by 1 point per catch until one is caught. `state.moon.miss` holds the count. Only wild catches change it: empty traps, wild eggs and young do not.
- `setTrap` rolls the critter with this chance when the trap is set. `collectTrap` updates the count.
- Saves from before 0.17.0 start with up to 40 of their earlier catches counted, or 0 if they had already found a Moonlit critter.

### Collection and rewards
- `moonRewards()` runs every tick and pays 100 coins (`MOONGIFT`) and a statue for each species marked `moonlit` in `state.log`, once each. It does not matter whether the critter was caught or bred. Practice earns nothing.
- `moonTiers` lists the rewards: 1 Moonflowers, 3 Moon pool, 6 Night sky walls and floor, 10 Telescope, 16 Golden moon (14 before 0.18.0). Moonflowers, Moon pool and Golden moon are ordinary `decor` entries whose fifth value is the number of species needed.
- `state.moon` holds `miss`, `got` (species already paid for) and `news` (rewards still to show). `validMoon` checks it, and it runs before the shop interior check because statues are owned through `got`.
- The `moongift` panel shows each item in `news` once. It waits until a first critter has a home, and while the player is arranging furniture.

### Statues, telescope and night sky
- `moonPieces` holds the telescope and one statue per species. They follow the `shopPieces` layout but are never sold, bought or counted by `cosyScore`. Use `pieceInfo(k)` for any piece on the floor and `pieceOwned(k)` for how many the player has. Do not read `shopPieces` directly for a placed item.
- `statueArt` recolours the critter's sprite with `marble`, so a new species gets its statue without new art.
- Wall and floor style 6 is Night sky. `nextStyle` unlocks it by `moonOpen('nightsky')`, not by shop rank.
- The telescope opens `sky`: the real phase of the moon today (`moonAge`) and a constellation for each Moonlit species found, traced from its sprite by `starMap`.

### Moonlit tanks
- After dark, `moonlight` falls into any tank whose resident or mate is Moonlit. It is painted in `floorArt`, so it also shows on the Bays shelf. It must stay decorative and never change habitat stats.

### The album
- `openAlbum(from, pick)` shows every species, its statue, the current chance and the next reward. It opens from the Moonlit page, Field book, Colours, Furnish and Decor.
- The grid is seven wide and three deep: 20 species and a help button. The last reward stays at sixteen. Players who already earned the Golden moon keep it, see `tierDone`.

### Checks
- `phase17.cjs` covers the odds and reset, single payment, bred young, practice, older and damaged saves, statues, night sky, telescope, every way into the album, the real moon against known dates, and seven sizes by day and night.

## Phase 16 · Heather hill, spider, gecko and the Moonlit page

### Heather hill

- The fourth area opens at nine known species and stays open once visited. Its spots are Heather bank, Stone wall and Lone pine, drawn by `moor`. `placeName` gives an area its article, because Heather hill takes no "the".

| Critter | Home | Active | Best spots |
|---|---|---|---|
| Spider, Velvet | A branch, twigs and 5 cover | Night | Lone pine, Heather bank |
| Gecko, Pebble | A branch, a burrow and 7 warmth | Day | Stone wall, Lone pine |

- Branch, Burrow, Heather and Slab fill the Field shelf. Heather is a garden plant and needs soil. The shelf has no room for a ninth item.
- The spider mends webs with twigs beside its branch. The gecko keeps moths off plants beside a warm branch. Both eat live flies. `webArt` draws every web.
- Real Moorish geckos are mostly active at night. Ours is a day critter so the hill has one of each.
- Webs on the heath is the seventh notice. A reserve saved without it counts as empty.
- Status sources, read as search results and pages on 27 December 2026: [BAS designations](https://britishspiders.org.uk/sites/default/files/2023-05/Designations_table_0523.pdf), [Buglife on the ladybird spider](https://buglife.org.uk/bugs/bug-directory/ladybird-spider), [Eresus sandaliatus](https://en.wikipedia.org/wiki/Eresus_sandaliatus), [Tarentola mauritanica](https://en.wikipedia.org/wiki/Tarentola_mauritanica). The full spider assessment was not checked.

### The Moonlit page

- `moonView` shows the usual look beside the Moonlit one and says what it is, how to find one, how it runs in families and what it does. Its numbers come from `MOONLIT` and `MOONKIN`, so change the rules and the page follows.
- `openMoon` opens it from a Moonlit catch, any Moonlit critter's details, catch odds, the pair screen, Colours, the Guide and one of Mabel's tips. Back returns to the screen it came from.
- Moonlit adds 1 coin to each visitor tip at that bay, for either of a pair and only once. Care and breeding stay the same. Phase 17 adds the collection, statues and moonlit tanks.

### Checks

- `phase16.cjs` covers the unlock, names, odds, both critters, supplies, the seventh notice, older reserves, every way into the Moonlit page, that its numbers match the rules, and fourteen species at seven sizes.

## Phase 15 · One bar everywhere

- `nav()` draws the same six buttons in the tank, bays, counter and shop floor: Shop, Care, Map, Book, Bays and More. In the bays, Bays becomes Tank. Only the shop floor's Arrange mode replaces the bar.
- **More** opens `menuView`, a drawer that slides up behind the bar with ten places from `menuGroups` (Phase 35). A new screen that players open often belongs there, not only behind another panel. Try a tab in `hubs` before a new tile. Keep labels under 38 pixels wide.
- A closed tile stays visible with a lock and says why when tapped.
- `navCalls` decides the red marks. The number on More counts marked tiles inside the drawer. Bays keeps its own count of other bays.
- Shop and My supplies are two tabs of `store()`. My supplies was called Crate before 0.20.1, and its panel is still `crate`.
- Every menu can now open in every scene, so nothing may assume the player is at the tank. `draw` returns there whenever a tool or game starts elsewhere.
- Buttons at the top belong to the scene: Watch and Explore at the tank, clock and Counter in the bays, Tank and Floor at the counter, Arrange and Counter on the floor. The hanging sign at the counter opens My shop.
- `state.menu` records that the drawer has been opened, which clears its New mark. Games with `state.menus` use that instead.
- `phase15.cjs` covers the bar in every scene, all sixteen tiles from every scene, locks, marks, tabs, tools picked up elsewhere, practice and seven sizes.

## Phase 14 · Balance and populations over time

- **Growing up:** `goodTime` used to stop whenever fun was below 10, and fun empties in three waking hours, so "5 good days" took a simulated once-a-day player about 12 days and a three-visit player about 10. They now take about 8.5 and 6.7. Any need below 10, or comfort of 40 to 69, now slows growth to 60%. Health below 60 or comfort below 40 stops it, so real neglect still does.
- **Graphs:** `state.reserve.past[id]` holds the date of each release that counted, plus later arrivals once a group is thriving (up to 99). `populationAt` works the line out from those dates, so nothing is simulated or stored and a graph cannot disagree with `popLevel`. `naturalPop` is the dashed "Without you" line.
- The graphs were redrawn in Phase 37 around the real statuses. `populationAt` now only gives the headcount written underneath. Never draw a second scale.
- These are game numbers and both graph screens say so. They must never change `redList`, which is real.
- **Habitat work:** a thriving group has five paid jobs (250, 500, 1,000, 2,000 and 3,000 coins, `workCosts`). Each adds 25 to what the group can grow to and one more critter to the reserve scene. It exists because simulated regular players had over 14,000 spare coins after six weeks. It is also the last thing `nextGoal` suggests.
- Tips about partners, eggs, helpers and the reserve wait until they can be used.
- Saves from before 0.14.0 date their releases from keepsakes, then from the day the reserve opened.
- `phase14.cjs` covers growth, dates, graph readings, habitat work, older saves, early tips and every graph at seven sizes.

## Phase 13.2 · Saves that were refused

- A tile drying in a warm tank could end a simulation step part way through a millisecond. Anything dated with that step, such as a memory in Little moments, then failed `valid`, and the next visit opened to "Save not readable". In simulated play it happened within two weeks.
- `advance` now ends every step on a whole millisecond and `evap` returns one. Keep it that way: `end` dates most events.
- `mendTimes` runs before `valid` at startup and on import, so saves that were refused for this open again. It only rounds times. Damaged saves are still refused and left untouched.
- `node tools/balance.cjs [days] [runs] [file]` plays the shipped game as a light, a normal and a keen player, and reports when things unlock, coins and refused saves. It is a tool, not a test. It plays through the real functions, so rerun it after changing prices, odds or needs.
- `phase132.cjs` covers three weeks of drying in three homes, startup, import and damaged saves.

## Phase 13.1 · The counter redrawn

- `room()` draws the counter from back to front: papered wall, window, stocked wall shelves, panelling, Mabel, worktop, painted front, drawers and the floor items. No button moved to another screen or changed what it does.
- `gardenView` is the scene through the window. It follows the clock and the weather, using `skies` for its colours. `skyBands` blends bands with a checkerboard, so there are no smooth gradients.
- Trim, wallpaper, floor and awning finishes all still apply. The awning colour also paints the counter front.
- Spare height is used in two ways: the shop name hangs above a tall window (`sign`), and an open shelf (`cubby`) appears below the drawers when there is room.
- The barrel shows how much water is left. The drawers show some of what is inside.
- Keep small plants on the shelves (`potPlant`). `fern` is too tall there and covers the buttons above.
- `phase131.cjs` covers every button, and seven sizes in all weathers, times and finishes.

## Phase 13 · The tank shelf and bay four

### The shelf on the shop floor

- One tall tank rack stands on the Shop floor, like the wall of tanks in a pet shop. Tapping it opens the Tank bays screen. While you came from the floor, that screen shows **Floor** in place of Counter, and it returns to the same room and spot (`cameFrom`).
- In Arrange it drags like furniture and has a button to send it to the next open room. It cannot be stored, sold or turned, and does not count towards cosy hearts.
- It is an item `{k:'bays',x,y}`, 4 tiles wide and 1 deep, described by `bayShelf`. Use `pieceInfo(k)` in place of `shopPieces[k]` for anything that may be the shelf. `validInterior` allows one at most.
- `settleShelf` gives it a place in shops furnished before it existed, without moving anything. An untouched 0.12.0 room takes `firstLayout` instead. If nothing is clear it waits, says so, and settles when space opens or a room is added.
- `sideTank` draws a tank from the front with its real ground, pond, up to three plants or hides in left to right order, and its residents. `bayCell` draws the empty, locked and cupboard spaces. Alerts match `bayAlert`.
- The current visitor waits beside the shelf, in whichever room it stands. A red flag on a room arrow means a visitor or tank needs you that way.
- The Tank bays screen keeps its exact live view from above, which `shelf.cjs` checks. It now adds a lit hood and the ground seen through the front pane.

### Bay four

- Bay four costs 700 coins plus the 20-coin tank. It needs bay three and the Best friend award. The bay card shows the closest resident's progress out of ten days (`closestFriend`).
- Bays five and six opened in Phase 18. `valid` accepts one to six slots.
- The incubator lists every nest, two to a row.
- `validCritters` checks partners and carried critters in a pretend one-tank shop, so it leaves the interior out. Keep doing so for anything that refers to other bays.
- `phase13.cjs` covers arrival, going in and coming back, real drags, rooms, 4000 random changes, damaged saves, live tanks for every species, visitors, bay four and seven sizes.

## Phase 12 · The shop interior

### Player controls

- **Shop floor** opens from the counter and from My shop. A New flag shows until the first visit, which explains the controls once.
- Tap the floor and Mabel walks there, round the furniture. Tap a piece to use it: lamps and the stove switch on and off, the bookcase opens the Field book, the music box plays, seats are for sitting. Arrows or a swipe change room.
- **Arrange** shows the grid. Drag a piece, or tap it and then tap an empty tile. Turn, Store and Undo (12 steps) sit along the bottom. Arrow keys and Escape work too. With nothing picked up, **Furnish** buys, places and sells, and **Style** changes that room's walls and floor.
- The Sun room costs 250 coins at rank 2. The Snug costs 450 at rank 3. They open in order.
- Each day one shiny button (4 coins) waits on a free tile in one open room.

### Rules and data

- `state.interior` appears on the first visit. It holds `rooms` (wallpaper, floor and `items`), `owned` counts and the day of the last find. Older saves have none and stay valid. `validInterior` checks every piece, its place, overlaps and that no more are on show than are owned. Its constants are declared before `valid` first runs.
- `shopPieces` lists 30 pieces: name, coins, rank, tiles wide, tiles deep, tab, description and whether turning shows. Depth 0 hangs on the wall at `y` -1. Rugs form their own layer under the furniture, and turning one swaps its sides. Add a piece there, draw it in `furnishArt` within 44 pixels of height, and give it a use in `usePiece` if it has one.
- Rooms are 10 by 9 tiles. `floorPlan` fits the tile height to the screen and gives the rest to the wall.
- Pieces sell for half price. The five starter pieces and the tank shelf cannot be sold. Buying or selling money never goes through undo: selling clears it.
- Each different piece on show counts once towards five cosy hearts, at 4, 8, 13, 19 and 26. Two hearts add 1 coin to every visitor request and four hearts add 2. `extraPay` is the only place that works this out.
- `folk` is never saved. Mabel is always in the room you are in. The current visitor waits on the Shop floor and can be served there. Someone helped before may browse by day. `walkTo` finds the way, and anyone who ends up under a new piece moves to the nearest free tile.
- The bays, counter and tanks still use Style your shop. Only Trim is shared with the rooms.
- `phase12.cjs` checks buying, ranks, real drags, undo, rooms, styles, walking, visitors, tips, the daily find, damaged saves, practice and every arranged view at seven sizes.

## Phase 11 · The Orchard, field mouse, toad and visitor questions

### The Orchard

- The third area opens at six discovered species. `areas` holds each area's name, the species it needs and the key in `state.wild` that records the first visit. `openAreas` counts open areas and `newArea` gives the first unvisited one. Adding an area means appending to `areas`, `sites`, the bias tables and `hexes`, and adding a banner to `forestBanner`.
- The spots are Windfalls, Long grass and Old well. They replaced the old orchard, farm and delta tiles, so the bottom row of the map is now the reserve and the Orchard. `orchard` paints all three.
- The Orchard brings Seeds (8), Windfall (9), Box (18) and Wall (16). They join the normal aisles once the Orchard opens.

| Resident | What it needs | Active | Best found at |
| --- | --- | --- | --- |
| Field mouse, Hazel | A log, three grass tufts and a seed pile | Day | Windfalls, Long grass |
| Toad, Bumble | A full pond, a log and at most 2 light | Night | Old well |

- Real wood mice are mostly active at night. The mouse is a day critter here so the Orchard has someone awake at both times.
- `haunt` in `profiles` names a place a critter always returns to: the pond for a newt or toad, the seed pile for a mouse.
- The toad eats live worms and flies. The mouse eats no live bait.
- The adult tint is skipped for these two because it turned brown fur gold.

### Visitor questions

- `quizFor` writes the question for Poppy (favourite food, then favourite bed) and Noah (waking hours, conservation status, then strongest trait). The count of past visits picks the topic, so a regular asks something new each time. Critters with nearly equal traits get the status question.
- Questions offer three answers, apart from waking hours, which has two. One wrong food or bed is something the same critter also likes, so only its real favourite will do.
- Getting it right first time adds `FIRST_TRY` (3) coins. A wrong answer costs nothing else. It is struck out, a clue appears and the visitor waits. `street.miss` stores the turn of the last mistake, so reloading does not restore the bonus.
- `rng` gives related results for related seeds. Mix the seed first, as `quizFor` does, or answers fall into a pattern.
- `phase11.cjs` checks the unlock, both critters, every kind of question for every species, where the answers sit, the bonus, reloads and seven sizes.

## Phase 10 · Conservation status and the nature reserve

### Conservation status

- Status belongs to the species, never to one critter, so it is not a sixth trait. It changes no odds, prices or stats.
- `redList` holds the category, the real species a critter stands for, the place and year, one fact and one way to help. `redLevels` holds the wording and colours. **Never guess a category.** Find a source, and use NE (Not evaluated) if there is none.
- It shows as a badge in the Field book, a line on the Traits tab at home and in the carrier, a Status page for each species, and the **Species status** list in the reserve.

| Critter | Stands for | Category | Source, read from search results on 27 December 2026 |
| --- | --- | --- | --- |
| Woodlouse | Common rough woodlouse | LC, Great Britain | British Myriapod and Isopod Group species page |
| Snail | Garden snail | LC, Europe | IUCN European assessment, cited by Wikipedia |
| Cricket | Field cricket | VU, Great Britain 2015 | Sutton 2015, cited by Back from the Brink and NBN Atlas |
| Ladybird | Seven-spot ladybird | NE | Buglife species page |
| Frog | Common frog | LC, Great Britain 2021 | JNCC SSSI guidelines 2022 and NatureScot |
| Sand lizard | Sand lizard | EN, Great Britain 2021 | Amphibian and Reptile Conservation |
| Butterfly | Peacock | LC, Great Britain 2022 | Butterfly Conservation Red List |
| Hedgehog | European hedgehog | VU, Great Britain 2020. NT worldwide 2024 | Natural England and the Mammal Society |
| Newt | Great crested newt | LC, Great Britain 2021 | JNCC SSSI guidelines 2022 and NatureScot |
| Firefly | Common glow-worm | NT, 2024 | IUCN Firefly Specialist Group, reported by Buglife |
| Field mouse | Wood mouse, or long-tailed field mouse | LC, Great Britain | Mammal Society species page |
| Toad | Common toad | NT, Great Britain 2021 | UK report to the Bern Convention, citing Foster et al. 2021 |
| Spider | Ladybird spider, *Eresus sandaliatus* | VU, Great Britain | British Arachnological Society designations table |
| Gecko | Moorish gecko, *Tarentola mauritanica* | LC, worldwide Red List | Reptile Database and Wikipedia |
| Hermit crab | St Piran's hermit crab, *Clibanarius erythropus* | NE, no assessment found | MarLIN species page, the Wildlife Trusts and Marine Biodiversity Records 2016 (rediscovery in Cornwall) |
| Scorpion | Yellow-tailed scorpion, *Tetratrichobothrius flavicaudis* | NE, no assessment found | British Arachnological Society, Animal Diversity Web and Wikipedia |
| Axolotl | Mexican axolotl, *Ambystoma mexicanum* | CR, Red List 2019 | San Diego Zoo Wildlife Alliance factsheet. Densities from AP reporting of the UNAM census. Sources differ on the exact 2014 figure |
| Earthworm | Common earthworm, *Lumbricus terrestris* | NE | Buglife and National Geographic species pages. The estimated decline is from Barnes and others, 2023, PLOS ONE (PMC10069791). A later preprint disputes its method, so always say "estimated" |
| Moss sprite | Moss folk of German legend | FT, not a real animal | The Brothers Grimm, *Deutsche Sagen*, described on Wikipedia under Moss people |
| Ember drake | The dragon in *Beowulf* | FT, not a real animal | World History Encyclopedia and Wikipedia |

The original pages could not be opened from the build environment. Check them directly before relying on a category outside the game, and recheck when a list is revised.

### The nature reserve

- `state.reserve` appears with the first release. It holds `homes` (everyone released, by species), `pop` (releases that counted, by notice), `follow` and `news` (finished notices not yet shown). Saves from before 0.10.0 count earlier releases from their keepsakes, without the Golden heart, towards `homes` only.
- `retire` is the only way in. It calls `joinReserve` before the critter leaves, so a release, a goodbye and an elder that leaves while the player is away all follow the same rules. Freeing a critter from the carrier does not count.
- Release still needs an adult that has lived in a tank for five days. `letgo` replaces the old confirmation and shows exactly what will count.

| Notice | Releases | The tank it leaves from | Reward |
| --- | --- | --- | --- |
| Frog pond rescue | 3 frogs | Full pond, moss, no algae | Pond garden |
| Hedgehog haven | 2 hedgehogs | Cover 9, a log | 300 coins |
| Pollinator patch | 4 butterflies | 3 flowers, Light 4 | Golden flowers |
| Bring back the glow | 4 fireflies | Moisture 6, Light 2 or less | Glow mushrooms |
| Sandy bank | 3 sand lizards | 4 sand, Warmth 7 | 300 coins |
| Field song | 3 crickets | 4 grass tufts, Warmth 4 | 200 coins |

- Every notice also needs Health 70. The first four are from the design document. Sandy bank and Field song were added because those two species are at real risk in Britain.
- The design has one challenge open at a time. Here one notice is followed, which sets the goal and hints, but any notice can progress. A release is never wasted because the wrong notice was open.
- Populations climb Rare, A few, Growing, Thriving through `popLevel`. This is the reserve in the game. Keep it clearly apart from the real category, which is always labelled Real life.
- `reserveScene` draws six corners that recover with their notices. Gifts live in `decor` on page two and change ponds, flowers and fungi in every tank.
- Reach it from the reserve tile on the Wildlife map, the Noticeboard and the hints.
- `phase10.cjs` finishes all seven notices from tanks built with shop supplies, and covers statuses, refusals, gifts, following, pairs, elders, time away, older and damaged saves, and the panels day and night at seven sizes.

### Home screen icon (0.10.1)

- `dist` also holds `apple-touch-icon.png` (180), `icon-192.png`, `icon-512.png` and `manifest.webmanifest`. The game still runs from `index.html` alone. These files only supply the icon and name when it is added to a home screen.
- iOS needs a real, opaque PNG and rounds the corners itself. Never add transparency or rounded corners.
- `node tools/make-icons.cjs` redraws all three from the splash frog. It needs Playwright, so it is not part of the tests. Run it after changing `bigFrog`, then look at all three images.
- On iOS a home screen app keeps its own storage, apart from Safari. A player moves a save with Settings, Export in Safari, then Import in the app.
- `phase10.cjs` checks the links, sizes, opacity and top corner.
- The splash frog was redrawn in 0.10.2. `bigFrog` is 65 by 51 with its feet on the last rows. `bigFrogLids` holds only the pixels that change when it blinks, for the top 18 rows, so change the two together.

## Phase 9 · Helpers and the incubator

### Incubator

- An egg no longer hatches in the nest. It waits there safely, for as long as it takes, until the player taps **Take it to the incubator** (`newegg` panel, `moveEgg`). The pair cannot court again while an egg is in their nest.
- Mabel lends the incubator, `state.incubator`, with the first egg. It appears between the live bait tanks on the Bays shelf. It has one cup. A second costs 150 coins and a third 300 (`cupCosts`).
- An egg needs `INCUBATE` (4 hours) of good conditions. Warmth must match its species in `eggWarmth`, from 1 (Cold) to 5 (Hot), and the panel always names it. One misting lasts `MIST` (3 hours). If either is wrong, progress pauses. An egg is never lost or harmed.
- Turning is optional care. An egg can be turned once for each hour of growth, up to three times. Each turn starts the baby with 3 more trust. All three raise its weakest trait by one, recorded in `p.lift`.
- **Candle** lights the egg from behind to show the baby growing. A Moonlit baby twinkles. Candling is only a picture and must not change the save.
- `advanceIncubator` works out each egg in one step, so time away and time at home give the same result. A full carrier holds a finished egg. A baby that hatches while its cup is open is shown at once.
- `eggStatus` is the one reading of an egg for the panel, shelf, hints and away report. Every pause must say what would end it.
- `BROOD` remains only to convert the progress of eggs laid before 0.9.0. Wild eggs collected before 0.8.0 still hatch in a tank from the Egg basket.

### Helpers

| Helper | Cost | Unlocked by | Does | Holds |
| --- | --- | --- | --- | --- |
| Auto-mister | 250 | 3 species | Re-damps soil that is already damp when any of it dries | 5 pours, filled from the free pours |
| Clean-up crew | 250 | 5 species | Clears one dropping or mould patch an hour | Nothing |
| Timed feeder | 300 | Growing up award | Serves one portion to everyone in the bay when food drops below 30 | 12 meals, 1 coin each |

- Open them from **Care**, **Shop** or by tapping one on the glass. Each is kept in `t.help` for its own bay. It can be switched off or moved to another bay with its contents. A refunded build keeps its helpers.
- Helpers earn no coins, goals, feeds or trust. The mister ignores dishes and ponds, and the feeder gives no water. Keep it that way, so a visit always matters.
- The design unlocks the feeder with a Best friend. It opens with the first adult instead, because hunger is what most often pauses a pair.
- Everything runs inside `advance`, so it works the same while away. The hint and away report say when one is empty.
- `validHelpers` checks both systems. The fields are optional, so older saves stay valid.
- `phase9.cjs` covers the nest, cups, warmth for every species, mist, turning, candling, full carriers, older eggs, helper prices and rules, moving, refills, time away, damaged saves and the panels at seven sizes.

## Phase 8 patch 1 · Explaining pairs and eggs

The breeding rules, odds and timers are unchanged. The game now explains them when they matter.

- `settle` sets `t.introduce` when a partner moves in. `meetPair` opens **They're a pair!** once both are home and the newcomer has a name, then clears it. If that moment is missed, the hint offers it. Pairs from 0.8.0 are introduced once after the upgrade.
- `pairStatus` is the one reading of a pair. The tank meter, **Pair and eggs** and the introduction all use it, and it must agree with `courting`. Every pause gives a short word and a tip that says what would end it. Add both when adding a new condition to `pairNeeds`.
- `pairMeter` sits on the front of the tank below the last row of tiles, so it never covers a tile. It hides while building, watching or playing. Tap it for **Pair and eggs**.
- `t.missed` records a courtship without an egg. The hint and away report mention it until the player looks, an egg is laid or a day passes. `pairNews` only shows a pop-up for things that happen in front of the player.
- **Book → Guide → Breeding** and **How it works** open the same page. Times come from `COURT` and `INCUBATE`.
- `phase81.cjs` checks the introduction, every pause reason, 300 random pairs against `courting`, missed eggs, older saves and the panels at seven sizes.

## Phase 8 · Catching, traits, pairs and the hex map

This changes the order of the game. **Catch, build, move in, raise, pair.** Building a habitat no longer brings a stranger in. `recheck` only watches an explorer's way home.

### First trip

- A new player starts at **Find a critter**. Mabel lends a Willow basket and berries through `startTrip`. The first trap ever set (`firstTrip`, `wild.trips` is 0) always succeeds and is due in 4.5 to 8.5 seconds. Keep it below ten. With nothing discovered it only offers `starters`, whose homes cost less than the starting coins.
- The first trap has its own screen with no countdown. Every later trap keeps the two-hour window and hidden catch time.
- In a new game the first catch leads straight to a free tank (Phase 19). Otherwise the welcome card asks for a tank. `homeStep` turns each unmet need of the carried critter into one hint with a working action. `phase8.cjs` builds a home for all ten species by following hints alone. Keep that check when adding a need.

### Critters and traits

- `rollCritter` decides the whole critter when the trap is set, so reloading cannot change a catch. `makePet` turns the roll into a resident.
- Five traits run from 1 to 10, in `statNames` order. Wild critters have 1 to 8. **Vitality** sets the lifespan, **Fertility** the egg chance, **Hardiness** slows hunger and thirst, **Charm** raises tips and **Luck** finds treasure and helps Moonlit young. `rating` shows them as one to five stars.
- `lifeDays` is the average life of each species in days. Vitality moves it from 76% to 130%. A caught adult has already lived 6 to 10 days in `aged`.
- **Moonlit** is the rare look, about 1 wild catch in 50 (`MOONLIT`), rising after 20 catches without one (see Phase 17). It is separate from the six coats and drawn by `furOf` and `moonDust`. Colours shows a moon once one is found. The `moonlit` panel explains it to players, see Phase 16.

### The carrier

- `wild.carrier` holds six critters. Time stands still for them through `p.held`, and `settle` shifts their dates when they move in. A full carrier leaves the catch in the trap and pauses a hatching egg. Nothing is ever lost.
- `settle` moves a critter into a suitable tank, `pickUp` takes it out, `setFree` releases it for 8 coins after asking.
- **Set a trap here**, the forest screen, the carrier and each critter's Home tab all lead to one another.

### Pairs, eggs and young

- Two of one species, one male and one female, can share a tank. `t.pet` is the one shown in panels and `t.mate` is its partner. Tap either one, or **Swap**, to change over with `swapPair`. Meals, drinks, play and care reach both. `partnerView` draws the partner with the ordinary movement code.
- Courtship needs two adults who are not elders, fed, watered, healthy and in a tidy, suitable tank. See `pairNeeds`. It takes `COURT` (8 hours), twice as fast while both are having fun. Then `eggOdds` decides, from 16% to 70%, plus up to 8 points for friendship, see Phase 31. A miss starts again. After an egg the pair rests for a day, and waits while a baby lives with them, see Phase 32.
- The egg waits in the nest until the player takes it to the incubator, see Phase 9. `childOf` usually passes on the stronger trait, sometimes the weaker, and can change by one. Coat and personality come from either parent, with a small chance of something new. One Moonlit parent or two raise the chance of Moonlit young.
- A neglected pair goes exploring together and comes home together.

### A full life

- `growOld` marks a resident when its life is complete. It waits `FAREWELL` (3 days) for a goodbye, then goes by itself. `retire` leaves the species keepsake, 60 coins and a page in **Old friends**, which holds 60. Nothing dies.
- Residents from older saves get traits once in `giveStats`, with at least 14 more days. Wild eggs already collected still hatch from the basket.

### The map

- `hexes` lists each tile with a column, row, terrain and a trap spot or locked area. `terrain` and `ground` hold the art. `mapLand` caches the picture and redraws it eight times a second. It follows the time of day.
- Fifteen tiles are trap spots. An area the player has not opened yet lies under mist. Mabel's camp opens Wildlife supplies. To open an area, add its sites and an entry in `areas`, then give its tiles spot numbers.
- One spot has fresh tracks each day. Its marked species is three times as likely there. `freshTracks` derives it from the date.

### Checks

- `validCritters` checks partners, carried critters, nests, traits and old friends with the same rules as a resident at home. New history icons must also be allowed in `validGardenBook`, or the save is refused.
- `phase8.cjs` covers the first catch at every Forest spot, hint-only homes, trait and Moonlit rates, the carrier, pairing, eggs, inheritance, goodbyes, away reports, damaged and older saves, map tiles and the new panels at seven sizes.

## Phase 7 patch 1 · Kinder care, first-day guidance and backups

### Neglect and coming home

- Only food or water below 10 counts as neglect. `p.low` counts those hours and any meal or drink that fixes both resets it. A resident leaves at `LEAVE_HOURS` (72). Dirt and a poor habitat still lower health, mood, growth and tips, but never make a resident leave.
- Low fun never sends a resident away or lowers health. After `SULK_HOURS` (8) waking hours below 10 fun it sulks. `p.glum` counts them. Any play ends the sulk at once.
- From `WARN_HOURS` (24) the hint, tank bubble, profile, shelf and return report all say how long is left. Use `leaving`, `leaveTime` and `lacking` for any new place.
- A resident who leaves is kept whole in `t.gone`. No stranger takes the bay while it is away. The hint opens the recall panel, which asks for a suitable habitat and no chores. Calling it brings the same resident back after a minute with its name, age, bond, coat and memories. A return pays no discovery coins.
- `letGo` is the only way to lose an explorer, and it always asks first.
- `validGone` checks an explorer with the same rules as a resident at home. The new fields are optional, so older saves stay valid.

### First day

- Watch, Explore, Wildlife supplies and Traps and map stay hidden until the first trip into the wild. `openedUp` is the only check for a trip. Since 0.18.1 they also wait for the Map button in a new game.
- `guideStep` returns each hint with its action. Every new hint needs an action that does what the words say. `guide` returns only the words.
- Damp-soil hints count the tiles still missing and notice when the leaves themselves are dry.
- Opening Bays at the end of the tutorial shows **First habitat complete!** with the next goal. `nextGoal` also feeds every fourth hint. Extend it when a new bay, area or species opens. Keep the hint cycles free of common factors with the number of tips, or some tips never show.

### Backups

- `keepStorage` asks the browser to keep the save. The browser may refuse.
- `backupDue` offers a backup one day after the first resident, then a week after the last backup or reminder. Settings shows the last backup.
- `phase71.cjs` checks neglect times, sulking, warnings, return and refusal paths, damaged saves, every hint action, goals, backups and the new panels at seven sizes.

## Phase 7 · The Wetland, newt and firefly

### The Wetland

- The second hex on the Wildlife map opens at four discovered species. The map shows progress while it is locked, then a **New** flag and a line in Explore until the first visit. `state.wild.wetland` records that visit and keeps the area open. `openAreas` is the only unlock check.
- `areas` lists the open areas. `sites` holds three spots per area, and `areaOf` works out the area from the spot number. Add new areas at the end so saved spots stay valid. Spot one of an area suits the basket, two the net and three the reed box.
- The spots are Moss bog, Reed bed and Quiet pool. The Forest traps, bait and prices all work here. One trap serves every area, so a tap on another area leads to the trap that is out and says so. Live bait is still caught in the Forest.
- `marsh` paints the Wetland. `trapProp` draws the trap, flag, egg and Mabel for every area.

### Newt and firefly

| Resident | What attracts it | Active | Wild egg |
| --- | --- | --- | --- |
| Newt, Ripple | A full pond, reeds, moss and at most 2 warmth | Day | Quiet pool, Moss bog |
| Firefly, Glimmer | Reeds, moss and 6 moisture | Night | Reed bed, Moss bog |

- A habitat that suits both can attract either. A pond with one reed and one moss brings the newt. A marsh without a pond brings the firefly. One rock makes the tank too warm for a newt.
- `glowArt` lights the firefly from inside `petSprite`, so it shows in every view. The light goes out while it sleeps. Its habitat score asks for 3 light or less so the glow stands out.
- The newt eats live worms. The firefly eats no live bait.
- `animal` keeps the whole sprite inside the glass for every species. `motion` still uses the full range.
- `phase7.cjs` checks the areas, unlock, notices, shared trap, saved spots, both arrivals, behaviours, the light, both games and ten-species panels at seven sizes.

## Phase 6 patch 1 · Photo storage and save warnings

- Photo pixels live in IndexedDB, database `tinyHabitat`, store `photos`, as `{data, at}` under an id. The main save keeps each photo's id, date, name and behaviour. `localStorage` holds about 5 MB for the whole site, shared with every other page on the same address, so keep large data out of it.
- `movePhotos` writes, reads back and compares each photo. Only a confirmed photo joins `photoIds`, and only those lose their pixels in `packed`, which `save` uses. If IndexedDB is missing, blocked, full or faulty, the photo stays in the main save as before. Never drop pixels earlier than this.
- In memory a photo gains `data` once it loads. A photo that cannot be found stays on record with a message. It returns if storage does. Check `pic.data` before drawing.
- `tidyPhotos` runs once per visit and removes photos over a day old that no save mentions. It does not run after an unreadable, failed or missing save.
- **Export save** waits for the photos and writes a complete file. **Import save** gives the photos new ids. Use `backupText` for files and `packed` for the main save. A plain copy of the main save has no pictures. Versions before 0.6.1 cannot read a moved save, but they leave it untouched.
- `saveFailed` means writing failed. Saving is retried and recovers by itself. `storageBad` means the existing save could not be read, so nothing overwrites it. Either one opens a warning with a download, then leaves a red bar on screen that reopens it.
- `phase61.cjs` tests these with a stand-in database that can fail in four ways. After changing this area, also upgrade a save from the previous release in a real browser.

## Phase 6 · Bay three, two species and an art pass

### Bay three

- Bay three costs 400 coins plus the 20-coin tank. It needs bay two and five discovered species. The bay card shows progress out of five. `bayReady` is the only unlock check. Bays open in order and each unlock charges once.
- Tanks are stored in order. Opening a later bay while an earlier one has no tank leads to the earlier bay, so a purchase can never land in the wrong place.
- `cabinetLayout` returns `rows` with a position and height for each shelf row. With three bays the lower resident row gets a full tank and bays five and six shrink to signs. `cabinetRow`, `changeView` and the ivy all use those rows. `valid` accepts one to three slots.
- Customers can be shown any named resident. **Swap** steps through every occupied bay.

### Butterfly and hedgehog

| Resident | What attracts it | Active | Wild egg |
| --- | --- | --- | --- |
| Butterfly, Petal | Three flowers, 4 light and 6 greenery | Day | Clearing, rarer find |
| Hedgehog, Bramble | Three leaf piles, a log and 8 cover | Night | Leaf litter, rarer find |

- Both have a full personality, tastes, habitat score, hourly job, pet game, coat colours, facts and keepsake. The tables in the earlier sections include them. The hedgehog eats live worms. The butterfly eats no live bait.
- `foodBias` and `trapBias` have one weight per species in each row, in `kinds` order. Add new species to the end so older saves and existing order stay the same. The odds panel fits four finds. The nursery basket fits ten egg types.
- The Field book shows six visitors a page with a **Page** button.
- Timid residents now retreat from a tap right up to the glass. The retreat limit used to be narrower than the walking limit, which could move one towards the tap.

### Drawing rules

- `lids` lists the pixels that close each resident's eyes. The game builds an `eyes shut` sprite from each entry. `petSprite` uses it whenever a living resident sleeps, in the tank, the shelf, Watch, profiles and Care, and for a short blink while awake. Album pages have no birth time and stay awake. Every new species needs an entry. Avoid drawing eyes over a sprite in code.
- The butterfly folds its wings with `Butterfly rest`. The hedgehog uses `Curled hedgehog` for its ball.
- All six earlier residents were redrawn with a clear face. Eyes and other fixed details must use colours outside the four coat groups in `palette`, or they change with the coat.
- `drawing` paints the large pictures: the frog, log and rock on the welcome screen, and Mabel, the book and the compost at the counter. Never enlarge a small icon to fill a scene.
- `phase6.cjs` checks sprite shapes, closed eyes for every species, coat and age in five views, both new arrivals and their behaviours, the bay three unlock, three-bay layouts at eight sizes, book pages and older saves.

## Phase 5.1 patch 1 · Clear trap status

Setting an egg trap used to change little more than a line of text, and nothing outside the Forest showed a trap was out. The rules, odds, prices, timers and save format are unchanged.

- The Forest scene always carries a sign: **No trap set**, **Trap set** or **Trap ready!** Before setting, missing gear is red and a line below the odds names what to buy. When everything is owned it says the trap is ready to set.
- **Set trap** drops the chosen trap into the scene with a bounce, dust, a landing sound and a waving flag. A green **Trap set!** panel names the trap, spot and bait used. Below it are the countdown, a progress bar and the local time the search will be finished by.
- While a trap is out, a small basket badge sits on Explore and the Forest hex. The Explore menu shows the time left on the map button, the map shows the actual trap with a progress bar, and Wildlife supplies marks that trap **In forest**. The red alert replaces the basket badge when the trap is ready.
- `trapSign`, `trapBadge`, `trapBar` and `trapLeft` read `state.wild.set` and never change it. `trapDrop` is a transient animation time and must not be saved. The bar, countdown and finish time use the whole two-hour window. Never derive them from `due`, which would reveal the hidden catch time. The map button keeps the accessible label Wildlife map while its visible countdown changes.
- `phase52.cjs` checks each status, all nine trap and spot pairs, missing gear, the hidden catch time, the unsaved animation, a reload and the layouts at six sizes.

## Phase 5.1 · Live bait and resident gender

### Where to start

Once a habitat is selected, **Explore → Wildlife map → Catch bait** opens the Forest. Players can also enter from the Forest trap screen during an egg hunt. Select a bait type and buy its reusable tool here or under **Shop → Wildlife supplies → Tools**. The right tool equips automatically. Tap the moving youngster inside the white corners. A sighting lasts 6.6 seconds in each 8.5-second cycle. One catch is allowed per sighting. The next sighting can be in a different place. The egg trap continues independently.

| Bait | Forest spot | Tool and coins | Tank requirements | Time to adult | Who can eat it |
| --- | --- | --- | --- | --- | --- |
| Worms | Leaf litter | Trowel, 5 | Soil, leaf litter, wet | 60 minutes | Frog, Sand lizard, Hedgehog, Newt, Toad, Hermit crab and Axolotl |
| Aphids | Clearing | Soft brush, 6 | Compost, clover, misted | 30 minutes | Ladybird |
| Flies | Brook | Dip net, 8 | Coir, fruit, damp | 45 minutes | Frog and Sand lizard |

### Raising and serving bait

- **Bays** shows two dedicated glass tanks below the first resident row. **Bait tanks** on the catch screen shows the same pair, plus counts of unplaced youngsters. Select a free tank, choose a kind, and tap the three plus tiles. Setup and watering are free. Each tank holds one kind. Clear the setup only when empty. Starting requires two wild youngsters of that kind. A tank with one survivor can take one matching youngster.
- Each watering lasts six real hours. Dry tanks pause and keep all progress. Water again to resume. The timer shows the next adult or new youngster. Two or more adults produce one youngster per full growth interval until six individuals share the tank. Newborns take the usual time to mature. Harvesting below two adults resets production progress. Players can take the last two if they wish.
- **Store one** moves a single adult to the shared bait jar. **Care → Live bait** shows the current resident, food level, compatibility and jar counts. Only a named resident at 95% food or below can accept a compatible item. A live meal follows standard feeding and records what the resident ate. Woodlice, snails, crickets, butterflies and fireflies keep their existing diets. Special live-food benefits and resident breeding await Adam's direction.
- The resident portrait shows Male or Female alongside age and species. The shared personality routine assigns a missing gender from the resident's saved seed for both arrival paths and older saves. Keep this value through care, renaming, reload and bay changes.

### Persistence and checks

- The optional `insects` object stores gear, catches, most recent claimed sighting per kind, adult jar counts and two beds. Keep the worm, aphid, fly order stable. Store ages and production progress in milliseconds. Validate on cold load using `validInsects`. Keep bait separate from resident tanks, refunds, undo, egg lures and traps. The save key is unchanged.
- `advanceBed` stops at maturity, birth and moisture boundaries. Both active play and offline catch-up use this function via `tick`. Repeated updates at the same time are harmless. The away recap reports newly mature bait and dry tanks. The Bays badge flags tanks with adults or expired water.
- `phase51.cjs` checks all three tools, missed and duplicate catches, pair and habitat gates, capacity, moisture loss and recovery, active versus offline growth, individual storage, six diets, resident genders, old and malformed saves, reloads, and the controls at six screen sizes. Check the shelf, tool prices, sighting marker, setup instructions, jar and gender label in a mobile browser layout before release.

## Phase 5 · Forest eggs and habitat furnishings

**Phase 8 replaces parts of this section.** Traps now catch critters instead of eggs, the map is a full hex landscape, nobody arrives by wandering in, and bays are no longer reserved. The shop, odds, timers and hidden outcomes below still apply. The nursery rules apply only to wild eggs collected before 0.8.0.

### Wildlife trips

- **Explore → Wildlife map** opens the map. Forest is open from the start and the Wetland opens later, see Phase 7. Choose Leaf litter, Clearing or Brook. Each has its own scenery, three or four possible critters and different odds for each trap and food combination. Tap the odds panel to inspect the approximate chances.
- **Shop → Wildlife supplies** sells the reusable Willow basket, Silk net and Reed box for 10, 14 and 16 coins. Berries, Seeds and Grubs cost 2, 3 and 4 per attempt. These supplies and eggs belong to the player across every bay. Keep them outside the refundable tank inventory and undo history.
- Choosing **Set trap** consumes one matching bait. One trap can be active across the shop. The catch chance ranges from 48% to 93% based on all three selections. The trap type and bait also weight species in the local pool. A successful attempt resolves at a uniformly random millisecond within two real hours. A miss resolves at two hours. The countdown shows the time left in the whole search window, never the hidden catch time.
- Save the outcome and absolute deadline when the trap is set. The clock, startup and return paths call the same completion check. Preserve an unclaimed egg indefinitely. The Explore alert and away recap point players to the result. Collect or reset exactly once before reusing the trap. Avoid awarding anything on redraw or rerolling when reopening a save.

### Nurseries

- Use **Explore → Wildlife map → Egg basket** or **My supplies → Traps**. Eggs are stored by species until used. Each card checks the active bay against the same requirements used for wild visitors. Match the values in `eggNeeds` and the admission predicate in `species`. An occupied bay cannot receive an egg. Spare eggs stay safe while the player works towards a free bay.
- Placing an egg fills the tank until it hatches. Show the incubating egg and progress on both the shelf and the full tank. Tap the egg, keeper hint or Care to check progress.
- Earn ten real minutes in suitable conditions to hatch. Conditions can change during offline simulation, including water evaporation. Pause without losing progress and resume when suitable. Returning an egg resets its timer. A whole build refund also returns the egg. Hatching calls the ordinary arrival and personality code, preserves the exact birth time, and adds a habitat history event. First discovery still pays just once.
- Global `wild` data holds owned traps, bait counts, eggs and the current attempt. Optional tank fields are `nursery` and `egg` with species and accrued milliseconds. `validWild` runs at cold startup. All constants it needs must already be initialised. Keep the v1 save key and initialise new bag slots on restore and undo. The timers use the device clock like the rest of the simulation.

### Shop and checks

- 18 new items bring the catalogue to 32 slots. Extras adds a bridge and lantern. Homes contains a cottage, cave, nest, acorn hut, tent, clay pot, hollow stump and mushroom house. They provide shelter, serve as beds when a favourite is missing and give residents hiding places. Garden adds fern, berry bush, reeds, cactus, clover, fungi, arch and crystal. The six living items are renewable food sources for the six species. Keep each item's effects in `furnishings`, including drag previews. Cover must accumulate with the original habitat materials.
- The Phase 5 suite checks the five hexes, supply purchases, all 27 combinations, weighted catch selection, both ends of the time window, empty traps, reloads, single collection, occupied bays, all six recipes, incubation, refunds, paused progress, water loss, two independent bays, offline hatching, the 18 new items, old and invalid saves, six screen sizes and a cold restart. Test the full player journey with a disposable save. Keep temporary preview files outside the release.

## Phase 4.9 patch 2 · Habitat fit and history

This release develops the six existing residents. Species seven and eight and bay three arrived in Phase 6.

- Tap **Tank status → Habitat fit** or **Fit** on the resident profile. A score out of 100 describes what this particular bay offers this particular resident. The separate Comfort meter continues to govern daily welfare. Terrain and shelter contribute 28 points across four goals. A working habitat task, a productive natural food source, clean drinking water and cleanliness each add 12. Personal likes add six each for a preferred feeding site, bed, decoration and temperature range. Owning a preferred object in the crate earns nothing until it is placed. A food source can be growing and still earn points. Automatic meals still need 100% yield.
- Tap a row for a specific tip. Follow it to the relevant tile, chores, supplies or shop. The green crosses show valid placements and green corners mark legal pond origins. The drag preview colours the full footprint, including moves. The number on Bays counts other bays with alerts. A warning in a shelf window identifies the highest priority need. Tap that tank to look after it.
- The saved seed fixes each individual's four likes. Keep the same food name across Habits, Care, thoughts, new Watch lessons and customer quizzes. Previous learned notes remain intact. Residents prioritise a ripe favourite for four extra fun and favour a suitable bed. Between routines they can visit water, look for food, shelter behind scenery, bask by a lamp or show off by their favourite decoration. Greetings, sleep and immediate care take precedence. At 80% fit with the basic species requirements met, a named resident can gain two trust once a day at a waking hour boundary with at least 50 health and 25 food and drink.
- **Tank status → History → Stages** shows the current checklist. A named resident with at least 50 health, its basic species conditions, at least 60% fit and dirt below 25% earns time for its bay, including during sleep and offline catch-up. Hours pause when conditions fail. New becomes Taking root at 6 hours, Established at 24 and Flourishing at 72. Each step adds five percentage points to the food growth bonus, up to 15%. Healthy plants fill out, logs and rocks weather, and sand or damp soil gains local details. Keep the shelf and open tank on the shared renderer. Milestones appear on return.
- The optional per-bay `garden` object stores up to 72 earned hours, the last daily confidence date and the 48 latest timestamped events. Record arrivals, leaving, significant changes, cleaning, discoveries, natural meals, growth and confidence. Limit repeated entries. Keep this separate from undo history and the resident's personal log. A new resident inherits the bay's maturity and history. Old saves are supported without inventing earlier events. Validate before loading, including during initial script startup.
- `advance` samples fit at the start of each interval. Split at a growth milestone only while the bay qualifies. The next interval then uses the new growth bonus. Do not change progress or award trust from a rendering function. Test a paused habitat one millisecond from a threshold so long absences cannot stall.

## Phase 4.9 patch 1 · Shelf and tank status

- Sunny’s four sand tiles changed the floor and backdrop in the open tank. The shelf used to draw a separate green floor and a strip of grass. Both views now call `paintHabitat` with the same bay, tile positions and conditions. Add future habitat art to that shared renderer. Include the floor beneath unplaced tiles, lit rocks, water level, plants, growth, finds, scenery, trails, dirt and night lighting.
- `shelfSurface` keeps a small offscreen canvas per tank. Refresh scenery at eight frames per second, on elapsed simulation changes, a new backdrop, changed depth or light phase, and when returning to Bays. The resident moves independently at the normal animation rate. Map its position through the same crop as the floor and keep its sprite legible on the shelf. The miniature omits placement controls, water text and chore buttons. Draw alerts outside the scene. Never register gameplay targets, teach observations or grant rewards from a miniature.
- The tank rim now carries one Tank status panel labelled with the current bay. Moisture, cover, plants, heat and light stay in the same order. Short screens retain the labels and values. Taller screens add icons. Tap the panel or Details to see the bay number, resident name when present, readings, bars, dirt and guidance. Use `readings` for both views. Dragging an item still highlights affected conditions. The clock remains separate and Watch mode keeps its single exit target.
- Save format, costs, simulation and unlocks are unchanged. Keep both releases byte-identical and test the four-tile sand patch alongside a planted pond at night and in daylight. Check the shelf again after moving items, changing the scenery or switching bays.

## Phase 4.9 · Getting to know each resident

### Clock and daily routine

- The habitat shows a 24-hour clock, daylight phase and current routine. Tap the clock to see the schedule, countdown, Profile and Habitat activity. The small clock also works on the start screen, shelves and counter. In Watch the time is read-only so a tap still exits. The clock uses local device time. It runs at real speed.
- Dawn starts at 06:00, day at 09:00, dusk at 18:00 and night at 21:00. The light outside and the resident's schedule are separate. A new arrival stays awake for its first 15 minutes even during its usual sleep window.

| Routine | Most residents | Snail |
| --- | --- | --- |
| Explore familiar places | 09:00–12:00 | 21:00–00:00 |
| Spend more time at the habitat task | 12:00–18:00 | 00:00–06:00 |
| Wind down at a favourite place or bed | 18:00–21:00 | 06:00–09:00 |
| Sleep | 21:00–09:00 | 09:00–21:00 |

### Trust and memories

- Tap a named resident and choose Mind to see its thoughts, trust, favourite place, usual meal hour and personal greeting. Tap the underlined meal field for instructions or the favourite place to mark it in the tank.
- Trust starts at 8 for Timid, 28 for Curious, 20 for Lazy, 32 for Playful and 24 for Adventurous, plus 62% of existing bond rounded down, capped at 85 on migration. Successful personal care adds three trust and a greeting adds five, each with a separate five-minute cooldown. Maximum trust is 100. Bond retains the previous milestones. Existing bond-based reactions at the glass still work.
- The five greetings are Sit quietly, Show a leaf, Rest together, Play peekaboo and Go exploring. An awake friend with 50 trust recognises a return after at least one hour away. The recap and log record this. Returning to the unobstructed habitat can play its greeting without spending the player's greeting or granting trust.
- Feeding during the same local hour on three different days teaches a meal hour. Keep the most recent 14 distinct day and hour pairs. During that hour the resident looks for its usual feeding spot more often. Self-feeding builds familiarity with an object but does not teach the player's schedule.
- Meals at an object, grazing, sleeping there and habitat work build familiarity. Keep up to eight object locations. Three uses can establish a favourite. Lazy residents visit it more often and adventurous residents range further. Moving an item preserves its score and moves its associated feeding location. Packing a favourite prompts a thought. Replacing the same kind within three days restores its familiarity.
- The scrapbook now has 12 stories per resident. Keep previous IDs stable. ID 10 records a favourite place and ID 11 a greeting at 50 or more trust. Thoughts still go to the resident's Log.

### Habitat activity

Tap the clock and select Habitat activity to see requirements, the next check, the most recent effect and a shortcut to the working area or conditions. The schedule highlights the main activity window. Small benefits can happen during all waking hours. The resident must have a name, be at least an hour old, have 35 health, 10 food and 10 water, and have been awake immediately before the hour changed.

| Resident | What to provide | Effect at an eligible hourly check |
| --- | --- | --- |
| Woodlouse | Damp leaves without mould | Slows rot and improves leaves and a neighbouring plant |
| Snail | Watered moss | Helps moss regrow and spreads moss to an adjacent rock |
| Cricket | Grass beside twigs | Improves grass and scatters shoots onto adjacent bare soil |
| Ladybird | Flower or star lily without mud | Advances buds and improves the bloom and a nearby plant |
| Frog | Full pond without algae | Catches gnats, reduces soiling and helps a plant along the bank |
| Sand lizard | Rock and at least seven warmth | Improves the insect supply and leaves tracks in nearby sand |
| Butterfly | Flower or star lily without mud and at least four light | Advances buds and helps the flower and a neighbouring plant |
| Hedgehog | Leaves without mould beside a log | Reduces soiling and rot and helps a neighbouring plant |
| Newt | Full pond without algae | Reduces soiling, refills the pond's food faster and helps a plant on the bank |
| Firefly | Damp reeds without mould | Helps the reeds and two nearby plants |

- A helped plant gains up to six health. Timed boosts increase growth or insect production by 30% for the next hour. A sparkle and the item menu indicate the boost. Normal health, moisture, cleaning, food and sleep rules still apply. Effects are local to the bay.
- Keep daySlot, sleepAt, nextSwitch and nextWork consistent. Split advance at hour boundaries. Only tend applies the hourly effects. It records the last processed boundary and task on the resident. Draw calls and roleMotion are visual only. Include completed tasks in the away recap. Do not grant them again when dismissing it.
- Preserve v1 saves. Initialise missing pet.mind through routine and innerLife. Validate optional trust, timestamps, hours, places, missing object, latest effect and cell boostUntil with validMind before loading. Keep the individual memories separate from the shop scrapbook. Update transferMemory, recognise, pack, objectFields and save validation together when changing movement.
- Both releases use the same self-contained HTML. Browser storage is local to a site or file. Transfer an existing game through Settings → Export and Import before changing devices, file paths or origins.

## Phase 4.8 · Customers and a shop of your own

Released 26 December 2026. This phase shipped with six species and two playable bays. All customisation, regulars and the scrapbook are local to the player's game. The hosted game and standalone offline HTML share the same code. Storage is separate per browser and location. Settings → Export save, then Import save in the destination moves a game manually. Import replaces the destination after confirmation. Export a backup first. A local file viewer that blocks JavaScript or local storage cannot provide normal browser play or persistent saves.

### Player controls

- After naming a resident, tap Bays to see regular customers walk along the shelves. Tap the customer or their speech bubble. Use the bay button to switch between two named residents, Visit bay to make changes, or Pass to skip a request. Poppy asks about food, Idris wants greenery, Mina sketches a well-cared-for resident, Noah asks about waking hours, conservation status or traits (see Phase 11), Ada buys one spare set of twigs, and Theo wants a clean drinking spot. No resident, decoration or placed object can be sold to a customer.
- Each fulfilled request pays 5 to 11 coins plus one reputation star. A returning customer pays two extra coins. Up to six requests pay each local day. The next visitor comes 90 seconds after service or 30 seconds after a pass. Requests wait for input. Switching bays, leaving and reopening never pays for the same request twice. Only the Sell twigs action takes inventory, from the selected resident's crate. Check the daily limit and current conditions again on completion.
- Tap the nameplate marked My shop above the bays, or My shop at the counter. Rename the shop, see stars and the next unlock, open Goals, Ranks, Regulars, Decor or Scrapbook, and choose Style shop. Tap a finish repeatedly to preview and save changes. Shelves, wallpaper, flooring, light, tank scenery, awning and the counter window have four choices each. The first two are free immediately. Later finishes unlock with reputation. The existing coin-priced decor is independent.
- The illustrated Little moments scrapbook is also available from a resident's Log. It is a shop-wide record and persists after release. The original ten entries are earned through a familiar tap, three meals in the same spot, three garden meals, three separate sleeps at the same bed, a first harvest, a wildflower, trust, a returning admirer, an artist's visit or a nocturnal lily. A memory stores the original name, coat, species, date, story and a small habitat detail. Illustrations are rendered from the record. They are separate from the player's photos.

### Progression

Use the same rep value as earlier goal claims. Each goal or customer request adds one star. Apply earned benefits immediately to both bays. New finishes and shelf details reflect progress.

| Stars | Rank | Benefit |
| --- | --- | --- |
| 0 | Newcomer | Customers, tips and the first finishes |
| 3 | Critter Keeper | Bunting available to buy and extra styles |
| 6 | Habitat Specialist | Five-pour rain barrel, an extra coin on tips and more styles |
| 9 | Nature Expert | Orchid window and brass fittings available |
| 12 | Wildlife Sanctuary | Passive filtering halves algae accumulation |
| 18 | Master Keeper | Automatic misting gives damp rooted plants 25% faster growth |

### Engineering and checks

- Keep street in the global save. Preserve name, styles, regulars, visits, tips, turn, next, day, served, passed, pages and unread. The optional tipDue belongs to each tank. Individual moments and bedLog belong to the resident. validStreet runs before later module constants are initialised. Old saves must still load without the new fields. Keep artwork and species IDs stable.
- Each occupied, named bay receives a welfare check every 30 minutes. Food, water and fun must each be at least 25%, health at least 70% and comfort at least 65% for a tip. A base coin, a bonus for Golden or rarer and a rank bonus are possible. Catch up visits for the most recent eight hours per bay. Normal habitat simulation still catches up for up to 32 days. No paid requests are automatically fulfilled. The away summary includes visits, tips, total coin changes and scrapbook additions. Tips are already included in the total.
- Use background and foreground for page visibility and page cache restoration. Preserve Watch's foreground-only timing. Reopening after a minute shows a recap, including when an ordinary menu was open. Return to the previous safe menu afterwards. No reward is credited by the recap itself.
- Keep Web Audio gesture activation, analyser, closed-context replacement and suspend/resume handling. Settings → Test sound turns on sound, plays two test tones and checks the browser signal. It cannot check physical speaker routing or device volume. Check on iOS hardware after screen locking when available.
- Test all request types, wrong answers, duplicate taps, stock changes, old reputation, six screen sizes, scrapbook persistence, time away, reloading twice and audio interruption. Compare the downloadable HTML byte for byte with the published build. Remove disposable preview fixtures before committing. Never include player saves in the download.

## Phase 4.7 · Living food sources and discoveries

Shipped scope for 26 December 2026. This phase shipped with six starters and two playable bays.

### Controls and balance

- Finish an equipped tool with Done. Tap soil, a plant, a water source or a placed object. If a visitor or a chore blocks the spot, use Care → Inspect tank items, then tap the exact square. Tap the upper glass or an empty patch to interact with the visitor. Drag to invite a curious resident to follow.
- Water soil and Water plant spend one pour. Fill dish takes one and Fill pond takes up to six, limited to the missing amount and available supplies. Get water offers a six-coin jug of eight pours and a way to the rain barrel. Damp soil stays on the ground when a plant is moved. Move transfers an item's growth, health, relevant chores and stored water. Pack up returns supplies and resets the item's progress. Use Inspect ground to check the substrate.
- Plants have health and growth percentages. Damp roots, compost, nearby clean ponds and the right conditions help growth. Mud, mould and poor health can stop it. The time shown estimates growth at the current rate. Recovery is possible by watering or feeding a plant. Plant height and the Trim timer remain separate. A sparkle or insect marks a usable food source.
- An awake resident at 42 or less food automatically takes one compatible, healthy, mature yield at 100%, gains up to 54 food and leaves the source to regrow. At 50 or less drink it drinks from a clean filled pond or dish. A sip brings the next drop in level half an hour nearer (Phase 34.1), on top of evaporation. Autonomous meals count in Habits and the activity log. Direct feeds still teach favourite spots and unlock treats. Play and cleaning still need the player.
- Conditions now shows dirt and a habitat tip. Unresolved scooping, mould, weeds and algae build dirt. Gnats and haze appear from 25%, growth drops to 45% of its rate from 50%, and comfort suffers. Cleaning and time without these jobs reverse the changes. Algae blocks drinking and pond flies. Mould blocks foraging on the affected tile.

| Resident | Renewable sources | Habitat effect |
| --- | --- | --- |
| Woodlouse | Leaf litter and logs | Leaf litter softens faster |
| Snail | Moss, flowers, star lilies and grass | Damp moss regrows faster |
| Cricket | Grass, flowers and star lilies | Grass near twigs regrows faster |
| Ladybird | Aphids on flowers, lilies and grass | Blooms build up aphids faster |
| Frog | Flies on clean ponds, flowers, lilies and logs | Flowers in the tank increase pond flies |
| Sand lizard | Insects around rocks, twigs, logs and grass | Rocks produce insects faster at seven or more warmth |
| Butterfly | Nectar from flowers, star lilies, clover and berries | Flowers and lilies refill faster |
| Hedgehog | Beetles in leaves, logs, stumps and twigs | Logs shelter more beetles |
| Newt | Water fleas in ponds and reeds, worms in moss and leaves | Clean ponds fill faster |
| Firefly | Dewdrops on reeds, moss, ferns, lilies and grass | Reeds gather dew faster |

### Personal records, collections and return visits

- Tap the resident → Log for 32 recent timestamped events and thoughts. Watch notes keeps all eight personal lessons separately. Each needs 45 seconds in visible Watch mode. A two-minute wall-clock cooldown starts after each lesson. Partial progress survives exits and saves. Sleeping residents can still be observed. Background time can finish a cooldown but cannot earn a note.
- Book → Colours records the permanent arrival roll for each species. Classic 65%, Copper 23%, Azure 9%, Golden 2.5%, Albino 0.25%, Midnight 0.25%. Colour is cosmetic. Existing residents stay Classic. Never reroll a saved visitor or change its original arrival time.
- Book → Finds holds eight unique decorations. The first eligible Explore → Forage dig guarantees one. The first three daily digs are eligible. Weeding or raking after occupancy and comfortable residents' gifts share an additional daily opportunity per bay. Place one copy per find across the shop, move it between bays or return it to the book. Display pieces are decorative.
- While you were away compares each bay before and after at least one minute away. It reports actual simulation changes, waiting jobs and shared rewards. The summary grants nothing. Catch-up still has the 32-day cap. Continue returns to play. Finish Watch or an open activity to see a deferred report.
- The v1 save now has optional finds and seenAt, bay displays, soiling and totals, tile vigour, yieldPct and soaked, and individual coat, events, knowledge, studied, readyAt and grazed. Use validGarden, restoreWorld, initLife and entry for compatibility. Preserve per-resident data separately from the species collection. New activity logs start with recorded events only. Do not fabricate earlier memories.
- Extend diets, influences, speciesFacts, the growth modifiers in bedRate and individual observations for every future species. Test all colours on shelf, profile and habitat. Test visible and offline meals, sleep, thirst, cooldown, history and compatibility with old saves. Do not award Watch progress in advance or tick.

## Phase 4.6 · Resident routines and the living habitat

Adam wants the age in days front and centre whenever a resident is tapped. Keep the original saved arrival timestamp for existing and new pets. This phase shipped with six starters and two playable bays.

### Player-facing features

- Tap the resident or the keeper hint to open the individual profile. Keep the age headline on the profile tabs and on the first arrival card. `ageText` counts complete, non-negative 24-hour periods since `p.born`, including time away. The first day shows 0 days and elapsed time, then the profile shows the arrival date. Age is independent of good-care time and the Adult milestone. The Field book's first sighting can predate this individual.
- Needs shows the portrait, age, growth stage, temperament, current mood and activity, six numeric percentages, a bond level and interaction hint. Habits shows favourite food, active hours, sleep and meal locations, last feeding time, meals and plays, routine and favourite game. The underlined locations highlight the corresponding tank tile for five seconds. A1 is the top left, H8 the bottom right.
- Use Care → Feed and tap a spot in the habitat to teach a meal location. Tapping the resident works too. Feeding from Explore records the hand-feeding spot. No earlier feeding location or timestamp is invented for a migrated save. A hungry resident searches for food, revisiting familiar places. Drag a finger over the glass for a curious resident to follow. Timid residents warm up with care. A new object attracts attention for a few seconds after placement. Watch for a celebratory bounce when the resident is comfortable and its needs are met.
- Watch is available beside Explore on the habitat view. It fills the game viewport with a quiet scene, leaving the simulation, ambient audio, field observations and movement running. A drag stays in the scene. A single tap anywhere or Escape returns. Keep the exit accessible, respect mute, suppress control overlays and defer arrival prompts and award cards while watching.
- Habitats change with elapsed time. Wet rocks grow moss, damp patches grow mushroom clusters, grass spreads, buds open, petals drift down and leaf litter collects. Small insects and night lights move around plants. Worn paths follow estimated journeys between a resident's preferred stops. The pond visibly recedes as water evaporates. A rare purple wildflower can appear on unoccupied damp soil with at least three greenery, 18 damp hours and a resident aged at least two days. These details have no inventory value and never take building space, alter recipes or trigger surprise spending.

### Engineering notes for future changes

- Keep `routine`, `den`, `mealAt`, `favourite`, `memoryStop`, `attention` and `residentSheet` shared by every species. Use the current tank and individual pet. The same species in two tanks can have distinct ages, routines, appetites and memories. The shared species entry is for history only. A new arrival starts with its own seed, empty meal history and a newly selected sleeping spot.
- The fields `nest`, `meals` (last eight tile indices), `lastMeal`, `restHours` and `visits` belong to the resident. Occupied shelter is stable until removed. A favourite meal tile is chosen by frequency with the most recent tie winning. Routines vary by seed and are influenced by accumulated rest and repeat feeding. Preserve `born`, trait, seed, needs, awards, bond, journal and wallet during migrations.
- `succession` runs inside `advance` for both online and offline time. Visual counters include `mossAge`, `caps`, `litter`, `bud`, `wild`, `sprout` and `trail`. Travel wear is sampled hourly, independent of frame rate. Keep those counters bounded. The shelf and close-up use the same tank state. Keep the camera, marker, inspection, gesture and watch state transient.
- To add a species, verify favourite objects and fallback shelter, meal selection, day or night rhythm, timid and curious behaviour, special animation, habit labels, location shortcuts, age display and watch artwork. Retain the Phase 4.5 profile and testing obligations below.

## Phase 4.5 changes

1. Layered terrain edges, damp patches, roots, spreading grass, moss, flowers, sand, condensation, pond bubbles and ripples. Keep decorative growth separate from purchased tile contents. Show placement clearly in build mode.
2. Persistent personal traits, movement seeds, species-specific destinations, glass reactions, behaviours worth watching and different sleep schedules. A resident's character should be visible in how it moves and responds.
3. Tap the glass, drag a snack, take photos, manipulate objects and do chores in the tank itself. Preserve the simple Care controls too.
4. Explore offers Bug hunt, Forage, Hand feed, Play and Photo. Three daily forage finds unlock a river crystal. Daily limits control income while leaving play available. Photos are small in-game PNG crops. Keep four per species, with a one-time five-coin bonus for each special behaviour.
5. Bays → Counter opens Mabel's shop. The jar leads to Goals, the book opens the journal, the drawers hold supplies and decor, and the barrel and compost bin show resources. Six decorations, weather and earned items change the scene.
6. Book tracks discoveries, observations, personalities, growth, photos, awards and keepsakes. Daily and weekly goals pay once each. The original five goal ranks now feed into the six-rank system below. Bond levels at 0, 12, 32, 65 and 100 are New face, Familiar, Friend, Best friend and Companion. Benefits include responding to taps, a trick and better gifts, a gold nameplate and greeting, and a golden heart at the counter. Bond gains have a one-minute cooldown and an eight-point daily limit. Release is optional, requires an adult with at least five days in residence and confirmation, pays 60 coins, records a keepsake and preserves the habitat. A player can keep their favourite indefinitely.
7. Web Audio supplies rain, rustling, pond sounds, creature calls and gesture feedback. Start sound from a gesture, respect mute and visibility, and tolerate suspended or unavailable audio.
