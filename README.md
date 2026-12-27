# EasyTV Card

A custom Home Assistant Lovelace card for controlling TVs with a visual editor, multi-TV preset support, and an expandable compact/full remote view.

## Features

- 📺 Compact tile with quick controls (volume, play/pause, expand)
- 🎮 Full remote with D-pad, playback, volume, and app selector
- 🔌 Inline expand or Bubble Card popup mode
- 🧩 TV presets: Roku, Google TV, Samsung, Generic
- 🎛️ Visual editor — no YAML required
- 👁️ Toggleable sections — hide unsupported controls per TV
- ✨ Glassmorphism styling built-in

## Installation

### HACS (recommended)

1. Add this repository as a custom HACS repository (Frontend type)
2. Install **EasyTV Card** from HACS
3. Add the resource to your dashboard

### Manual

1. Copy `easytv-card.js` to your `www/` directory
2. Add as a Lovelace resource: `/local/easytv-card.js`

## Usage

```yaml
type: custom:easytv-card
entity: remote.bedroom_tv
name: Bedroom TV
tv_type: roku
media_player_entity: select.bedroom_tv_application   # Roku app launching
card_type: double
apps: [netflix, youtube, bbc_iplayer, itvx, disney_plus, all4]
hdmi_inputs: 3
```

### Options

| Option | Default | Description |
|--------|---------|-------------|
| `entity` | required | The `remote.*` entity commands are sent to |
| `name` | friendly name | Title on the card and remote |
| `tv_type` | `generic` | Command preset: `roku`, `google_tv`, `samsung`, `generic` |
| `media_player_entity` | | Roku only: `media_player.*` or `select.*` used to launch apps |
| `card_type` | `single` | `single` (one row), `double` (two rows), or `tile` (small square showing on/off and the current app; tap opens the remote) |
| `icon` | `mdi:television` | Tile icon |
| `compact_buttons` / `compact_button_order` | all | Which quick buttons show on the card, and their order |
| `no_button_background` / `no_button_border` | `false` | Flatter quick buttons |
| `show_apps` | `true` | Show app shortcuts in the full remote |
| `apps` | all | App shortcut ids to show |
| `hdmi_inputs` | `4` | HDMI entries in the source menu (0–8) |
| `commands` | | Override any command, e.g. `{ source: input_hdmi2 }` |
| `overlay_hash` | | Open the full remote when the URL hash matches (e.g. `#bedroom-remote`), so any button can open it with a navigate action |
| `style_vars` | | CSS variables to theme the card and remote (see below) |
| `show_version` | `true` | Show the version badge in the remote header |
| `haptics` | `true` | Light haptic tap on each press in the Home Assistant app |

### Theming

The full remote is attached to the page body, so card-mod cannot reach it. Use `style_vars` instead; they apply to the card and the remote:

```yaml
style_vars:
  --easytv-bg: '#16161C'          # card background
  --easytv-tv-icon-color: '#FFB547'
  --etv-overlay-bg: 'rgba(11,11,15,0.92)'
  --etv-ok-bg: 'rgba(255,181,71,0.18)'
  --etv-ok-border: 'rgba(255,181,71,0.45)'
```

Card variables start with `--easytv-`; remote variables start with `--etv-` (`text`, `muted`, `btn-bg`, `border`, `ok-*`, `power-*`, `vol-*`, `ch-*`, `play-*`, `overlay-bg`).

## TV Presets

| Preset | Description |
|--------|-------------|
| `roku` | Roku TV command set |
| `google_tv` | Android/Google TV DPAD commands |
| `samsung` | Samsung SmartThings remote commands |
| `generic` | Common generic remote commands |

## Development

The card is a single file, `easytv-card.js`, with no build step. Bumping `CARD_VERSION` and pushing to `main` publishes a release automatically.
