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
- Long runs of agent steps fold into one "N steps" line showing only the latest step. Click it to open the full list.
- The "Ask anything" hint hides on your first keystroke.
- Small "Macline" and version label under the app name.

## Requirements

- Hermes Agent Desktop 1.0.7 or newer.
- Built and tested on macOS. Windows and Linux should work, with the system font in place of SF Pro.

## Install

Run this in Terminal on the computer where the Hermes Desktop app runs:

```bash
hermes plugins install webjuice1/hermes-theme-macline
hermes plugins enable macline
```

## How to use

1. Open Hermes Desktop.
2. Go to **Settings > Appearance**.
3. Pick a theme: **Macline** for the blue accent, or Purple, Pink, Orange, Green, Graphite or Mono.
4. Under **Color Mode**, pick Light, Dark or System. Every Macline theme supports both.

To change the accent later, pick another Macline theme. Your chats and settings are not touched.

## Update or remove

```bash
hermes plugins update macline
hermes plugins remove macline
```

Pick another theme in Appearance to switch back without removing anything.

## Troubleshooting

- **Macline is not in the theme list.** Restart Hermes Desktop, or go to **Connections > Plugins** and use **Reload local plugins**.
- **Your Desktop app connects to Hermes on another machine.** Desktop themes load from the computer running the app, not the server. Install it on the computer you look at.
- **Something looks off after a Hermes update.** The theme restyles the app with CSS, so a large Desktop update can shift things. Run `hermes plugins update macline`. If it still looks wrong, open an issue with a screenshot and your Hermes version (`hermes --version`).
- **You also use the `monograph` plugin.** Macline feeds it matching colours, so light and dark both stay readable.

## Privacy

The theme is CSS plus a few lines of script that watch the chat box and the light/dark switch. It makes no network requests and never reads or sends your chats, agents, keys or settings.

It does not change avatars, model icons from other plugins, or the app layout.

## Changelog

- **0.7.2**: agent step runs fold into a "N steps" accordion.
- **0.7.1**: short messages like "ok" no longer wrap one word over two lines.
- **0.7.0**: six accent colours, flat code blocks and tables, Settings cards, light/dark fade.
- **0.6.5**: first public release.

## License

MIT. Made by [webjuice1](https://github.com/webjuice1).
