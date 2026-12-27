# Game asset handoff

Put game assets under `assets/` in the project. Prefer `.glb` (glTF Binary) so each model can include its UVs, materials, and packed textures.

Suggested filenames:

- `assets/models/player.glb` — rigged humanoid player, neutral bind pose and animation clips for idle, walk, run, and firing.
- `assets/models/enemies/scout.glb` — rigged scout enemy.
- `assets/models/weapons/pulse-carbine.glb` — standalone weapon with a clear hand grip and muzzle orientation.
- `assets/worlds/wilds.glb` — modular world geometry with a playable floor and separate props where practical.

For additional arenas, use matching names under `assets/worlds/`, such as `sundown.glb` and `frostline.glb`. Keep any loose texture files beside the model and preserve the model's relative texture references. PBR base-color, normal, roughness, metallic, and ambient-occlusion maps are useful when they are not packed in the GLB.

Use image files (`.png`, `.jpg`, or `.webp`) for concept references, shop cards, portraits, or backdrops. They do not replace model geometry, rigging, or animation. Send the files or place them at these paths; the game currently needs asset-loader integration before GLB files can be rendered.

## Model delivery notes

- Use original or properly licensed assets.
- Keep assets game-sized and optimized for mobile WebGL.
- For characters, include a humanoid skeleton and named animation clips.
- For weapons, include a consistent forward direction and grip location.
- For environments, split large spaces into reusable terrain and prop meshes when possible.