import { THEMES_AREA } from '@hermes/plugin-sdk'

const ID = 'macline'
const VERSION = '0.8.2'

const typography = {
  fontSans: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", system-ui, sans-serif',
  fontMono: '"SF Mono", ui-monospace, Menlo, Monaco, monospace'
}

// Shared neutrals, Apple system greys.
const light = {
  background: '#FFFFFF', foreground: '#1D1D1F',
  card: '#FFFFFF', cardForeground: '#1D1D1F',
  muted: '#F5F5F7', mutedForeground: '#6E6E73',
  popover: '#FFFFFF', popoverForeground: '#1D1D1F',
  secondary: '#F2F2F4', secondaryForeground: '#1D1D1F',
  border: '#E5E5EA', input: '#D1D1D6',
  destructive: '#D70015', destructiveForeground: '#FFFFFF',
  sidebarBackground: '#F5F5F7', sidebarBorder: '#E5E5EA',
  userBubble: '#F2F2F7', userBubbleBorder: '#E5E5EA'
}
const dark = {
  background: '#000000', foreground: '#F5F5F7',
  card: '#1C1C1E', cardForeground: '#F5F5F7',
  muted: '#1C1C1E', mutedForeground: '#98989D',
  popover: '#1C1C1E', popoverForeground: '#F5F5F7',
  secondary: '#1C1C1E', secondaryForeground: '#F5F5F7',
  border: '#38383A', input: '#48484A',
  destructive: '#FF6961', destructiveForeground: '#2A0A0C',
  sidebarBackground: '#000000', sidebarBorder: '#1F1F21',
  userBubble: '#2C2C2E', userBubbleBorder: '#3A3A3C'
}

const accent = (primary, primaryFg, soft, softFg) => ({
  primary, primaryForeground: primaryFg,
  accent: soft, accentForeground: softFg,
  ring: primary, midground: primary, midgroundForeground: primaryFg, composerRing: primary
})

const THEMES = [
  {
    name: 'macline',
    label: 'Macline',
    description: 'Clean macOS look, white and graphite with system blue',
    typography,
    colors: { ...light, ...accent('#007AFF', '#FFFFFF', '#E8F1FF', '#0058C8') },
    darkColors: { ...dark, ...accent('#0A84FF', '#FFFFFF', '#1F2E45', '#9CC5FF') }
  },
  {
    name: 'macline-mono',
    label: 'Macline Mono',
    description: 'Clean macOS look, pure neutral with no color accent',
    typography,
    colors: { ...light, ...accent('#1D1D1F', '#FFFFFF', '#EDEDF0', '#1D1D1F') },
    darkColors: { ...dark, ...accent('#F5F5F7', '#1C1C1E', '#333336', '#F5F5F7') }
  },
  {
    name: 'macline-purple',
    label: 'Macline Purple',
    description: 'Clean macOS look with a purple accent',
    typography,
    colors: { ...light, ...accent('#8E44C8', '#FFFFFF', '#F1E9F8', '#8E3FC2') },
    darkColors: { ...dark, ...accent('#BF5AF2', '#FFFFFF', '#351944', '#DCA4F8') }
  },
  {
    name: 'macline-pink',
    label: 'Macline Pink',
    description: 'Clean macOS look with a pink accent',
    typography,
    colors: { ...light, ...accent('#D30F45', '#FFFFFF', '#FAE2E9', '#C8264A') },
    darkColors: { ...dark, ...accent('#FF375F', '#FFFFFF', '#470F1B', '#FF91A7') }
  },
  {
    name: 'macline-orange',
    label: 'Macline Orange',
    description: 'Clean macOS look with a orange accent',
    typography,
    colors: { ...light, ...accent('#C25E00', '#FFFFFF', '#F8ECE0', '#B35F00') },
    darkColors: { ...dark, ...accent('#FF9F0A', '#FFFFFF', '#472D03', '#FFCA78') }
  },
  {
    name: 'macline-green',
    label: 'Macline Green',
    description: 'Clean macOS look with a green accent',
    typography,
    colors: { ...light, ...accent('#248A3D', '#FFFFFF', '#E5F1E8', '#248A3D') },
    darkColors: { ...dark, ...accent('#30D158', '#FFFFFF', '#0D3B19', '#8DE6A3') }
  },
  {
    name: 'macline-graphite',
    label: 'Macline Graphite',
    description: 'Clean macOS look with a graphite accent',
    typography,
    colors: { ...light, ...accent('#6E6E73', '#FFFFFF', '#EEEEEE', '#58585D') },
    darkColors: { ...dark, ...accent('#98989D', '#FFFFFF', '#2B2B2C', '#C6C6C9') }
  },
  {
    name: 'macline-grok',
    label: 'Macline Grok',
    description: 'Clean macOS look in soft charcoal with a warm amber accent',
    typography,
    colors: { ...light, ...accent('#9A5B1E', '#FFFFFF', '#F6EBDF', '#8A4F17') },
    darkColors: { ...dark, ...accent('#936234', '#FFFFFF', '#2A2017', '#E0A56B') }
  }
]

const LABEL = 'Macline'
const css = `
:root[data-hermes-theme^="macline"] {
  --radius-scalar: .9;
  --theme-mix-chrome: 100% !important;
  --theme-mix-sidebar: 100%;
  --ui-chat-surface-background: var(--ui-bg-chrome);
  --ui-text-primary: var(--theme-foreground);
  --ui-row-active-background: var(--dt-accent);
  --ui-selection-background: var(--theme-accent-soft);
  --composer-fill: var(--dt-card);
  --macline-hairline: rgb(0 0 0 / .06);
  --macline-lift: 0 1px 2px rgb(0 0 0 / .05), 0 8px 24px rgb(0 0 0 / .06);
}
:root[data-hermes-theme^="macline"][data-hermes-mode="dark"] {
  --macline-hairline: rgb(255 255 255 / .07);
  --macline-lift: 0 1px 2px rgb(0 0 0 / .35), 0 8px 24px rgb(0 0 0 / .35);
}
:root[data-hermes-theme^="macline"] [data-slot="composer-surface"]:not([data-hud-shell] *),
:root[data-hermes-theme^="macline"] .composer-fallback-surface:not([data-hud-shell] *) {
  border-radius: 18px;
  border-color: var(--dt-border) !important;
  box-shadow: var(--macline-lift);
}
:root[data-hermes-theme^="macline"] [data-slot="composer-surface"]:not([data-hud-shell] *):focus-within,
:root[data-hermes-theme^="macline"] .composer-fallback-surface:not([data-hud-shell] *):focus-within {
  border-color: var(--dt-ring) !important;
}
:root[data-hermes-theme^="macline"] [data-slot="composer-fade"]:not([data-hud-shell] *) { opacity: 1; }
:root[data-hermes-theme^="macline"] [data-tree-tab]:not([data-vertical]) {
  border-radius: 8px;
  border-color: transparent;
  --tab-bg: transparent;
}
:root[data-hermes-theme^="macline"] [data-tree-tab][data-active="true"]:not([data-vertical]) {
  --tab-bg: var(--dt-accent);
  color: var(--dt-accent-foreground);
}
:root[data-hermes-theme^="macline"] [data-slot="aui_assistant-message-content"] .aui-md {
  --dt-line-height: 1.65;
}
:root[data-hermes-theme^="macline"] ::-webkit-scrollbar-thumb {
  border-radius: 8px;
}
/* iMessage bubbles. User prompt = accent bubble, right. Assistant prose = grey bubble, left.
   Tool rows and code cards stay outside the bubble. Bubble fill obeys the app's
   Message Bubble transparency setting via --user-bubble-keep. */
:root[data-hermes-theme^="macline"] {
  --macline-bub-me: #E5E5E5; --macline-bub-me-fg: #1D1D1F;
  --macline-bub-them: #F5F5F5; --macline-bub-them-fg: #1D1D1F; --macline-bub-them-rim: rgb(0 0 0 / .07);
}
:root[data-hermes-theme^="macline"][data-hermes-mode="dark"] {
  --macline-bub-me: #3C3C3C; --macline-bub-me-fg: #E5E5E5; --macline-bub-them: #1E1E1E; --macline-bub-them-fg: #E5E5E5; --macline-bub-them-rim: #292929;
}

:root[data-hermes-theme^="macline"] .composer-human-message:not([data-hud-shell] *):not([data-slot="aui_edit-composer-root"] *) {
  width: fit-content;
  max-width: min(78%, 36rem);
  margin-left: auto;
  border: 0 !important;
  border-radius: 18px;
  padding: 7px 12px;
  background: color-mix(in srgb, var(--macline-bub-me) var(--user-bubble-keep, 100%), transparent) !important;
  color: var(--macline-bub-me-fg) !important;
  --ui-text-primary: var(--macline-bub-me-fg);
}
:root[data-hermes-theme^="macline"] .composer-human-message:not([data-hud-shell] *) :is(a, code) {
  color: inherit;
}
/* Keep the row full width and right-align the bubble itself. Shrinking the row made the bubble's
   78% cap a share of its own text width, so short words like "push" wrapped onto two lines. */
:root[data-hermes-theme^="macline"] [data-slot="aui_user-message-root"]:not([data-hud-shell] *) {
  display: flex; flex-direction: column; align-items: stretch;
}
:root[data-hermes-theme^="macline"] [data-slot="aui_user-bubble-actions"]:not([data-hud-shell] *) { width: 100% !important; max-width: none !important; }

:root[data-hermes-theme^="macline"] [data-slot="aui_assistant-message-content"]:not([data-hud-shell] *) > .aui-md {
  width: fit-content;
  max-width: min(82%, 40rem);
  border-radius: 18px;
  padding: 8px 13px;
  background: var(--macline-bub-them);
  color: var(--macline-bub-them-fg);
  box-shadow: inset 0 0 0 1px var(--macline-bub-them-rim, transparent);
}
:root[data-hermes-theme^="macline"] [data-slot="aui_assistant-message-content"] .aui-md :where(p, ul, ol, blockquote) {
  max-width: none;
}
:root[data-hermes-theme^="macline"] [data-slot="aui_assistant-message-content"] .aui-md :where(:not(pre) > code) {
  background: color-mix(in srgb, currentColor 10%, transparent);
  border-radius: 5px;
}
/* Code cards and tables keep their own surface inside the grey bubble */
:root[data-hermes-theme^="macline"] [data-slot="aui_assistant-message-content"] .aui-md [data-slot="code-card"] {
  background: var(--dt-card);
}
/* ── Sidebar and type overrides (app "portal" shell). Token names from apps/desktop/src/app/redesign/tokens. ── */
:root[data-shell][data-hermes-theme^="macline"] {
  --portal-font-display: var(--dt-font-chosen, -apple-system), BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif !important;
  --portal-font-body: var(--dt-font-chosen, -apple-system), BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif !important;
  --portal-font-signal: var(--dt-font-chosen, -apple-system), BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif !important;
  --portal-sidebar-wordmark-tracking: -0.02em !important;
  --macline-row-sel: color-mix(in srgb, #007AFF 14%, transparent);
  --macline-row-sel-ink: #0058C8;
  --macline-row-hover: rgb(0 0 0 / .045);
  --macline-card-open: rgb(0 0 0 / .05);
  /* Agent cards: flat rows, no texture, no rim, no shadow */
  --portal-sidebar-agent-fill: linear-gradient(transparent, transparent) !important;
  --portal-sidebar-agent-fill-open: linear-gradient(var(--macline-card-open), var(--macline-card-open)) !important;
  --portal-sidebar-agent-fill-bot: linear-gradient(var(--macline-card-open), var(--macline-card-open)) !important;
  --portal-sidebar-agent-rule: transparent !important;
  --portal-sidebar-agent-rule-open: transparent !important;
  --portal-sidebar-agent-rule-bot: transparent !important;
  --portal-sidebar-agent-shadow: none !important;
  --portal-sidebar-agent-texture-opacity: 0 !important;
  --portal-sidebar-agent-hover: var(--macline-row-hover) !important;
  --portal-sidebar-agent-radius: 8px !important;
  --portal-sidebar-agent-pad-block: 0.5rem !important;
  /* Open chat: soft accent pill, no outline */
  --portal-sidebar-row-selected: var(--macline-row-sel) !important;
  --portal-sidebar-row-selected-rule: transparent !important;
  --portal-sidebar-row-selected-shadow: none !important;
  --portal-sidebar-row-selected-ink: var(--macline-row-sel-ink) !important;
  --portal-sidebar-hover: var(--macline-row-hover) !important;
  --portal-sidebar-row-hover-rule: transparent !important;
  --portal-sidebar-machine-fill: transparent !important;
  --portal-sidebar-action-rim: transparent !important;
  /* No artwork grain anywhere */
  --artwork-panel-noise: linear-gradient(transparent) !important;
  --artwork-stage-noise: linear-gradient(transparent) !important;
}
:root.dark[data-shell][data-hermes-theme^="macline"],
:root[data-shell][data-hermes-theme^="macline"][data-hermes-mode="dark"] {
  --macline-row-sel: color-mix(in srgb, #0A84FF 26%, transparent);
  --macline-row-sel-ink: #FFFFFF;
  --macline-row-hover: rgb(255 255 255 / .05);
  --macline-card-open: rgb(255 255 255 / .06);
}
:root[data-shell][data-hermes-theme="macline-mono"] {
  --macline-row-sel: rgb(0 0 0 / .08);
  --macline-row-sel-ink: #1D1D1F;
}
:root.dark[data-shell][data-hermes-theme="macline-mono"],
:root[data-shell][data-hermes-theme="macline-mono"][data-hermes-mode="dark"] {
  --macline-row-sel: rgb(255 255 255 / .10);
  --macline-row-sel-ink: #FFFFFF;
}
:root[data-hermes-theme^="macline"] .portal-sidebar [data-slot='agent-heading']::before { display: none; }
:root[data-hermes-theme^="macline"] .portal-session-row[aria-current='page'] .portal-session-title { color: var(--macline-row-sel-ink); }
:root[data-hermes-theme^="macline"] .portal-agent-outline rect { stroke: var(--dt-ring); }
:root[data-hermes-theme^="macline"] .portal-sidebar-wordmark { font-weight: 700; }
/* Bubble wrap fix: the app marks message text wrap-anywhere, which makes a fit-content bubble
   collapse to one letter per line ("inst / all"). Normal wrapping restores word-width bubbles. */
:root[data-hermes-theme^="macline"] .composer-human-message,
:root[data-hermes-theme^="macline"] .composer-human-message :where(p, span),
:root[data-hermes-theme^="macline"] [data-slot="aui_assistant-message-content"] {
  overflow-wrap: break-word !important;
  word-break: normal !important;
}
:root[data-hermes-theme^="macline"] .composer-human-message { min-width: 2.5rem; }
/* ── v0.4: flat macOS pass, measured against a live DOM snapshot ── */
:root[data-shell][data-hermes-theme^="macline"] {
  --macline-canvas: #F5F5F7; --macline-stage: #FFFFFF; --macline-accent: #007AFF; --macline-ink-2: #6E6E73;
  --portal-text-brand: var(--macline-accent) !important;
  --portal-surface-brand: var(--macline-accent) !important;
  --portal-surface-brand-selected: color-mix(in srgb, var(--macline-accent) 14%, transparent) !important;
  --portal-sidebar-count-fill: transparent !important;
  --portal-sidebar-action: transparent !important;
  --portal-sidebar-action-key: transparent !important;
  --portal-surface-canvas: var(--macline-canvas) !important;
  --portal-sidebar-panel-background: var(--macline-canvas) !important;
  --portal-surface-stage: var(--macline-stage) !important;
  --portal-surface-stage-veil: var(--macline-stage) !important;
  --portal-surface-stage-veil-conversation: var(--macline-stage) !important;
  --portal-sidebar-wordmark-size: 1.25rem !important;
  --portal-shadow-floating: none !important;
}
:root.dark[data-shell][data-hermes-theme^="macline"],
:root[data-shell][data-hermes-theme^="macline"][data-hermes-mode="dark"] {
  --macline-canvas: #000000; --macline-stage: #000000; --macline-accent: #0A84FF; --macline-ink-2: #98989D;
}
:root[data-shell][data-hermes-theme="macline-mono"] { --macline-accent: #1D1D1F; }
:root.dark[data-shell][data-hermes-theme="macline-mono"],
:root[data-shell][data-hermes-theme="macline-mono"][data-hermes-mode="dark"] { --macline-accent: #F5F5F7; }

/* Agent cards: the grey rim is an SVG outline layer, not a CSS border */
:root[data-hermes-theme^="macline"] .portal-sidebar .portal-agent-outline { display: none !important; }
:root[data-hermes-theme^="macline"] .portal-sidebar [data-slot="agent-heading"] { background: transparent !important; outline: none !important; }
:root[data-hermes-theme^="macline"] .portal-sidebar [data-slot="agent-heading"]:hover { background: var(--macline-row-hover) !important; }
:root[data-hermes-theme^="macline"] .portal-sidebar [data-slot="agent-heading"][data-active-agent] { background: var(--macline-card-open) !important; }
:root[data-hermes-theme^="macline"] .portal-sidebar [data-slot="agent-group"] + [data-slot="agent-group"] { margin-top: 2px !important; }

/* Sidebar header: smaller title, borderless icon buttons that only tint on hover */
:root[data-hermes-theme^="macline"] .portal-sidebar-wordmark { font-size: 1.25rem !important; letter-spacing: -0.01em !important; line-height: 1.3 !important; }
:root[data-hermes-theme^="macline"] .portal-sidebar .portal-sidebar-search-toggle { background: transparent !important; color: var(--macline-ink-2) !important; }
:root[data-hermes-theme^="macline"] .portal-sidebar .portal-sidebar-search-toggle:hover { background: var(--macline-row-hover) !important; }

/* New chat: a plain row, shortcut as quiet text */
:root[data-hermes-theme^="macline"] .portal-new-session { background: transparent !important; border-radius: 8px !important; }
:root[data-hermes-theme^="macline"] .portal-new-session:hover { background: var(--macline-row-hover) !important; }
:root[data-hermes-theme^="macline"] .portal-sidebar kbd[data-slot="kbd"] { background: transparent !important; color: var(--macline-ink-2) !important; padding: 0 1px !important; min-width: 0 !important; }

/* Counts: plain grey numbers, like Mail */
:root[data-hermes-theme^="macline"] .portal-section-count { background: transparent !important; color: var(--macline-ink-2) !important; font-weight: 500 !important; padding: 0 4px !important; }

/* Rail logo: system accent, rounded like an app icon */
:root[data-hermes-theme^="macline"] .portal-nav-wing-badge { background-color: var(--macline-accent) !important; border-radius: 6px !important; }

/* Chat header chip: no box */
:root[data-hermes-theme^="macline"] .chat-agent-chip { border-color: transparent !important; box-shadow: none !important; background-color: transparent !important; }
:root[data-hermes-theme^="macline"] .chat-agent-chip:hover { background-color: var(--macline-row-hover) !important; }

/* Composer: talk button in the accent instead of a white disc; toolbar buttons flat */
:root[data-hermes-theme^="macline"] .portal-composer-talk { background: var(--macline-accent) !important; color: #fff !important; }
:root[data-hermes-theme="macline-mono"][data-hermes-mode="dark"] .portal-composer-talk { color: #1C1C1E !important; }
:root[data-hermes-theme^="macline"] [data-slot="composer-surface"] [data-slot="tooltip-trigger"] { box-shadow: none !important; }

/* Message actions and status bar chips: no tiles */
:root[data-hermes-theme^="macline"] .aui-button-icon,
:root[data-hermes-theme^="macline"] [data-slot="aui_msg-actions"] button { background: transparent !important; }
:root[data-hermes-theme^="macline"] [data-portal-status-bar] .portal-status-bar [data-slot="tooltip-trigger"],
:root[data-hermes-theme^="macline"] [data-slot="portal-status-bar"] :is(button, div)[data-slot] { background: transparent !important; }

/* Panel chrome buttons (hide chats / view) */
:root[data-hermes-theme^="macline"] .portal-chrome-button { background: transparent !important; }
:root[data-hermes-theme^="macline"] .portal-chrome-button:hover { background: var(--macline-row-hover) !important; }

/* ── v0.5: surfaces. The app derives chrome/sidebar/editor from glass + palette, which lands
   everything on one near-black (#141415). Pin the three macOS layers explicitly. ── */
:root[data-shell][data-hermes-theme^="macline"] {
  --macline-side: #F5F5F7; --macline-main: #FFFFFF; --macline-raise: #FFFFFF; --macline-line: rgb(0 0 0 / .08);
}
:root.dark[data-shell][data-hermes-theme^="macline"],
:root[data-shell][data-hermes-theme^="macline"][data-hermes-mode="dark"] {
  --macline-side: #000000; --macline-main: #000000; --macline-raise: #1C1C1E; --macline-line: rgb(255 255 255 / .1);
}
/* Macline Grok: soft charcoal instead of pure black, amber user bubble. Colours read from Grok's
   app pixels: sidebar #0E0E0E, chat #121212, replies/composer #1F1F1F, you #936234, text #F5F5F5. */
:root[data-shell][data-hermes-theme="macline-grok"] { --macline-accent: #9A5B1E; --macline-bub-me: #9A5B1E; --macline-bub-me-fg: #FFFFFF; }
:root.dark[data-shell][data-hermes-theme="macline-grok"],
:root[data-shell][data-hermes-theme="macline-grok"][data-hermes-mode="dark"] {
  --macline-side: #0E0E0E; --macline-main: #121212; --macline-raise: #1F1F1F; --macline-line: rgb(255 255 255 / .07);
  --macline-canvas: #0E0E0E; --macline-stage: #121212; --macline-accent: #936234; --macline-ink-2: #AAAAAA;
  --macline-bub-me: #936234; --macline-bub-me-fg: #F5F5F5;
  --macline-bub-them: #1F1F1F; --macline-bub-them-fg: #F5F5F5; --macline-bub-them-rim: #262626;
  --macline-card-open: #202020;
}
:root[data-shell][data-hermes-theme^="macline"] {
  --ui-bg-chrome: var(--macline-side) !important;
  --ui-bg-sidebar: var(--macline-side) !important;
  --portal-sidebar-background: var(--macline-side) !important;
  --portal-sidebar-panel-background: var(--macline-side) !important;
  --portal-surface-canvas: var(--macline-side) !important;
  --ui-editor-surface-background: var(--macline-main) !important;
  --ui-chat-surface-background: var(--macline-main) !important;
  --portal-surface-stage: var(--macline-main) !important;
  --portal-surface-stage-veil: var(--macline-main) !important;
  --portal-surface-stage-veil-conversation: var(--macline-main) !important;
  --dt-background: var(--macline-main) !important;
  --composer-fill: var(--macline-raise) !important;
  --portal-surface-elevated: var(--macline-raise) !important;
  background-color: var(--macline-side) !important;
}
:root[data-hermes-theme^="macline"] body { background-color: var(--macline-side) !important; }
:root[data-hermes-theme^="macline"] [data-slot="layout-tree"] { border-color: var(--macline-line) !important; }
:root[data-hermes-theme^="macline"] [data-slot="composer-surface"] { background: var(--macline-raise) !important; }
:root[data-hermes-theme^="macline"] [data-slot="composer-surface"] > [aria-hidden], :root[data-hermes-theme^="macline"] [data-slot="composer-surface"] > div.absolute { background: var(--macline-raise) !important; }
:root[data-hermes-theme^="macline"] [data-slot="aui_sticky-prompt-edge"] { background: var(--macline-main) !important; }

/* ── v0.6: the chat pane is painted by its [data-tree-group] (glass scope rule paints the canvas
   there), and monograph's dock fade uses --mg-surface. Point both at the Macline layers. ── */
:root[data-shell][data-hermes-theme^="macline"] {
  --mg-surface: var(--macline-main) !important;
  --mg-canvas: var(--macline-side) !important;
  --mg-raised: var(--macline-raise) !important;
}
:root[data-shell][data-hermes-theme^="macline"] [data-tree-group]:not([data-zone-pane="sessions"]) {
  background: var(--macline-main) !important;
}
:root[data-shell][data-hermes-theme^="macline"] [data-tree-group]:not([data-zone-pane="sessions"])::after { background: none !important; }
:root[data-shell][data-hermes-theme^="macline"] [data-slot="composer-dock"]:not([data-popped-out])::before,
:root[data-shell][data-hermes-theme^="macline"] [data-slot="composer-dock"]:not([data-popped-out])::after { background: var(--macline-main) !important; }
/* Sidebar meets the chat pane with one hairline, not a framed card */
:root[data-shell][data-hermes-theme^="macline"] [data-tree-group][data-zone-pane="sessions"] { background: var(--macline-side) !important; }
:root[data-shell][data-hermes-theme^="macline"] [data-slot="layout-tree"] { border-color: transparent !important; }

/* ── v0.7: monograph (installed plugin) is dark-only and forces its --mg-* palette onto the app's
   text and stroke tokens with !important. Feed it the Macline palette per mode so both agree. ── */
:root[data-shell][data-hermes-theme^="macline"] {
  --mg-canvas: #F5F5F7 !important; --mg-surface: #FFFFFF !important; --mg-raised: #FFFFFF !important;
  --mg-raised-2: #F5F5F7 !important; --mg-well: #F2F2F7 !important;
  --mg-hairline: rgb(0 0 0 / .08) !important; --mg-hairline-strong: rgb(0 0 0 / .12) !important; --mg-hairline-bold: rgb(0 0 0 / .2) !important;
  --mg-hover: rgb(0 0 0 / .04) !important; --mg-active: rgb(0 0 0 / .06) !important; --mg-press: rgb(0 0 0 / .09) !important;
  --mg-text: #1D1D1F !important; --mg-text-2: #3C3C43 !important; --mg-text-3: #6E6E73 !important; --mg-text-4: #8E8E93 !important;
  --mg-primary: var(--macline-accent) !important; --mg-on-primary: #FFFFFF !important; --mg-primary-hover: var(--macline-accent) !important;
  --mg-selection: color-mix(in srgb, var(--macline-accent) 22%, transparent) !important;
}
:root.dark[data-shell][data-hermes-theme^="macline"],
:root[data-shell][data-hermes-theme^="macline"][data-hermes-mode="dark"] {
  --mg-canvas: #000000 !important; --mg-surface: #000000 !important; --mg-raised: #1C1C1E !important;
  --mg-raised-2: #2C2C2E !important; --mg-well: #0A0A0A !important;
  --mg-hairline: rgb(255 255 255 / .07) !important; --mg-hairline-strong: rgb(255 255 255 / .11) !important; --mg-hairline-bold: rgb(255 255 255 / .18) !important;
  --mg-hover: rgb(255 255 255 / .05) !important; --mg-active: rgb(255 255 255 / .07) !important; --mg-press: rgb(255 255 255 / .1) !important;
  --mg-text: #F5F5F7 !important; --mg-text-2: #C7C7CC !important; --mg-text-3: #98989D !important; --mg-text-4: #7C7C80 !important;
  --mg-on-primary: #FFFFFF !important;
}
:root[data-shell][data-hermes-theme="macline-mono"][data-hermes-mode="dark"] { --mg-on-primary: #1C1C1E !important; }
/* the app's own text tokens, in case monograph is off */
:root[data-shell][data-hermes-theme^="macline"] {
  --ui-text-primary: var(--mg-text) !important; --ui-text-secondary: var(--mg-text-2) !important;
  --ui-text-tertiary: var(--mg-text-3) !important; --ui-text-quaternary: var(--mg-text-4) !important;
}
/* open agent: no raised card, just a faint wash */
:root[data-hermes-theme^="macline"] .portal-sidebar [data-slot="agent-heading"][data-active-agent] { background: transparent !important; }
/* sidebar header: the folder glyph uses a missing icon font in some builds; keep it quiet */
:root[data-hermes-theme^="macline"] .portal-sidebar-head :is(button, a) { color: var(--mg-text-3) !important; }
/* placeholder avatars (white disc while art loads) blend into the row instead of glaring */
:root[data-hermes-theme^="macline"] .portal-agent-orb { background: var(--mg-raised-2) !important; }

/* ── v0.8: details ── */
:root[data-hermes-theme^="macline"] .composer-human-message:not([data-hud-shell] *):not([data-slot="aui_edit-composer-root"] *) { border-radius: 18px !important; }
:root[data-hermes-theme^="macline"] .portal-new-session kbd[data-slot="kbd"] + kbd[data-slot="kbd"] { margin-left: -3px !important; }
:root[data-hermes-theme^="macline"] .portal-hidden-heading { justify-content: flex-start !important; text-align: start !important; }
:root[data-hermes-theme^="macline"] [data-slot="aui_msg-actions"] { opacity: .7; }
/* ── v0.5: macOS metrics pass. Sequoia: 13px UI text at 400, 28px source-list rows, 11px section
   headers, 6px control radius, 0.5px hairlines, secondary text for meta. Values measured live. ── */
:root[data-shell][data-hermes-theme^="macline"] {
  --macline-ink: rgb(0 0 0 / .85); --macline-ink-2: rgb(0 0 0 / .5); --macline-ink-3: rgb(0 0 0 / .26);
  --macline-sep: rgb(0 0 0 / .1); --macline-fill: rgb(0 0 0 / .05); --macline-fill-2: rgb(0 0 0 / .08);
  --portal-type-ui-size: .8125rem !important; --portal-type-body-size: .8125rem !important;
  --portal-type-compact-size: .8125rem !important; --portal-type-section-size: .6875rem !important;
  --portal-type-meta-size: .6875rem !important; --portal-type-caption-size: .6875rem !important;
  --portal-type-chip-size: .6875rem !important; --portal-type-composer-size: .8125rem !important;
  --portal-type-composer-line: 1.125rem !important;
  --conversation-text-base-size: .8125rem !important; --conversation-base-line-height: 1.125rem !important;
  --conversation-caption-base-size: .6875rem !important;
  --portal-weight-regular: 400 !important; --portal-weight-medium: 500 !important;
  --portal-sidebar-row-weight: 400 !important;
  --portal-sidebar-chat-row: 1.75rem !important; --portal-sidebar-pin-row: 1.75rem !important;
  --portal-sidebar-branch-row: 1.75rem !important;
  --portal-sidebar-agent-avatar: 1.5rem !important; --portal-sidebar-agent-gap: .5rem !important;
  --portal-sidebar-agent-pad-block: .3125rem !important; --portal-sidebar-agent-pad-start: .5rem !important;
  --portal-sidebar-agent-radius: 6px !important; --portal-sidebar-chat-radius: 6px !important;
  --portal-sidebar-row-radius: 6px !important; --portal-radius-control: 6px !important; --portal-radius-surface: 6px !important;
  --portal-sidebar-chat-fill-gap: 0px !important;
  --composer-control-size: 24px !important; --composer-control-primary-size: 24px !important;
  /* focused macOS selection: accent fill, white text */
  --macline-row-sel: var(--macline-accent) !important; --macline-row-sel-ink: #FFFFFF !important;
}
:root.dark[data-shell][data-hermes-theme^="macline"],
:root[data-shell][data-hermes-theme^="macline"][data-hermes-mode="dark"] {
  --macline-ink: rgb(255 255 255 / .85); --macline-ink-2: rgb(255 255 255 / .55); --macline-ink-3: rgb(255 255 255 / .25);
  --macline-sep: rgb(255 255 255 / .1); --macline-fill: rgb(255 255 255 / .06); --macline-fill-2: rgb(255 255 255 / .1);
  --mg-text: rgb(255 255 255 / .85) !important; --mg-text-2: rgb(255 255 255 / .7) !important;
  --mg-text-3: rgb(255 255 255 / .55) !important; --mg-text-4: rgb(255 255 255 / .25) !important;
}
:root[data-shell][data-hermes-theme^="macline"]:not(.dark):not([data-hermes-mode="dark"]) {
  --mg-text: rgb(0 0 0 / .85) !important; --mg-text-2: rgb(0 0 0 / .7) !important;
  --mg-text-3: rgb(0 0 0 / .5) !important; --mg-text-4: rgb(0 0 0 / .26) !important;
}
:root[data-shell][data-hermes-theme="macline-mono"][data-hermes-mode="dark"] { --macline-row-sel-ink: #1C1C1E !important; }
:root[data-hermes-theme^="macline"] :is(.portal-sidebar, .portal-global-nav) { -webkit-font-smoothing: antialiased; }

/* Nav rail: 28px rows, 13px regular, grey selection (secondary list) */
:root[data-hermes-theme^="macline"] .portal-nav-row { height: 28px !important; min-height: 28px !important; font-size: 13px !important; font-weight: 400 !important; border-radius: 6px !important; color: var(--macline-ink) !important; }
:root[data-hermes-theme^="macline"] .portal-nav-row :is(span, div) { font-size: 13px !important; font-weight: 400 !important; }
:root[data-hermes-theme^="macline"] .portal-nav-row[aria-current], :root[data-hermes-theme^="macline"] .portal-nav-row[data-active], :root[data-hermes-theme^="macline"] .portal-nav-row[data-state="active"] { background: var(--macline-fill-2) !important; }
:root[data-hermes-theme^="macline"] .portal-nav-row svg { width: 16px !important; height: 16px !important; }

/* List header */
:root[data-hermes-theme^="macline"] .portal-sidebar-wordmark { font-size: 15px !important; font-weight: 700 !important; letter-spacing: 0 !important; line-height: 20px !important; color: var(--macline-ink) !important; }
:root[data-hermes-theme^="macline"] .portal-sidebar .portal-sidebar-search-toggle { width: 28px !important; height: 28px !important; border-radius: 6px !important; color: var(--macline-ink-2) !important; }
:root[data-hermes-theme^="macline"] .portal-sidebar .portal-sidebar-search-toggle svg { width: 15px !important; height: 15px !important; }
:root[data-hermes-theme^="macline"] .portal-new-session { height: 28px !important; min-height: 28px !important; font-size: 13px !important; font-weight: 400 !important; border-radius: 6px !important; }
:root[data-hermes-theme^="macline"] .portal-sidebar kbd[data-slot="kbd"] { font-size: 12px !important; color: var(--macline-ink-3) !important; height: auto !important; }

/* Section headers: 11px semibold, secondary */
:root[data-hermes-theme^="macline"] .portal-section-title { font-size: 11px !important; font-weight: 600 !important; color: var(--macline-ink-2) !important; letter-spacing: 0 !important; height: 20px !important; }
:root[data-hermes-theme^="macline"] .portal-section-count { font-size: 11px !important; font-weight: 400 !important; color: var(--macline-ink-3) !important; }
:root[data-hermes-theme^="macline"] .portal-machine-row { height: 24px !important; min-height: 24px !important; font-size: 11px !important; font-weight: 600 !important; color: var(--macline-ink-2) !important; }
:root[data-hermes-theme^="macline"] [data-slot="gateway-heading"] :is(span, div) { font-size: 11px !important; }

/* Agent rows: 24px avatar, 13 semibold name, 11 secondary subtitle, ~36px pitch */
:root[data-hermes-theme^="macline"] .portal-agent-name { font-size: 13px !important; font-weight: 600 !important; color: var(--macline-ink) !important; line-height: 16px !important; }
:root[data-hermes-theme^="macline"] [data-slot="agent-heading"] .portal-agent-subtitle { font-size: 11px !important; font-weight: 400 !important; letter-spacing: 0 !important; color: var(--macline-ink-2) !important; line-height: 14px !important; }
:root[data-hermes-theme^="macline"] [data-slot="agent-heading"] .portal-agent-text { gap: 1px !important; }
:root[data-hermes-theme^="macline"] .portal-sidebar [data-slot="agent-group"] + [data-slot="agent-group"] { margin-top: 0 !important; }

/* Chat rows: 28px, 13 regular primary, accent selection, weight never changes */
:root[data-hermes-theme^="macline"] .portal-session-row { height: 28px !important; min-height: 28px !important; border-radius: 6px !important; }
:root[data-hermes-theme^="macline"] .portal-session-title { font-size: 13px !important; font-weight: 400 !important; color: var(--macline-ink) !important; }
:root[data-hermes-theme^="macline"] .portal-session-row[aria-current="page"] .portal-session-title { font-weight: 400 !important; color: var(--macline-row-sel-ink) !important; }
:root[data-hermes-theme^="macline"] .portal-session-row[aria-current="page"] :is(span, time, svg) { color: var(--macline-row-sel-ink) !important; }
:root[data-hermes-theme^="macline"] .portal-session-row::after { inset: 0 !important; border-radius: 6px !important; }
:root[data-hermes-theme^="macline"] .portal-session-row :is(time, [data-slot="row-age"], .portal-session-age) { font-size: 11px !important; color: var(--macline-ink-2) !important; }
:root[data-hermes-theme^="macline"] .portal-session-more { height: 24px !important; min-height: 24px !important; font-size: 11px !important; color: var(--macline-ink-2) !important; }
:root[data-hermes-theme^="macline"] .portal-hidden-heading { background: transparent !important; font-size: 11px !important; font-weight: 600 !important; color: var(--macline-ink-2) !important; height: 24px !important; padding-inline: 12px !important; }
:root[data-hermes-theme^="macline"] :is(.portal-hidden-agents, .portal-hidden-agents + div) { border-color: var(--macline-sep) !important; }

/* Tabs: 12px regular, active = subtle fill, no bold */
:root[data-hermes-theme^="macline"] [data-tree-tab] { height: 24px !important; font-size: 12px !important; font-weight: 400 !important; border-radius: 6px !important; color: var(--macline-ink-2) !important; }
:root[data-hermes-theme^="macline"] [data-tree-tab][data-active="true"] { --tab-bg: var(--macline-fill-2) !important; background: var(--macline-fill-2) !important; color: var(--macline-ink) !important; font-weight: 500 !important; }

/* Conversation */
:root[data-hermes-theme^="macline"] .chat-agent-chip { height: 26px !important; font-size: 13px !important; font-weight: 600 !important; background-color: var(--macline-main) !important; border-radius: 13px !important; }
:root[data-hermes-theme^="macline"] .composer-human-message:not([data-hud-shell] *):not([data-slot="aui_edit-composer-root"] *) { padding: 9px 15px !important; font-weight: 400 !important; font-size: 13px !important; line-height: 18px !important; }
:root[data-hermes-theme^="macline"] .composer-human-message :where(p, span) { font-weight: inherit !important; }
:root[data-hermes-theme^="macline"] [data-slot="aui_assistant-message-content"]:not([data-hud-shell] *) > .aui-md { padding: 10px 15px !important; font-size: 13px !important; line-height: 18px !important; font-weight: 400 !important; --dt-line-height: 1.385 !important; --paragraph-gap: .5rem !important; }
:root[data-hermes-theme^="macline"] .aui-md :where(strong, b) { font-weight: 600 !important; }
:root[data-hermes-theme^="macline"] .aui-md :where(h1, h2, h3, h4) { font-size: 13px !important; font-weight: 700 !important; margin-top: .5rem !important; }
:root[data-hermes-theme^="macline"] .aui-md :where(:not(pre) > code) { font-size: 12px !important; padding: 1px 4px !important; border-radius: 4px !important; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
:root[data-hermes-theme^="macline"] [data-slot="timeline-timestamp"] { font-size: 11px !important; color: var(--macline-ink-2) !important; }

/* Composer: hairline border, 13px input, 24px controls */
:root[data-hermes-theme^="macline"] [data-slot="composer-surface"]:not([data-hud-shell] *) { border: .5px solid var(--macline-sep) !important; border-radius: 14px !important; box-shadow: 0 1px 2px rgb(0 0 0 / .06), 0 4px 16px rgb(0 0 0 / .06) !important; }
:root[data-hermes-theme^="macline"][data-hermes-mode="dark"] [data-slot="composer-surface"]:not([data-hud-shell] *) { border-color: rgb(255 255 255 / .12) !important; box-shadow: 0 1px 2px rgb(0 0 0 / .3), 0 4px 16px rgb(0 0 0 / .3) !important; }
:root[data-hermes-theme^="macline"] [data-slot="composer-surface"] :is([contenteditable], textarea) { font-size: 13px !important; line-height: 18px !important; font-weight: 400 !important; }
:root[data-hermes-theme^="macline"] [data-slot="composer-surface"] :is([contenteditable], textarea)::placeholder, :root[data-hermes-theme^="macline"] [data-slot="composer-surface"] [data-placeholder]::before { color: var(--macline-ink-3) !important; }
:root[data-hermes-theme^="macline"] [data-slot="composer-surface"] button { font-size: 12px !important; font-weight: 400 !important; }
:root[data-hermes-theme^="macline"] .portal-composer-talk { width: 24px !important; height: 24px !important; }

/* Status bar: 11px secondary, no chips */
:root[data-hermes-theme^="macline"] [data-slot="portal-status-bar-chip"] { font-size: 11px !important; color: var(--macline-ink-2) !important; background: transparent !important; }

/* ── v0.5b: second measured pass ── */
:root[data-shell][data-hermes-theme^="macline"] { --conversation-caption-base-size: .75rem !important; }
:root[data-hermes-theme^="macline"] .portal-nav-brand { font-size: 13px !important; font-weight: 600 !important; letter-spacing: 0 !important; color: var(--macline-ink) !important; font-family: var(--portal-font-body) !important; }
:root[data-hermes-theme^="macline"] .portal-nav-row[aria-current] svg, :root[data-hermes-theme^="macline"] .portal-nav-row[data-active] svg { color: var(--macline-accent) !important; }
:root[data-hermes-theme^="macline"] .portal-nav-row svg { color: var(--macline-accent); }
:root[data-hermes-theme="macline-mono"] .portal-nav-row svg { color: var(--macline-ink-2); }
:root[data-hermes-theme^="macline"] .portal-section-title :is(span, div, button) { font-size: 11px !important; font-weight: 600 !important; }
:root[data-hermes-theme^="macline"] .portal-hidden-heading { min-height: 24px !important; height: 24px !important; }
:root[data-hermes-theme^="macline"] .portal-hidden-heading :is(span, div) { font-size: 11px !important; font-weight: 600 !important; }
/* status bar: 11px secondary, regardless of the app's baked colour */
:root[data-hermes-theme^="macline"] [data-slot="portal-status-bar-chip"] :is(span, button, div) { font-size: 11px !important; color: var(--macline-ink-2) !important; background: transparent !important; font-weight: 400 !important; }
/* tool rows: 12px secondary with a real ellipsis */
:root[data-hermes-theme^="macline"] [data-slot="aui_assistant-message-root"] span.whitespace-nowrap.overflow-hidden { text-overflow: ellipsis !important; -webkit-mask-image: none !important; mask-image: none !important; }
/* timestamp ages in chat rows */
:root[data-hermes-theme^="macline"] .portal-session-row > :last-child :is(span, time) { font-size: 11px !important; }

:root[data-hermes-theme^="macline"] [data-slot="aui_assistant-message-root"] span.whitespace-nowrap.overflow-hidden { font-size: 12px !important; }
:root[data-hermes-theme^="macline"] .portal-global-nav :is(.portal-rail-group, nav) { row-gap: 0 !important; gap: 0 !important; }
/* Caption under the app name: theme name + version */
:root[data-hermes-theme^="macline"] .portal-nav-brand { display: inline-flex !important; flex-direction: column !important; justify-content: center !important; line-height: 16px !important; }
:root[data-hermes-theme^="macline"] .portal-nav-brand::after {
  content: "${LABEL} ${VERSION}";
  display: block; font-size: 10px; line-height: 12px; font-weight: 400; letter-spacing: 0;
  color: var(--macline-ink-2, rgb(128 128 128)); white-space: nowrap;
}
/* 0.5.3: hide the composer's cycling hint on the first typed letter, before the app's draft store catches up */
:root[data-hermes-theme^="macline"] .portal-composer-field[data-macline-typed] > .portal-composer-placeholder { display: none !important; }
/* No app artwork (angel, wing, etc.) behind the chat: flat canvas only */
:root[data-shell][data-hermes-theme^="macline"],
:root.dark[data-shell][data-hermes-theme^="macline"] {
  --artwork-image: linear-gradient(transparent) !important;
  --artwork-over: linear-gradient(transparent) !important;
  --artwork-over-blend: normal !important; --artwork-image-blend: normal !important;
  --artwork-veil: var(--macline-main), var(--macline-main) !important;
}
:root[data-shell][data-hermes-theme^="macline"] :is(.discovery-artwork, .discovery-splash-layer) { background: var(--macline-main) !important; }
/* 0.7.3 (Hermes 1.0.8): the art is one stack, --artwork-paint, repeated by every painter. Flatten the
   stack itself, then paint each painter solid so no app update can leak the art or its grain again. */
:root[data-shell][data-hermes-theme^="macline"],
:root.dark[data-shell][data-hermes-theme^="macline"] {
  --artwork-paint: linear-gradient(var(--macline-main), var(--macline-main)) !important;
  --artwork-blend: normal !important;
  --artwork-ink: linear-gradient(transparent) !important;
  --artwork-angel-veil: linear-gradient(transparent) !important;
}
:root[data-shell][data-hermes-theme^="macline"] [data-contrib-shell] {
  background: var(--macline-side, var(--macline-main)) !important;
  background-image: none !important;
  background-blend-mode: normal !important;
}
:root[data-shell][data-hermes-theme^="macline"] :is(
  [data-overlay-surface][data-page-surface], [data-slot="page-toolbar"],
  [data-slot="aui_sticky-prompt-edge"], [data-page-surface] .page-sidebar-panel
),
:root[data-shell][data-hermes-theme^="macline"] [data-slot="composer-dock"]::before,
:root[data-shell][data-hermes-theme^="macline"] [data-tree-group]::after,
:root[data-shell][data-hermes-theme^="macline"] [data-overlay-surface][data-page-surface]::after {
  background: var(--macline-main) !important;
  background-image: none !important;
  background-blend-mode: normal !important;
}
/* ── 0.8.1 Macline Grok polish ──
   1. Long user messages (over two lines, marked by longBubbles()) get a deeper amber so a pasted
      notification doesn't read as a loud orange slab. Short ones keep Grok's #936234.
   2. "Worked for" lines: Hermes' own and monograph's .mg-line share one quiet style, no hairline.
   3. Tables blend into the reply bubble and size to their content.
   4. No divider lines between panels; spacing separates them, like Grok. */
:root[data-hermes-theme="macline-grok"] .composer-human-message[data-macline-long]:not([data-hud-shell] *) { background: #4A3320 !important; color: #F5F5F5 !important; --ui-text-primary: #F5F5F5; }
:root[data-hermes-theme="macline-grok"][data-hermes-mode="light"] .composer-human-message[data-macline-long]:not([data-hud-shell] *) { background: #F3E6D8 !important; color: #3B2410 !important; --ui-text-primary: #3B2410; }
:root[data-hermes-theme="macline-grok"] .mg-line { border-bottom-color: transparent !important; font-size: 11px !important; color: var(--conversation-scaffold-text, rgb(255 255 255 / .55)) !important; }
:root[data-hermes-theme="macline-grok"] [data-slot="aui_turn-work-summary"] [data-slot="disclosure-row-toggle"] { font-size: 11px; }
:root[data-hermes-theme="macline-grok"] [data-slot="aui_assistant-message-content"] .aui-md .aui-md-table { background: transparent !important; box-shadow: inset 0 0 0 1px rgb(255 255 255 / .06) !important; width: max-content !important; max-width: 100% !important; }
:root[data-hermes-theme="macline-grok"][data-hermes-mode="light"] [data-slot="aui_assistant-message-content"] .aui-md .aui-md-table { box-shadow: inset 0 0 0 1px rgb(0 0 0 / .07) !important; }
:root[data-hermes-theme="macline-grok"] .aui-md .aui-md-table table { width: auto !important; }
:root[data-hermes-theme="macline-grok"] .aui-md .aui-md-table :is(th, td) { padding: 6px 14px 6px 10px !important; }
:root[data-hermes-theme="macline-grok"] [role="separator"][data-sash-overlap]::after,
:root[data-hermes-theme="macline-grok"] [data-slot="global-nav-resize-handle"]::after { background: transparent !important; }
:root[data-hermes-theme="macline-grok"] [data-slot="layout-tree"] { border-color: transparent !important; }
/* Chat Backdrop (Settings > Appearance): a statue engraving (ds-assets/filler-bg0.jpg) laid over the
   chat at 2.5% in difference mode. On black it reads as faint lines and grain. Macline drops it. */
:root[data-hermes-theme^="macline"] img[src*="filler-bg"] { display: none !important; }
/* Opaque window: glass mode lets the desktop wallpaper bleed through the chat. Macline paints solid. */
:root[data-hermes-theme^="macline"] { --translucency-glass-keep: 100% !important; }
:root[data-hermes-theme^="macline"] body,
:root[data-shell][data-hermes-glass][data-hermes-theme^="macline"] body { background: var(--macline-side, #000) !important; }
:root[data-shell][data-hermes-theme^="macline"] :is([data-chat-surface], [data-slot="aui_thread-viewport"]) { background: transparent !important; }
/* Menu icons: thin line set (1.6 stroke, 16px), replaces the pixel icons */
:root[data-hermes-theme^="macline"] .portal-nav-row-icon > * { display: none !important; }
:root[data-hermes-theme^="macline"] .portal-nav-row-icon { display: inline-flex !important; align-items: center; justify-content: center; width: 18px !important; height: 18px !important; color: var(--macline-accent); }
:root[data-hermes-theme="macline-mono"] .portal-nav-row-icon { color: var(--macline-ink-2); }
:root[data-hermes-theme^="macline"] .portal-nav-row-icon::before { content: ""; width: 17px; height: 17px; background: currentColor; -webkit-mask: var(--macline-nav-icon) center / contain no-repeat; mask: var(--macline-nav-icon) center / contain no-repeat; }
:root[data-hermes-theme^="macline"] .portal-nav-row[aria-label="Chats"] { --macline-nav-icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20.5 11.5a8 8 0 0 1-11.3 7.3L4 20l1.2-4.6A8 8 0 1 1 20.5 11.5z'/%3E%3C/svg%3E"); }
:root[data-hermes-theme^="macline"] .portal-nav-row[aria-label="Agents"] { --macline-nav-icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='9' cy='8' r='3.5'/%3E%3Cpath d='M2.5 20a6.5 6.5 0 0 1 13 0'/%3E%3Cpath d='M16 4.7a3.5 3.5 0 0 1 0 6.6'/%3E%3Cpath d='M18 14a6.5 6.5 0 0 1 3.5 6'/%3E%3C/svg%3E"); }
:root[data-hermes-theme^="macline"] .portal-nav-row[aria-label="Connections"] { --macline-nav-icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1'/%3E%3Cpath d='M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1'/%3E%3C/svg%3E"); }
:root[data-hermes-theme^="macline"] .portal-nav-row[aria-label="Hermes Market"] { --macline-nav-icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 8h14l-1.2 11.1a1 1 0 0 1-1 .9H7.2a1 1 0 0 1-1-.9z'/%3E%3Cpath d='M9 10V7a3 3 0 0 1 6 0v3'/%3E%3C/svg%3E"); }
:root[data-hermes-theme^="macline"] .portal-nav-row[aria-label="Library"] { --macline-nav-icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3.5 6.5A1.5 1.5 0 0 1 5 5h4l2 2h8a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5z'/%3E%3C/svg%3E"); }
:root[data-hermes-theme^="macline"] .portal-nav-row[aria-label="Routines"] { --macline-nav-icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='8.5'/%3E%3Cpath d='M12 7.5V12l3 2'/%3E%3C/svg%3E"); }
:root[data-hermes-theme^="macline"] .portal-nav-row[aria-label="Inbox"] { --macline-nav-icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3.5 13.5 6 5.5h12l2.5 8V18a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 18z'/%3E%3Cpath d='M3.5 13.5H8l1.2 2h5.6l1.2-2h4.5'/%3E%3C/svg%3E"); }
:root[data-hermes-theme^="macline"] .portal-nav-row[aria-label="Kanban"] { --macline-nav-icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='3.5' y='4.5' width='17' height='15' rx='2'/%3E%3Cpath d='M9.2 4.5v15'/%3E%3Cpath d='M14.8 4.5v15'/%3E%3C/svg%3E"); }
:root[data-hermes-theme^="macline"] .portal-nav-row[aria-label="Notifications"] { --macline-nav-icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z'/%3E%3Cpath d='M10 20.5a2.2 2.2 0 0 0 4 0'/%3E%3C/svg%3E"); }
:root[data-hermes-theme^="macline"] .portal-nav-row[aria-label="Settings"] { --macline-nav-icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 7h9'/%3E%3Cpath d='M17 7h3'/%3E%3Cpath d='M4 17h3'/%3E%3Cpath d='M11 17h9'/%3E%3Ccircle cx='15' cy='7' r='2'/%3E%3Ccircle cx='9' cy='17' r='2'/%3E%3C/svg%3E"); }
:root[data-hermes-theme^="macline"] .portal-nav-row-count { color: var(--macline-ink-2) !important; opacity: 1 !important; font-size: 12px !important; font-variant-numeric: tabular-nums; }
/* Active blue: a deeper system blue for the selected menu row, selected chat and the send button */
:root[data-shell][data-hermes-theme="macline"] { --macline-active: #0A5FD6; }
:root.dark[data-shell][data-hermes-theme="macline"], :root[data-shell][data-hermes-theme="macline"][data-hermes-mode="dark"] { --macline-active: #1D64D8; }
:root[data-shell][data-hermes-theme="macline-mono"] { --macline-active: var(--macline-accent); }
:root[data-shell][data-hermes-theme^="macline"] { --macline-row-sel: var(--macline-active) !important; }
/* Macline Grok: amber for the active menu item and send button; the open chat gets Grok's grey pill (#202020) */
:root[data-shell][data-hermes-theme="macline-grok"] { --macline-active: #9A5B1E; --macline-row-sel: rgb(0 0 0 / .07) !important; --macline-row-sel-ink: #1D1D1F !important; }
:root.dark[data-shell][data-hermes-theme="macline-grok"], :root[data-shell][data-hermes-theme="macline-grok"][data-hermes-mode="dark"] { --macline-active: #936234; --macline-row-sel: #202020 !important; --macline-row-sel-ink: #FFFFFF !important; }
:root[data-hermes-theme^="macline"] .portal-nav-row[aria-current], :root[data-hermes-theme^="macline"] .portal-nav-row[data-active], :root[data-hermes-theme^="macline"] .portal-nav-row[data-state="active"] { background: var(--macline-active) !important; color: var(--macline-row-sel-ink, #fff) !important; }
:root[data-hermes-theme^="macline"] .portal-nav-row[aria-current] :is(span, .portal-nav-row-icon), :root[data-hermes-theme^="macline"] .portal-nav-row[data-active] :is(span, .portal-nav-row-icon) { color: var(--macline-row-sel-ink, #fff) !important; }
:root[data-hermes-theme^="macline"] :is(.portal-composer-send, .portal-composer-stop, .portal-composer-talk) { background: var(--macline-active) !important; color: #fff !important; }
:root[data-hermes-theme^="macline"] :is(.portal-composer-send, .portal-composer-stop, .portal-composer-talk):hover { filter: brightness(1.08); }
:root[data-hermes-theme="macline-mono"][data-hermes-mode="dark"] :is(.portal-composer-send, .portal-composer-stop, .portal-composer-talk) { color: #1C1C1E !important; }
/* Accent variants: same theme, different system accent */
:root[data-shell][data-hermes-theme="macline-purple"] { --macline-accent: #8E44C8; --macline-active: #8E3FC2; }
:root.dark[data-shell][data-hermes-theme="macline-purple"], :root[data-shell][data-hermes-theme="macline-purple"][data-hermes-mode="dark"] { --macline-accent: #BF5AF2; --macline-active: #8A3FC0; }
:root[data-shell][data-hermes-theme="macline-pink"] { --macline-accent: #D30F45; --macline-active: #C8264A; }
:root.dark[data-shell][data-hermes-theme="macline-pink"], :root[data-shell][data-hermes-theme="macline-pink"][data-hermes-mode="dark"] { --macline-accent: #FF375F; --macline-active: #C42A4C; }
:root[data-shell][data-hermes-theme="macline-orange"] { --macline-accent: #C25E00; --macline-active: #B35F00; }
:root.dark[data-shell][data-hermes-theme="macline-orange"], :root[data-shell][data-hermes-theme="macline-orange"][data-hermes-mode="dark"] { --macline-accent: #FF9F0A; --macline-active: #B05E00; }
:root[data-shell][data-hermes-theme="macline-green"] { --macline-accent: #248A3D; --macline-active: #248A3D; }
:root.dark[data-shell][data-hermes-theme="macline-green"], :root[data-shell][data-hermes-theme="macline-green"][data-hermes-mode="dark"] { --macline-accent: #30D158; --macline-active: #1F7F38; }
:root[data-shell][data-hermes-theme="macline-graphite"] { --macline-accent: #6E6E73; --macline-active: #58585D; }
:root.dark[data-shell][data-hermes-theme="macline-graphite"], :root[data-shell][data-hermes-theme="macline-graphite"][data-hermes-mode="dark"] { --macline-accent: #98989D; --macline-active: #5A5A5F; }
/* Code blocks: a quiet inset panel inside the reply bubble */
:root[data-hermes-theme^="macline"] { --macline-code-bg: #FFFFFF; --macline-code-rim: rgb(0 0 0 / .08); --macline-table-head: rgb(0 0 0 / .035); }
:root[data-hermes-theme^="macline"][data-hermes-mode="dark"], :root.dark[data-hermes-theme^="macline"] { --macline-code-bg: #121212; --macline-code-rim: rgb(255 255 255 / .08); --macline-table-head: rgb(255 255 255 / .04); }
:root[data-hermes-theme^="macline"] [data-slot="aui_assistant-message-content"] .aui-md [data-slot="code-card"] {
  background: var(--macline-code-bg) !important; --expandable-fade-from: var(--macline-code-bg);
  box-shadow: inset 0 0 0 .5px var(--macline-code-rim) !important; border-radius: 8px !important; margin-block: .5rem !important;
}
:root[data-hermes-theme^="macline"] [data-slot="aui_assistant-message-content"] .aui-md [data-slot="code-card"][data-streaming="true"] { animation: none !important; }
:root[data-hermes-theme^="macline"] .aui-md [data-slot="code-card-body"] { font-size: 12px !important; line-height: 1.5 !important; }
:root[data-hermes-theme^="macline"] .aui-md [data-slot="code-card-body"] pre { padding: 8px 12px !important; background: transparent !important; border: 0 !important; margin: 0 !important; }
/* Tables: hairline grid, tinted header, macOS list type */
:root[data-hermes-theme^="macline"] [data-slot="aui_assistant-message-content"] .aui-md .aui-md-table {
  border: 0 !important; border-radius: 8px !important; box-shadow: inset 0 0 0 .5px var(--macline-sep, rgb(128 128 128 / .2)); background: var(--macline-code-bg);
}
:root[data-hermes-theme^="macline"] .aui-md .aui-md-table table { border-collapse: collapse !important; width: 100%; font-size: 12.5px !important; line-height: 1.4 !important; }
:root[data-hermes-theme^="macline"] .aui-md .aui-md-table :is(th, td) { padding: 6px 10px !important; border: 0 !important; text-align: start; vertical-align: top; }
:root[data-hermes-theme^="macline"] .aui-md .aui-md-table thead th { background: var(--macline-table-head) !important; font-weight: 600 !important; color: var(--macline-ink-2) !important; font-size: 11px !important; }
:root[data-hermes-theme^="macline"] .aui-md .aui-md-table thead { border-bottom: .5px solid var(--macline-sep) !important; }
:root[data-hermes-theme^="macline"] .aui-md .aui-md-table tbody tr + tr td { border-top: .5px solid var(--macline-sep) !important; }
/* Settings: grouped cards like System Settings, flat fields, hairline dividers */
:root[data-shell][data-hermes-theme^="macline"] {
  --portal-surface-card: #F5F5F7 !important; --portal-settings-card: #F5F5F7 !important; --portal-surface-card-inline: #F5F5F7 !important;
  --portal-surface-field: #FFFFFF !important; --portal-stroke-field: rgb(0 0 0 / .12) !important;
  --portal-surface-control: rgb(0 0 0 / .05) !important; --portal-stroke-control: rgb(0 0 0 / .1) !important;
  --portal-stroke-divider: rgb(0 0 0 / .08) !important; --portal-stroke-hairline: rgb(0 0 0 / .08) !important;
  --portal-surface-control-toggled: var(--macline-active) !important; --portal-surface-keycap: rgb(0 0 0 / .05) !important;
}
:root.dark[data-shell][data-hermes-theme^="macline"], :root[data-shell][data-hermes-theme^="macline"][data-hermes-mode="dark"] {
  --portal-surface-card: #1C1C1E !important; --portal-settings-card: #1C1C1E !important; --portal-surface-card-inline: #1C1C1E !important;
  --portal-surface-field: #2C2C2E !important; --portal-stroke-field: rgb(255 255 255 / .1) !important;
  --portal-surface-control: rgb(255 255 255 / .08) !important; --portal-stroke-control: rgb(255 255 255 / .1) !important;
  --portal-stroke-divider: rgb(255 255 255 / .08) !important; --portal-stroke-hairline: rgb(255 255 255 / .08) !important;
  --portal-surface-keycap: rgb(255 255 255 / .08) !important;
}
:root[data-hermes-theme^="macline"] .global-settings-card { border-radius: 10px !important; border: 0 !important; box-shadow: none !important; }
:root[data-hermes-theme^="macline"] .global-settings-card [data-slot="settings-row"] + [data-slot="settings-row"], :root[data-hermes-theme^="macline"] .global-settings-card > div + div { border-top-width: .5px !important; }
:root[data-hermes-theme^="macline"] :is(.global-settings-card, .global-settings-disclosure-body) [data-slot="settings-row"] > div > div:first-child > div:first-child { font-size: 13px !important; font-weight: 400 !important; }
:root[data-hermes-theme^="macline"] :is(.global-settings-card, .global-settings-disclosure-body) [data-slot="settings-row"] > div > div:first-child > div:nth-child(n + 2) { font-size: 11px !important; color: var(--macline-ink-2) !important; }
:root[data-hermes-theme^="macline"] .global-settings-disclosure { border-radius: 10px !important; border: 0 !important; background: var(--portal-settings-card) !important; }
:root[data-hermes-theme^="macline"] .global-settings-disclosure-title { font-size: 13px !important; font-weight: 400 !important; }
:root[data-hermes-theme^="macline"] .global-settings-disclosure-description { font-size: 11px !important; color: var(--macline-ink-2) !important; }
:root[data-hermes-theme^="macline"] .portal-settings-tab { font-size: 13px !important; }
:root[data-hermes-theme^="macline"] .portal-settings-tab[aria-selected="true"] { border-bottom-color: var(--macline-active) !important; font-weight: 500 !important; }
/* Light/dark switch: a short cross-fade, only while the switch happens */
:root[data-macline-fade] *, :root[data-macline-fade] *::before, :root[data-macline-fade] *::after {
  transition: background-color .18s ease, color .18s ease, border-color .18s ease, fill .18s ease, stroke .18s ease, box-shadow .18s ease !important;
}
@media (prefers-reduced-motion: reduce) { :root[data-macline-fade] *, :root[data-macline-fade] *::before, :root[data-macline-fade] *::after { transition: none !important; } }
/* Tool activity accordion: a run of 3+ steps shows one "N steps" line and only the latest step.
   Click the line to open the full list. Plain child selectors, no :has(), so typing stays fast. */
:root[data-hermes-theme^="macline"] [data-tool-group]:not([data-tool-count="1"]):not([data-tool-count="2"])::before {
  content: attr(data-tool-count) " steps"; display: block; cursor: default;
  height: 20px; line-height: 20px; padding-left: 16px; font-size: 12px; font-weight: 500;
  color: var(--macline-ink-2, rgb(128 128 128)); background: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'><path d='M4.5 2.5 8 6l-3.5 3.5' fill='none' stroke='%238E8E93' stroke-width='1.4' stroke-linecap='round' stroke-linejoin='round'/></svg>") 0 50% / 12px 12px no-repeat;
  user-select: none;
}
:root[data-hermes-theme^="macline"] [data-tool-group]:not([data-tool-count="1"]):not([data-tool-count="2"])[data-macline-open]::before { background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'><path d='M2.5 4.5 6 8l3.5-3.5' fill='none' stroke='%238E8E93' stroke-width='1.4' stroke-linecap='round' stroke-linejoin='round'/></svg>"); }
:root[data-hermes-theme^="macline"] [data-tool-group]:not([data-tool-count="1"]):not([data-tool-count="2"]):not([data-macline-open]) > [data-slot="tool-drawer-body"] > [data-slot="tool-drawer-inner"] > [data-tool-steps] > :not(:last-child) { display: none !important; }
:root[data-hermes-theme^="macline"] [data-tool-group]:not([data-tool-count="1"]):not([data-tool-count="2"]) > [data-slot="tool-drawer-body"] > [data-slot="tool-drawer-inner"] > [data-tool-steps] { padding-left: 16px; }
@media (prefers-reduced-transparency: reduce) {
  :root[data-hermes-theme^="macline"] .composer-human-message { background: var(--macline-bub-me) !important; }
}
`

// The cycling hint is a React overlay that only leaves once the draft store sees the text, which
// lags a keystroke on long chats. Mark the field the moment a letter goes in (beforeinput), and
// re-sync from the editor's real content on input, keyup and the app's own data-empty edge.
const MAC_FIELD = '.portal-composer-field'
const MAC_EDITOR = '[data-slot="composer-rich-input"]'
const MAC_HINT = ':scope > .portal-composer-placeholder'

function instantComposerHint(ctx) {
  const editorOf = t => (t instanceof Element ? t.closest(MAC_EDITOR) : null)
  const hasText = ed => /[^\r\n\u200b]/.test(ed.textContent || '') || !!ed.querySelector('[contenteditable="false"]')
  const fieldOf = ed => ed.closest(MAC_FIELD)
  const mark = (ed, typed) => {
    const f = fieldOf(ed)
    if (!f || f.hasAttribute('data-macline-typed') === typed) return
    if (typed) f.setAttribute('data-macline-typed', '')
    else f.removeAttribute('data-macline-typed')
  }
  const sync = ed => mark(ed, hasText(ed))

  const onBeforeInput = e => {
    const ed = editorOf(e.target)
    if (!ed) return
    const it = e.inputType || ''
    if (!it.startsWith('insert') || it === 'insertParagraph' || it === 'insertLineBreak') return
    if (typeof e.data === 'string' && !/[^\r\n]/.test(e.data)) return
    mark(ed, true)
  }
  const onInput = e => { const ed = editorOf(e.target); if (ed) sync(ed) }
  const onKeyUp = e => {
    const ed = editorOf(e.target)
    if (ed && fieldOf(ed)?.hasAttribute('data-macline-typed')) sync(ed)
  }
  document.addEventListener('beforeinput', onBeforeInput, true)
  document.addEventListener('input', onInput, true)
  document.addEventListener('keyup', onKeyUp, true)
  // A send or a draft restore empties or fills the editor without an input event; the app marks
  // that edge with data-empty on the editor, so follow it.
  // Watch only the editor in use (attached on focus), never the whole document.
  const edge = new MutationObserver(records => {
    for (const r of records) if (r.target instanceof Element) sync(r.target)
  })
  let watched = null
  const onFocusIn = e => {
    const ed = editorOf(e.target)
    if (!ed || ed === watched) return
    edge.disconnect()
    watched = ed
    edge.observe(ed, { attributes: true, attributeFilter: ['data-empty'] })
    sync(ed)
  }
  document.addEventListener('focusin', onFocusIn, true)
  return () => {
    document.removeEventListener('beforeinput', onBeforeInput, true)
    document.removeEventListener('input', onInput, true)
    document.removeEventListener('keyup', onKeyUp, true)
    document.removeEventListener('focusin', onFocusIn, true)
    edge.disconnect()
    document.querySelectorAll('[data-macline-typed]').forEach(n => n.removeAttribute('data-macline-typed'))
  }
}

// Cross-fade colours when the theme or light/dark mode changes. Watches only the root element's
// own attributes, and turns the transition rule on for a moment so it costs nothing otherwise.
function modeFade() {
  const root = document.documentElement
  const key = () => [root.className, root.getAttribute('data-hermes-mode'), root.getAttribute('data-hermes-theme')].join('|')
  let last = key()
  let timer = 0
  const mo = new MutationObserver(() => {
    const now = key()
    if (now === last) return
    last = now
    if (!root.getAttribute('data-hermes-theme')?.startsWith('macline')) return
    root.setAttribute('data-macline-fade', '')
    clearTimeout(timer)
    timer = setTimeout(() => root.removeAttribute('data-macline-fade'), 260)
  })
  mo.observe(root, { attributes: true, attributeFilter: ['class', 'data-hermes-mode', 'data-hermes-theme'] })
  return () => { mo.disconnect(); clearTimeout(timer); root.removeAttribute('data-macline-fade') }
}

// Tool accordion toggle: a click on the "N steps" line (the group's first 20px) opens or closes that run.
// One click listener on the document, matched with closest(); no DOM observers.
/* Marks user bubbles taller than two lines (Macline Grok tints them deeper). ResizeObserver only:
   no layout reads on the main thread, and a 1.5s scan finds new bubbles without a DOM observer. */
function longBubbles() {
  const ro = new ResizeObserver(entries => {
    for (const e of entries) {
      const long = e.contentRect.height > 60
      if (long !== e.target.hasAttribute('data-macline-long')) e.target.toggleAttribute('data-macline-long', long)
    }
  })
  const scan = () => {
    if (document.documentElement.getAttribute('data-hermes-theme') !== 'macline-grok') return
    for (const el of document.querySelectorAll('.composer-human-message:not([data-macline-seen])')) { el.setAttribute('data-macline-seen', ''); ro.observe(el) }
  }
  scan()
  const id = setInterval(scan, 1500)
  return () => { clearInterval(id); ro.disconnect() }
}

function toolAccordion() {
  const onClick = e => {
    const t = e.target
    if (!(t instanceof Element) || !t.matches('[data-tool-group]')) return
    if (!document.documentElement.getAttribute('data-hermes-theme')?.startsWith('macline')) return
    if (e.clientY - t.getBoundingClientRect().top > 22) return
    if (t.hasAttribute('data-macline-open')) t.removeAttribute('data-macline-open')
    else t.setAttribute('data-macline-open', '')
  }
  document.addEventListener('click', onClick)
  return () => document.removeEventListener('click', onClick)
}

export default {
  id: ID,
  name: 'Macline',
  version: VERSION,
  description: 'Clean macOS-style light and dark themes with six accents.',
  register(ctx) {
    ctx.registerMany(THEMES.map(t => ({ id: t.name, area: THEMES_AREA, data: t })))
    const style = document.createElement('style')
    style.dataset.macline = 'theme'
    style.textContent = css
    document.head.append(style)
    ctx.onDispose(() => style.remove())
    ctx.onDispose(instantComposerHint(ctx))
    ctx.onDispose(modeFade())
    ctx.onDispose(toolAccordion())
    ctx.onDispose(longBubbles())
  }
}
