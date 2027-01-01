# Adding a critter

Phase numbers are sections of `HISTORY.md`.

## Every new critter must have a personality

Use the existing shared controller for every species. Give it meaningful behaviour from the first playable version. The fallback profile is for resilience only. The regression suite requires a real profile.

| Resident | Characteristic behaviours | Play | Release gift |
| --- | --- | --- | --- |
| Woodlouse | Shelters and rolls up | Leaf shuffle | Tiny shield |
| Snail | Climbs glass and retreats into shell | Snail trail | Pearl shell |
| Cricket | Chirps and reacts to taps | Grass hops | Grass flute |
| Ladybird | Lands on flowers and opens wings | Flower flight | Spotted bead |
| Frog | Catches flies and splashes in ponds | Fly catcher | Lily pad |
| Sand lizard | Basks and investigates | Sun seeker | Sun stone |
| Butterfly | Sips nectar and flutters | Nectar trail | Silk ribbon |
| Hedgehog | Sniffs about and curls into a ball | Beetle hunt | Acorn cap |
| Newt | Raises its crest and paddles in ponds | Ripple trail | River charm |
| Firefly | Flashes signals and flies at night | Light signals | Tiny lamp |
| Field mouse | Stashes seeds and washes its whiskers | Seed stash | Hazel cup |
| Toad | Soaks in the pond and puffs up | Toad crossing | Toadstone |
| Spider | Spins a web and dances | Web weaver | Silk spool |
| Gecko | Climbs the glass and licks its eye | Moth snap | Wall charm |
| Hermit crab | Tries on a spare shell and tucks inside its own | Shell shuffle | Tide charm |
| Scorpion | Glows blue green and raises its tail | Moon watch | Amber bead |
| Axolotl | Waves its gills and rises for a gulp of air | Worm wriggle | Coral comb |
| Stickleback | Dances in zigzags and watches you | Weed weave | See `relics` |
| Minnow | Flashes its side and tastes the water | Fly snap | See `relics` |
| Bullhead | Yawns and settles into the gravel | Stone turn | See `relics` |
| Perch | Raises its spiny fin and hides behind its stripes | Shrimp dash | See `relics` |
| Crucian carp | Sifts the sand and rests in the weed | Lily steps | See `relics` |
| Arctic char | Glides over the stones and shows its red belly | Cold current | See `relics` |
| Eel | Peeps out and ripples along, by night | Moon tide | See `relics` |
| Shore crab | Raises its claws and blows bubbles | Claw snap | See `relics` |
| Beadlet anemone | Waves its tentacles and closes up tight | Drift dinner | See `relics` |
| Shanny | Props itself on its fins and looks about | Ledge dash | See `relics` |
| Starfish | Curls an arm and feels its way | Star steps | See `relics` |
| Lumpsucker | Holds on tight and puffs its cheeks | Hold tight | See `relics` |
| Seahorse | Bows its head and sways with the weed | Shrimp sip | See `relics` |
| Stag beetle | Shows its jaws and takes off | Sap hunt | See `relics` |
| Hazel dormouse | Climbs the hazel and sniffs a flower | Nut run | See `relics` |
| Slow worm | Noses into the earth and tastes the air | Warm spell | See `relics` |
| Leopard slug | Stretches out and nibbles fungi | Silver trail | See `relics` |
| Dart frog | Shows its colours and sits in a pool | Tadpole taxi | See `relics` |
| Leaf insect | Pretends to be a leaf and nibbles an edge | Spot the leaf | See `relics` |
| Chameleon | Changes colour and looks two ways | Quick tongue | See `relics` |
| Giant millipede | A wave of legs and a nose about | Left right left | See `relics` |
| Bearded dragon | Puffs its beard and soaks up warmth | Warm-up time | See `relics` |
| Jerboa | Washes its ears and leaps | Moonlit hops | See `relics` |
| Desert beetle | Polishes its coat and feels the way | Under which rock | See `relics` |
| Tortoise | Munches a flower and stretches its neck | Flower by flower | See `relics` |

A fish also goes in `fishKinds` and `fishPools`. Its needs are for a water tank, and it is caught only with the fish trap (see Phase 46). A sea kind also goes in `seaKinds` (see Phase 77).

1. Add an original pixel sprite, its closed eyes in `lids` and a stable key at the end of `species`. Supply a discovery hint, exact habitat clue, default name, eight more in `kindNames`, a size range in `bodySizes`, favourite food, condition predicate and priority. Test affordability and that hints alone can build its home.
2. Add a `profiles` entry with preferred objects or ground, movement pace and mode, two distinctive observable actions, game name, style and icon. Set `nocturnal` for night species. Add the release object to `relics`.
3. Route every arrival and migrated resident through `personality`. Preserve its seed, bond and one of Timid, Curious, Lazy, Playful or Adventurous across reloads, renames, bay changes and upgrades. Do not reroll on draw. Species controls what it does. Temperament changes how quickly, where and how boldly it does it. Test all five traits, including an unbonded timid and curious individual side by side.
4. Extend `motion`, `tapGlass`, `specialArt`, `animal` and `miniTank` as needed. Handle hunger, sleep, care, display scale and habitats missing the preferred object. Provide two reachable observations and keep their indices stable because older saves store those indices. Check `observe`, `entry` and `capture` with a real photo. Give the critter a fitting sound or deliberate quiet behaviour.
5. Give it a themed playable interaction in `activityLayer`, including feedback, retry, touch handling, completion, fun and bond effects. Reuse reward limits. Test that changing scenes, cancellation and returning from background cannot pay twice or leave a stuck drag.
6. Add a work entry with a short activity name, requirements, result and icon. Supply a projectTile predicate, a real local effect in tend and matching movement in roleMotion. Exercise all five greetings and the shared Mind, meal, favourite place, return and daily routine logic on the new species. Check all activity text fits the small clock and daily routine sheet. Prove that the effect works online and offline and stops during sleep or when the required object is missing.
7. Give each new resident a `tastes` entry. Use two reachable food sources from its diet, two available beds, two visiting spots and two compatible temperature ranges. Add its four terrain checks, task and actionable tips to `bayFit`. Extend the Phase 4.9.2 test fixtures and prove every combination can reach 100% with real items. Check that Watch, Habits, Care and customer questions agree.
8. Decide where a new species can be caught, or which old story it belongs to (see Phase 24). Update the local species pool in `sites`, its `hide` row for markings (see Phase 36), its `nature` row and habitat work name (see Phase 37), trap weights, food weights, shell art, `eggNeeds`, `tempRange`, `eggWarmth`, `lifeDays`, a sourced `redList` row, a `reserveSpots` place and a step in `homeStep` for any new need. A map card fits four critters. Keep old saves valid if a pool changes.
9. Use the shared gender assignment and explicitly decide which live bait, if any, this species eats. Update the relevant diets in `baitKinds` and test both permitted and rejected meals.
10. Add coverage to the tests below. The Moonlit album has a page for land (24 species, full), one for water (13, room for 11 more) and one for far places (8, room for 16 more). The egg basket leaves out fish and critters from far places, and holds 24, which is full. A critter from a far place is never in the wild here: add it to `tripPlaces` in `src/expedition.js` and its supplies to `fromAfar` in `src/store.js`. Species status has pages. If it should come in kinds, see Phase 38 and Phase 50. The reserve is full at seven notices beside its Graphs card. Keep critter sprites 22 pixels wide and 20 high or less, so they fit every portrait. Each species keeps up to four photos in IndexedDB. Preserve the player's collection when adding species or tank sizes.
