# 3D Snake Arena — Demo V0.3

## Included
- Main menu with Solo Arcade, Online Battle and Private Room entries
- Solo arcade prototype with AI snakes
- Landscape-first layout and portrait rotate prompt
- PWA manifest set to standalone + landscape, app icon and service worker
- Adjustable touch sensitivity
- Virtual joystick and FIRE SHOT action button
- FIRE SHOT only hits regular snake heads; body/tail shots do not register
- Four collectible power-ups: Fire Shot, Shield, Speed Boost, Food Magnet (visual pickup/status; only Fire Shot has an active projectile mechanic in this prototype)
- Timed boss event, giant fantasy serpent boss that cannot be shot, gift drops and boss retreat
- Local score/best score

## Publish
Upload all files and folders in this ZIP to the root of `nicque89/3d-snake-arena`, replacing older files, then commit to `main`. GitHub Pages should publish from `main` / root.

Live URL: https://nicque89.github.io/3d-snake-arena/

## Important prototype limits
- Online Battle and Private Room are menu placeholders; no online multiplayer server exists yet.
- PWA landscape orientation is requested in the manifest. iOS may not enforce orientation lock; rotate the phone manually. Add to Home Screen and open from its icon for standalone presentation.
- Three.js loads from jsDelivr CDN, so an internet connection is needed.
- Power-up types are collectible; Shield, Speed Boost and Food Magnet are currently pickup/status prototypes and need full gameplay effects in a later update.
- Boss event timing is shortened for demo testing: the first boss appears after 60 seconds of normal play; the boss retreats after about 28 seconds.
