# 3D Snake Arena — Demo V0.4

## V0.4 visual overhaul
- Rectangular, static arena with a fixed camera (camera no longer follows the player).
- Symmetrical neon boundary rails and rectangular grid.
- Closer, fuller body segments for a more connected cartoon-worm silhouette.
- More polished glossy snake materials and big expressive head retained.
- Normal food remains small glowing orbs.
- Power-up pickups are now visually distinct: larger faceted crystals, colored halo, vertical glow beam, and floating name tag (FIRE SHOT, SHIELD, SPEED BOOST, FOOD MAGNET).
- Landscape-first PWA layout and Home Screen support retained.
- Solo arcade mode with AI snakes, boss event and gift drops retained.
- Fire Shot is intended to register only on regular snake heads, not their body.

## Files
- index.html
- game.js
- style.css
- manifest.webmanifest
- sw.js
- README.md
- assets/icon.svg

## Publish
Upload/replace all files and the `assets` folder in the root of `nicque89/3d-snake-arena`, then commit directly to `main`.

GitHub uploader: https://github.com/nicque89/3d-snake-arena/upload/main
Live URL: https://nicque89.github.io/3d-snake-arena/

## Prototype limitations
- Online Battle and Private Room are menu placeholders; real network multiplayer is not implemented.
- Shield, Speed Boost and Food Magnet are visually identifiable pickups, but their gameplay effects are not implemented yet. Fire Shot is the only active power-up effect.
- Boss timing remains shortened for demo testing.
- Three.js loads from jsDelivr CDN, so an internet connection is required.
- iOS may not enforce landscape orientation from the manifest; rotate the phone manually and launch from Add to Home Screen for standalone view.
- This is a visual prototype; test on iPhone Safari/Home Screen before treating it as release-ready.
