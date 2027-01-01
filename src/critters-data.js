// Critter names, traits, lifespans, and how long pairs and eggs take.
const species={
 Woodlouse:['Look under leaves in sheltered soil.','Soil, leaf litter and 3 cover.','Morsel','Old leaves',c=>c.soil&&c.leaves&&c.cover>=3,2],
 Snail:['Look for a damp bed of leaves.','Soil, leaf litter and 3 moisture.','Pip','Fresh leaves',c=>c.soil&&c.leaves&&c.moist>=3,3],
 Cricket:['Listen in tall grass with a hiding place.','Two grass tufts and 1 cover.','Chirp','Grass tips',c=>c.grass>=2&&c.cover,3],
 Ladybird:['Flowers near water bring tiny wings.','A flower, water and 5 greenery.','Dot','Aphids',c=>c.flower&&c.wet&&c.green>=5,4],
 Frog:['A cool splash and a place to hide.','A full pond, 5 moisture and 3 cover.','Basil','Little flies',c=>c.pool&&c.moist>=5&&c.cover>=3,5],
 'Sand lizard':['Warm stones and dry sand suit a sunbather.','Sand, 28°C, 2 cover and at most 2 moisture.','Sunny','Small insects',c=>c.sand&&c.warm>=6&&c.moist<=2&&c.cover>=2,5],
 Butterfly:['Bright blooms in good light bring painted wings.','Three flowers, 4 light and 6 greenery.','Petal','Nectar',c=>c.flower>=3&&c.light>=4&&c.green>=6,6],
 Hedgehog:['A deep, leafy den draws a night wanderer.','Three leaf piles, a log and 8 cover.','Bramble','Beetles',c=>c.leaves>=3&&c.log&&c.cover>=8,6],
 Newt:['A cool, reedy pond hides a little dragon.','A full pond, reeds, moss and at most 20°C.','Ripple','Tiny worms',c=>c.pool&&c.reeds&&c.moss&&c.warm<=2,7],
 Firefly:['Damp reeds and moss glimmer after dark.','Reeds, moss and 6 moisture.','Glimmer','Dewdrops',c=>c.reeds&&c.moss&&c.moist>=6,7],
 'Field mouse':['A log in long grass, with seeds to nibble.','A log, three grass tufts and a seed pile.','Hazel','Seeds',c=>c.log&&c.grass>=3&&c.seeds,7],
 Toad:['An old log by a dim pond suits a grumpy guest.','A full pond, a log and at most 2 light.','Bumble','Slugs',c=>c.pool&&c.log&&c.light<=2,6],
 Spider:['A web on a branch, in a well-hidden corner.','A branch, twigs and 5 cover.','Velvet','Gnats',c=>c.branch&&c.twigs&&c.cover>=5,7],
 Gecko:['A warm branch and a dry den suit a wall climber.','A branch, a burrow and 28°C.','Pebble','Moths',c=>c.branch&&c.burrow&&c.warm>=6,7],
 'Hermit crab':['Warm sand, a drink and a spare shell to try on.','Sand, a shell, water and 22°C.','Pinch','Seaweed',c=>c.sand&&c.shell&&c.wet&&c.warm>=3,7],
 Scorpion:['Hot, dry stones hide a shy night hunter.','Sand, two rocks, 24°C and no moisture.','Ember','Beetles',c=>c.sand&&c.rock>=2&&c.warm>=4&&!c.moist,8],
 Axolotl:['Deep, cool water hides a rare smile.','A large tank, a large pond and at most 18°C.','Coral','Water snails',c=>c.big&&c.lake&&c.warm<=1,9],
 Earthworm:['Deep, dark, damp soil hides a quiet gardener.','Three soil, 6 moisture and at most 3 light.','Wriggle','Old leaves',c=>c.soil>=3&&c.moist>=6&&c.light<=3,4],
 'Moss sprite':['A mossy, spotless home may draw an old friend.','Six moss and a log.','Tuft','Moss tea',c=>c.moss>=6&&c.log,10],
 'Ember drake':['Stones that stay hot may wake an old fire.','Two rocks or slabs and 36°C.','Cinder','Hot embers',c=>c.rock+c.slab>=2&&c.warm>=10,10],
 Stickleback:['Weedy water with a sandy bed hides a tiny builder.','A water tank, two pondweed and three sand.','Prickle','Water fleas',c=>c.water&&c.pondweed>=2&&c.sand>=3&&c.clean>=50,5],
 Minnow:['Clear water and clean gravel bring quick little fish.','A water tank, four gravel, two water plants.','Flicker','Mayfly larvae',c=>c.water&&c.gravel>=4&&weeds(c)>=2&&c.clean>=50,5],
 Bullhead:['Look under the stones of a cool river bed.','A water tank, two den stones and four gravel.','Cobble','Freshwater shrimps',c=>c.water&&c.riverstones>=2&&c.gravel>=4&&c.clean>=50,6],
 Perch:['Sunken wood in a slow river hides a striped hunter.','A water tank, one driftwood, two water plants and three gravel.','Bramble','Little shrimps',c=>c.water&&c.driftwood>=1&&weeds(c)>=2&&c.gravel>=3&&c.clean>=50,6],
 'Crucian carp':['A golden fish rests where the weeds are thickest.','A water tank, three water plants, a floating plant and four sand.','Bronze','Soft weed',c=>c.water&&weeds(c)>=3&&floatPlants(c)>=1&&c.sand>=4&&c.clean>=50,6],
 'Arctic char':['A fish from the Ice Age needs very cold, clear water.','A water tank, six gravel, two cobbles and at most 14°C.','Frost','Mayfly larvae',c=>c.water&&c.gravel>=6&&c.cobbles>=2&&c.warm<=-1&&c.clean>=50,8],
 Eel:['A shy night swimmer hides under stones by a dark bank.','A water tank, two den stones, four sand and at most 3 light.','Ripple','River snails',c=>c.water&&c.riverstones>=2&&c.sand>=4&&c.light<=3&&c.clean>=50,8],
 'Shore crab':['Something scuttles sideways where the tide goes out.','A seawater tank, four sand and two seaweeds.','Scuttle','Mussels',c=>c.water&&c.sea&&c.sand>=4&&seaweeds(c)>=2&&c.clean>=50,6],
 'Beadlet anemone':['A blob of red jelly on a rock. Wait for the tide.','A seawater tank, two rocks and a mussel bed.','Jelly','Tiny shrimps',c=>c.water&&c.sea&&c.rock>=2&&c.mussels>=1&&c.clean>=50,6],
 Shanny:['A little fish props itself up under a rocky ledge.','A seawater tank, two rock shelves and a barnacle rock.','Pebble','Barnacles',c=>c.water&&c.sea&&c.seashelf>=2&&c.barnacles>=1&&c.clean>=50,7],
 Starfish:['An orange star creeps over the mussels on hundreds of tiny feet.','A seawater tank, two mussel beds and three sand.','Astra','Mussels',c=>c.water&&c.sea&&c.mussels>=2&&c.sand>=3&&c.clean>=50,7],
 Lumpsucker:['A round blue fish holds on tight while the waves rush by.','A seawater tank, two rocks and two kelp.','Bubbles','Tiny shrimps',c=>c.water&&c.sea&&c.rock>=2&&c.kelp>=2&&c.clean>=50,8],
 Seahorse:['A tiny horse with a curly tail hides in the seaweed.','A seawater tank, three seaweeds and a mooring rope.','Pearl','Tiny shrimps',c=>c.water&&c.sea&&seaweeds(c)>=3&&c.rope>=1&&c.clean>=50,9],
 'Stag beetle':['Old wood left to rot hides a giant with a pair of horns.','Two rotting logs, four soil and at most 3 light.','Duke','Tree sap',c=>c.rotlog>=2&&c.soil>=4&&c.light<=3,8],
 'Hazel dormouse':['A golden ball of fluff naps in the hazel all day.','Two hazels, honeysuckle and 4 cover.','Dozy','Hazelnuts',c=>c.hazel>=2&&c.honeysuckle>=1&&c.cover>=4,8],
 'Slow worm':['Not a worm, and not a snake. It warms up under cover.','A tin sheet, a compost heap and four soil.','Bronwen','Grubs',c=>c.tinsheet>=1&&c.compostheap>=1&&c.soil>=4,8],
 'Leopard slug':['A spotted giant glides about the old wood at night.','Shelf fungi, a rotting log and 4 moisture.','Domino','Fungi',c=>c.shelffungi>=1&&c.rotlog>=1&&c.moist>=4,8],
 'Dart frog':['A tiny blue frog hops about between the pools in the leaves.','A mist machine, 2 bromeliads, 4 moisture, 22°C.','Cobalt','Tiny flies',c=>c.mistbar>=1&&c.bromeliad>=2&&c.moist>=4&&c.deg>=22,8],
 'Leaf insect':['One of the leaves on this branch is walking.','A mist machine, two guavas and 22°C.','Lettuce','Guava leaves',c=>c.mistbar>=1&&c.guava>=2&&c.deg>=22,8],
 Chameleon:['Two eyes look two ways at once, high up in the lianas.','A mist machine, 2 lianas, 4 light and 24°C.','Prism','Crickets',c=>c.mistbar>=1&&c.liana>=2&&c.light>=4&&c.deg>=24,8],
 'Giant millipede':['Something as long as a ruler is walking on hundreds of legs.','A mist machine, 3 leaf piles, a rotting log.','Caboose','Old leaves',c=>c.mistbar>=1&&c.leaves>=3&&c.rotlog>=1,8],
 'Bearded dragon':['Somebody on a hot rock is waving hello.','A desert lamp, 2 rocks, a stone ledge and 30°C.','Outback','Leaves and bugs',c=>c.dunesun>=1&&c.rock>=2&&c.sandledge>=1&&c.deg>=30,8],
 Jerboa:['Two long feet left these marks in the sand.','A desert lamp, 2 saltbushes, 4 sand and 24°C.','Pogo','Seeds',c=>c.dunesun>=1&&c.saltbush>=2&&c.sand>=4&&c.deg>=24,8],
 'Desert beetle':['Something small and blue just fell over. Is it all right?','A desert lamp, a stone ledge and hardly any moisture.','Indigo','Old leaves',c=>c.dunesun>=1&&c.sandledge>=1&&c.moist<=1,8],
 Tortoise:['A little golden dome is walking from flower to flower.','A desert lamp, 2 desert marigolds, a saltbush and 24°C.','Cleo','Petals',c=>c.dunesun>=1&&c.marigold>=2&&c.saltbush>=1&&c.deg>=24,8]
};
// These live under water, in a water tank. Every other critter needs a dry one.
// Whoever lives under water. The sea kinds need seawater, and the rest need fresh water.
const seaKinds=['Shore crab','Beadlet anemone','Shanny','Starfish','Lumpsucker','Seahorse'],isSea=k=>seaKinds.includes(baseOf(k)),
 fishKinds=['Stickleback','Minnow','Bullhead','Perch','Crucian carp','Arctic char','Eel',...seaKinds],isFish=k=>fishKinds.includes(baseOf(k));
// These have a second picture of their own, for when they move.
const poolKinds=['Shore crab','Beadlet anemone','Starfish','Seahorse'];
// Bullheads, eels and nearly everybody from the rock pools live on the bed. A seahorse does not. The others swim above it.
const bedFish=['Bullhead','Eel',...seaKinds.filter(k=>k!=='Seahorse')],floats=p=>isFish(p.kind)&&!bedFish.includes(p.kind);
// Eels cross an ocean to have their young, and nobody has ever seen it happen, so no eel here ever pairs.
// A beadlet anemone needs no partner: its young grow inside it, and it puffs them out into the water.
const loners=['Eel','Beadlet anemone','Starfish'],isLoner=k=>loners.includes(k);
const kinds=keys(species),materials=keys(stock),dateKey=t=>new Date(t).toDateString();

// Names. A new critter is offered one that nobody in the shop has had lately: see freshName in fieldbook.js.
// Every name is 12 letters or fewer and stands in one list only. A new species needs a line of its own in kindNames.
const petNames=`
Acorn Alder Almond Amber Apple Apricot Archie Ash Aspen Aster Bagel Barley Basket Bean Beetroot Bertie Betty Bilberry Birch Biscuit Blossom Bluebell Bobbin Bonnie Bracken
Bramley Briar Brioche Bubbles Buckley Bunty Burdock Button Cashew Catkin Cedar Chai Chestnut Chickpea Chip Chutney Cinnamon Clementine Cloud Clover Cocoa Conker
Cookie Copper Cornflake Cosmo Cricklet Crouton Crumble Crumpet Custard Daisy Damson Dandy Dill Domino Doodle Dumpling Dusty Earl Edith Elder Ernie Fennel Fern Fidget Fig
Flapjack Flint Florence Flossie Flora Freckle Fudge Fuzzy Gherkin Gilbert Ginger Gizmo Gorse Granola Gravy Gus Harebell Harriet Hattie Heather Henry Holly Honey Hopper
Humphrey Iris Ivy Jasmine Jellybean Jigsaw Juniper Juno Kiwi Lavender Lemon Lentil Lettie Lilac Linden Lottie Lupin Maple Marble Marigold Marlow Marmalade Marrow Martha
Maude Mimosa Minty Mittens Mochi Monty Moss Mulberry Muffin Mustard Myrtle Nettle Noodle Nugget Nutkin Nutmeg Oakley Oats Olive Onion Orla Oscar Pancake Pansy Parsley
Parsnip Patch Peach Peanut Pecan Penny Pepper Percy Petunia Pickle Pippin Pistachio Plum Pocket Poppy Popcorn Porridge Posy Potato Primrose Pudding Pumpkin Quince Radish
Raisin Ramble Reggie Rhubarb Ribbon Rocket Rosie Rowan Ruby Rufus Rusty Saffron Sage Sesame Sherbet Smudge Socks Sorrel Spud Sprout Squash Stanley Sultana Syrup Tansy
Tapioca Teacup Teasel Thimble Thistle Thyme Tilly Toast Toffee Topsy Treacle Truffle Tulip Turnip Twiglet Vera Violet Waffles Walnut Walter Wicket Widget Wilbur Willow
Winnie Wisteria Wobble Woody Yarrow Yoyo Zinnia Ziggy`.trim().split(/\s+/);
const kindNames={
 Woodlouse:'Armour Rollo Crumbs Barky Trundle Pebbledash Scuttle Boulder',
 Snail:'Turbo Whirl Shelby Swirl Dawdle Helix Spiral Doorstep',
 Cricket:'Fiddle Banjo Tempo Skipper Melody Twang Jingle Springer',
 Ladybird:'Spotty Scarlet Cherry Dotty Rosehip Tuppence Paprika Speckle',
 Frog:'Hopscotch Lily Croaker Boing Puddle Splosh Bogart Leapy',
 'Sand lizard':'Sandy Basker Dune Zigzag Sorbet Dash Mango Flicky',
 Butterfly:'Flutter Silk Confetti Breeze Buddleia Meadow Tickle Kite',
 Hedgehog:'Prickles Spike Conifer Snuffles Bristle Thorn Tumble Snout',
 Newt:'Paddle Wiggle Isaac Mossy Brook Dabble Squidge Figgy',
 Firefly:'Sparky Lantern Twinkle Beacon Flash Candle Glowbert Wick',
 'Field mouse':'Whiskers Nibbles Squeak Cheddar Pipkin Barleycorn Scamper Tippy',
 Toad:'Wartley Grumble Mudge Stodge Mortimer Bumpy Gruff Gumboot',
 Spider:'Webster Tangle Lacey Spindle Weaver Stitch Cobweb Gossamer',
 Gecko:'Sticky Clamber Tiptoe Limpet Lime Echo Moonpie Suki',
 'Hermit crab':'Snips Nipper Sheldon Periwinkle Barnacle Scallop Sandcastle Pincer',
 Scorpion:'Dusk Sizzle Onyx Sting Cactus Chilli Pharaoh Sable',
 Axolotl:'Smiley Frill Blush Lagoon Dimples Feathers Bubblegum Pinky',
 Earthworm:'Squiggle Linguine Digby Burrow Tunnel Loopy Spaghetti Mulch',
 'Moss sprite':'Lichen Thicket Mistle Dapple Hollow Glade Wisp Sprig',
 'Ember drake':'Scorch Kindle Coalie Smoulder Soot Charcoal Blaze Furnace',
 Stickleback:'Thornton Pins Bodkin Needles Weedy Nestor Tack Spiny',
 Minnow:'Glint Zippy Tiddler Shimmer Dart Sixpence Quicksilver Bolt',
 Bullhead:'Rocky Gravel Rumble Bruno Grit Slate Mason Barney',
 Perch:'Stripes Tiger Ripley Captain Bandit Finley Humbug Rudder',
 'Crucian carp':'Goldie Doubloon Treasure Honeycomb Saffy Sunbeam Florin Brass',
 'Arctic char':'Glacier Icicle Fjord Snowy Aurora Tundra Chilly Polar',
 Eel:'Wriggles Slinky Streamer Sargasso Voyager River Sway Severn',
 'Shore crab':'Nipsy Clawdia Sidler Scurry Barnaby Harbour Nibbs Kelpie',
 'Beadlet anemone':'Blobby Granny Beadie Squish Rubina Wibble Jellypot Fringe',
 Shanny:'Blenny Goby Skipjack Ledger Rockwell Finlay Cranny Tidbit',
 Starfish:'Fivepence Asteria Creeper Sundial Pointer Solara Capella Amble',
 Lumpsucker:'Clinger Buoy Stout Grip Barrel Ballast Tubby Fender',
 Seahorse:'Neptune Coral Trotter Curlew Marina Gallop Seabright Canter',
 'Stag beetle':'Antler Lucan Gauntlet Tusker Lancer Mahogany Thunderer Goliath',
 'Hazel dormouse':'Dozer Slumber Snooze Filbert Catnap Cobnut Drowsy Pillow',
 'Slow worm':'Brassy Bangle Coppertail Ringlet Wiggles Burnish Tinsel Loop',
 'Leopard slug':'Savannah Jaguar Smudgy Moseley Blotch Dominoes Glider Inkspot',
 'Dart frog':'Cobalt Inky Pixel Azure Droplet Jewel Bluebird Plink',
 'Leaf insect':'Lettuce Salad Basil Papaya Quiver Frond Rustle Ruffles',
 Chameleon:'Prism Swivel Spectra Gumdrop Mosaic Pico Kaleido Turret',
 'Giant millipede':'Centipaws Caboose Choochoo Stompy Coil Ticker Marchy Domingo',
 'Bearded dragon':'Outback Billabong Digger Bronco Matey Matilda Dundee Ruckus',
 Jerboa:'Pogo Trampoline Vaulter Bouncer Sahara Bounder Tumbler Skedaddle',
 'Desert beetle':'Indigo Cadet Gunmetal Denim Topple Swooner Mojave Sapphire',
 Tortoise:'Cleo Ptolemy Papyrus Pyramid Nile Oasis Plod Sphinx'
};
const moonlitNames='Luna Stardust Comet Nova Twilight Midnight Selene Eclipse Orion Halo Silver Celeste Stella Nebula Vega Lyra Starling Cosmos Moonbeam Skye'.split(' ');

// Each critter has its own five traits from 1 to 10. Five is average, wild catches reach 8 and careful breeding reaches 10.
const statNames=['Vitality','Fertility','Hardiness','Charm','Luck'];
const statHelp=['Lives longer before it returns to the wild.','Lays eggs more often.','Gets hungry and thirsty more slowly.','Earns bigger tips from customers.','Finds treasure and has more Moonlit young.'];
const lifeDays={Woodlouse:30,Snail:40,Cricket:28,Ladybird:28,Frog:45,'Sand lizard':42,Butterfly:26,Hedgehog:50,Newt:45,Firefly:26,'Field mouse':26,Toad:48,Spider:34,Gecko:46,'Hermit crab':44,Scorpion:52,Axolotl:60,Earthworm:38,'Moss sprite':70,'Ember drake':75,Stickleback:32,Minnow:36,Bullhead:40,Perch:46,'Crucian carp':58,'Arctic char':54,Eel:90,'Shore crab':44,'Beadlet anemone':88,Shanny:42,Starfish:62,Lumpsucker:56,Seahorse:40,'Stag beetle':36,'Hazel dormouse':44,'Slow worm':50,'Leopard slug':34,'Dart frog':62,'Leaf insect':30,Chameleon:58,'Giant millipede':66,'Bearded dragon':60,Jerboa:40,'Desert beetle':58,Tortoise:88};
const CARRIER=6,COURT=8*HR,BROOD=2*HR,INCUBATE=4*HR,MIST=3*HR,REST=DAY,FAREWELL=3*DAY,FAMILY=36*HR,STAY=3*DAY,MOONLIT=.02;
// The first family of a shop is quick and certain: a short courtship, a sure egg, and a last hour in the incubator. state.nested marks that the first egg has come. Older saves were given their incubator with it.
const FIRSTCOURT=2*HR,FIRSTEGG=HR,firstPair=()=>!state.nested&&!state.incubator,courtTime=()=>firstPair()?FIRSTCOURT:COURT,eggChance=(a,b)=>firstPair()?1:eggOdds(a,b);
// Eggs hatch in the incubator. BROOD only converts the progress of eggs laid before 0.9.0.
const warmths=['Cold','Cool','Mild','Warm','Hot'],cupCosts=[30,150,300];
const eggWarmth={Woodlouse:2,Snail:2,Cricket:4,Ladybird:3,Frog:2,'Sand lizard':5,Butterfly:3,Hedgehog:4,Newt:1,Firefly:3,'Field mouse':4,Toad:2,Spider:4,Gecko:5,'Hermit crab':4,Scorpion:5,Axolotl:1,Earthworm:2,'Moss sprite':2,'Ember drake':5,Stickleback:2,Minnow:2,Bullhead:1,Perch:2,'Crucian carp':3,'Arctic char':1,Eel:2,'Shore crab':2,'Beadlet anemone':2,Shanny:2,Starfish:2,Lumpsucker:1,Seahorse:3,'Stag beetle':3,'Hazel dormouse':4,'Slow worm':3,'Leopard slug':2,'Dart frog':4,'Leaf insect':4,Chameleon:5,'Giant millipede':4,'Bearded dragon':5,Jerboa:4,'Desert beetle':5,Tortoise:5};
