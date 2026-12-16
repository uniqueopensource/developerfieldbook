# Game development and creative tools

[Fieldbook home](../README.md) · [All guides](README.md)

## Prototype 2D graphics outside a full engine

[PixiJS](https://pixijs.com/). Draw and animate a small grid of sprites and test resizing. Keep collision and game state separate; a renderer does not provide every part of a game engine.

## Choose an engine

| Project | Start with | License or cost to check |
| --- | --- | --- |
| First 2D or 3D game | [Godot](https://godotengine.org/license/) | MIT; keep the required notices when distributing. |
| Visual logic, little code | [GDevelop](https://gdevelop.io/pricing) | MIT engine/editor; hosted builds and AI have plan limits. |
| JavaScript browser game | [Phaser](https://phaser.io/download/license) | MIT framework; optional editor is a separate product. |
| Dialogue and choices | [Ren’Py](https://www.renpy.org/) | Free; check bundled dependency notices. |
| Small Lua game | [Defold](https://defold.com/license/) or [LÖVE](https://love2d.org/) | Defold is source-available; LÖVE uses the zlib license. |
| C# 2D/3D | [Unity](https://unity.com/products) | Personal eligibility depends on the applicable financial threshold. |
| High-fidelity 3D | [Unreal Engine](https://www.unrealengine.com/release) | Standard game royalty 5% above first US$1M in qualifying lifetime gross revenue; exceptions apply. |
| Traditional RPG | [RPG Maker](https://www.rpgmakerweb.com/faq) | Paid editor. Check add-on and asset terms separately. |

## Build one small scene using an entity system

[Bevy](https://bevy.org/learn/quick-start/). Make one character and one collectible with separated systems. Verify collecting an item updates score once and restarting resets state. Check current APIs because examples can target older versions.

## Build a tiny game people can play

1. Install Godot and follow the official [first 2D game tutorial](https://docs.godotengine.org/en/stable/getting_started/first_2d_game/index.html).
2. Give the player one goal: collect three keys and reach an exit. Start with rectangles. Implement movement, collision, restart, and a win screen before making final art.
3. Export early using [Godot export templates](https://docs.godotengine.org/en/stable/tutorials/export/exporting_projects.html). Test from a fresh folder or browser session. Check keyboard input, audio after interaction, readable HUD at two window sizes, and restarting from both win and loss.
4. Ship the complete browser export rather than the HTML file alone. For desktop, test a fresh unzip on the supported OS. Write down controls, limitations, and supported platforms.

## Make and license assets

| Need | Option | Check before sharing |
| --- | --- | --- |
| 2D artwork | [Krita](https://krita.org/en/about/license/) | Original artwork does not inherit the editor’s GPL. |
| Models and animation | [Blender](https://www.blender.org/support/faq/) | Imported models, textures, and fonts have their own terms. |
| Audio cleanup | [Audacity](https://github.com/audacity/audacity) | Editing a recording does not grant distribution rights. |
| Textures and HDRIs | [Poly Haven](https://polyhaven.com/license) | Assets are CC0; API terms differ. |
| Music, sprites, and effects | [OpenGameArt](https://opengameart.org/content/faq/) and [Freesound](https://freesound.org/help/faq/) | Check each file. CC BY requires attribution; CC BY-NC bars commercial use. |

In CREDITS.md, record creator, original URL, license and version, required attribution, and modifications. Use placeholders or assets you made if rights are unclear.

## Make a small sprite that still looks sharp in-game

| Need | Tool | Small test |
| --- | --- | --- |
| Desktop pixel-art editing with animation frames | [Aseprite](https://aseprite.org/docs/) | Make a four-frame walk cycle and export a sprite sheet. Review the tool's distribution and license terms if building from source or sharing the editor. |
| Try basic drawing and animation in a browser | [Piskel](https://www.piskelapp.com/) | Draw idle and walk frames on the same canvas size. Export a sprite sheet and check transparency and frame order in the engine. |

Preview at the game scale using nearest-neighbor rendering when appropriate, and try the cycle on light and dark backgrounds.

## Publish

Start with a playable [itch.io](https://itch.io/docs/creators/payments) demo. If you sell, account for seller-selected revenue share and payment-processing fees. [Steam Direct](https://partner.steamgames.com/doc/gettingstarted/appfee) charges US$100 or equivalent per app, recoupable after US$1,000 in adjusted gross revenue. Review current terms and onboarding before budgeting. Add an original screenshot, controls, supported platforms, known issues and credits.

## Check that game assets survive export

| Need | Tool | First check |
| --- | --- | --- |
| Pack sprites into a texture atlas | [TexturePacker](https://www.codeandweb.com/texturepacker/documentation) | Pack a small named set, then confirm your engine resolves the same frame names and that nearby sprites do not bleed. Check export-format and plan limits first. |
| Clean up raster art before packing | [GIMP](https://www.gimp.org/docs/) | Export one layered icon to PNG and check that transparent edges render on both light and dark backgrounds. |

Keep the editable artwork and credits beside the export instructions. A generated atlas should not be the only place a sprite name or license is recorded.

## Move level layout out of your code

| Need | Tool | First check |
| --- | --- | --- |
| Paint levels with reusable tiles and place objects separately | [Tiled](https://doc.mapeditor.org/en/latest/manual/introduction/) | Make one tile layer and one object layer for spawn and exit. Confirm your importer supports the map orientation, tile format, and object properties before making more maps. |
| Paint collision zones and place entities with typed fields | [LDtk](https://ldtk.io/) | Use an integer-grid layer for walls and an entity layer for spawn points. Check that your engine's importer supports the selected LDtk export and reads the fields you use. |

Use either editor to make one room with a wall, a spawn, and an exit. Move the exit in the editor and reload the game without touching source code. A good first import preserves collision and entity positions. Open the exported game from a fresh folder to catch missing tilesets or absolute asset paths.

### Practical tool notes

- [Prototype and debug a 2D game](tool-notes/game-production.md)
