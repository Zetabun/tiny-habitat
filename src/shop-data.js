// Rooms, furniture, prizes and gifts for the shop floor.
// Each helper works in one bay: key, name, icon, price, what it holds, description, goal text, progress, target.
// The shop interior. Rooms open in order: name, coins, shop rank, starting wallpaper and floor, blurb.
const interiorRooms=[
 ['Shop floor',0,1,0,0,'Where visitors come in.'],
 ['Sun room',250,2,5,4,'A warm glass room, with space for a shelf of tanks that love heat.'],
 ['Snug',450,3,2,5,'A quiet corner for books, music and a warm stove.']
];
// Every room can be made wider twice, by WIDER tiles. What each step costs, and its shop rank.
const ROOM_W=10,ROOM_D=9,WIDER=5,WIDEN=[[250,2],[450,4]],roomWide=r=>ROOM_W+WIDER*(r?.wide||0);
// Name, coins, shop rank, tiles wide, tiles deep (0 hangs on the wall), tab, description, and whether turning it shows.
const shopPieces={
 stool:['Stool',10,1,1,1,0,'A little round seat. Tap it and your shopkeeper will sit down.'],
 bench:['Bench',24,1,2,1,0,'Room for one visitor and their bags.'],
 armchair:['Armchair',45,1,2,1,0,'The softest seat in the shop.'],
 tea:['Tea table',28,1,2,1,0,'A pot of tea is always on.',true],
 lamp:['Floor lamp',30,1,1,1,0,'Tap to switch it on or off. It glows after dark.'],
 stove:['Stove',140,3,2,1,0,'Tap to light it. Everyone gathers round.'],
 table:['Table',26,1,2,1,1,'Shows your live bait, or jars and cuttings. Turn it to choose.',true],
 books:['Bookcase',60,1,2,1,1,'Tap to open your Field book.'],
 finds:['Treasures',80,2,2,1,1,'Displays the rare finds you have collected.'],
 easel:['Easel',45,1,1,1,1,'Shows the newest photo you have taken.'],
 music:['Music box',90,2,1,1,1,'Tap for a tune.',true],
 pen:['Playpen',120,2,3,2,1,'The resident of your current bay has a wander while it is awake.'],
 fern:['Fern',14,1,1,1,2,'Easy to please.'],
 palm:['Palm',32,1,1,1,2,'Tall and leafy.',true],
 tub:['Flowers',20,1,2,1,2,'A trough of bright blooms.'],
 stand:['Stand',48,2,2,1,2,'Two shelves of seedlings.',true],
 glow:['Glowcaps',36,2,1,1,2,'These light up after dark.'],
 fountain:['Fountain',160,3,2,2,2,'Tap for a splash.'],
 mat:['Door mat',10,1,2,1,3,'Wipe your feet!',true],
 runner:['Runner',18,1,4,1,3,'A long, narrow rug.',true],
 moss:['Moss rug',26,1,3,2,3,'Soft and green.',true],
 round:['Round rug',34,1,4,3,3,'A woven circle.',true],
 leafy:['Leaf rug',44,2,4,3,3,'One enormous leaf.',true],
 patch:['Patchwork',52,3,5,3,3,'Sewn from old seed sacks.',true],
 window:['Window',40,1,3,0,4,'Shows the sky and weather outside.'],
 clock:['Clock',25,1,1,0,4,'Keeps the right time.'],
 photo:['Photo',30,1,2,0,4,'Frames the newest photo you have taken.'],
 chart:['Chart',24,1,2,0,4,'Tap to see how every species is doing.'],
 herbs:['Herb shelf',34,2,2,0,4,'Bunches of herbs, hung up to dry.'],
 moon:['Moon flag',48,3,2,0,4,'For anyone who dreams of a Moonlit critter.'],
 cardframe:['Card frame',24,1,1,0,5,'Hang one of your cards on the wall.'],
 cardstand:['Card stand',36,1,1,1,5,'A little wooden stand for one card.'],
 cardboard:['Card board',95,2,3,0,5,'A cork board with room for four cards.'],
 goldframe:['Gold frame',110,3,1,0,5,'The finest frame, for your proudest card.'],
 cardcase:['Card case',160,4,2,1,5,'A glass cabinet that shows three cards.']
};
const starterPieces={window:1,bench:1,table:1,fern:1};
// The tank shelf stands in one room of every shop. It is never bought, stored or sold.
const bayShelf=['Tank shelf',0,1,4,1,0,''];
// The large rack arrives when it is bought, and is just as permanent.
const rackShelf=['Large rack',0,1,3,1,0,''],builtIn=k=>k==='bays'||k==='rack'||k==='sunshelf';
// The Sun shelf only ever stands in the Sun room.
const sunShelf=['Sun shelf',0,1,3,1,0,''];
// ---- The Moonlit collection. Each new species earns coins and a statue, and these counts earn something more.
const moonTiers=[
 [1,'moonvine','Moonflowers','Up in every tank already! They open after dark.','moonflower'],
 [3,'moonpool','Moon pool','Ponds and water dishes hold the moon after dark.','moonpool'],
 [6,'nightsky','Night sky','New walls and floor for any room of your shop.','nightsky'],
 [10,'telescope','Telescope','Tap it on the shop floor to see the stars tonight.','telescope'],
 [16,'goldmoon','Golden moon','It hangs in the window over the counter.','goldmoon']
];
const MOONGIFT=100,MOONWAIT=20,statueOf=k=>'statue '+k;
// The golden moon once took fourteen species. Anyone who earned it then keeps it.
const tierDone=q=>moonCount()>=q[0]||q[1]==='goldmoon'&&!!state.decor?.owned?.includes('goldmoon');
// Prizes are laid out like shopPieces. They are never bought, sold or counted towards cosy hearts, and are owned through state.moon.
const moonPieces={telescope:['Telescope',0,1,2,1,5,'Tap it to see the stars tonight.',true],...Object.fromEntries(kinds.map(k=>[statueOf(k),[k+' statue',0,1,1,1,5,'It glows after dark.',true]]))};
const giftPieces={
 poppybook:["Poppy's book",0,1,1,1,5,'The very first copy.',true],idristub:['Wild tub',0,1,2,1,5,'Grown from the seeds of the corner.'],
 minaart:["Mina's painting",0,1,2,0,5,'The first critter you ever found.'],classart:['Class picture',0,1,3,0,5,'By Sam and the whole class.'],
 adawreath:['Wonky wreath',0,1,1,0,5,'By Ada and Wren.'],theoboat:['Old toy boat',0,1,1,1,5,'It sailed on the old pond.',true],
 toadpail:['Toad bucket',0,1,1,1,5,'The very first one from the bus.',true],hogdoor:['Hedgehog door',0,1,2,1,5,'From the lane that is always open.',true],oldradio:['First radio',0,1,1,1,5,'It only plays quiet things.',true]
},giftKeys=Object.keys(giftPieces);
// One for each season, for finding all four of its finds.
const seasonPieces={
 blossomtree:['Blossom tree',0,1,1,1,5,'It never stops flowering.',true],sunflowers:['Sunflower tub',0,1,1,1,5,'Taller than some visitors.',true],
 pumpkins:['Pumpkin stack',0,1,1,1,5,'The top one glows.'],starfir:['Starry fir',0,1,1,1,5,'Its lights twinkle all year.']
},seasonKeys=Object.keys(seasonPieces);
const firstLayout=[{k:'bays',x:0,y:0},{k:'window',x:6,y:-1},{k:'bench',x:8,y:2},{k:'table',x:6,y:0},{k:'fern',x:9,y:0}];
// What every shop opened with in 0.12.0, before the shelf had a place.
const layout12='[{"k":"window","x":3,"y":-1},{"k":"moss","x":4,"y":4},{"k":"bench","x":1,"y":1},{"k":"table","x":6,"y":0},{"k":"fern","x":0,"y":0}]';
const helperInfo=[
 ['mist','Auto-mister','mister',250,5,'Keeps damp soil damp. One pour lasts about a day.','Discover 3 species',s=>s.known.length,3],
 ['crew','Clean-up crew','crew',250,0,'Tiny bugs clear droppings and mould, one an hour.','Discover 5 species',s=>s.known.length,5],
 ['feed','Timed feeder','feeder',300,12,'Serves a simple meal when anyone here gets hungry.','Raise a critter to adult',s=>+s.awards.includes('Growing up'),1],
 ['snail','Pond snails','pondSnail',150,0,'They graze algae off the glass, and slow its growth.','Fill a tank with water',s=>+s.tanks.some(t=>t.water),1]
];
