---
name: threejs-game
description: Builds, extends and repairs playable three.js browser games with real 3D models, tested controls, cameras, touch input and sound. Use when someone wants a 3D game or game-like scene in the browser (driving, walking, platforms, collecting, racing, shooting, herding, tower defense, runners), or when their three.js game shows black or wrongly sized models, jitter, falling through the floor, poor phone controls or low frame rates.
---

# Three.js game

The folder `starter/` next to this file is a small, complete game, Sheep Rush, built from small modules. **Start from it, even when the game you want looks completely different.** Light, real-world sizes, controls, touch, sound, start and end screens then work from the first minute. Those are the parts where most generated three.js games fail.

## Start

`<skill>` is the folder that holds this file. The commands are the same on Windows, macOS and Linux.

```bash
node -e "require('fs').cpSync(process.argv[1], 'game', { recursive: true })" "<skill>/starter"
cd game
npm install
npm run models     # downloads the files named in models.json into public/models
npm run dev
```

**In Copilot's cloud agent** the same commands work, because the low-poly models come from GitHub, which its firewall lets through. Install Playwright there (`npm install --save-dev playwright`, then `npx playwright install --with-deps chromium`), run the check described below, and add its screenshots to the pull request so that the reviewer can see the game.

**In an existing project** keep its structure and copy only the files of `starter/src/kit/` you need. They depend on `three` and nothing else. In React Three Fiber keep its own canvas, loop and loading, and reuse `walker.js`, `car.js`, `input.js`, `shapes.js` and `feel.js`.

## Models

**Use real models for what the player looks at.** They save modelling work, show more detail than shapes made in code, and look like one family. These are ready to use, all low-poly and CC0. The skill `free-3d-models` explains how to find others, including realistic ones.

| Theme | Names, a selection |
| --- | --- |
| Pirates, sea | pirate-rowboat, survival-wooden-raft, shipwreck, pirate-gold-chest, pirate-deck-cannon, pirate-flag, shark-pirate, pirate-skeleton-character, kraken-tentacle, low-poly-curved-palm-tree |
| Medieval, fantasy | low-poly-knight-character, low-poly-medieval-king, low-poly-orc-raider, low-poly-skeleton-warrior, low-poly-fantasy-dragon, low-poly-fantasy-slime, medieval-castle-fortress, medieval-castle-gate, medieval-fantasy-inn, medieval-blacksmith-shop, medieval-market-stand, medieval-siege-catapult, fantasy-treasure-chest, survival-flaming-torch, spike-trap |
| Farm | front-loader-tractor, low-poly-red-barn, low-poly-farm-silo, low-poly-farm-windmill, low-poly-farmer-character, low-poly-woolly-sheep, low-poly-dairy-cow, low-poly-farm-pig, low-poly-white-horse |
| Vehicles | spoiler-sport-sedan, sport-hatchback, luxury-suv, open-wheel-race-car, futuristic-track-car, driver-go-kart, flatbed-delivery-van, refuse-collection-truck, steam-locomotive-train, classic-streetcar-tram, checkered-flag |
| Space | low-poly-space-astronaut, low-poly-humanoid-robot, space-racer-craft, space-speeder-craft, space-cargo-craft, spaceport-hangar, geodesic-dome, alien-tree |
| Animals, dinosaurs | low-poly-red-fox, low-poly-gray-wolf, low-poly-deer-doe, low-poly-shiba-inu, low-poly-cartoon-bumblebee, low-poly-t-rex-dinosaur, low-poly-triceratops-dinosaur, low-poly-velociraptor-dinosaur |
| Spooky | low-poly-zombie-character, low-poly-vampire-character, low-poly-ghost-character, mausoleum, wooden-graveyard-coffin, twisted-tree |
| Winter | snowman-with-top-hat, snowy-decorated-christmas-tree, christmas-reindeer-figure, gingerbread-woman-cookie, wooden-winter-sled, yeti |
| Town, food | street-traffic-light, wooden-signpost, hot-dog-stand, arcade-cabinet, burger-patty, taco, baguette, low-poly-hoodie-character, low-poly-businessman-character |
| Trees | low-poly-game-oak-tree, low-poly-round-pine-tree, low-poly-game-pine-tree, low-poly-autumn-oak-tree, low-poly-tall-palm-tree, low-poly-savanna-acacia-tree |

There are no sailing ships, ordinary houses, roads, rocks, coins or clouds. `shapes.js` builds houses and roads, and a few simple meshes in matching colors do for the rest.

In `models.json` a file name and a name from the table are enough: `{ "file": "chest.glb", "slug": "pirate-gold-chest" }`. Then run `npm run models`. **Look at the picture before you choose**, because a name can promise more than the model shows: `https://raw.githubusercontent.com/mintdotgg/free-low-poly-models/main/thumbs/<name>.jpg`.

## Steps

1. **Decide in five lines and tell the user:** what the player does all the time, the goal, what puts them under pressure (time, enemies, falling), how the game ends, the camera. Ask only when you cannot choose sensibly. A small finished game beats a large unfinished one.
2. **Set up** as above. Give the game its own name: `title` and the background color in `index.html`, `name` in `package.json`, `sky` in `main.js`.
3. **Choose the models** before you write the world, because they decide how it looks.
4. **Make it playable with very little:** ground, player, goal, end. Replace what is in `src/main.js` and keep its order: world, rules, picture, flow. Give each kind of actor its own file, as `src/flock.js` does.
5. **Then add the world, then the feel** (both below).
6. **Run the check**, look at the screenshots, repair, and check again.
7. **Hand over:** how to start the game, the controls, which constants at the top of `main.js` change the difficulty, and who made the models.

The game is finished when:

- somebody who has never seen it reads one card and knows what to do,
- there is something to decide every few seconds, and a way to win, to lose and to start again without reloading,
- it plays with keys and with a thumb,
- you have seen it run in a browser without an error and looked at the screenshots.

## Kit

| File | What it gives you |
| --- | --- |
| `stage.js` | `createStage({ sky, look, shadowRadius, fog })`: renderer, ambient light, sun with shadows, loop. Rules go into `onStep` (always 1/60 s), camera and effects into `onFrame`. `focus(point)` moves the shadows along. Lowers the resolution on slow devices |
| `models.js` | `loadModel(url, { height })` puts a model on the floor in its real size. `scatter(url, places, { height })` draws hundreds of copies cheaply. `spread(...)` makes places, `preload(...)` a progress bar, `seeded(n)` repeatable random numbers |
| `shapes.js` | `createShapes()` for what the library lacks: `house`, `road`, `box`, `post`, `patch`. A whole town becomes one mesh, and its `solids` fit `createCar` and `world.box` |
| `input.js` | Keys, mouse, gamepad and touch as `input.x`, `input.y`, `held("jump")`, `pressed("action")`, `takeLook()`. Pass `buttons: ["jump"]` for round buttons on phones, `stick: "anywhere"` when the camera turns by itself |
| `walker.js` | `createWorld()` holds solid boxes, posts and ramps. `createWalker({ world, object })` walks, runs, jumps, climbs ramps, slides along walls, rides moving `floors`, returns after a fall and forgives a late jump |
| `car.js` | `createCar({ object, solids, limit })`: driving with a little slide. Stops at circles and rotated boxes, stays inside a round or square field, turns the parts of a model that are named "wheel" |
| `cameras.js` | `followCamera` (behind a figure, turned by dragging), `chaseCamera` (behind a car), `highCamera` (from above). The first two take `world` and then stay out of walls |
| `feel.js` | `createSound()` (synthesized, no files), `createBursts(scene)`, `createShake(camera)` |
| `hud.js` | `createHud({ score: "Score" })`: values, short notes, and one card for the start, the end or a pause (`stage.pause()` stops the clock). `createRecord(name)` keeps the best result |

`references/walk-example.js` is a second complete game, for a figure on foot. `references/recipes.md` covers racing, driving with errands, platforms, top-down shooting, runners, tower defense, first person, physics puzzles, how to find out whether a level can be won, and how to put a game into an existing page. Read the part you need.

## Rules that keep a game right

- **Sizes in meters, with one real measure for each model.** Files come in any size. Person 1.7 high, door 2.1, car 4.2 long, tree 6 to 12 high, house 6 to 9 high.
- **Models face +z.** If one looks another way, pass `turn` to `loadModel`, not to the actor.
- **Rules in `onStep`, never in `onFrame`.** Movement that depends on the frame rate breaks on fast and on slow screens.
- **Solid shapes are simple.** Use boxes, posts and ramps a little smaller than what is visible, not the detailed model.
- **One style.** Low-poly models with low-poly ones, realistic with realistic. Use `look: "film"` for realistic models.
- **Things that stand still and repeat go through `scatter`.** Ten thousand triangles in one draw call are cheaper than a hundred in fifty.
- **No new objects in `onStep`.** Create vectors once and reuse them, or the game stutters during garbage collection.
- **Reset, do not reload.** A `begin()` function puts everything back, as in both examples.
- **Sound starts with the start button** (`sound.wake()`). Browsers block it before that.
- Name the maker of a model where there is room, for example on the start card. CC0 does not require it, but it is good manners.

## Feel, cheapest first

A sound for everything the player causes, rising in pitch with each success in a row. A burst where something is collected or hit. A camera that widens with speed. A small shake on impact. Things that hop or squash when they move, since the free characters have no skeleton. A note in the middle of the screen at the start and for the last ten seconds. Something on the ground (grass, stones, lines), or nobody sees how fast they are. Keep the first ten seconds easy.

## Check

```bash
npm run build
node check.mjs --press KeyW,KeyD --seconds 6
```

`check.mjs` serves the built game, plays it at desktop size with the keyboard and at phone size by touch, and exits with an error that says what is wrong. It needs Playwright, in the project or installed globally. Ask before you install it. Keep `window.__game = { ready, player }` in `main.js`, so that the check knows when the game has loaded and how far the player moved. With `window.__game.end = won => ...` it also shows how the game is lost and won, and tests that the button starts a new round.

**Then open the screenshots in `shots/` and look.** Is the player visible and not hidden behind something? Are the sizes right? Does anything float or sink? Is the text readable? Is the goal in sight? A check without errors says nothing about that. Without Playwright, say that you could not look, and ask the user to.

| What you see | Why, and what to do |
| --- | --- |
| Models are black or dull | No light from the surroundings. `createStage` sets `scene.environment`; keep it |
| A house as small as a shoe | `loadModel` got no measure |
| Something floats or sinks | It was placed by hand with its old origin. `loadModel` puts the lowest point at y = 0 |
| Shadows stop a few meters away | Call `stage.focus(player.position)` in `onFrame`, or raise `shadowRadius` |
| Things tremble while they move | Something moves in `onFrame` that belongs into `onStep`, or the camera moves in `onStep` instead of `onFrame` |
| Shadows crawl or show stripes | Raise `sunlight.shadow.normalBias` a little |
| The figure falls through the floor | The ground was not given to `world.add`, or `world.build()` came too early |
| Wrong direction when the view turns | `walker.step(dt, input, view.angle)` lacks the angle |
| Works locally, 404 when published | A path begins with "/". Write `models/barn.glb` without it |
| Slow on a phone | Read `stage.renderer.info.render` and stay below about 150 calls and 300,000 triangles. Use `scatter`, fewer shadows, a shorter fog distance |
| Nothing happens on a phone | A button lies over the canvas, or `touch-action` is not `none` |

## One file to share

`npm run single` writes `dist/single.html` with your code as readable text and the models inside, so that it opens with a double click. three.js comes from cdn.jsdelivr.net in a fixed version, so the first start needs a connection. It packs everything in `public/models`, so delete what the game no longer uses; 1 to 4 MB in all is good. To check it: `node check.mjs dist/single.html --press KeyW,KeyD`.

## If a model does not exist

Try another common word, then something similar that serves the game as well. Otherwise build it with `shapes.js` in the colors of the others (houses and roads are ready; crates, signs, benches and mailboxes are three or four boxes), or ask the user for a GLB. Say which you did. The library's characters do not move their limbs. If the game needs that, Kenney and Quaternius offer free animated packs on their own sites: `loadModel` keeps the clips in `userData.animations` for an `AnimationMixer`.
