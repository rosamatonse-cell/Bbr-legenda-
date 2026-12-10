# Bbr Legenda

Bbr Legenda is an original mobile-first 3D battle royale project.

## Current foundation
- Three.js scene with smooth terrain, water, roads, buildings, trees, lighting and atmospheric depth.
- Responsive Portuguese lobby interface.
- Character showcase selections: Liedson Bbr and an original 999-inspired tribute character.
- Pointer/touch drag to rotate the featured character.
- Mobile joystick, jump and keyboard movement, collectible crystals, timer, energy HUD, restartable solo survival challenge and a shrinking safe-zone ring.
- Original articulated 3D character designs for Liedson Bbr and a separate 999-inspired tribute, with simple idle and movement animation.
- Ten local AI rivals, arcade energy projectiles, rival contact damage, elimination counter, victory condition and restartable matches.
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
This is a playable solo prototype, not a finished online battle royale. The current survival match is local-only and uses ten simple local AI rivals with stylized energy projectiles. It has no network multiplayer, matchmaking, server-authoritative combat, accounts or persistent inventory. Characters are original articulated procedural models with basic movement animation; they are not final skinned GLB production assets. The music picker plays an audio file selected from the player's own device; the file is not uploaded, and no commercial soundtrack is bundled.

## Reviewed repositories and asset decisions
- [Three.js](https://github.com/mrdoob/three.js) is installed and powers the game renderer (MIT).
- [NoLimitNexus/game-models](https://github.com/NoLimitNexus/game-models) was inspected. Its KayKit animation clips are CC0, but its custom `library/ours` character meshes do not declare a clear redistribution license in the repository; those binary models are therefore not bundled. Its animation clips also target a different skeleton from the original procedural character rig.
- [humanoid-kit](https://github.com/jbcom/humanoid-kit) was inspected. Its code is MIT and its base body pack is CC0, but it is pre-release, requires Node.js 24+ for tooling, and explicitly does not implement posing/rigging/expressions yet. It is not a drop-in animated game character system.
- [Khronos glTF Sample Assets](https://github.com/KhronosGroup/glTF-Sample-Assets) was inspected. The CesiumMan sample is CC-BY-4.0 and includes Cesium branding/trademark restrictions, so it was not added to Bbr Legenda.

These decisions avoid silently bundling third-party assets without clear reuse rights. See `ASSET_SOURCES.md` for the review notes.

## License
Project code is original. Third-party assets and libraries retain their own licenses; review them before redistribution.
