import type { App } from "@/types";
import {
  ARENA_LEGENDS_PLAY_STORE_URL,
  CLOSED_TESTING_GROUP_URL,
  LANTERN_DEPTHS_PLAY_STORE_URL,
  NITRO_RACER_PLAY_STORE_URL,
  SPIN_MASTERS_PLAY_STORE_URL,
  TIME_HOPPER_PLAY_STORE_URL,
} from "@/lib/constants";

/** Live listing: https://play.google.com/store/apps/details?id=com.roadohopper.game */
const appList: App[] = [
  {
    slug: "road-hopper",
    name: "Road Hopper",
    tagline: "How far can you hop?",
    description:
      "Tap or swipe across busy roads, rivers and rails. Dodge cars and trains, ride logs, grab branded HCoins. Easy to learn, hard to master!",
    longDescription:
      "Road Hopper is a free-to-play arcade hopper from SouMoster Games. Cross busy roads, rivers, and rails—dodge cars and trains, ride logs, and collect HCoins. Play five modes: Adventure (six story campaigns, including The Lost Litter, The Twilight Anomaly, The Crossing Works and Frontier Relay), Endless (a new random world every run), Biomes (lock to classic lands and hunt treasures), Worlds (16 exclusive lands and hazards), and Sprint (race the clock for Velocity Tokens). Unlock heroes like Hopper, Cluck Norris, and Neil Hopstrong, equip hop trails, complete daily missions and 60+ achievements, and climb Google Play Games leaderboards. Version 9.6.0 adds four mechanical New Worlds, Clockwork Quarry, Willow Span, Swing Ferry and Tip Deck, and two new 72-level Adventures, The Crossing Works and Frontier Relay. The Twilight Anomaly campaign brings Chrono Shadow boss pursuits and the Legendary hero Chrono. Play in English, Spanish or French. Offline play is fully supported; internet is only needed for optional purchases.",
    genre: "Arcade",
    category: "Arcade",
    version: "9.6.0",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.roadohopper.game",
    youtubeUrl: "https://www.youtube.com/@SouMosterGames",
    icon: "https://play-lh.googleusercontent.com/UnIrrHBIzWHySNG_6hXgWrAdo17IrLWBpMlW_buHCyfcYA2m01a4bIPD0JMDNqq-g797I10zO3snKINKrICfng=w240-h480",
    banner:
      "https://play-lh.googleusercontent.com/hwEaMMOpzk-E8K1EGPnanel4dKxtheibLZa96Tsd8-vK9O6_tPoGZjrp0JCumUW2oQqySWF5ju5MMdiaJh_zIg=w526-h296",
    screenshots: [
      "https://play-lh.googleusercontent.com/hwEaMMOpzk-E8K1EGPnanel4dKxtheibLZa96Tsd8-vK9O6_tPoGZjrp0JCumUW2oQqySWF5ju5MMdiaJh_zIg=w526-h296",
      "https://play-lh.googleusercontent.com/LK-wk3K22_XtmsBiC6LuXhpz_v3Nfu8RFx5QNd1jJ1mTM9bKJktLYDsDsNf9QGQqcMyUfzvxxZj_PHTMmP-Q=w526-h296",
      "https://play-lh.googleusercontent.com/99kP6olLgg5PDMhy4OPBXo4pvhrchB-_o9CMlK00RA14zLDVCQmyewioI7IQXWv5QEXXCWypc4-qPbS05unBeA=w526-h296",
      "https://play-lh.googleusercontent.com/tYYbKv3ysaMPwvv9ksaBs1KDe0uVFW_3k6EJXrCqfIP0Qgj4y2Ovfbe0E7Ub2xFFjylGIncosXnIELahZGrzYw=w526-h296",
      "https://play-lh.googleusercontent.com/I5u-UMqMTu2wnAIuwuWL4CL0MOcwE3E3z6nGXHRgrWyT9MGgaUrZcxoqHn2Rgb22S3Aofnn7014kTzo4k0RrMig=w526-h296",
      "https://play-lh.googleusercontent.com/v6msTm-wZER2-6gw3ZLMrf2UX_rjoy6abEPQd0qWKtw-gWcaxqxRa5zsu1lLwDmVjEV2WKpSAhvnBQMYfLet1A=w526-h296",
      "/images/screenshots/Screenshot_20260704_103339.png",
      "/images/screenshots/Screenshot_20260704_103428.png",
    ],
    gameplayVideo: "/videos/road-hopper-gameplay.webm",
    gameplayVideoOrientation: "portrait",
    gameplayPoster: "/images/road-hopper-gameplay-poster.webp",
    features: [
      "Five modes: Adventure, Endless, Biomes, Worlds & Sprint",
      "Adventure campaigns with chapters, stars, gifts & rescues",
      "New in 9.6.0: four mechanical New Worlds: Clockwork Quarry, Willow Span, Swing Ferry and Tip Deck",
      "Two new Adventures, The Crossing Works and Frontier Relay, each with 9 chapters & 72 uniquely named levels",
      "The Twilight Anomaly: 9 chapters & 72 marathon levels of dual-hazard fusions",
      "Boss pursuits: outrun the Chrono Shadow on every chapter finale",
      "Legendary hero Chrono: 20% faster hops, a starting Shield & Life, and hazard grace",
      "Revive Safe Zone: a shockwave clears ±2 lanes of traffic with 2s of invulnerability",
      "Endless runs with living biomes, weather & personal bests",
      "Biome treasures (Common → Mythic) and exclusive Worlds relics",
      "Power-ups: Shield, Magnet, Double Coins, Speed Boost, Extra Life, Long Jump",
      "Heroes including Cluck Norris, Neil Hopstrong, Rexy & more",
      "Skins, hop trails, daily gifts, missions & 60+ achievements",
      "Google Play Games leaderboards & offline play",
      "Play in English, Spanish or French",
      "Optional Simplified Menu with all five modes in one picker",
      "Accessibility: handedness, swipe sensitivity, battery saver, reduce motion",
      "Free to play — everything earnable; optional HCoin / gem packs",
    ],
    howToPlay: [
      "Tap or swipe to hop across roads, rivers, and rails",
      "Dodge cars, trains, and hazards — ride logs when you need to",
      "Grab HCoins and power-ups along the way",
      "Try Adventure for the story campaign, or Endless for high scores",
      "Explore Biomes and Worlds for treasures and exclusive hazards",
      "Race Sprint tracks for Velocity Tokens and Sprint heroes",
      "Unlock heroes, skins, and hop trails in the Shop",
      "Climb personal bests and Google Play Games leaderboards",
    ],
    versionHistory: [
      {
        version: "9.6.0",
        date: "2026-11-22",
        changes: [
          "Four mechanical New Worlds: Clockwork Quarry (gear-plate bridges and minecarts), Willow Span (rising bridges and boats), Swing Ferry (moving ferries through a cargo harbor) and Tip Deck (tilting platforms and steam vents)",
          "Two new Adventures, each with 9 chapters and 72 uniquely named levels: The Crossing Works tours all four worlds, while Frontier Relay mixes them with five classic biomes",
        ],
      },
      {
        version: "9.5.2",
        date: "2026-11-18",
        changes: [
          "Clockwork Quarry joins New Worlds: staggered ledges, gear-plate bridges, stamp presses, steam jets and minecarts, with the rare Amber Gear on the treasure route",
          "Optional Simplified Menu: all five modes in one picker, with quick access to Rewards, Shop and Progress (Settings → Visuals)",
        ],
      },
      {
        version: "9.5.1",
        date: "2026-11-14",
        changes: [
          "The Twilight Anomaly! Campaign 4: 9 new chapters & 72 marathon levels featuring volatile dual-hazard fusions",
          "Boss Pursuits: face the Chrono Shadow on every chapter finale",
          "New Legendary Hero \"Chrono\": 20% faster hops, starting Shield & Life, and hazard grace",
          "Revive Safe Zone: a shockwave clears ±2 lanes of traffic with 2s invulnerability",
          "Complete English, Spanish and French localization, plus performance fixes",
        ],
      },
      {
        version: "9.4.9",
        date: "2026-09-23",
        changes: [
          "Latest stable update, live on Google Play for all players worldwide",
          "Continued performance, stability, and polish improvements",
        ],
      },
      {
        version: "9.4.7",
        date: "2026-09-15",
        changes: [
          "Performance and stability enhancements across all game modes",
          "Refined touch responsiveness and hop sensitivity tuning",
          "Bug fixes for Google Play Games leaderboards and achievement tracking",
          "Live on Google Play Store for all players worldwide",
        ],
      },
      {
        version: "9.2.9",
        date: "2026-07-27",
        changes: [
          "Big performance update: GPU rendering for steadier 60fps on budget and older devices",
          "Fixed NEW WORLDS / BIOMES title overlapping the Back & Guides buttons",
          "Less memory churn mid-run",
          "Live on Google Play for everyone",
        ],
      },
      {
        version: "8.1.3",
        date: "2026-07-07",
        changes: [
          "Revive! Watch a short ad after you're hit to continue your run",
          "Fixed a launch crash — the game is now stable",
          "Every character has its own funny name & hop sound",
          "Cleaner arcade launch screen",
          "Performance and polish fixes",
        ],
      },
    ],
    knownIssues: [],
    faq: [
      {
        question: "Is Road Hopper free to play?",
        answer:
          "Yes. Road Hopper is free to download and play. Optional in-app purchases (HCoin packs, gems, and cosmetics) are available, and everything remains earnable free.",
      },
      {
        question: "Does it work offline?",
        answer:
          "Yes. You can play fully offline. Internet is only required for optional purchases.",
      },
      {
        question: "What age rating is it?",
        answer: "Rated 3+ on Google Play.",
      },
      {
        question: "What modes are available?",
        answer:
          "Five modes: Adventure (six story campaigns, now including The Crossing Works and Frontier Relay), Endless, Biomes, Worlds, and Sprint — each with its own goals, hazards, and rewards.",
      },
      {
        question: "How do I report a bug?",
        answer:
          "Use our Support page or email soumoster@gmail.com with details about the issue.",
      },
      {
        question: "Where can I watch Road Hopper trailers?",
        answer:
          "Gameplay and trailers are on the SouMosterGames YouTube channel at youtube.com/@SouMosterGames.",
      },
    ],
    featured: true,
    status: "live",
    releaseDate: "2026-07-08",
    downloads: "10+",
  },
  {
    slug: "bank-hopper",
    name: "Bank Hopper",
    tagline: "Hop. Grab Cash. Escape the Bank.",
    description:
      "One-thumb portrait arcade bank heist, now live on Google Play! Hop lane-by-lane out of the bank with your cash and balance greed against the security meter.",
    longDescription:
      "Bank Hopper is a one-thumb portrait arcade heist from SouMoster Games, now live on Google Play. Hop lane-by-lane out of the bank with your cash: tap forward, swipe left or right, and hold to unleash character abilities. Dodge laser grids and patrolling security drones, tap to bank at lit deposit booths, or run past and push deeper for greed multipliers while the Security meter escalates the chase. Play Endless, handcrafted heists and Full Heist runs across eight floors, unlock characters, gadgets, perks and getaway rides, and climb the leaderboards. No account needed, and it plays offline.",
    genre: "Arcade",
    category: "Arcade",
    version: "1.0.0",
    status: "live",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.bankhopper",
    youtubeUrl: "https://www.youtube.com/@SouMosterGames",
    icon: "/images/bank-hopper-icon.png",
    banner: "/images/bank-hopper-banner.png",
    screenshots: [
      "/images/screenshots/bank-hopper-1.png",
      "/images/screenshots/bank-hopper-2.png",
      "/images/screenshots/bank-hopper-3.png",
      "/images/screenshots/bank-hopper-4.png",
      "/images/screenshots/bank-hopper-5.png",
      "/images/screenshots/bank-hopper-6.png",
    ],
    gameplayVideo: "/videos/bank-hopper-promo.mp4",
    features: [
      "Live on Google Play: free to download, rated 7+",
      "One-thumb portrait controls: tap forward, swipe lateral, hold for ability",
      "Tap to bank: booths light up as you near them; lock cash in or run past",
      "Risk vs. reward Greed and Security meter that escalates the pursuit",
      "Full Heist mode: all eight floors in one run as security rises",
      "Endless mode, handcrafted heists and special challenge runs",
      "Heist Rush combos, laser grids, security drones and environments including Security Floor, Subway and Escape Zone",
      "Characters: Rookie, Grabber, Insurance and Black Limo",
      "Gadgets, perks, bag cosmetics and getaway rides",
      "Vault of Honors: relics, mastery crests, badges and reputation titles",
      "No account required; play offline anywhere",
    ],
    howToPlay: [
      "Tap to hop forward lane-by-lane out of the bank",
      "Swipe left or right to switch lanes, dodge lasers, and avoid guards",
      "Hold to activate your character's special stealth ability",
      "Pick up Cash Bags to build your score and trigger Greed Multipliers",
      "When a booth lights up, tap to bank your cash — or run past and push your luck",
      "Watch the Security meter — the greedier you get, the faster pursuit closes in",
      "Reach the Extraction Zone to secure your loot, or chain Full Heist floors for a bigger haul",
    ],
    versionHistory: [
      {
        version: "1.0.0",
        date: "2026-10-06",
        changes: [
          "Public release: Bank Hopper is live on Google Play",
          "Endless, handcrafted heists and challenge runs",
          "Thank you to every Closed Testing tester who helped polish it",
        ],
      },
      {
        version: "0.8.7",
        date: "2026-10-02",
        changes: [
          "Painted icons across the Vault of Honors: relics, crests, badges and street rep",
          "Reputation titles get their own marks, from a hood up to a crown",
          "A painted icon for each Daily mutator",
        ],
      },
      {
        version: "0.8.0",
        date: "2026-09-20",
        changes: [
          "Closed Testing build on Google Play",
          "Shorter start: two coached runs instead of four; the rest is taught in play",
          "Global leaderboards sign-in on Play Store installs",
        ],
      },
      {
        version: "0.7.9",
        date: "2026-09-19",
        changes: [
          "Tap to bank: booths light up as you near them",
          "Six bag styles, Pickup and Crew Van getaways, new hazard art",
          "Global Play Games leaderboards on Boards",
        ],
      },
    ],
    knownIssues: [],
    faq: [
      {
        question: "Is Bank Hopper free to play?",
        answer:
          "Yes. Bank Hopper is free to download on Google Play. It contains ads and optional in-app purchases, and everything that affects gameplay can be earned by playing.",
      },
      {
        question: "Does it work offline?",
        answer:
          "Yes. No account is needed and heists save on your device. Leaderboards and purchases need an internet connection when you use them.",
      },
      {
        question: "What age rating is it?",
        answer: "Rated 7+ on Google Play.",
      },
      {
        question: "What devices does it support?",
        answer:
          "Bank Hopper is built natively in Kotlin for Android 8.0 and newer, optimized for 60 FPS on phones and tablets.",
      },
      {
        question: "How do I report a bug?",
        answer:
          "Use our Support page or email soumoster@gmail.com with details about the issue.",
      },
      {
        question: "Where can I watch Bank Hopper trailers?",
        answer:
          "Gameplay and trailers are on the SouMosterGames YouTube channel at youtube.com/@SouMosterGames.",
      },
    ],
    featured: false,
    releaseDate: "2026-10-06",
    downloads: "10+",
  },
  {
    slug: "time-hopper",
    name: "Time Hopper",
    tagline: "Hop Through Time. Break History. Fix the Timeline.",
    description:
      "A time-travel runner across seven eras, each with two worlds. Dodge what's ahead, or Time Hop into the alternate timeline. Now live on Google Play!",
    longDescription:
      "Time Hopper is a native Kotlin time-travel runner from SouMoster Games, now live on Google Play. Sprint through seven eras: Prehistoric, Ancient Kingdom, Medieval, Industrial Age, Modern City, Cyber Future and the Chrono Void. Every era has two worlds. When the road closes in, spend energy to Time Hop into the echo timeline, where purple echoes show what's waiting, then prepare for your return. Cross Timeline Bridges that only exist in one timeline, pick Stable, Relic or Paradox portals, outrun each era's pursuit, and at every Chrono Gate extract with your discoveries or go deeper. Play the 21-level Chronicle story campaign, Classic and Endless runs, Paradox, Relic Hunt and Hardcore twists, Boss Gauntlet, Timeline Puzzles, weekly events and a Daily Timeline with a ghost to race. Choose from seven travellers with active abilities, recover 65 illustrated artifacts for your museum, and personalise your look with outfits, trails, gates and Time Hop effects.",
    genre: "Arcade",
    category: "Arcade",
    version: "1.15.1",
    status: "live",
    playStoreUrl: TIME_HOPPER_PLAY_STORE_URL,
    youtubeUrl: "https://www.youtube.com/@SouMosterGames",
    icon: "/images/time-hopper/icon.png",
    banner: "/images/time-hopper/banner.webp",
    gameplayVideo: "/videos/time-hopper-gameplay.mp4",
    gameplayVideoOrientation: "portrait",
    gameplayPoster: "/images/time-hopper/gameplay-poster.webp",
    screenshots: [
      "/images/time-hopper/screen-ramp-jump.webp",
      "/images/time-hopper/screen-time-hop.webp",
      "/images/time-hopper/screen-cyber-cosmetics.webp",
      "/images/time-hopper/screen-chrono-gate.webp",
      "/images/time-hopper/screen-prehistoric-run.webp",
      "/images/time-hopper/screen-chronicle.webp",
      "/images/time-hopper/screen-travellers.webp",
      "/images/time-hopper/screen-chrono-shop.webp",
    ],
    features: [
      "Live on Google Play: free to download, rated 3+",
      "Time Hop: every era has two worlds; slip into the echo timeline when the road closes in",
      "Seven eras, each with its own scenery, hazards and pursuit",
      "Timeline Bridges: cross chasms on decks that exist in only one timeline",
      "Chronicle: a 21-level story campaign with three star goals per level",
      "Score runs, twists and challenges: Classic, Endless, Paradox, Relic Hunt, Hardcore, Boss Gauntlet, Timeline Puzzles and weekly events",
      "Daily Timeline with a daily twist, a streak and a ghost of your best run to race",
      "Seven travellers, each with an active ability, plus gadgets and trait upgrades",
      "Chrono Shop looks: outfits, trails, gates, Time Hop effects and sets like the Emerald Expedition",
      "Museum of 65 illustrated artifacts across nine rooms",
      "Quick Practice and optional helper cards to learn every move",
      "Google Play Games sign-in, leaderboards and cloud save backup",
    ],
    howToPlay: [
      "Swipe left or right to change lanes",
      "Tap or swipe up to jump low rocks and gaps; swipe down to slide under beams",
      "Hold the screen to Temporal Brake and slow the world, at an energy cost",
      "Press Time Hop to spend 35 energy and spend three seconds in the echo timeline",
      "Read the purple echoes first: the other timeline has hazards of its own",
      "Cross Timeline Bridges in the matching timeline: mint decks are solid in the original, violet decks in the echo",
      "Collect Chrono Shards to refill energy, and grab relics for your museum",
      "At each Chrono Gate, extract to bank everything, or continue to the next era for bigger rewards",
    ],
    versionHistory: [
      {
        version: "1.15.1",
        date: "2026-10-24",
        changes: [
          "Public release: Time Hopper is live on Google Play",
          "Seven eras, seven travellers, Chronicle challenges and Timeline Bridges",
        ],
      },
      {
        version: "1.15.0",
        changes: [
          "More movement in jump and slide animations for every traveller",
          "Timeline Bridges, with a practice drill and Chronicle levels that introduce them",
          "The Emerald Expedition collection: outfit, leaf trail, gate and Time Hop effect",
        ],
      },
      {
        version: "1.14.0–1.14.2",
        changes: [
          "Expanded Chrono Shop: outfits, frames, titles, Time Hop effects, museum themes and sets",
          "Flowing animated trails and animated shop previews",
          "More natural ramps: climb the slope, then jump from the top",
        ],
      },
      {
        version: "1.13.3",
        changes: [
          "Quick Practice: learn jump, slide, dodge and Time Hop in about 30 seconds",
          "Brighter, larger HUD text and new game fonts",
        ],
      },
      {
        version: "1.13.0",
        date: "2026-10-09",
        changes: [
          "Google Play Games sign-in and leaderboards",
          "Manual cloud save backup and restore",
        ],
      },
      {
        version: "1.12.0",
        date: "2026-10-07",
        changes: [
          "Ghost time trial, Boss Gauntlet, Timeline Puzzles and weekly events",
          "Daily twist and streak, the Chrono Pass and the time machine",
        ],
      },
      {
        version: "1.8–1.11",
        changes: [
          "Chronicle story campaign, active abilities and gate anomalies",
          "Nine museum rooms with 65 illustrated artifacts",
        ],
      },
      {
        version: "1.0–1.7",
        changes: [
          "All seven eras, seven characters, six gadgets and the core modes",
          "Alternate worlds for every era, ramps, pursuits and an original soundtrack",
        ],
      },
    ],
    knownIssues: [],
    faq: [
      {
        question: "Is Time Hopper free?",
        answer:
          "Yes. Time Hopper is free to download on Google Play and contains ads. Optional purchases (Remove Ads and shard or crystal packs) never sell exclusive characters or gameplay power, and shards and crystals can be earned by playing.",
      },
      {
        question: "What is a Time Hop?",
        answer:
          "Every era has two worlds. Time Hop spends energy to move you into the echo timeline for a few seconds. Hazards there are different, and purple echoes show them before you hop, so you choose whether dodging or hopping is safer.",
      },
      {
        question: "What are Timeline Bridges?",
        answer:
          "Some chasms have a bridge deck in only one timeline: a filled mint deck is solid in the original timeline, a filled violet deck in the echo. Hop just before an echo bridge and cross before the automatic return.",
      },
      {
        question: "Does it work offline?",
        answer:
          "Core gameplay and local progression work offline. Ads, leaderboards and cloud save need an internet connection.",
      },
      {
        question: "What age rating is it?",
        answer: "Rated 3+ on Google Play.",
      },
      {
        question: "What devices does it support?",
        answer: "Android 8.0 (API 26) and newer, in portrait.",
      },
    ],
    featured: false,
    releaseDate: "2026-10-24",
    downloads: "10+",
  },
  {
    slug: "space-hopper",
    name: "Space Hopper",
    tagline: "The Warp Gates are damaged. Hop across the galaxy to restore them.",
    description:
      "A tap-to-hop arcade adventure across eight planets. Collect Star Cores, dodge drones and collapsing tiles, and restore the galaxy's Warp Gates.",
    longDescription:
      "Space Hopper is a casual arcade hopper from SouMoster Games, built in Unity 6. Development is currently suspended. The galaxy's Warp Gates are damaged: hop lane by lane across eight planets, from Terra Prime and the Moon to Volcanis, Gaia, the Asteroid Belt, Cyber Nexus, Nebula X and the Black Hole, collecting Star Cores to bring them back online. Each world adds its own twist, from lava vents and spring pads to drone traffic, conveyors, fog and gravity pulls. Play Endless Orbit, Adventure Journey with bosses, Speed Run or Galaxy Explorer, with seven heroes and five pets that each bring a real ability. Progress is saved on your device.",
    genre: "Arcade",
    category: "Arcade",
    version: "1.0.0",
    status: "suspended",
    playStoreUrl: "",
    youtubeUrl: "https://www.youtube.com/@SouMosterGames",
    icon: "/images/space-hopper/icon.png",
    banner: "/images/space-hopper/banner.webp",
    screenshots: [
      "/images/space-hopper/screen-combo.webp",
      "/images/space-hopper/screen-collapse.webp",
      "/images/space-hopper/screen-main-menu.webp",
      "/images/space-hopper/screen-worlds.webp",
      "/images/space-hopper/screen-tap-to-hop.webp",
      "/images/space-hopper/screen-results.webp",
    ],
    features: [
      "Four modes: Endless Orbit, Adventure Journey, Speed Run and Galaxy Explorer",
      "Eight planets, each with its own hazards: long void hops, lava vents, spring pads, drone traffic, conveyors, fog and a black hole's pull",
      "Adventure Journey: restore Warp Gates and face mini-bosses and world bosses",
      "Seven heroes with one ability each: Comet, Talon, Ember, Dash, Rivet, Zix and Frost",
      "Five companion pets: Bolt, Blip, Kit, Goo and Nebula",
      "Collect Star Cores and Star Shards; earn Velocity Tokens in Speed Run",
      "Combos, near-miss bonuses and a collapse that chases you from behind",
      "Museum of treasures and relics, quests, ranks, upgrades and suit skins",
      "Progress saved on your device; no account needed",
    ],
    howToPlay: [
      "Tap to hop forward",
      "Swipe left or right to change lane",
      "Keep moving: the track collapses behind you",
      "Collect Star Cores and shards, and chain hops for combos",
      "Dodge drones and avoid open void",
      "Clear a planet in Adventure Journey to unlock the next one",
    ],
    versionHistory: [
      {
        version: "1.0.0",
        date: "2026-09-27",
        changes: [
          "Development build with all four modes and eight planets",
          "Seven heroes and five pets",
          "Being prepared for Google Play Closed Testing",
        ],
      },
    ],
    knownIssues: [
      "Development is suspended: the game is not on Google Play",
    ],
    faq: [
      {
        question: "When will Space Hopper be available?",
        answer:
          "Space Hopper's development is currently suspended, so there is no testing or release date. Follow SouMoster Games on YouTube for any news about the project.",
      },
      {
        question: "How is it different from Road Hopper?",
        answer:
          "Space Hopper keeps the simple tap-to-hop controls but moves to space: eight planets with their own hazards, Warp Gates to restore, bosses, and heroes and pets with unique abilities.",
      },
      {
        question: "Will it be free?",
        answer:
          "Yes. Space Hopper will be free to play. Purchases, if added, are cosmetic or convenience only, never extra power.",
      },
      {
        question: "What devices will it support?",
        answer: "Android 7.0 (API 24) and newer, in portrait.",
      },
    ],
    featured: false,
    releaseDate: "2026-07-08",
  },
  {
    slug: "arena-legends",
    name: "Arena Legends",
    tagline: "Gladiator Wars. Fight, and earn your freedom.",
    description:
      "SouMoster Games' first action game: a gladiator brawler with combos, parries and boss fights across a five-chapter campaign. Now live on Google Play.",
    longDescription:
      "Arena Legends: Gladiator Wars is SouMoster Games' first action game, built in Kotlin with libGDX. After Google Play Closed Testing, version 1.0.2 is now live on Google Play. You wake beneath the arena, and the pitmaster offers one bargain: fight, and earn your freedom. Battle through a five-chapter campaign, from the Blood Pits and the Coliseum to the Wild Trials, the Ashen Arena and the Hall of Champions, against raiders, lancers, brutes, shield guardians, beasts and five bosses, ending with the three-stance Imperial Champion. Read each warning, dodge the impact and strike during recovery: chain combos, charge heavy attacks, block, parry and counter, and break shields and armour. Choose Sword & Shield, Spear, Dual Blades or Great Axe, each with its own moves and special skill, then build weapon mastery and unlock cloth colours, heraldic standards, helmet crests, shield designs and metal finishes. Survival with perks, a timed Boss Rush, the Daily Challenge, a rotating Weekly Champion, daily and weekly contracts and 20 achievements round it out. Move and resize the action buttons, play left-handed, and play offline: progress stays on your device.",
    genre: "Action",
    category: "Action",
    version: "1.0.2",
    status: "live",
    playStoreUrl: ARENA_LEGENDS_PLAY_STORE_URL,
    youtubeUrl: "https://www.youtube.com/@SouMosterGames",
    icon: "/images/arena-legends/icon.svg",
    banner: "/images/arena-legends/banner.webp",
    gameplayVideo: "/videos/arena-legends-gameplay.mp4",
    gameplayPoster: "/images/arena-legends/gameplay-poster.webp",
    screenshotOrientation: "landscape",
    screenshots: [
      "/images/arena-legends/screen-brutus.webp",
      "/images/arena-legends/screen-wild-trials.webp",
      "/images/arena-legends/screen-ashen-arena.webp",
      "/images/arena-legends/screen-hall-of-champions.webp",
      "/images/arena-legends/screen-campaign.webp",
      "/images/arena-legends/screen-weapons.webp",
      "/images/arena-legends/screen-customize.webp",
      "/images/arena-legends/screen-main-menu.webp",
    ],
    features: [
      "Now live on Google Play: free to play, with optional gold packs",
      "Five-chapter campaign: the Blood Pits, the Coliseum, the Wild Trials, the Ashen Arena and the Hall of Champions",
      "Five bosses: Brutus the Iron Wall, Vex, the Beast Master, the Inferno Champion and the three-stance Imperial Champion",
      "Directional combos, charged heavy attacks, block, parry and counter, dodge and finishers, all on a shared stamina bar",
      "Four weapon classes with their own combos and skills: Sword & Shield (Shield Bash), Spear (Piercing Thrust), Dual Blades (Cross Cut) and Great Axe (Whirlwind)",
      "Customize your gladiator: cloth colours, heraldic standards, helmet crests, shield designs and weapon finishes unlocked through mastery",
      "Survival with perks, a timed Boss Rush, the Daily Challenge and a rotating Weekly Champion",
      "Daily and weekly contracts, chapter medals and 20 achievements, with optional Google Play Games linking and cloud backups",
      "Armory upgrades, talents, gold, XP and reputation unlocks",
      "Custom controls: move and resize the action buttons, or switch to left-handed",
      "Offline play; comfort options for text size, screen shake, flashes and reduced effects",
    ],
    howToPlay: [
      "Move with the floating joystick on the left",
      "Tap Strike to chain a three-hit combo; hold Strike to charge a heavy attack",
      "Hold Block to guard your front, or block just before impact to parry and open a counter",
      "Tap Dodge to roll out of marked attack zones",
      "Use your weapon's skill, like Shield Bash, to stagger enemies",
      "Watch your stamina: attacks, guard and dodge all share it",
      "Break shields and armour with heavy attacks, then punish the opening",
      "Clear every trial to face the chapter's boss and earn your freedom",
    ],
    versionHistory: [
      {
        version: "1.0.2",
        date: "2026-11-11",
        changes: [
          "Worldwide launch on Google Play",
          "Fullscreen display handling for newer Android versions",
          "Safer layouts around camera cutouts and window captions",
          "Smaller, optimized release code and resources",
        ],
      },
      {
        version: "1.0.0–1.0.1",
        date: "2026-11-09",
        changes: [
          "First production release candidate: five chapters, four weapon styles and every mode",
        ],
      },
      {
        version: "0.1.17–0.1.19",
        changes: [
          "Helmet crest colours, shield designs and weapon finishes unlocked through mastery",
          "Longer menu and combat music with smoother transitions",
        ],
      },
      {
        version: "0.1.12–0.1.15",
        changes: [
          "Daily and weekly contracts, weapon mastery, chapter medals and Survival perks",
          "Weekly Champion encounters and a redesigned menu with heraldic standards",
          "Painted floor hazards: spinning blades, snares and fire grates",
        ],
      },
      {
        version: "0.1.0–0.1.11",
        date: "2026-10-21",
        changes: [
          "Google Play Closed Testing: five chapters, four weapons, Survival, Boss Rush and Daily Challenge",
          "20 achievements, optional Play Games linking and cloud backups, and custom controls",
        ],
      },
    ],
    knownIssues: [],
    faq: [
      {
        question: "Where can I download Arena Legends?",
        answer:
          "Arena Legends is live on Google Play. Tap Download on this page or search 'Arena Legends: Gladiator Wars' in the Play Store.",
      },
      {
        question: "Is it different from the Hopper games?",
        answer:
          "Yes. Arena Legends is SouMoster Games' first action game: real-time melee combat with combos, parries, stamina and boss fights, played in landscape with a joystick and action buttons.",
      },
      {
        question: "Is Arena Legends free?",
        answer:
          "Yes. Arena Legends is free to play. Google Play lists it as containing ads and optional gold packs for equipment and upgrades. XP, reputation and chapter unlocks still require play, and cosmetic styles keep combat stats the same.",
      },
      {
        question: "Does it work offline?",
        answer:
          "Yes. Core gameplay works without an internet connection or account. Progress is saved on your device; optional cloud backups use Google Play Games.",
      },
      {
        question: "What devices does it support?",
        answer: "Android 7.0 (API 24) and newer, in landscape.",
      },
    ],
    featured: false,
    releaseDate: "2026-11-11",
    downloads: "10+",
  },
  {
    slug: "nitro-racer",
    name: "Nitro Racer",
    tagline: "Chase the next horizon.",
    description:
      "SouMoster Games' first racing game: race 12 championships across 48 circuits, beat the clock in Rush Hour traffic and build your dream garage. Now live on Google Play.",
    longDescription:
      "Nitro Racer is SouMoster Games' first racing game, built in Kotlin with libGDX and now live on Google Play. Find your racing rhythm in an arcade circuit racer built around close passes, nitro bursts and a garage that grows with you. Race 12 championships and 48 circuits through countryside, coastal roads, alpine passes, neon city nights, desert canyons, rainforest, icy landscapes, volcanic terrain, autumn roads, misty highlands, tropical islands and a moonlit spaceport, each with its own landmarks and regional lighting, against five AI rivals. In Rush Hour, weave through hatchbacks, taxis, vans and motorcycles on six circuits, cross checkpoints to add time and chain close overtakes into multipliers up to x5. Every finish earns driver XP, each of the 10 cars has its own mastery track, and Racing Journey brings together a rotating three-race Weekly Cup and an Explorer Album of hidden tokens on every circuit, with Daily Challenges between championship races. Upgrade engine, turbo, tyres and nitro, personalise paints, liveries, boost effects, underglow and number plates, and chase your best lap against your ghost in Time Trial. A guided practice teaches each control. Steer with tilt or on-screen controls, and race offline with no account needed.",
    genre: "Racing",
    category: "Racing",
    version: "0.5.4",
    status: "live",
    playStoreUrl: NITRO_RACER_PLAY_STORE_URL,
    youtubeUrl: "https://www.youtube.com/@SouMosterGames",
    icon: "/images/nitro-racer/icon.png",
    banner: "/images/nitro-racer/banner.webp",
    gameplayVideo: "/videos/nitro-racer-gameplay.mp4",
    gameplayPoster: "/images/nitro-racer/gameplay-poster.webp",
    screenshotOrientation: "landscape",
    screenshots: [
      "/images/nitro-racer/screen-desert-racing.webp",
      "/images/nitro-racer/screen-rush-hour-traffic.webp",
      "/images/nitro-racer/screen-alpine-racing.webp",
      "/images/nitro-racer/screen-neon-night-racing.webp",
      "/images/nitro-racer/screen-rainforest-racing.webp",
      "/images/nitro-racer/screen-main-menu.webp",
      "/images/nitro-racer/screen-weekly-cup.webp",
      "/images/nitro-racer/screen-explorer-album.webp",
      "/images/nitro-racer/screen-rush-hour-circuits.webp",
      "/images/nitro-racer/screen-customise-your-car.webp",
    ],
    features: [
      "Now live on Google Play: free to play, with optional gold packs",
      "12 championships and 48 circuits: countryside, coast, alpine passes, neon city nights, desert, rainforest, arctic, volcanic, autumn roads, misty highlands, tropical islands and a moonlit spaceport",
      "Landmarks and regional lighting on every circuit, with mirrored layouts in Time Trial",
      "Rush Hour: weave through civilian traffic on six circuits at Easy, Normal or Expert, with checkpoints and overtake multipliers up to x5",
      "Race five AI rivals: nitro cylinders, gold trails, boost pads, shortcuts and overtake combos",
      "Driver XP and levels from every finished race, plus mastery rewards for each car",
      "Daily Challenges between championship races, plus a rotating three-race Weekly Cup in Racing Journey with an exclusive portrait frame",
      "Explorer Album: find three hidden tokens on every circuit to unlock themed number plates",
      "10 cars with engine, turbo, tyre and nitro upgrades",
      "Customise paints, liveries, boost effects, underglow and number plates, with previews before you buy",
      "Choose your driver, nickname, racing title and portrait frame",
      "Time Trial against your saved ghost, with bronze, silver and gold medals",
      "Guided practice for every control, tilt or on-screen steering, large touch buttons and chase or cockpit views",
      "Achievements, with optional Google Play Games linking and cloud save",
      "Race offline; no account needed",
    ],
    howToPlay: [
      "Tilt your phone or use the on-screen buttons to steer",
      "Brake with the bottom-left button; fire nitro with the bottom-right button",
      "Collect nitro bottles and gold trails, and hit boost pads for extra speed",
      "Chain clean overtakes into combos, and take a shortcut when you dare",
      "Hold REAR to check the rivals behind you",
      "In Rush Hour, cross cyan checkpoints to add time and chain close overtakes for multipliers",
      "Search shortcuts and quieter lines for three hidden Explorer tokens on each circuit",
      "Finish in the top three to unlock the next championship",
      "Spend gold in the Garage on upgrades and new looks",
    ],
    versionHistory: [
      {
        version: "0.5.4 (build 28)",
        date: "2026-11-27",
        changes: [
          "Worldwide launch on Google Play",
          "Daily Challenges between championship races",
          "A guided introduction to driving, nitro and Explorer tokens before driver setup",
        ],
      },
      {
        version: "0.5.4",
        date: "2026-11-21",
        changes: [
          "New landmarks across all 48 circuits and Practice Drive",
          "Clearer bends, lighting that matches each region, and a brief flash when boost kicks in",
          "Speed sits beside the boost control in chase view, clearing the centre of the road",
          "Larger Settings and profile buttons, counters and main menu text, plus improved device compatibility",
        ],
      },
      {
        version: "0.5.3",
        date: "2026-11-17",
        changes: [
          "Guided practice: a pointing hand shows each button, or how to tilt with Gyro",
          "Rush Hour: six circuits with three difficulty events each, plus new cosmetics to earn",
          "12 championships and 48 circuits, with four new regions and 10 cars",
        ],
      },
      {
        version: "0.1.0 (builds 16–20)",
        date: "2026-11-14",
        changes: [
          "Racing Journey: driver XP and levels, car mastery, a Weekly Cup and the Explorer Album",
          "Larger steering, brake and boost buttons, with more reliable boost taps",
          "SouMoster Games trackside billboards on every circuit",
          "Fixed a loading-screen crash on Android 12 and earlier",
        ],
      },
      {
        version: "0.1.0 (build 15)",
        date: "2026-11-11",
        changes: [
          "Five full-screen racing paintings while your next race loads, with circuit name and progress",
          "Coin-and-confetti celebration after a successful gold purchase",
        ],
      },
      {
        version: "0.1.0 (builds 12–14)",
        date: "2026-11-10",
        changes: [
          "Closed Testing build on Google Play",
          "New scenery across all 32 circuits: meadows, coast, alpine, city, desert, rainforest, snow and volcanic",
        ],
      },
      {
        version: "0.1.0",
        date: "2026-10-24",
        changes: [
          "Development build: 8 championships and 32 circuits",
          "Driver profiles, garage upgrades and car customisation",
          "Achievements, optional Play Games linking and cloud save",
        ],
      },
    ],
    knownIssues: [],
    faq: [
      {
        question: "Where can I download Nitro Racer?",
        answer:
          "Nitro Racer is live on Google Play. Tap Download on this page or search 'Nitro Racer' in the Play Store.",
      },
      {
        question: "Is it different from SouMoster Games' other games?",
        answer:
          "Yes. Nitro Racer is SouMoster Games' first racing game: championship races against AI rivals, Rush Hour traffic runs, time trials and a garage of cars to upgrade and customise, played in landscape.",
      },
      {
        question: "Is it free?",
        answer:
          "Yes. Nitro Racer is free to play, with optional rewarded ads for extra gold, occasional ads between completed races and optional Google Play gold packs. Cars and upgrades can be earned by racing.",
      },
      {
        question: "Does it work offline?",
        answer:
          "Yes. You can race offline with no account. Ads need an internet connection.",
      },
      {
        question: "What devices does it support?",
        answer: "Android 8.0 (API 26) and newer, in landscape.",
      },
    ],
    featured: false,
    releaseDate: "2026-11-10",
  },
  {
    slug: "lantern-depths",
    name: "Lantern Depths",
    tagline: "A light against the deep.",
    description:
      "A turn-based roguelite where your lantern's oil is your health, your light and your spell fuel. Closed Testing is complete, and we've applied for Google Play production access.",
    longDescription:
      "Lantern Depths is a turn-based roguelite from SouMoster Games, built with Godot. It has finished Google Play Closed Testing, and we've applied for production access. Your lantern's oil is your health, your light and your spell fuel, all at once: every hit you take dims the flame, so the weaker you get, the less you can see. Descend the Hollow Well one careful step at a time. Nothing moves until you act, so every step is a decision. Flare to stun light-sensitive foes and reveal more, Shut your lantern to sneak, Burn barrels and Kindle fires, and read each enemy's next move before you commit. Pick a relic for every descent, buy from the Merchant, open chests and protect your oil with Lantern Glass. Face rats, leeches, lamp moths, drowned haulers, bilge archers, gloomers and sporelings in the flooded Cistern, ending with the Drowned Bellringer. Death feeds Wellhead Camp, where embers buy new Wicks, unlock the Warden and fill the Archive with creatures, pages and records. Short runs fit a commute, and everything plays with one thumb in portrait.",
    genre: "Strategy",
    category: "Strategy",
    version: "0.5.2",
    status: "launching",
    productionReview: true,
    playStoreUrl: LANTERN_DEPTHS_PLAY_STORE_URL,
    youtubeUrl: "https://www.youtube.com/@SouMosterGames",
    icon: "/images/lantern-depths/icon.png",
    banner: "/images/lantern-depths/banner.webp",
    screenshots: [
      "/images/lantern-depths/screen-title.webp",
      "/images/lantern-depths/screen-burn.webp",
      "/images/lantern-depths/screen-warden.webp",
      "/images/lantern-depths/screen-low-oil.webp",
      "/images/lantern-depths/screen-wellhead-camp.webp",
      "/images/lantern-depths/screen-relics.webp",
      "/images/lantern-depths/screen-merchant.webp",
      "/images/lantern-depths/screen-run-recap.webp",
    ],
    features: [
      "SouMoster Games' first roguelite: turn-based, short runs, one-thumb portrait play",
      "One resource, three jobs: oil is your health, your light radius and your ability fuel",
      "The lower your oil, the less you can see; explored tiles stay on the map as a grey memory",
      "Lantern actions: Flare, Shut, Burn and Kindle, plus Oil Flasks and Smoke",
      "Enemy forecasts show each lit foe's next move before you act",
      "Procedural floors in the flooded Cistern, ending with the Drowned Bellringer boss",
      "Two classes: the Lamplighter and the Warden, unlocked by reaching floor 5",
      "Relics, weapons, Lantern Glass, a Merchant, chests and shrines",
      "Wellhead Camp: spend embers on Wicks and upgrades; fill the Archive with creatures, pages and records",
      "Guided practice and illustrated tutorials",
      "Left-handed HUD, Fast mode, reduced flicker, large text and haptics",
    ],
    howToPlay: [
      "Tap a tile to move; tap an enemy beside you to strike",
      "Watch your oil: it is your health, and it sets how far your light reaches",
      "Read the labels over lit enemies to see what they will do next",
      "Flare to stun light-sensitive foes, or Shut your lantern to sneak and backstab",
      "Burn barrels and Kindle fires to turn the room against your enemies",
      "Find the stairs on each floor and descend",
      "When the flame goes out, spend your embers at Wellhead Camp and try again",
    ],
    versionHistory: [
      {
        version: "0.5.2",
        date: "2026-12-08",
        changes: [
          "Closed Testing build on Google Play",
          "Save a descent and continue it later",
        ],
      },
      {
        version: "0.2.0",
        date: "2026-11-11",
        changes: [
          "Development build: illustrated Wellhead Camp, painted creatures and an iron lantern HUD",
          "Guided first descent, illustrated tutorials and a full-screen launch screen",
          "Settings for Fast mode, left-handed HUD, reduced flicker, text size and haptics",
        ],
      },
    ],
    knownIssues: [],
    faq: [
      {
        question: "When will Lantern Depths be available?",
        answer:
          "We've applied for Google Play production access after Closed Testing. Once Google approves it, Lantern Depths goes live on Google Play. There is no exact date yet, so sign up on our Beta page to hear the moment it's out.",
      },
      {
        question: "What kind of game is it?",
        answer:
          "A turn-based roguelite: you explore procedurally generated floors one step at a time, and nothing moves until you act. Your lantern's oil is your health, your light and your ability fuel, so every choice trades survival against what you can see.",
      },
      {
        question: "How long is a run?",
        answer:
          "Runs are designed to be short enough for a commute. When your flame goes out, the embers you earned unlock upgrades at Wellhead Camp for the next descent.",
      },
      {
        question: "Can I play with one hand?",
        answer:
          "Yes. Lantern Depths is played in portrait with one thumb, and a left-handed HUD is available in Settings.",
      },
    ],
    featured: false,
    releaseDate: "2026-11-11",
  },
  {
    slug: "spin-masters",
    name: "Spin Masters",
    tagline: "Read the spin. Own the table.",
    description:
      "A landscape table tennis game with swipe controls for topspin, backspin and sidespin. Now in Google Play Closed Testing.",
    longDescription:
      "Spin Masters is a table tennis game from SouMoster Games, built natively in Kotlin and now in Google Play Closed Testing. Serve with a tap, then swipe and release as the ball reaches your side: swipe up for topspin, down for backspin, and bend the swipe to curve the ball with sidespin. Learn the basics in a guided first lesson, then master contact, aim, depth, blocks and reading rotation in the 12-lesson Spin Academy. Play Quick Match against eight rivals across four venues, from Club Beginnings and the City Circuit to the Coastal Invitational and the Masters Finals, with three difficulty settings and Arcade or Standard scoring. The Career Tour has 24 events across four chapters, each with rival matches, skill tests and a cup, and 12 Challenges test comebacks, placement and endurance. Earn Club Coins and XP, choose your athlete and customise your table in the Locker. It plays offline.",
    genre: "Sports",
    category: "Sports",
    version: "0.5.9",
    status: "closed-testing",
    playStoreUrl: SPIN_MASTERS_PLAY_STORE_URL,
    youtubeUrl: "https://www.youtube.com/@SouMosterGames",
    icon: "/images/spin-masters/icon.png",
    banner: "/images/spin-masters/banner.webp",
    screenshotOrientation: "landscape",
    screenshots: [
      "/images/spin-masters/screen-coastal-match.webp",
      "/images/spin-masters/screen-game-modes.webp",
      "/images/spin-masters/screen-career-tour.webp",
      "/images/spin-masters/screen-challenges.webp",
      "/images/spin-masters/screen-rally-rush.webp",
      "/images/spin-masters/screen-guided-training.webp",
      "/images/spin-masters/screen-choose-your-athlete.webp",
      "/images/spin-masters/screen-locker.webp",
    ],
    features: [
      "Now in Google Play Closed Testing: join the tester Google Group, then opt in and install",
      "SouMoster Games' first sports game: offline table tennis in landscape",
      "Swipe controls: up for topspin, down for backspin, bend the swipe for sidespin",
      "Quick Match against eight rivals, each with their own style and tactics",
      "Four venues: Club Beginnings, City Circuit, Coastal Invitational and Masters Finals",
      "Spin Academy: 12 lessons from first contact to point construction",
      "Career Tour: 24 events across four chapters, with Bronze, Silver and Gold medals",
      "12 Challenges: comebacks, placement drills and endurance rallies",
      "Rally Rush: chain as many returns as you can in a single run",
      "Three difficulty settings, Arcade or Standard scoring and optional beginner assistance",
      "Choose your athlete, earn Club Coins and XP, and customise your table in the Locker",
    ],
    howToPlay: [
      "Tap Serve when it is your turn to serve",
      "Swipe across the lower court and release as the ball reaches your side",
      "Swipe up for topspin or down for backspin",
      "Bend the middle of a swipe to add sidespin and curve the ball",
      "Read your rival's spin before you return it",
      "Clear Academy lessons and Career events to unlock new venues",
    ],
    versionHistory: [
      {
        version: "0.5.9",
        date: "2026-12-17",
        changes: [
          "Closed Testing build on Google Play: Quick Match, Career Tour, Spin Academy, Challenges and Rally Rush",
          "The screen stays awake during active matches and drills",
          "Improved free-hand movement and visible serve tosses for both athletes and all eight rivals",
          "A clearer topspin swing and backhand paddle contact in player animations",
        ],
      },
      {
        version: "0.5.4",
        date: "2026-12-08",
        changes: [
          "Development build: Quick Match, Spin Academy, Career Tour and Challenges",
          "Eight rivals with their own match animations across four venues",
          "Two original music tracks for menus and matches",
        ],
      },
    ],
    knownIssues: [],
    faq: [
      {
        question: "How do I play Spin Masters right now?",
        answer:
          "Spin Masters is in Google Play Closed Testing. Join our tester Google Group with the Google account on your Android phone, then opt in from the Play listing and install Spin Masters from Google Play. There is no public release date yet.",
      },
      {
        question: "How do I control my shots?",
        answer:
          "Swipe and release as the ball reaches your side. Swipe up for topspin or down for backspin, and bend the swipe for sidespin. Beginner assistance gives you a larger window to return the ball.",
      },
      {
        question: "Does it work offline?",
        answer: "Yes. Spin Masters is designed to play offline, with progress saved on your device.",
      },
      {
        question: "What devices will it support?",
        answer: "Android 8.0 (API 26) and newer, in landscape.",
      },
    ],
    featured: false,
    releaseDate: "2026-12-08",
  },
];

/** Closed-testing games use the shared tester Google Group unless they set their own. */
export const apps: App[] = appList.map((app) =>
  app.status === "closed-testing" && !app.googleGroupUrl
    ? { ...app, googleGroupUrl: CLOSED_TESTING_GROUP_URL }
    : app,
);

export function isInviteOnly(app: App): boolean {
  return app.status === "closed-testing" || app.status === "in-development";
}

export function isInDevelopment(app: App): boolean {
  return app.status === "in-development" || app.status === "coming-soon";
}

/** Development is paused: the game can't be downloaded or tested. */
export function isSuspended(app: App): boolean {
  return app.status === "suspended";
}

export function isLaunching(app: App): boolean {
  return app.status === "launching";
}

/** Not downloadable yet, so calls to action point to "Get notified". */
export function isUpcoming(app: App): boolean {
  return isInDevelopment(app) || isLaunching(app);
}

/** True when `version` is a real build number rather than a label like "In development". */
export function hasBuildVersion(app: App): boolean {
  return /^\d/.test(app.version);
}

export function closedTestingJoinUrl(app: App): string {
  return app.googleGroupUrl ?? `/beta?game=${app.slug}`;
}
