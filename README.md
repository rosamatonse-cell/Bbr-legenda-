# Bbr Legenda

Bbr Legenda is an original mobile-first 3D battle royale project.

## Current foundation
- Three.js scene with smooth terrain, water, roads, buildings, trees, lighting and atmospheric depth.
- Responsive Portuguese lobby interface.
- Character showcase selections: Liedson Bbr and an original 999-inspired tribute character.
- Pointer/touch drag to rotate the featured character.
- Mobile joystick, jump control, movement and crystal collection prototype.
- Music player that lets the player select an audio file stored on their own phone; the selected track plays locally in the browser and is not uploaded to the game server.
- Render static-site configuration.

## Run
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Honest development status
This is the first visual foundation, not a finished battle royale. This remains a playable exploration prototype, not a finished online battle royale. Multiplayer, match systems, final custom skinned GLB characters, animation retargeting, persistent inventory, accounts and production-ready assets remain to be implemented. The music picker supports a player-selected local audio file; no commercial soundtrack is bundled. Current character previews are procedural placeholders and must be replaced by fully rigged custom character assets before claiming production character quality.

## Planned asset integration
- Three.js ecosystem for rendering.
- NoLimitNexus game-models reviewed as a candidate modular character and animation source. Its own meshes and KayKit CC0 animation clips have separate attribution/licensing details; the binary GLB assets and character assembly code have not yet been imported into this project.
- humanoid-kit reviewed as a future procedural character-creation candidate; it is pre-release, requires Node.js 24+ for tooling, and its README says posing/rigging are not implemented yet. It is not installed in this project.

## License
Project code is original. Third-party assets and libraries retain their own licenses; review them before redistribution.
