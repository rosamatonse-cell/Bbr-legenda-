# Bbr Legenda — Asset source review

Reviewed on 10 December 2026.

## Runtime engine
- Three.js: https://github.com/mrdoob/three.js
- Already installed as the project's rendering dependency.
- License: MIT.

## NoLimitNexus/game-models
- Source: https://github.com/NoLimitNexus/game-models
- The repository describes a modular character kit and a shared KayKit animation set.
- The animation clips are identified by the source repository as Kay Lousberg / KayKit, CC0 1.0. The source includes the license text at `licenses/kaykit-character-animations.txt`.
- The repository's own `library/ours` meshes do not have a clear separate redistribution license in the reviewed repository. They are not copied into this game.
- The animation clips target the repository's KayKit Rig_Medium skeleton and are not compatible with the current original procedural character rig without a retargeting step.

## humanoid-kit
- Source: https://github.com/jbcom/humanoid-kit
- Root code license: MIT; base body pack: CC0 1.0, according to its README.
- The repository labels itself pre-release and says posing, rigging and expressions are not implemented.
- Tooling requires Node.js 24+ and browser WebGL 2 / module workers.
- It is not installed as a runtime dependency because it does not currently provide the complete animated character pipeline needed by this game.

## Khronos glTF Sample Assets
- Source: https://github.com/KhronosGroup/glTF-Sample-Assets
- The CesiumMan sample is CC-BY-4.0 and includes Cesium branding/trademark restrictions. It was reviewed but not bundled.

## Current Bbr Legenda implementation
- Original articulated procedural characters: Liedson Bbr and an original 999-inspired tribute.
- Basic idle, walk/run-style limb movement, jump, mobile joystick and keyboard controls.
- Local music player: players select audio from their own device; audio is not uploaded to the game.
- This repository does not yet contain final custom skinned GLB character assets or online multiplayer infrastructure.
