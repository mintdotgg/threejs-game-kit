# three.js game kit

A three.js game written from scratch by an agent often ends up as cubes on a gray plane, with controls that work on the author's keyboard only. This plugin gives Copilot a small, complete game to start from, instructions for turning it into yours, and a check that plays the result in a real browser.

![A delivery truck full of parcels drives through a small low-poly town, with a map and a glowing circle where the next parcel goes](images/parcel-dash.jpg)

*[Parcel Dash](https://mintdotgg.github.io/threejs-game-kit/parcel-dash/), written in a single run by Claude Sonnet 5.6 with an earlier edition of these skills, from the prompt "Make me a browser game where I drive a delivery van through a small town and bring parcels to houses before the time runs out. It should look nice and work on my phone too."*

## What you can ask for

- "Make a browser game where I drive a delivery van through a small town."
- "Build a 3D platformer with a knight and hidden treasure chests."
- "Put this GLB on my product page, with three colors to choose from."
- "My three.js models are black and the wrong size. Fix it."
- "Find free low-poly trees and a barn for my scene."

## What is inside

| Skill | What it does |
| --- | --- |
| `threejs-game` | Builds or repairs a game. `starter/` is a complete game built on nine small modules: lighting and shadows, models sized in meters, walking, driving, cameras, keyboard, gamepad and touch, sound, start and end screens. Recipes cover racing, platforms, shooting, runners, tower defense and first person |
| `threejs-website` | Puts a model on a web page. `kit/` loads it only when it comes near the screen, frames it, leaves the page free to scroll, works with the keyboard and recolors materials. Includes notes for React Three Fiber |
| `free-3d-models` | Finds CC0 models and explains how to use them in three.js, Babylon.js, Unity, Unreal, Godot and Blender |

![A tractor drives towards a flock of sheep, with a barn, a windmill and trees behind](images/sheep-rush.jpg)

*[Sheep Rush](https://mintdotgg.github.io/threejs-game-kit/sheep-rush/), the game in `starter/`.*

Two scripts check the result instead of trusting that it works:

- `starter/check.mjs` plays the built game at desktop size with the keyboard and at phone size by touch. It fails on console errors, an empty picture, a player who does not move, or an end screen that does not start a new round, and saves screenshots.
- `kit/check-page.mjs` does the same for a page with a viewer: scrolling past the model with the wheel and a finger, turning it, the arrow keys, a missing model, a slow connection.

Both need Playwright. On your own computer the skill asks before installing it; in the cloud agent it installs it.

## Install

In VS Code and the GitHub Copilot app, open **Customize** and look for `threejs-game-kit` in the built-in awesome-copilot marketplace. In Copilot CLI:

```
copilot plugin install threejs-game-kit@awesome-copilot
```

The starter needs Node.js 20.19 or later, or 22.12 or later.

The starter should also work behind the default firewall of Copilot's cloud agent (tested only with `mint.gg` blocked): npm, Playwright's browsers and `raw.githubusercontent.com` are on its recommended allowlist, and the low-poly models come from there. The realistic ones come from `mint.gg`, which is not, so they cannot be downloaded there.

## The models

The MCP server `mint-free-models` searches more than 700 CC0 models by Poly Haven, Kenney, Quaternius and the Smithsonian Institution. People made or scanned all of them, and none is AI-generated. CC0 allows commercial use without credit. The server is optional: the skill names about 90 models that suit games, and any GLB of your own works.

## What it sends, downloads and runs

- **Sent:** the words Copilot searches for and the name of a model it opens go to `https://mcp.mint.gg/mcp/library`. Mint does not store the words. Under a random session number it counts which tool was used, whether a model was found, which model was shown and which app asked; with that go the time, the country and a one-way code in place of the IP address. Your code and conversation are not sent.
- **Downloaded:** the models named in your project's `models.json`, from GitHub or `mint.gg` into `public/models`, when Copilot runs `npm run models`.
- **Run:** nothing by itself. There are no hooks and no background processes. The starter uses `three` and `vite` in the versions its `package.json` names.

## Limits

- The library has no ordinary houses or roads. The kit builds them from simple shapes.
- The library's characters are not rigged. The kit makes them hop and sway. For walking characters use an animated GLB of your own.
- The kit needs WebGL 2, which every current browser has.
- The checks use Chromium. They do not replace a look at Safari or a real phone.

## Who makes it

[Mint](https://mint.gg) (FKR Inc) makes this plugin and runs the free search server. Mint also sells AI 3D generation. This plugin does not use it, and nothing here needs an account, a key or a payment.

Code: MIT. Models: CC0. [Privacy](https://docs.mint.gg/privacy). Problems and requests: [open an issue](https://github.com/mintdotgg/threejs-game-kit/issues).
