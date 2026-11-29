# Frosty Night

A Spicetify theme built on top of [StarryNight](https://github.com/b-chen00/StarryNight) — the starfield background, the shooting stars, the circular spinning cover art and the resizable Now Playing panel are all StarryNight's layout — with a new **Frosty** color scheme and a set of winter effects inspired by [Frostlight](https://github.com/flasnutt/Frostlight).

![preview](Frosty-Night-V2/preview.png)

## What's in it

- **8 color schemes**: Base, Cotton-candy, Forest, Galaxy, Orange, Sky, Sunrise (all from the original StarryNight) plus the new **Frosty** scheme — an icy blue/white palette.
- **A built-in scheme switcher.** A small pill in the bottom-left corner lets you swap between all 8 schemes instantly, live, without touching a terminal. This exists because Spicetify Marketplace's own scheme dropdown only shows schemes it already knows about from its catalog listing — a scheme you add yourself never shows up there. The switcher reads its own local copy of the palette and applies it directly, so any scheme you add to `color.ini` (and to the `SCHEMES` object at the top of `theme.js`) works with it too.
- **Falling snow, frosted card edges, and a frost-ring glow** around the cover art — all active only while Frosty is selected, so your other 7 schemes look exactly like vanilla StarryNight.
- **A string of Christmas lights** running down the seam between the main view and the Now Playing column.
- **Optional icicles.** A small 🧊 button appears in the top-right corner whenever Frosty is active, toggling an icicle strip along the very top of the window on and off. Off by default.
- **A snowflake cursor**, courtesy of Frostlight.

## Install

1. Install [Spicetify](https://spicetify.app/docs/getting-started).
2. Download this repo, and copy the whole folder into your Spicetify `Themes` directory as `Frosty-Night`:
   - Windows: `%appdata%\spicetify\Themes\`
   - macOS / Linux: `~/.config/spicetify/Themes/`
3. Run:
   ```
   spicetify config current_theme Frosty-Night color_scheme Frosty
   spicetify apply
   spicetify restore backup apply
   ```
4. To switch schemes later, either re-run `spicetify config color_scheme <Name>` and `spicetify apply`, or just use the switcher pill in the bottom-left corner of Spotify — it'll work immediately without restarting anything.

> If you installed a theme through Spicetify **Marketplace** before, make sure `current_theme` actually points at this folder's name (step 3) — Marketplace manages its own `current_theme` value separately, and the on-disk theme being edited has to match what Spicetify is told to load.

## Toggling individual effects

Everything extra that Frosty adds lives in a clearly marked block near the bottom of `user.css`:

- Delete the whole block marked `FROSTY` to drop every winter effect and keep Frosty as a plain color scheme.
- Delete just the `SNOWFALL` block inside it to turn off the falling snow but keep the rest.
- Icicles are already off by default and can be toggled any time from the in-app 🧊 button — no file editing needed.

## Credits

- **[StarryNight](https://github.com/b-chen00/StarryNight)** by [b-chen00](https://github.com/b-chen00) — the base theme this is built on (layout, grid, resizable Now Playing panel, original 7 color schemes).
- **[Frostlight](https://github.com/flasnutt/Frostlight)** by [flasnutt](https://github.com/flasnutt), MIT licensed — the Frosty color palette and several winter effects (falling snow, frosted edges, snowflake cursor) are adapted from this theme.
- Shooting star animation by [Delroy Prithvi](https://codepen.io/delroyprithvi/pen/LYyJROR), MIT licensed.

## License

MIT, same as StarryNight and Frostlight — see `LICENSE`. The original copyright notices for StarryNight, Frostlight, and the shooting-star animation are preserved as comments in `theme.js` and `user.css`.
