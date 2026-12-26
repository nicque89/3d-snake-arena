# 3D Snake Arena — Demo V0.2

A mobile-friendly 3D snake arena prototype built with Three.js.

## Included in this demo
- 3D cartoon-glossy arena with upgraded cute snake characters: larger expressive heads, glossy eyes, a smile, and closely spaced smooth body pieces
- Five simple AI opponents
- Food collection, growth and score
- Touch/drag steering and keyboard controls
- Pause, restart and local best score
- PWA manifest

## Run locally
Serve this folder from a local HTTP server (ES modules do not run reliably from `file://`):
`python -m http.server 8000`
Then open `http://localhost:8000`.

## Publish with GitHub Pages
1. Create a public GitHub repository named `3d-snake-arena`.
2. Upload all files and folders from this ZIP to the repository root.
3. In Settings → Pages, select Deploy from a branch → `main` → `/ (root)`.
4. Open the published Pages URL.

## Current limitations
This is a single-player prototype with local AI opponents. V0.2 focuses on snake character visuals and smoother body spacing; online multiplayer is not implemented. Online matchmaking, private rooms, real-time multiplayer server, skin inventory and cloud leaderboard are not implemented in V0.1.

## Dependency
Three.js is loaded from jsDelivr CDN, so an internet connection is required.
