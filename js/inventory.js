// RetroJakesOnline - Fictional Inventory Database
// 120+ products across retro and modern gaming platforms

const PLATFORMS = [
  "NES", "SNES", "N64", "GameCube", "Wii", "Nintendo Switch",
  "Game Boy", "Game Boy Advance", "Nintendo DS", "Nintendo 3DS",
  "PlayStation", "PlayStation 2", "PlayStation 3", "PlayStation 4", "PlayStation 5",
  "Xbox", "Xbox 360", "Xbox One", "Xbox Series X",
  "Sega Genesis", "Sega Dreamcast", "Atari 2600"
];

const CATEGORIES = ["games", "consoles", "accessories", "plush", "collectibles"];

const CONDITIONS = ["Mint", "Excellent", "Good", "Fair", "Acceptable"];

const inventory = [
  // ─── NES ────────────────────────────────────────────
  { id: 1, name: "Super Mario Bros.", platform: "NES", category: "games", price: 24.99, condition: "Good", description: "The classic that started it all. Jump through the Mushroom Kingdom to rescue Princess Peach.", tags: ["platformer", "classic", "mario"], featured: false, isNew: false, dateAdded: "2026-02-15" },
  { id: 2, name: "The Legend of Zelda", platform: "NES", category: "games", price: 39.99, condition: "Good", description: "Explore Hyrule and collect the Triforce pieces in this legendary adventure.", tags: ["adventure", "rpg", "zelda"], featured: false, isNew: false, dateAdded: "2026-01-20" },
  { id: 3, name: "Mega Man 2", platform: "NES", category: "games", price: 29.99, condition: "Excellent", description: "Defeat Dr. Wily's Robot Masters in this action-packed platformer.", tags: ["platformer", "action", "classic"], featured: false, isNew: false, dateAdded: "2026-02-01" },
  { id: 4, name: "Contra", platform: "NES", category: "games", price: 34.99, condition: "Good", description: "Run-and-gun through alien bases. Up Up Down Down Left Right Left Right B A Start!", tags: ["action", "shooter", "co-op"], featured: false, isNew: false, dateAdded: "2026-01-10" },
  { id: 5, name: "Duck Hunt", platform: "NES", category: "games", price: 9.99, condition: "Fair", description: "Grab the Zapper and take aim at ducks. That dog is still laughing.", tags: ["shooter", "classic", "light-gun"], featured: false, isNew: false, dateAdded: "2026-03-01" },

  // ─── SNES ───────────────────────────────────────────
  { id: 6, name: "Super Mario World", platform: "SNES", category: "games", price: 29.99, condition: "Good", description: "Ride Yoshi through Dinosaur Land in this genre-defining platformer.", tags: ["platformer", "classic", "mario"], featured: true, isNew: false, dateAdded: "2026-02-10" },
  { id: 7, name: "The Legend of Zelda: A Link to the Past", platform: "SNES", category: "games", price: 44.99, condition: "Excellent", description: "Travel between the Light and Dark World in this top-down Zelda masterpiece.", tags: ["adventure", "rpg", "zelda"], featured: true, isNew: false, dateAdded: "2026-01-25" },
  { id: 8, name: "Super Metroid", platform: "SNES", category: "games", price: 54.99, condition: "Excellent", description: "Explore planet Zebes as Samus Aran in this atmospheric action-adventure.", tags: ["action", "adventure", "metroidvania"], featured: false, isNew: false, dateAdded: "2026-02-20" },
  { id: 9, name: "Chrono Trigger", platform: "SNES", category: "games", price: 89.99, condition: "Excellent", description: "Time-travel through past, present, and future in this legendary RPG.", tags: ["rpg", "classic", "jrpg"], featured: true, isNew: false, dateAdded: "2026-03-05" },
  { id: 10, name: "Donkey Kong Country", platform: "SNES", category: "games", price: 24.99, condition: "Good", description: "Swing through jungles with DK and Diddy in this pre-rendered platformer.", tags: ["platformer", "classic", "co-op"], featured: false, isNew: false, dateAdded: "2026-01-15" },
  { id: 11, name: "Street Fighter II Turbo", platform: "SNES", category: "games", price: 19.99, condition: "Good", description: "Hadouken! The definitive 16-bit fighting game.", tags: ["fighting", "classic", "arcade"], featured: false, isNew: false, dateAdded: "2026-02-28" },
  { id: 12, name: "EarthBound", platform: "SNES", category: "games", price: 199.99, condition: "Good", description: "A quirky RPG about kids saving the world. Now a collectors' holy grail.", tags: ["rpg", "classic", "rare"], featured: false, isNew: false, dateAdded: "2026-03-15" },

  // ─── N64 ────────────────────────────────────────────
  { id: 13, name: "Super Mario 64", platform: "N64", category: "games", price: 34.99, condition: "Good", description: "Mario's groundbreaking leap into 3D. 120 stars await.", tags: ["platformer", "classic", "3d"], featured: true, isNew: false, dateAdded: "2026-02-05" },
  { id: 14, name: "The Legend of Zelda: Ocarina of Time", platform: "N64", category: "games", price: 49.99, condition: "Good", description: "Widely considered one of the greatest games ever made.", tags: ["adventure", "rpg", "zelda"], featured: true, isNew: false, dateAdded: "2026-01-30" },
  { id: 15, name: "GoldenEye 007", platform: "N64", category: "games", price: 29.99, condition: "Good", description: "License to kill in this genre-defining FPS. No Oddjob allowed.", tags: ["fps", "action", "multiplayer"], featured: false, isNew: false, dateAdded: "2026-02-18" },
  { id: 16, name: "Mario Kart 64", platform: "N64", category: "games", price: 39.99, condition: "Excellent", description: "Race through Rainbow Road and Moo Moo Farm with friends.", tags: ["racing", "multiplayer", "mario"], featured: false, isNew: false, dateAdded: "2026-03-10" },
  { id: 17, name: "Super Smash Bros.", platform: "N64", category: "games", price: 44.99, condition: "Good", description: "Where Nintendo's all-stars first came to blows.", tags: ["fighting", "multiplayer", "classic"], featured: false, isNew: false, dateAdded: "2026-01-22" },
  { id: 18, name: "Banjo-Kazooie", platform: "N64", category: "games", price: 29.99, condition: "Good", description: "A bear and a bird on a quest to save a sister. Rare's finest.", tags: ["platformer", "adventure", "collect-a-thon"], featured: false, isNew: false, dateAdded: "2026-02-12" },
  { id: 19, name: "Perfect Dark", platform: "N64", category: "games", price: 24.99, condition: "Good", description: "GoldenEye's spiritual successor with aliens and laptops.", tags: ["fps", "action", "sci-fi"], featured: false, isNew: true, dateAdded: "2026-03-18" },

  // ─── GameCube ───────────────────────────────────────
  { id: 20, name: "SpongeBob SquarePants: Battle for Bikini Bottom", platform: "GameCube", category: "games", price: 24.99, condition: "Good", description: "Help SpongeBob save Bikini Bottom from Plankton's robots.", tags: ["platformer", "adventure", "cartoon"], featured: false, isNew: true, dateAdded: "2026-03-20" },
  { id: 21, name: "Super Smash Bros. Melee", platform: "GameCube", category: "games", price: 54.99, condition: "Excellent", description: "The competitive fighting game that spawned a global scene.", tags: ["fighting", "multiplayer", "competitive"], featured: true, isNew: false, dateAdded: "2026-02-22" },
  { id: 22, name: "The Legend of Zelda: Wind Waker", platform: "GameCube", category: "games", price: 49.99, condition: "Excellent", description: "Sail the cel-shaded seas in this charming Zelda adventure.", tags: ["adventure", "rpg", "zelda"], featured: false, isNew: false, dateAdded: "2026-01-28" },
  { id: 23, name: "Need for Speed Underground", platform: "GameCube", category: "games", price: 14.99, condition: "Good", description: "Street racing with deep customization. Get in the Zone.", tags: ["racing", "tuner", "classic"], featured: false, isNew: true, dateAdded: "2026-03-22" },
  { id: 24, name: "Metroid Prime", platform: "GameCube", category: "games", price: 39.99, condition: "Excellent", description: "A first-person adventure that redefined Metroid.", tags: ["fps", "adventure", "metroidvania"], featured: false, isNew: false, dateAdded: "2026-02-14" },

  // ─── Wii ────────────────────────────────────────────
  { id: 25, name: "Spiderman 3", platform: "Wii", category: "games", price: 9.99, condition: "Good", description: "Swing through New York as the web-slinger in this movie tie-in.", tags: ["action", "superhero", "movie"], featured: false, isNew: true, dateAdded: "2026-03-24" },
  { id: 26, name: "Just Dance 3", platform: "Wii", category: "games", price: 7.99, condition: "Good", description: "Get your groove on with 40+ tracks and dance routines.", tags: ["rhythm", "dance", "party"], featured: false, isNew: true, dateAdded: "2026-03-23" },
  { id: 27, name: "Deal or No Deal", platform: "Wii", category: "games", price: 4.99, condition: "Good", description: "Test your luck with the briefcases. Deal... or no deal?", tags: ["game-show", "puzzle", "casual"], featured: false, isNew: true, dateAdded: "2026-03-21" },
  { id: 28, name: "Wii Sports", platform: "Wii", category: "games", price: 14.99, condition: "Good", description: "The game that brought motion controls to the masses.", tags: ["sports", "party", "classic"], featured: false, isNew: false, dateAdded: "2026-02-05" },
  { id: 29, name: "Mario Kart Wii", platform: "Wii", category: "games", price: 29.99, condition: "Good", description: "Race with the Wii Wheel in this beloved karting entry.", tags: ["racing", "multiplayer", "mario"], featured: false, isNew: false, dateAdded: "2026-01-18" },

  // ─── PlayStation ────────────────────────────────────
  { id: 30, name: "SpongeBob SquarePants: Super Sponge", platform: "PlayStation", category: "games", price: 12.99, condition: "Good", description: "Help SpongeBob collect items for his friends in Bikini Bottom.", tags: ["platformer", "cartoon", "classic"], featured: false, isNew: true, dateAdded: "2026-03-19" },
  { id: 31, name: "Crash Bandicoot", platform: "PlayStation", category: "games", price: 19.99, condition: "Good", description: "Spin, jump, and wumpa your way through Cortex's island.", tags: ["platformer", "classic", "mascot"], featured: false, isNew: false, dateAdded: "2026-02-08" },
  { id: 32, name: "Final Fantasy VII", platform: "PlayStation", category: "games", price: 49.99, condition: "Good", description: "Cloud Strife's epic journey to save the planet from Sephiroth.", tags: ["rpg", "jrpg", "classic"], featured: true, isNew: false, dateAdded: "2026-01-12" },
  { id: 33, name: "Metal Gear Solid", platform: "PlayStation", category: "games", price: 29.99, condition: "Excellent", description: "Tactical espionage action. Snake? SNAKE? SNAAAAKE!", tags: ["stealth", "action", "classic"], featured: false, isNew: false, dateAdded: "2026-02-25" },
  { id: 34, name: "Resident Evil 2", platform: "PlayStation", category: "games", price: 34.99, condition: "Good", description: "Survive the zombie outbreak in Raccoon City.", tags: ["horror", "survival", "classic"], featured: false, isNew: false, dateAdded: "2026-03-02" },

  // ─── PlayStation 2 ──────────────────────────────────
  { id: 35, name: "Harry Potter: Chamber of Secrets", platform: "PlayStation 2", category: "games", price: 14.99, condition: "Good", description: "Attend your second year at Hogwarts in this magical adventure.", tags: ["adventure", "fantasy", "movie"], featured: false, isNew: true, dateAdded: "2026-03-20" },
  { id: 36, name: "Grand Theft Auto: San Andreas", platform: "PlayStation 2", category: "games", price: 19.99, condition: "Good", description: "CJ's journey through San Andreas. All you had to do was follow the damn train!", tags: ["action", "open-world", "classic"], featured: true, isNew: false, dateAdded: "2026-02-16" },
  { id: 37, name: "Shadow of the Colossus", platform: "PlayStation 2", category: "games", price: 24.99, condition: "Excellent", description: "Scale massive colossi in this hauntingly beautiful adventure.", tags: ["adventure", "action", "artistic"], featured: false, isNew: false, dateAdded: "2026-01-05" },
  { id: 38, name: "Kingdom Hearts", platform: "PlayStation 2", category: "games", price: 14.99, condition: "Good", description: "Disney meets Square Enix in this beloved action RPG.", tags: ["rpg", "action", "disney"], featured: false, isNew: false, dateAdded: "2026-02-19" },
  { id: 39, name: "God of War", platform: "PlayStation 2", category: "games", price: 12.99, condition: "Good", description: "Kratos rages against the gods of Olympus.", tags: ["action", "hack-and-slash", "mythology"], featured: false, isNew: false, dateAdded: "2026-03-08" },
  { id: 40, name: "Ratchet & Clank", platform: "PlayStation 2", category: "games", price: 9.99, condition: "Good", description: "A Lombax and his robot friend save the galaxy with creative weapons.", tags: ["platformer", "action", "sci-fi"], featured: false, isNew: false, dateAdded: "2026-01-28" },

  // ─── PlayStation 3 ──────────────────────────────────
  { id: 41, name: "Grand Theft Auto: San Andreas [Greatest Hits]", platform: "PlayStation 3", category: "games", price: 14.99, condition: "Excellent", description: "The PS3 remaster of CJ's San Andreas saga.", tags: ["action", "open-world", "remaster"], featured: false, isNew: true, dateAdded: "2026-03-20" },
  { id: 42, name: "Cabela's Dangerous Hunts 2013", platform: "PlayStation 3", category: "games", price: 6.99, condition: "Good", description: "Hunt dangerous predators in intense wildlife encounters.", tags: ["shooter", "hunting", "simulation"], featured: false, isNew: true, dateAdded: "2026-03-22" },
  { id: 43, name: "The Last of Us", platform: "PlayStation 3", category: "games", price: 14.99, condition: "Good", description: "Joel and Ellie's harrowing journey across post-apocalyptic America.", tags: ["action", "survival", "story"], featured: true, isNew: false, dateAdded: "2026-02-10" },
  { id: 44, name: "Uncharted 2: Among Thieves", platform: "PlayStation 3", category: "games", price: 9.99, condition: "Good", description: "Nathan Drake's greatest adventure. A cinematic masterpiece.", tags: ["action", "adventure", "third-person"], featured: false, isNew: false, dateAdded: "2026-01-20" },
  { id: 45, name: "Red Dead Redemption", platform: "PlayStation 3", category: "games", price: 19.99, condition: "Good", description: "John Marston rides across the American frontier.", tags: ["action", "open-world", "western"], featured: false, isNew: false, dateAdded: "2026-02-28" },

  // ─── PlayStation 4 ──────────────────────────────────
  { id: 46, name: "Song of Horror", platform: "PlayStation 4", category: "games", price: 39.99, condition: "Mint", description: "A third-person survival horror with AI-driven adaptive fear system.", tags: ["horror", "survival", "indie"], featured: false, isNew: true, dateAdded: "2026-03-24" },
  { id: 47, name: "UFC 3", platform: "PlayStation 4", category: "games", price: 9.99, condition: "Good", description: "Step into the Octagon with Real Player Motion technology.", tags: ["fighting", "sports", "simulation"], featured: false, isNew: true, dateAdded: "2026-03-19" },
  { id: 48, name: "Jurassic World Evolution", platform: "PlayStation 4", category: "games", price: 14.99, condition: "Good", description: "Build and manage your own Jurassic World theme park.", tags: ["simulation", "strategy", "dinosaurs"], featured: false, isNew: true, dateAdded: "2026-03-18" },
  { id: 49, name: "God of War (2018)", platform: "PlayStation 4", category: "games", price: 14.99, condition: "Excellent", description: "Kratos and Atreus journey through Norse mythology.", tags: ["action", "adventure", "story"], featured: true, isNew: false, dateAdded: "2026-02-01" },
  { id: 50, name: "Spider-Man", platform: "PlayStation 4", category: "games", price: 19.99, condition: "Excellent", description: "Be Greater. Insomniac's web-swinging masterpiece.", tags: ["action", "superhero", "open-world"], featured: false, isNew: false, dateAdded: "2026-01-15" },
  { id: 51, name: "Horizon Zero Dawn", platform: "PlayStation 4", category: "games", price: 12.99, condition: "Good", description: "Aloy hunts robot dinosaurs in a post-apocalyptic open world.", tags: ["action", "rpg", "open-world"], featured: false, isNew: false, dateAdded: "2026-02-22" },
  { id: 52, name: "Bloodborne", platform: "PlayStation 4", category: "games", price: 19.99, condition: "Good", description: "From Software's gothic horror action RPG. Fear the Old Blood.", tags: ["action", "rpg", "soulslike"], featured: false, isNew: false, dateAdded: "2026-03-04" },

  // ─── PlayStation 5 ──────────────────────────────────
  { id: 53, name: "The Bridge Curse: Road to Salvation - Asian English", platform: "PlayStation 5", category: "games", price: 49.99, condition: "Mint", description: "A horror adventure based on Taiwanese urban legends.", tags: ["horror", "adventure", "indie"], featured: false, isNew: true, dateAdded: "2026-03-24" },
  { id: 54, name: "Ghost of Yotei", platform: "PlayStation 5", category: "games", price: 69.99, condition: "Mint", description: "The spiritual successor to Ghost of Tsushima set in northern Japan.", tags: ["action", "adventure", "open-world"], featured: true, isNew: true, dateAdded: "2026-03-22" },
  { id: 55, name: "Demon's Souls", platform: "PlayStation 5", category: "games", price: 39.99, condition: "Excellent", description: "The stunning PS5 remake of the game that started the Souls genre.", tags: ["action", "rpg", "soulslike"], featured: false, isNew: false, dateAdded: "2026-02-15" },
  { id: 56, name: "Ratchet & Clank: Rift Apart", platform: "PlayStation 5", category: "games", price: 34.99, condition: "Excellent", description: "Dimension-hopping adventure showcasing the PS5's SSD.", tags: ["platformer", "action", "sci-fi"], featured: false, isNew: false, dateAdded: "2026-01-08" },

  // ─── Xbox ───────────────────────────────────────────
  { id: 57, name: "Freedom Fighters", platform: "Xbox", category: "games", price: 19.99, condition: "Good", description: "Lead the resistance against Soviet occupation of New York.", tags: ["action", "shooter", "third-person"], featured: false, isNew: true, dateAdded: "2026-03-20" },
  { id: 58, name: "Combat Task Force 121 - GCC Commission", platform: "Xbox", category: "games", price: 14.99, condition: "Good", description: "Tactical military shooter. GCC Xbox Commission release.", tags: ["fps", "military", "rare"], featured: false, isNew: true, dateAdded: "2026-03-21" },
  { id: 59, name: "The Lord of the Rings: Fellowship of the Ring - GCC Commission", platform: "Xbox", category: "games", price: 19.99, condition: "Good", description: "Follow Frodo's journey from the Shire to Mordor.", tags: ["adventure", "fantasy", "movie"], featured: false, isNew: true, dateAdded: "2026-03-21" },
  { id: 60, name: "Chase: Hollywood Stunt Driver - GCC Commission", platform: "Xbox", category: "games", price: 12.99, condition: "Good", description: "Pull off death-defying stunts in Hollywood blockbusters.", tags: ["racing", "action", "rare"], featured: false, isNew: true, dateAdded: "2026-03-21" },
  { id: 61, name: "Star Wars Starfighter Special Edition (Platinum Hits)", platform: "Xbox", category: "games", price: 9.99, condition: "Good", description: "Blast through the Clone Wars in this space combat classic.", tags: ["action", "sci-fi", "star-wars"], featured: false, isNew: true, dateAdded: "2026-03-21" },
  { id: 62, name: "Halo: Combat Evolved", platform: "Xbox", category: "games", price: 14.99, condition: "Good", description: "Master Chief's first mission. The game that saved Xbox.", tags: ["fps", "sci-fi", "classic"], featured: true, isNew: false, dateAdded: "2026-02-03" },

  // ─── Xbox 360 ───────────────────────────────────────
  { id: 63, name: "Call of Duty: World at War (Platinum Hits)", platform: "Xbox 360", category: "games", price: 9.99, condition: "Good", description: "WWII-era Call of Duty with the original Zombies mode.", tags: ["fps", "military", "zombies"], featured: false, isNew: true, dateAdded: "2026-03-20" },
  { id: 64, name: "LEGO Dimensions", platform: "Xbox 360", category: "games", price: 7.99, condition: "Good", description: "Toys-to-life adventure across multiple LEGO universes.", tags: ["adventure", "lego", "toys-to-life"], featured: false, isNew: true, dateAdded: "2026-03-19" },
  { id: 65, name: "Dark Souls", platform: "Xbox 360", category: "games", price: 14.99, condition: "Good", description: "Prepare to Die. The game that defined a genre.", tags: ["action", "rpg", "soulslike"], featured: false, isNew: false, dateAdded: "2026-02-20" },
  { id: 66, name: "Red Dead Redemption", platform: "Xbox 360", category: "games", price: 14.99, condition: "Good", description: "The Wild West open world epic.", tags: ["action", "open-world", "western"], featured: false, isNew: false, dateAdded: "2026-01-25" },
  { id: 67, name: "Gears of War", platform: "Xbox 360", category: "games", price: 6.99, condition: "Good", description: "Cover-based shooting against the Locust Horde.", tags: ["shooter", "action", "co-op"], featured: false, isNew: false, dateAdded: "2026-02-11" },

  // ─── Xbox One ───────────────────────────────────────
  { id: 68, name: "Mafia III", platform: "Xbox One", category: "games", price: 9.99, condition: "Good", description: "Lincoln Clay's revenge story in 1968 New Bordeaux.", tags: ["action", "open-world", "story"], featured: false, isNew: true, dateAdded: "2026-03-20" },
  { id: 69, name: "Forza Horizon 4", platform: "Xbox One", category: "games", price: 19.99, condition: "Excellent", description: "Race through the seasons in beautiful open-world Britain.", tags: ["racing", "open-world", "simulation"], featured: false, isNew: false, dateAdded: "2026-02-08" },
  { id: 70, name: "Halo 5: Guardians", platform: "Xbox One", category: "games", price: 9.99, condition: "Good", description: "Master Chief and Locke's intertwined campaign.", tags: ["fps", "sci-fi", "multiplayer"], featured: false, isNew: false, dateAdded: "2026-01-30" },

  // ─── Nintendo DS ────────────────────────────────────
  { id: 71, name: "Call of Duty: Modern Warfare Mobilized", platform: "Nintendo DS", category: "games", price: 7.99, condition: "Good", description: "Modern Warfare on the go. Handheld FPS action.", tags: ["fps", "military", "handheld"], featured: false, isNew: true, dateAdded: "2026-03-20" },
  { id: 72, name: "Mario Kart DS", platform: "Nintendo DS", category: "games", price: 14.99, condition: "Good", description: "Kart racing with online play and retro tracks.", tags: ["racing", "multiplayer", "mario"], featured: false, isNew: false, dateAdded: "2026-02-14" },
  { id: 73, name: "Pokemon Diamond", platform: "Nintendo DS", category: "games", price: 34.99, condition: "Good", description: "Explore the Sinnoh region and catch 'em all in Gen IV.", tags: ["rpg", "pokemon", "jrpg"], featured: false, isNew: false, dateAdded: "2026-01-18" },
  { id: 74, name: "New Super Mario Bros.", platform: "Nintendo DS", category: "games", price: 19.99, condition: "Good", description: "Classic Mario side-scrolling on the DS touchscreen.", tags: ["platformer", "mario", "classic"], featured: false, isNew: false, dateAdded: "2026-03-06" },

  // ─── Game Boy Advance ───────────────────────────────
  { id: 75, name: "Pokemon Emerald", platform: "Game Boy Advance", category: "games", price: 79.99, condition: "Good", description: "The definitive Hoenn adventure with the Battle Frontier.", tags: ["rpg", "pokemon", "classic"], featured: true, isNew: false, dateAdded: "2026-02-26" },
  { id: 76, name: "The Legend of Zelda: Minish Cap", platform: "Game Boy Advance", category: "games", price: 49.99, condition: "Good", description: "Shrink down and explore a miniature Hyrule.", tags: ["adventure", "zelda", "handheld"], featured: false, isNew: false, dateAdded: "2026-01-22" },
  { id: 77, name: "Metroid Fusion", platform: "Game Boy Advance", category: "games", price: 44.99, condition: "Excellent", description: "Samus faces the X-Parasite in this GBA classic.", tags: ["action", "metroidvania", "sci-fi"], featured: false, isNew: false, dateAdded: "2026-02-18" },
  { id: 78, name: "Fire Emblem", platform: "Game Boy Advance", category: "games", price: 39.99, condition: "Good", description: "The tactical RPG that introduced Fire Emblem to the West.", tags: ["rpg", "strategy", "tactical"], featured: false, isNew: false, dateAdded: "2026-03-12" },

  // ─── Nintendo Switch ────────────────────────────────
  { id: 79, name: "Nintendo Switch Console", platform: "Nintendo Switch", category: "consoles", price: 249.99, condition: "Excellent", description: "Hybrid home/portable console. Joy-Cons included.", tags: ["console", "nintendo", "hybrid"], featured: false, isNew: true, dateAdded: "2026-03-23" },
  { id: 80, name: "The Legend of Zelda: Tears of the Kingdom", platform: "Nintendo Switch", category: "games", price: 49.99, condition: "Mint", description: "The sequel to Breath of the Wild with Ultrahand building.", tags: ["adventure", "open-world", "zelda"], featured: true, isNew: false, dateAdded: "2026-02-10" },
  { id: 81, name: "Super Smash Bros. Ultimate", platform: "Nintendo Switch", category: "games", price: 44.99, condition: "Excellent", description: "Everyone is here! The ultimate crossover fighter.", tags: ["fighting", "multiplayer", "crossover"], featured: false, isNew: false, dateAdded: "2026-01-14" },
  { id: 82, name: "Animal Crossing: New Horizons", platform: "Nintendo Switch", category: "games", price: 39.99, condition: "Excellent", description: "Build your island paradise one day at a time.", tags: ["simulation", "social", "relaxing"], featured: false, isNew: false, dateAdded: "2026-02-24" },

  // ─── Sega Genesis ───────────────────────────────────
  { id: 83, name: "Sonic the Hedgehog 2", platform: "Sega Genesis", category: "games", price: 14.99, condition: "Good", description: "Gotta go fast! Sonic and Tails' greatest adventure.", tags: ["platformer", "classic", "mascot"], featured: false, isNew: false, dateAdded: "2026-02-06" },
  { id: 84, name: "Streets of Rage 2", platform: "Sega Genesis", category: "games", price: 19.99, condition: "Good", description: "The gold standard of beat-'em-up games.", tags: ["beat-em-up", "action", "co-op"], featured: false, isNew: false, dateAdded: "2026-01-09" },
  { id: 85, name: "Mortal Kombat II", platform: "Sega Genesis", category: "games", price: 17.99, condition: "Good", description: "FINISH HIM! The bloody sequel with more fighters and fatalities.", tags: ["fighting", "classic", "arcade"], featured: false, isNew: false, dateAdded: "2026-03-01" },

  // ─── Sega Dreamcast ─────────────────────────────────
  { id: 86, name: "Sonic Adventure", platform: "Sega Dreamcast", category: "games", price: 29.99, condition: "Good", description: "Sonic's first 3D adventure. Rolling around at the speed of sound.", tags: ["platformer", "action", "3d"], featured: false, isNew: false, dateAdded: "2026-02-13" },
  { id: 87, name: "Shenmue", platform: "Sega Dreamcast", category: "games", price: 39.99, condition: "Good", description: "Yu Suzuki's pioneering open-world adventure.", tags: ["adventure", "open-world", "story"], featured: false, isNew: false, dateAdded: "2026-01-27" },

  // ─── Consoles ───────────────────────────────────────
  { id: 88, name: "Super Nintendo SNES Console", platform: "SNES", category: "consoles", price: 89.99, condition: "Good", description: "16-bit classic console with all cables. No controllers.", tags: ["console", "retro", "nintendo"], featured: false, isNew: false, dateAdded: "2026-02-20" },
  { id: 89, name: "Nintendo 64 Console (Charcoal)", platform: "N64", category: "consoles", price: 69.99, condition: "Good", description: "The classic N64 in charcoal gray. Controller included.", tags: ["console", "retro", "nintendo"], featured: false, isNew: false, dateAdded: "2026-01-16" },
  { id: 90, name: "PlayStation 2 Slim Console", platform: "PlayStation 2", category: "consoles", price: 59.99, condition: "Good", description: "The slim model PS2 with controller and memory card.", tags: ["console", "retro", "playstation"], featured: false, isNew: false, dateAdded: "2026-03-03" },
  { id: 91, name: "Sega Genesis Model 1 Console", platform: "Sega Genesis", category: "consoles", price: 54.99, condition: "Fair", description: "Welcome to the next level. Original model Genesis.", tags: ["console", "retro", "sega"], featured: false, isNew: false, dateAdded: "2026-02-07" },
  { id: 92, name: "Xbox 360 S Console (250GB)", platform: "Xbox 360", category: "consoles", price: 49.99, condition: "Good", description: "The slim 360 with 250GB hard drive and wireless controller.", tags: ["console", "microsoft", "modern"], featured: false, isNew: false, dateAdded: "2026-01-24" },
  { id: 93, name: "Game Boy Advance SP Console (Cobalt)", platform: "Game Boy Advance", category: "consoles", price: 79.99, condition: "Excellent", description: "Front-lit clamshell GBA in cobalt blue. Charger included.", tags: ["console", "handheld", "nintendo"], featured: false, isNew: false, dateAdded: "2026-02-17" },
  { id: 94, name: "Nintendo Wii Console (White)", platform: "Wii", category: "consoles", price: 39.99, condition: "Good", description: "Wii console with Wiimote and Nunchuk. Sensor bar included.", tags: ["console", "nintendo", "motion"], featured: false, isNew: false, dateAdded: "2026-03-07" },

  // ─── Accessories ────────────────────────────────────
  { id: 95, name: "N64 Controller (Atomic Purple)", platform: "N64", category: "accessories", price: 24.99, condition: "Good", description: "The iconic three-pronged controller in transparent purple.", tags: ["controller", "retro", "nintendo"], featured: false, isNew: false, dateAdded: "2026-02-09" },
  { id: 96, name: "PlayStation DualShock Controller", platform: "PlayStation", category: "accessories", price: 14.99, condition: "Good", description: "Original DualShock with rumble feedback.", tags: ["controller", "retro", "playstation"], featured: false, isNew: false, dateAdded: "2026-01-11" },
  { id: 97, name: "Guitar Hero Xplorer Controller", platform: "Xbox 360", category: "accessories", price: 34.99, condition: "Good", description: "Wired X-shaped guitar for Guitar Hero and Rock Band.", tags: ["controller", "guitar", "rhythm"], featured: false, isNew: false, dateAdded: "2026-02-23" },
  { id: 98, name: "PS5 DualSense Controller (White)", platform: "PlayStation 5", category: "accessories", price: 54.99, condition: "Mint", description: "Next-gen controller with haptic feedback and adaptive triggers.", tags: ["controller", "next-gen", "playstation"], featured: false, isNew: false, dateAdded: "2026-03-11" },
  { id: 99, name: "Xbox Series X Controller (Robot White)", platform: "Xbox Series X", category: "accessories", price: 49.99, condition: "Excellent", description: "The refined Xbox controller with textured grip.", tags: ["controller", "next-gen", "microsoft"], featured: false, isNew: false, dateAdded: "2026-01-29" },
  { id: 100, name: "Nintendo Switch Pro Controller", platform: "Nintendo Switch", category: "accessories", price: 54.99, condition: "Excellent", description: "Premium controller for serious Switch gaming.", tags: ["controller", "next-gen", "nintendo"], featured: false, isNew: false, dateAdded: "2026-02-15" },
  { id: 101, name: "SNES Controller (Official)", platform: "SNES", category: "accessories", price: 14.99, condition: "Good", description: "Official Super Nintendo controller in classic gray/purple.", tags: ["controller", "retro", "nintendo"], featured: false, isNew: false, dateAdded: "2026-03-09" },
  { id: 102, name: "Wii Guitar Hero Controller (White)", platform: "Wii", category: "accessories", price: 29.99, condition: "Good", description: "Wireless Les Paul guitar for Guitar Hero on Wii.", tags: ["controller", "guitar", "rhythm"], featured: false, isNew: false, dateAdded: "2026-01-19" },
  { id: 103, name: "NES Zapper Light Gun (Orange)", platform: "NES", category: "accessories", price: 12.99, condition: "Fair", description: "The iconic orange light gun for Duck Hunt and more.", tags: ["accessory", "light-gun", "retro"], featured: false, isNew: false, dateAdded: "2026-02-27" },
  { id: 104, name: "PlayStation 2 Memory Card (8MB)", platform: "PlayStation 2", category: "accessories", price: 4.99, condition: "Good", description: "Official Sony 8MB memory card. Save your progress!", tags: ["accessory", "storage", "retro"], featured: false, isNew: false, dateAdded: "2026-01-06" },

  // ─── Plush & Collectibles ───────────────────────────
  { id: 105, name: "Pikachu Plush (12 inch)", platform: "Nintendo Switch", category: "plush", price: 24.99, condition: "Mint", description: "Adorable stuffed Pikachu. Gotta hug 'em all!", tags: ["plush", "pokemon", "collectible"], featured: false, isNew: false, dateAdded: "2026-02-12" },
  { id: 106, name: "Charmander Plush (10 inch)", platform: "Nintendo Switch", category: "plush", price: 22.99, condition: "Mint", description: "Soft and cuddly Charmander with flame-tail detail.", tags: ["plush", "pokemon", "collectible"], featured: false, isNew: false, dateAdded: "2026-01-21" },
  { id: 107, name: "Bulbasaur Plush (10 inch)", platform: "Nintendo Switch", category: "plush", price: 22.99, condition: "Mint", description: "The #1 starter in plush form. Seed bulb and all.", tags: ["plush", "pokemon", "collectible"], featured: false, isNew: false, dateAdded: "2026-03-14" },
  { id: 108, name: "Eevee Plush (9 inch)", platform: "Nintendo Switch", category: "plush", price: 21.99, condition: "Mint", description: "Fluffy Eevee ready for any evolution.", tags: ["plush", "pokemon", "collectible"], featured: false, isNew: false, dateAdded: "2026-02-04" },
  { id: 109, name: "Snorlax Plush (14 inch)", platform: "Nintendo Switch", category: "plush", price: 29.99, condition: "Mint", description: "A big sleepy Snorlax. Perfect for blocking doorways.", tags: ["plush", "pokemon", "collectible"], featured: false, isNew: false, dateAdded: "2026-01-13" },
  { id: 110, name: "Gengar Plush (10 inch)", platform: "Nintendo Switch", category: "plush", price: 24.99, condition: "Mint", description: "The mischievous Ghost-type in plush form.", tags: ["plush", "pokemon", "collectible"], featured: false, isNew: true, dateAdded: "2026-03-22" },
  { id: 111, name: "Mario Amiibo Figure", platform: "Nintendo Switch", category: "collectibles", price: 15.99, condition: "Mint", description: "Official Nintendo Amiibo of Mario in his classic pose.", tags: ["amiibo", "figure", "collectible"], featured: false, isNew: false, dateAdded: "2026-02-19" },
  { id: 112, name: "Link Amiibo Figure", platform: "Nintendo Switch", category: "collectibles", price: 15.99, condition: "Mint", description: "Amiibo of Link holding the Master Sword.", tags: ["amiibo", "figure", "collectible"], featured: false, isNew: false, dateAdded: "2026-01-26" },
  { id: 113, name: "Sonic the Hedgehog Figure (6 inch)", platform: "Sega Genesis", category: "collectibles", price: 19.99, condition: "Mint", description: "Articulated Sonic figure in his classic running pose.", tags: ["figure", "sega", "collectible"], featured: false, isNew: false, dateAdded: "2026-03-03" },

  // ─── Atari ──────────────────────────────────────────
  { id: 114, name: "Pitfall!", platform: "Atari 2600", category: "games", price: 9.99, condition: "Fair", description: "Swing over crocodiles and pits in this Atari classic.", tags: ["platformer", "classic", "retro"], featured: false, isNew: false, dateAdded: "2026-02-02" },
  { id: 115, name: "Space Invaders", platform: "Atari 2600", category: "games", price: 7.99, condition: "Fair", description: "Defend Earth from descending alien hordes.", tags: ["shooter", "classic", "arcade"], featured: false, isNew: false, dateAdded: "2026-01-08" },
  { id: 116, name: "Pac-Man", platform: "Atari 2600", category: "games", price: 6.99, condition: "Fair", description: "Waka waka through the maze. The Atari port that made history.", tags: ["arcade", "classic", "maze"], featured: false, isNew: false, dateAdded: "2026-02-16" },

  // ─── More Budget Games (under $10) ──────────────────
  { id: 117, name: "Madden NFL 12", platform: "PlayStation 3", category: "games", price: 3.99, condition: "Good", description: "Hit the gridiron with updated rosters and gameplay.", tags: ["sports", "football", "simulation"], featured: false, isNew: false, dateAdded: "2026-01-05" },
  { id: 118, name: "FIFA 14", platform: "Xbox 360", category: "games", price: 2.99, condition: "Good", description: "Beautiful game on the pitch. Legacy roster edition.", tags: ["sports", "soccer", "simulation"], featured: false, isNew: false, dateAdded: "2026-02-11" },
  { id: 119, name: "NBA 2K17", platform: "PlayStation 4", category: "games", price: 4.99, condition: "Good", description: "Take it to the paint with updated My Career mode.", tags: ["sports", "basketball", "simulation"], featured: false, isNew: false, dateAdded: "2026-03-08" },
  { id: 120, name: "Assassin's Creed Unity", platform: "Xbox One", category: "games", price: 5.99, condition: "Good", description: "Explore revolutionary Paris in this open-world adventure.", tags: ["action", "adventure", "stealth"], featured: false, isNew: false, dateAdded: "2026-01-17" },
  { id: 121, name: "Destiny", platform: "PlayStation 4", category: "games", price: 3.99, condition: "Good", description: "Become a Guardian and fight the Darkness.", tags: ["fps", "mmo", "sci-fi"], featured: false, isNew: false, dateAdded: "2026-02-21" },
  { id: 122, name: "Call of Duty: Ghosts", platform: "Xbox One", category: "games", price: 5.99, condition: "Good", description: "Riley the dog steals the show in this CoD entry.", tags: ["fps", "military", "action"], featured: false, isNew: false, dateAdded: "2026-03-15" },
  { id: 123, name: "Watch Dogs", platform: "PlayStation 4", category: "games", price: 4.99, condition: "Good", description: "Hack Chicago's infrastructure in this open-world thriller.", tags: ["action", "open-world", "hacking"], featured: false, isNew: false, dateAdded: "2026-01-23" },
  { id: 124, name: "Titanfall", platform: "Xbox One", category: "games", price: 2.99, condition: "Good", description: "Pilot giant mechs and wall-run through futuristic battlefields.", tags: ["fps", "mech", "multiplayer"], featured: false, isNew: false, dateAdded: "2026-02-07" },
];

// Helper functions for querying the inventory
function getAllProducts() {
  return inventory;
}

function getProductById(id) {
  return inventory.find(p => p.id === id);
}

function getProductsByPlatform(platform) {
  return inventory.filter(p => p.platform === platform);
}

function getProductsByCategory(category) {
  return inventory.filter(p => p.category === category);
}

function getNewProducts() {
  return inventory.filter(p => p.isNew);
}

function getFeaturedProducts() {
  return inventory.filter(p => p.featured);
}

function getProductsUnderPrice(maxPrice) {
  return inventory.filter(p => p.price <= maxPrice);
}

function searchProducts(query) {
  const q = query.toLowerCase();
  return inventory.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.platform.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q) ||
    p.tags.some(t => t.toLowerCase().includes(q))
  );
}

function getUniquePlatforms() {
  return [...new Set(inventory.map(p => p.platform))].sort();
}

function getCategoryCounts() {
  const counts = {};
  inventory.forEach(p => {
    counts[p.category] = (counts[p.category] || 0) + 1;
  });
  return counts;
}

function getPlatformCounts() {
  const counts = {};
  inventory.forEach(p => {
    counts[p.platform] = (counts[p.platform] || 0) + 1;
  });
  return counts;
}
