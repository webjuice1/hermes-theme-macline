# Macline Hermes Theme OSX

A clean macOS-style theme for [Hermes Agent](https://hermes-agent.nousresearch.com) Desktop. Light and dark, flat backgrounds, system type and spacing, grey chat bubbles.

![Macline dark](screenshots/macline-dark.png)
![Macline light](screenshots/macline-light.png)

## What you get

- Seven themes in the Appearance picker: **Macline** (blue), **Purple**, **Pink**, **Orange**, **Green**, **Graphite**, and **Mono** (no colour accent). Each works in light and dark.
- Pure black dark mode, white and light grey light mode. No artwork, noise or wallpaper showing through.
- macOS metrics: 13px text, 28px list rows, 11px section headers, 6px corners, hairline separators.
- Grey chat bubbles: yours on the right, replies on the left.
- Thin line icons in the menu.
- Flat code blocks and tables with hairline borders.
- Settings pages as grouped cards, like macOS System Settings.
- A short colour fade when you switch between light and dark.
- The "Ask anything" hint hides on your first keystroke.
- Small "Macline" and version label under the app name.

## Install

```bash
hermes plugins install webjuice1/hermes-theme-macline
hermes plugins enable macline
```

Then open Hermes Desktop, go to **Settings > Appearance** and pick any **Macline** theme. Use **Reload desktop plugins** from the command palette if it does not show up.

If your Desktop app connects to Hermes on another machine, run the install on the machine where the Desktop app runs. Desktop themes load from that machine.

## Update or remove

```bash
hermes plugins update macline
hermes plugins remove macline
```

Pick another theme in Appearance to switch back without removing anything.

## Notes

- Built and tested on Hermes Desktop 1.0.7 on macOS. The theme restyles the app with CSS, so a large Desktop update can shift things. Open an issue with a screenshot if something looks off.
- If you also run the `monograph` plugin, Macline feeds it matching colours so both modes stay readable.
- The theme does not change avatars, model icons from other plugins, or the app layout.

## License

MIT
