# Keep project settings out of your global shell

[Toolkit home](../../README.md) · [All chapters](../README.md) · [Related guide](../setup.md)

| Need | Tool | First check |
| --- | --- | --- |
| Load non-secret project settings on entry and remove them on exit | [direnv](https://direnv.net/) | Add a harmless demo variable in a reviewed .envrc. Confirm it appears inside the project and disappears when you leave. Review the file before allowing it because it can run shell code. |
| Share a shell with pinned packages and local development services | [devenv](https://devenv.sh/getting-started/) | Start with one runtime, commit the lockfile, and compare version output from two fresh checkouts. Check Nix and platform setup before recommending it to the whole team. |

Choose the simpler option if your only need is a variable or two. Don't commit real secrets as examples or load them into an untrusted checkout.
