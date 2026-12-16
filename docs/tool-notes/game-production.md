# Prototype and debug a 2D game

[Tool notes](README.md) · [Related guide](../games.md)

Choose an engine for deployment, then one tool for making a small map and one for checking performance. Avoid coupling the level data to a single editor until you know the export you need.

| Tool | Platform | Try it for | Cost or practical limit |
| --- | --- | --- | --- |
| [MonoGame](https://docs.monogame.net/) | C#, desktop or supported consoles and mobile | Use a content pipeline to load sprites in a simple game loop. | Open-source framework; console permissions and distribution are separate. |
| [raylib](https://www.raylib.com/) | C with bindings, native and web targets | Draw a small scene and compare keyboard behavior on two builds. | Open-source library; build and packaging needs vary by target. |
| [HaxeFlixel](https://haxeflixel.com/documentation/) | Haxe, desktop and web targets | Test basic collisions and camera motion in a tiny level. | Open-source engine; verify build dependencies for your target. |
| [Tracy](https://github.com/wolfpld/tracy) | Native applications | Find an update loop whose frame time spikes on dense scenes. | Open-source profiler; collect results on a disposable debug build. |
| [LibreSprite](https://libresprite.github.io/) | Desktop pixel-art editor | Make a small walk cycle and export frames with transparency. | Open-source editor; licenses for imported fonts and artwork are separate. |

## First exercise

Create one room with a wall, a spawn point and a collectible. Open it in the game and verify the wall blocks movement, the map loads on a clean checkout, and the game still runs after changing the export directory.

Official links checked: 2026-12-16. Verify licenses, platform support, and hosted terms before committing to a tool.
