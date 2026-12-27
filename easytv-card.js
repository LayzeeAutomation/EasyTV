// EasyTV Card v1.0.34
// https://github.com/LayzeeAutomation/EasyTV

const CARD_VERSION = '1.0.34';

// The overlay renders at a fixed design width, then scales evenly to fit the
// viewport height and width without losing its proportions.
const OVERLAY_DESIGN_WIDTH = 400;
const OVERLAY_MAX_SCALE = 1.8;

// ── TV Presets ────────────────────────────────────────────────────────────────

const TV_PRESETS = {
  roku:       { up:'up', down:'down', left:'left', right:'right', select:'select', back:'back', home:'home', play:'play', pause:'pause', stop:'stop', forward:'forward', reverse:'reverse', volume_up:'volume_up', volume_down:'volume_down', volume_mute:'volume_mute', power:'power', info:'info', replay:'replay', source:'input_av1', channel_up:'channel_up', channel_down:'channel_down' },
  google_tv:  { up:'DPAD_UP', down:'DPAD_DOWN', left:'DPAD_LEFT', right:'DPAD_RIGHT', select:'DPAD_CENTER', back:'BACK', home:'HOME', play:'MEDIA_PLAY_PAUSE', pause:'MEDIA_PAUSE', stop:'MEDIA_STOP', forward:'MEDIA_NEXT', reverse:'MEDIA_PREVIOUS', volume_up:'VOLUME_UP', volume_down:'VOLUME_DOWN', volume_mute:'VOLUME_MUTE', power:'POWER', info:'INFO', source:'TV', channel_up:'CHANNEL_UP', channel_down:'CHANNEL_DOWN' },
  samsung:    { up:'KEY_UP', down:'KEY_DOWN', left:'KEY_LEFT', right:'KEY_RIGHT', select:'KEY_ENTER', back:'KEY_RETURN', home:'KEY_HOME', play:'KEY_PLAY', pause:'KEY_PAUSE', stop:'KEY_STOP', forward:'KEY_FF', reverse:'KEY_REWIND', volume_up:'KEY_VOLUP', volume_down:'KEY_VOLDOWN', volume_mute:'KEY_MUTE', power:'KEY_POWER', info:'KEY_INFO', source:'KEY_SOURCE', channel_up:'KEY_CHUP', channel_down:'KEY_CHDOWN' },
  generic:    { up:'up', down:'down', left:'left', right:'right', select:'select', back:'back', home:'home', play:'play', pause:'pause', stop:'stop', forward:'forward', reverse:'reverse', volume_up:'volume_up', volume_down:'volume_down', volume_mute:'volume_mute', power:'power', info:'info', source:'input_av1', channel_up:'channel_up', channel_down:'channel_down' },
};

// ── App Shortcuts ────────────────────────────────────────────────────────────

const APP_SHORTCUTS = [
  {
    id: 'netflix',
    label: 'Netflix',
    icon: 'mdi:netflix',
    bg: '#E50914', fg: '#ffffff',
    deep: 'netflix://',
    roku: 'Netflix',
    commands: { google_tv: 'com.netflix.atv', generic: 'com.netflix.atv', samsung: 'KEY_NETFLIX', roku: '12' },
  },
  {
    id: 'youtube',
    label: 'YouTube',
    icon: 'mdi:youtube',
    bg: '#FF0000', fg: '#ffffff',
    deep: 'https://www.youtube.com',
    roku: 'YouTube',
    commands: { google_tv: 'com.google.android.youtube.tv', generic: 'com.google.android.youtube.tv', samsung: 'com.google.android.youtube.tv', roku: '195316' },
  },
  {
    id: 'bbc_iplayer',
    label: 'iPlayer',
    icon: 'mdi:television-play',
    bg: '#FF4C70', fg: '#ffffff',
    deep: 'https://www.bbc.co.uk/iplayer',
    roku: 'BBC iPlayer',
    commands: { google_tv: 'bbc.iplayer.android', generic: 'bbc.iplayer.android', samsung: 'bbc.iplayer.android', roku: '2285' },
  },
  {
    id: 'itvx',
    label: 'ITVX',
    icon: 'mdi:television-play',
    bg: '#FFC700', fg: '#1a1a1a',
    roku: 'ITVX',
    commands: { google_tv: 'air.ITVMobile', generic: 'air.ITVMobile', samsung: 'air.ITVMobile', roku: '65287' },
  },
  {
    id: 'prime_video',
    label: 'Prime',
    icon: 'mdi:package-variant',
    bg: '#00A8E1', fg: '#ffffff',
    deep: 'https://app.primevideo.com',
    roku: 'Prime Video',
    commands: { google_tv: 'com.amazon.amazonvideo.livingroom', generic: 'com.amazon.amazonvideo.livingroom', samsung: 'KEY_PRIMEVIDEO', roku: '13' },
  },
  {
    id: 'disney_plus',
    label: 'Disney+',
    icon: 'mdi:castle',
    bg: '#0A1931', fg: '#ffffff',
    deep: 'https://www.disneyplus.com',
    roku: 'Disney Plus',
    commands: { google_tv: 'com.disney.disneyplus', generic: 'com.disney.disneyplus', samsung: 'KEY_DISNEYPLUS', roku: '291097' },
  },
  {
    id: 'all4',
    label: 'All 4',
    icon: 'mdi:television-play',
    bg: '#8C1EFF', fg: '#ffffff',
    roku: 'Channel 4',
    commands: { google_tv: 'air.com.channel4.vodclient', generic: 'air.com.channel4.vodclient', samsung: 'air.com.channel4.vodclient', roku: '52305' },
  },
  {
    id: 'spotify',
    label: 'Spotify',
    icon: 'mdi:spotify',
    bg: '#1DB954', fg: '#ffffff',
    roku: 'Spotify Music',
    commands: { google_tv: 'com.spotify.tv.android', generic: 'com.spotify.tv.android', samsung: 'com.spotify.tv.android', roku: '22297' },
  },
  {
    id: 'apple_tv',
    label: 'Apple TV+',
    icon: 'mdi:apple',
    bg: '#1C1C1E', fg: '#ffffff',
    deep: 'https://tv.apple.com',
    roku: 'Apple TV',
    commands: { google_tv: 'com.apple.atve.amazon.appletv', generic: 'com.apple.atve.amazon.appletv', samsung: 'com.apple.atve.sony.appletv', roku: '551012' },
  },
  {
    id: 'plex',
    label: 'Plex',
    icon: 'mdi:plex',
    bg: '#E5A00D', fg: '#000000',
    deep: 'plex://',
    roku: 'Plex',
    commands: { google_tv: 'com.plexapp.android', generic: 'com.plexapp.android', samsung: 'com.plexapp.android', roku: '13535' },
  },
];

const APP_SHORTCUT_MAP = Object.fromEntries(APP_SHORTCUTS.map(a => [a.id, a]));

// ── Quick Action Definitions ──────────────────────────────────────────────────

const QUICK_ACTION_DEFS = {
  volume_down:   { icon: 'mdi:volume-minus', title: 'Vol −',  cmd: (c) => c.volume_down },
  volume_up:     { icon: 'mdi:volume-plus',  title: 'Vol +',   cmd: (c) => c.volume_up },
  volume_mute:   { icon: 'mdi:volume-off',   title: 'Mute',    cmd: (c) => c.volume_mute },
  play_pause:    { icon: 'mdi:play-pause',   title: 'Play/Pause', cmd: (c) => c.play },
  power:         { icon: 'mdi:power',        title: 'Power',   cmd: (c) => c.power || 'power' },
  back:          { icon: 'mdi:arrow-left',   title: 'Back',    cmd: (c) => c.back },
  home:          { icon: 'mdi:home-outline', title: 'Home',    cmd: (c) => c.home },
  source:        { icon: 'mdi:import',       title: 'Source',  cmd: (c) => c.source || 'input_av1' },
  forward:       { icon: 'mdi:fast-forward', title: 'Forward', cmd: (c) => c.forward },
  rewind:        { icon: 'mdi:rewind',       title: 'Rewind',  cmd: (c) => c.reverse },
  channel_up:    { icon: 'mdi:chevron-up',   title: 'Ch +',    cmd: (c) => c.channel_up },
  channel_down:  { icon: 'mdi:chevron-down', title: 'Ch −',    cmd: (c) => c.channel_down },
  info:          { icon: 'mdi:information-outline', title: 'Info', cmd: (c) => c.info },
};

const DEFAULT_QUICK_SINGLE = ['volume_down', 'play_pause', 'volume_up'];
const DEFAULT_QUICK_DOUBLE = ['volume_down', 'play_pause', 'volume_up', 'power', 'home', 'back'];
const DEFAULT_APPS = APP_SHORTCUTS.map(a => a.id);

const COMPACT_BUTTON_DEFS = [
  { key: 'power',        label: 'Power',      icon: 'mdi:power' },
  { key: 'source',       label: 'Source',     icon: 'mdi:import' },
  { key: 'back',         label: 'Back',       icon: 'mdi:arrow-left' },
  { key: 'home',         label: 'Home',       icon: 'mdi:home-outline' },
  { key: 'play_pause',   label: 'Play/Pause', icon: 'mdi:play-pause' },
  { key: 'rewind',       label: 'Rewind',     icon: 'mdi:rewind' },
  { key: 'volume_mute',  label: 'Mute',       icon: 'mdi:volume-off' },
  { key: 'forward',      label: 'Forward',    icon: 'mdi:fast-forward' },
  { key: 'info',         label: 'Info',       icon: 'mdi:information-outline' },
  { key: 'volume_up',    label: 'Vol +',      icon: 'mdi:volume-plus' },
  { key: 'volume_down',  label: 'Vol −',      icon: 'mdi:volume-minus' },
  { key: 'channel_up',   label: 'Ch +',       icon: 'mdi:chevron-up' },
  { key: 'channel_down', label: 'Ch −',       icon: 'mdi:chevron-down' },
];
const DEFAULT_COMPACT_BUTTONS = COMPACT_BUTTON_DEFS.map(b => b.key);

// ── Helpers ───────────────────────────────────────────────────────────────────

function resolveCmd(cfg, key) {
  if (cfg.commands && cfg.commands[key] !== undefined) return cfg.commands[key];
  const preset = TV_PRESETS[cfg.tv_type || 'generic'] || TV_PRESETS.generic;
  return preset[key] !== undefined ? preset[key] : key;
}

function buildCmds(cfg) {
  const keys = ['up','down','left','right','select','back','home','play','pause','stop',
                 'forward','reverse','volume_up','volume_down','volume_mute','power','info',
                 'source','replay','channel_up','channel_down'];
  const out = {};
  keys.forEach(k => { out[k] = resolveCmd(cfg, k); });
  return out;
}

// What the TV is doing, for the tile card: on/off plus the current app
// when the integration reports one (Roku select/media_player, Android TV
// Remote's current_activity package mapped to a friendly app name).
function tvStatus(hass, cfg) {
  const st = hass && hass.states[cfg.entity];
  if (!st) return { on: false, label: 'Unavailable' };
  if (st.state === 'unavailable') return { on: false, label: 'Unavailable' };
  const on = st.state === 'on';
  if (!on) return { on: false, label: 'Off' };
  let app = '';
  const mp = cfg.media_player_entity && hass.states[cfg.media_player_entity];
  if (mp) {
    app = cfg.media_player_entity.startsWith('select.')
      ? mp.state
      : (mp.attributes.app_name || mp.attributes.source || '');
  }
  if (!app && st.attributes.current_activity) {
    const pkg = st.attributes.current_activity;
    const known = APP_SHORTCUTS.find(a => Object.values(a.commands || {}).includes(pkg));
    app = known ? known.label : '';
  }
  if (!app || ['unknown', 'unavailable', 'Home', 'Roku Dynamic Menu', 'Roku'].includes(app)) app = 'On';
  return { on: true, label: app };
}

// Light haptic tap in the HA companion apps (ignored in browsers).
let HAPTICS_ON = true;
function haptic(type = 'light') {
  if (!HAPTICS_ON) return;
  window.dispatchEvent(new CustomEvent('haptic', { detail: type }));
}

// Apply `style_vars` ({ '--etv-accent': '#fff', ... }) as inline custom
// properties. Inline values on the host win over the :host defaults, which is
// the only way to theme the overlay: it lives on <body>, out of card-mod's reach.
function applyStyleVars(el, cfg) {
  const vars = cfg && cfg.style_vars;
  if (!vars || typeof vars !== 'object') return;
  Object.entries(vars).forEach(([k, v]) => {
    if (typeof k === 'string' && k.startsWith('--')) el.style.setProperty(k, String(v));
  });
}

function sendCmd(hass, entityId, cmd) {
  if (!cmd || !hass || !entityId) return;
  haptic('light');
  hass.callService('remote', 'send_command', { entity_id: entityId, command: cmd });
}

function sendApp(hass, cfg, appId) {
  const app    = APP_SHORTCUT_MAP[appId];
  if (!app || !hass) return;
  haptic('light');
  const tvType = cfg.tv_type || 'generic';

  if (tvType === 'roku') {
    const mpEntity = cfg.media_player_entity;
    if (!mpEntity) { console.warn('EasyTV: media_player_entity required for Roku'); return; }
    const launchName = app.roku || app.commands.roku;
    if (!launchName) return;
    if (mpEntity.startsWith('select.')) {
      hass.callService('select', 'select_option', { entity_id: mpEntity, option: launchName });
    } else {
      hass.callService('media_player', 'select_source', { entity_id: mpEntity, source: launchName });
    }
    return;
  }

  if (tvType === 'google_tv') {
    const activity = app.deep || app.commands.google_tv || app.commands.generic;
    if (!activity) return;
    hass.callService('remote', 'turn_on', { entity_id: cfg.entity, activity });
    return;
  }

  const command = app.commands[tvType] || app.commands.generic;
  if (!command) return;
  hass.callService('remote', 'send_command', { entity_id: cfg.entity, command });
}

// ── Compact Card Styles ───────────────────────────────────────────────────────

const CARD_STYLES = `
  :host {
    display: block;
    --easytv-accent:        var(--primary-color, #1976d2);
    --easytv-text:          var(--primary-text-color, #fff);
    --easytv-muted:         var(--secondary-text-color, rgba(255,255,255,0.55));
    --easytv-bg:            rgba(0, 0, 0, 0);
    --easytv-border:        rgba(255, 255, 255, 0.2);
    --easytv-radius:        28px;
    --easytv-btn-bg:        rgba(255,255,255,0.07);
    --easytv-btn-hover:     rgba(255,255,255,0.14);
    --easytv-btn-active:    rgba(255,255,255,0.22);
    --easytv-btn-border:    rgba(255,255,255,0.15);
    --easytv-pill-bg:       rgba(255,255,255,0.06);
    --easytv-pill-border:   rgba(255,255,255,0.15);
    --easytv-tv-icon-color: #7DD3FC;

    border-radius: var(--easytv-radius);
    background-color: var(--easytv-bg);
    border: 1px solid var(--easytv-border);
    box-shadow: 4px 4px 12px rgba(0, 0, 0, 0.3);
    filter: drop-shadow(0 0 1px rgba(255, 255, 255, 0.1));
    backdrop-filter: blur(5px);
    -webkit-backdrop-filter: blur(5px);
    color: var(--easytv-text);
    overflow: hidden;
  }

  .etv-card {
    /* No entry animation — avoids repaint flicker on hass updates */
  }

  /* ════ TILE ════ */
  .compact-tile {
    display: flex; flex-direction: column; align-items: flex-start; justify-content: space-between;
    gap: 8px; padding: 12px; box-sizing: border-box; height: 100%; min-height: 84px;
    cursor: pointer; -webkit-tap-highlight-color: transparent; user-select: none;
    transition: transform 0.1s;
  }
  .compact-tile:active { transform: scale(0.96); }
  .compact-tile .tv-icon-wrap {
    width: 34px; height: 34px; border-radius: 11px;
    display: flex; align-items: center; justify-content: center;
    background: var(--easytv-btn-bg);
  }
  .compact-tile .tv-icon { --mdc-icon-size: 19px; color: var(--easytv-muted); }
  .compact-tile.is-on .tv-icon-wrap {
    background: color-mix(in srgb, var(--easytv-tv-icon-color) 18%, transparent);
  }
  .compact-tile.is-on .tv-icon { color: var(--easytv-tv-icon-color); }
  .compact-tile .tv-info { width: 100%; }
  .compact-tile .tv-name { font-size: 13px; }
  .tv-state {
    font-size: 11px; color: var(--easytv-muted); margin-top: 2px;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }

  /* ════ SINGLE ROW ════ */
  .compact-single {
    display: flex; align-items: center;
    padding: 12px 14px 12px 16px;
    gap: 12px;
  }
  .c-left {
    display: flex; align-items: center; gap: 10px;
    flex: 1; min-width: 0;
  }
  .tv-icon-wrap { flex-shrink: 0; }
  .tv-icon { --mdc-icon-size: 20px; color: var(--easytv-tv-icon-color); display: block; }
  .tv-info { flex: 1; min-width: 0; }
  .tv-name {
    font-weight: 600; font-size: 13px; color: var(--easytv-text);
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis; line-height: 1.2;
  }
  .c-actions { display: flex; align-items: center; gap: 8px; flex: 0 1 auto; min-width: 0; }

  .qa-pill {
    display: flex; align-items: stretch;
    background: var(--easytv-pill-bg);
    border: 1px solid var(--easytv-pill-border);
    border-radius: 12px; overflow-x: auto; overflow-y: hidden;
    scrollbar-width: none; max-width: 100%;
  }
  .qa-pill::-webkit-scrollbar { display: none; }
  .qa-pill-btn {
    display: flex; align-items: center; justify-content: center;
    width: 40px; height: 38px;
    cursor: pointer; color: var(--easytv-text);
    transition: background 0.15s, transform 0.1s;
    -webkit-tap-highlight-color: transparent; flex-shrink: 0;
  }
  .qa-pill-btn:not(:last-child) { border-right: 1px solid var(--easytv-pill-border); }
  @media (hover: hover) and (pointer: fine) {
    .qa-pill-btn:hover  { background: var(--easytv-btn-hover); }
  }
  .qa-pill-btn:active { background: var(--easytv-btn-active); transform: scale(0.91); }
  .qa-pill-btn ha-icon { --mdc-icon-size: 18px; }

  .icon-btn {
    background: var(--easytv-btn-bg); border: 1px solid var(--easytv-btn-border);
    cursor: pointer; color: var(--easytv-text);
    width: 40px; height: 40px; border-radius: 12px;
    display: flex; align-items: center; justify-content: center;
    transition: background 0.15s, transform 0.1s;
    -webkit-tap-highlight-color: transparent; flex-shrink: 0;
  }
  @media (hover: hover) and (pointer: fine) {
    .icon-btn:hover  { background: var(--easytv-btn-hover); }
  }
  .icon-btn:active { background: var(--easytv-btn-active); transform: scale(0.92); }
  .icon-btn ha-icon { --mdc-icon-size: 20px; }

  /* ════ DOUBLE ROW ════ */
  .compact-double {
    display: flex; flex-direction: column;
    padding: 14px 14px 14px 16px; gap: 0;
  }
  .d-top {
    display: flex; align-items: center;
    justify-content: space-between; gap: 10px; padding-bottom: 12px;
  }
  .d-top-left { display: flex; align-items: center; gap: 10px; flex: 1; min-width: 0; }
  .d-actions { display: flex; gap: 6px; flex-wrap: wrap; }
  .d-qa-btn {
    flex: 1; height: 42px; border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    background: var(--easytv-btn-bg); border: 1px solid var(--easytv-btn-border);
    color: var(--easytv-text); cursor: pointer;
    transition: background 0.15s, transform 0.1s;
    -webkit-tap-highlight-color: transparent;
  }
  @media (hover: hover) and (pointer: fine) {
    .d-qa-btn:hover  { background: var(--easytv-btn-hover); }
  }
  .d-qa-btn:active { background: var(--easytv-btn-active); transform: scale(0.93); }
  .d-qa-btn ha-icon { --mdc-icon-size: 20px; }

  .no-btn-bg  .qa-pill-btn, .no-btn-bg  .d-qa-btn, .no-btn-bg  .icon-btn { background: transparent !important; }
  .no-btn-border .qa-pill-btn, .no-btn-border .d-qa-btn, .no-btn-border .icon-btn,
  .no-btn-border .qa-pill { border-color: transparent !important; }
`;

// ── Overlay Styles ────────────────────────────────────────────────────────────

const OVERLAY_STYLES = `
  :host {
    position: fixed; top: 0; left: 0; right: 0; bottom: 0; z-index: 999999;
    display: flex; align-items: flex-start; justify-content: center; overflow: hidden;
    font-family: var(--paper-font-body1_-_font-family, sans-serif);
    animation: etvFadeIn 0.2s ease;
    background: var(--etv-overlay-bg);
    backdrop-filter: blur(32px) saturate(1.4);
    -webkit-backdrop-filter: blur(32px) saturate(1.4);
    --etv-text:       #ffffff;
    --etv-muted:      rgba(255,255,255,0.55);
    --etv-btn-bg:     rgba(255,255,255,0.08);
    --etv-btn-hover:  rgba(255,255,255,0.16);
    --etv-btn-active: rgba(255,255,255,0.24);
    --etv-border:     rgba(255,255,255,0.13);
    --etv-highlight:  rgba(255,255,255,0.18);
    --etv-accent:     #1976d2;
    --etv-ok-bg:      rgba(150,90,255,0.15);
    --etv-ok-border:  rgba(170,120,255,0.35);
    --etv-ok-hover:   rgba(150,90,255,0.26);
    --etv-ok-active:  rgba(150,90,255,0.38);
    --etv-overlay-bg: rgba(10,10,18,0.65);
    --etv-radius-btn: 14px;
    --etv-power-bg:      rgba(220,50,50,0.18);
    --etv-power-border:  rgba(220,50,50,0.5);
    --etv-power-hover:   rgba(220,50,50,0.32);
    --etv-power-active:  rgba(220,50,50,0.46);
    --etv-power-color:   rgba(255,100,100,1);
    --etv-power-glow:    0 0 14px rgba(220,50,50,0.45);
    --etv-vol-bg:     rgba(30,100,220,0.15);
    --etv-vol-border: rgba(60,140,255,0.35);
    --etv-vol-hover:  rgba(30,100,220,0.26);
    --etv-vol-active: rgba(30,100,220,0.38);
    --etv-ch-bg:      rgba(20,160,100,0.15);
    --etv-ch-border:  rgba(40,200,130,0.35);
    --etv-ch-hover:   rgba(20,160,100,0.26);
    --etv-ch-active:  rgba(20,160,100,0.38);
    --etv-play-bg:    rgba(255,255,255,0.13);
    --etv-play-border:rgba(255,255,255,0.28);
    --etv-play-hover: rgba(255,255,255,0.22);
    --etv-play-active:rgba(255,255,255,0.32);
    --etv-play-glow:  0 0 10px rgba(255,255,255,0.12);
    --etv-app-gap: 10px;
    --etv-app-cols: 3;
  }
  @keyframes etvFadeIn {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .overlay-stage {
    position: relative; overflow: hidden; flex-shrink: 0;
  }
  .overlay-inner {
    display: flex; flex-direction: column;
    width: 400px;
    transform-origin: top left;
  }
  .overlay-header {
    display: flex; align-items: center; gap: 12px;
    padding: calc(env(safe-area-inset-top, 0px) + 18px)
             calc(env(safe-area-inset-right, 0px) + 20px)
             14px
             calc(env(safe-area-inset-left, 0px) + 20px);
    flex-shrink: 0;
    border-bottom: 1px solid var(--etv-border);
  }
  .overlay-header ha-icon { --mdc-icon-size: 24px; color: var(--etv-text); }
  .overlay-title   { flex: 1; font-size: 18px; font-weight: 700; color: var(--etv-text); }
  .overlay-version { font-size: 11px; color: var(--etv-muted); }
  .close-btn {
    cursor: pointer; width: 40px; height: 40px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    background: var(--etv-btn-bg); border: 1px solid var(--etv-border);
    box-shadow: inset 0 1px 0 var(--etv-highlight);
    transition: background 0.15s; flex-shrink: 0; color: var(--etv-text);
  }
  @media (hover: hover) and (pointer: fine) {
    .close-btn:hover  { background: var(--etv-btn-hover); }
  }
  .close-btn:active { background: var(--etv-btn-active); }
  .close-btn ha-icon { --mdc-icon-size: 20px; }
  .overlay-body {
    flex: 1; overflow-y: auto; -webkit-overflow-scrolling: touch;
    display: flex; flex-direction: column; align-items: center;
    padding: 20px
             calc(env(safe-area-inset-right, 0px) + 20px)
             calc(env(safe-area-inset-bottom, 0px) + 32px)
             calc(env(safe-area-inset-left, 0px) + 20px);
    gap: 20px;
  }
  .power-row { display: flex; align-items: center; justify-content: space-between; width: 100%; }
  .power-btn {
    width: 52px; height: 52px; border-radius: 50%; flex-shrink: 0;
    display: flex; align-items: center; justify-content: center;
    background: var(--etv-power-bg); border: 1px solid var(--etv-power-border);
    box-shadow: inset 0 1px 0 rgba(255,120,120,0.2), var(--etv-power-glow);
    cursor: pointer; color: var(--etv-power-color);
    transition: background 0.15s, box-shadow 0.15s, transform 0.1s;
    -webkit-tap-highlight-color: transparent;
  }
  @media (hover: hover) and (pointer: fine) {
    .power-btn:hover  { background: var(--etv-power-hover); box-shadow: inset 0 1px 0 rgba(255,120,120,0.2), 0 0 20px rgba(220,50,50,0.6); }
  }
  .power-btn:active { background: var(--etv-power-active); transform: scale(0.92); box-shadow: none; }
  .power-btn ha-icon { --mdc-icon-size: 26px; }
  .source-btn {
    width: 52px; height: 52px; border-radius: 50%; flex-shrink: 0;
    display: flex; align-items: center; justify-content: center;
    background: var(--etv-btn-bg); border: 1px solid var(--etv-border);
    box-shadow: inset 0 1px 0 var(--etv-highlight);
    cursor: pointer; color: var(--etv-text);
    transition: background 0.15s, transform 0.1s; -webkit-tap-highlight-color: transparent;
  }
  @media (hover: hover) and (pointer: fine) {
    .source-btn:hover  { background: var(--etv-btn-hover); }
  }
  .source-btn:active { background: var(--etv-btn-active); transform: scale(0.92); }
  .source-btn ha-icon { --mdc-icon-size: 24px; }
  .dpad-scene {
    position: relative;
    width: min(300px, calc(100% - 40px));
    padding: 24px; box-sizing: border-box; flex-shrink: 0;
  }
  .dpad-scene.numpad-mode { padding: 0; }
  .dpad-scene.source-mode { padding: 0; }
  .dpad-wrap { position: relative; width: 100%; aspect-ratio: 1; }
  .dpad-wrap svg { width: 100%; height: 100%; display: block; overflow: visible; }
  .dpad-disc { fill: rgba(255,255,255,0.03); stroke: rgba(255,255,255,0.10); stroke-width: 1; }
  .dpad-petal {
    fill: url(#petalGrad); stroke: rgba(255,255,255,0.18); stroke-width: 1;
    cursor: pointer; transition: fill 0.15s; -webkit-tap-highlight-color: transparent;
    filter: drop-shadow(0 2px 4px rgba(0,0,0,0.4));
  }
  @media (hover: hover) and (pointer: fine) {
    .dpad-petal:hover  { fill: url(#petalGradHover); }
  }
  .dpad-petal:active { fill: url(#petalGradActive); }
  .dpad-center {
    fill: var(--etv-ok-bg); stroke: var(--etv-ok-border); stroke-width: 1;
    cursor: pointer; transition: fill 0.15s; -webkit-tap-highlight-color: transparent;
    filter: drop-shadow(0 2px 4px rgba(0,0,0,0.4));
  }
  @media (hover: hover) and (pointer: fine) {
    .dpad-center:hover  { fill: var(--etv-ok-hover); }
  }
  .dpad-center:active { fill: var(--etv-ok-active); }
  .dpad-arrow-icon { fill: rgba(255,255,255,0.75); pointer-events: none; }
  .dpad-ok { fill: rgba(255,255,255,0.85); font-size: 14px; font-weight: 700; pointer-events: none; dominant-baseline: middle; text-anchor: middle; }
  .numpad-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; width: 100%; box-sizing: border-box; }
  .num-btn {
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    background: var(--etv-btn-bg); border: 1px solid var(--etv-border);
    box-shadow: inset 0 1px 0 var(--etv-highlight), 0 2px 6px rgba(0,0,0,0.3);
    border-radius: 14px; cursor: pointer; color: var(--etv-text);
    transition: background 0.15s, transform 0.1s;
    -webkit-tap-highlight-color: transparent; aspect-ratio: 1; user-select: none;
  }
  @media (hover: hover) and (pointer: fine) {
    .num-btn:hover  { background: var(--etv-btn-hover); }
  }
  .num-btn:active { background: var(--etv-btn-active); transform: scale(0.93); box-shadow: none; }
  .num-btn .num-digit { font-size: 20px; font-weight: 700; line-height: 1; }
  .num-btn .num-label { font-size: 8px; letter-spacing: 0.12em; color: var(--etv-muted); margin-top: 2px; }
  .num-back {
    display: flex; align-items: center; justify-content: center;
    background: var(--etv-btn-bg); border: 1px solid var(--etv-border);
    box-shadow: inset 0 1px 0 var(--etv-highlight), 0 2px 6px rgba(0,0,0,0.3);
    border-radius: 50%; cursor: pointer; color: var(--etv-text);
    transition: background 0.15s, transform 0.1s;
    -webkit-tap-highlight-color: transparent; aspect-ratio: 1; user-select: none;
  }
  @media (hover: hover) and (pointer: fine) {
    .num-back:hover  { background: var(--etv-btn-hover); }
  }
  .num-back:active { background: var(--etv-btn-active); transform: scale(0.93); }
  .num-back ha-icon { --mdc-icon-size: 22px; }
  .num-spacer { aspect-ratio: 1; }
  .source-grid { display: flex; flex-direction: column; gap: 10px; width: 100%; box-sizing: border-box; }
  .src-btn {
    display: flex; align-items: center; justify-content: center;
    height: 48px; border-radius: 14px;
    background: var(--etv-btn-bg); border: 1px solid var(--etv-border);
    box-shadow: inset 0 1px 0 var(--etv-highlight), 0 2px 6px rgba(0,0,0,0.3);
    cursor: pointer; color: var(--etv-text); font-size: 15px; font-weight: 600;
    transition: background 0.15s, transform 0.1s;
    -webkit-tap-highlight-color: transparent; user-select: none;
  }
  .src-btn:active { background: var(--etv-btn-active); transform: scale(0.98); }
  .src-back {
    display: flex; align-items: center; justify-content: center;
    height: 48px; border-radius: 14px;
    background: var(--etv-btn-bg); border: 1px solid var(--etv-border);
    box-shadow: inset 0 1px 0 var(--etv-highlight), 0 2px 6px rgba(0,0,0,0.3);
    cursor: pointer; color: var(--etv-text);
    transition: background 0.15s, transform 0.1s;
    -webkit-tap-highlight-color: transparent; user-select: none;
  }
  @media (hover: hover) and (pointer: fine) {
    .src-back:hover  { background: var(--etv-btn-hover); }
  }
  .src-back:active { background: var(--etv-btn-active); transform: scale(0.93); }
  .src-back ha-icon { --mdc-icon-size: 22px; }
  .corner-btn {
    position: absolute; width: 48px; height: 48px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    background: var(--etv-btn-bg); border: 1px solid var(--etv-border);
    box-shadow: inset 0 1px 0 var(--etv-highlight), 0 2px 8px rgba(0,0,0,0.35);
    cursor: pointer; color: var(--etv-text);
    transition: background 0.15s, box-shadow 0.15s, transform 0.1s;
    -webkit-tap-highlight-color: transparent;
  }
  @media (hover: hover) and (pointer: fine) {
    .corner-btn:hover  { background: var(--etv-btn-hover); box-shadow: inset 0 1px 0 var(--etv-highlight), 0 0 12px rgba(255,255,255,0.08); }
  }
  .corner-btn ha-icon { --mdc-icon-size: 22px; }
  .corner-toggle { top: 24px; left: 24px; transform: translate(-50%, -50%); }
  .corner-toggle:active { background: var(--etv-btn-active); box-shadow: none; transform: translate(-50%,-50%) scale(0.92); }
  .corner-info { top: 24px; right: 24px; transform: translate(50%, -50%); }
  .corner-info:active { background: var(--etv-btn-active); box-shadow: none; transform: translate(50%,-50%) scale(0.92); }
  .corner-back { bottom: 24px; left: 24px; transform: translate(-50%, 50%); }
  .corner-back:active { background: var(--etv-btn-active); box-shadow: none; transform: translate(-50%,50%) scale(0.92); }
  .corner-home { bottom: 24px; right: 24px; transform: translate(50%, 50%); }
  .corner-home:active { background: var(--etv-btn-active); box-shadow: none; transform: translate(50%,50%) scale(0.92); }
  .media-section { display: flex; align-items: center; gap: 12px; width: 100%; }
  .pill-wrap-vol {
    display: flex; flex-direction: column;
    background: var(--etv-vol-bg); border: 1px solid var(--etv-vol-border);
    box-shadow: inset 0 1px 0 rgba(100,180,255,0.15), 0 2px 8px rgba(0,0,0,0.3);
    border-radius: 32px; overflow: hidden; flex-shrink: 0; width: 52px;
  }
  .pill-wrap-ch {
    display: flex; flex-direction: column;
    background: var(--etv-ch-bg); border: 1px solid var(--etv-ch-border);
    box-shadow: inset 0 1px 0 rgba(60,210,150,0.15), 0 2px 8px rgba(0,0,0,0.3);
    border-radius: 32px; overflow: hidden; flex-shrink: 0; width: 52px;
  }
  .pill-half {
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    gap: 3px; padding: 16px 0; flex: 1;
    cursor: pointer; color: var(--etv-text);
    transition: background 0.15s; -webkit-tap-highlight-color: transparent; user-select: none;
  }
  @media (hover: hover) and (pointer: fine) {
    .pill-wrap-vol .pill-half:hover  { background: var(--etv-vol-hover); }
  }
  .pill-wrap-vol .pill-half:active { background: var(--etv-vol-active); }
  @media (hover: hover) and (pointer: fine) {
    .pill-wrap-ch  .pill-half:hover  { background: var(--etv-ch-hover); }
  }
  .pill-wrap-ch  .pill-half:active { background: var(--etv-ch-active); }
  .pill-half ha-icon { --mdc-icon-size: 22px; }
  .pill-half span { font-size: 9px; color: var(--etv-muted); letter-spacing: 0.03em; }
  .pill-divider { height: 1px; background: var(--etv-border); margin: 0 8px; flex-shrink: 0; }
  .centre-controls { flex: 1; display: flex; flex-direction: column; gap: 8px; }
  .pb-btn-wide {
    display: flex; align-items: center; justify-content: center;
    background: var(--etv-play-bg); border: 1px solid var(--etv-play-border);
    box-shadow: inset 0 1px 0 rgba(255,255,255,0.2), var(--etv-play-glow);
    border-radius: var(--etv-radius-btn); height: 52px; width: 100%;
    cursor: pointer; color: var(--etv-text);
    transition: background 0.15s, box-shadow 0.15s, transform 0.1s;
    -webkit-tap-highlight-color: transparent;
  }
  @media (hover: hover) and (pointer: fine) {
    .pb-btn-wide:hover  { background: var(--etv-play-hover); box-shadow: inset 0 1px 0 rgba(255,255,255,0.2), 0 0 16px rgba(255,255,255,0.18); }
  }
  .pb-btn-wide:active { background: var(--etv-play-active); transform: scale(0.97); box-shadow: none; }
  .pb-btn-wide ha-icon { --mdc-icon-size: 28px; }
  .centre-row2 { display: flex; gap: 8px; }
  .pb-btn {
    flex: 1; display: flex; align-items: center; justify-content: center;
    background: var(--etv-btn-bg); border: 1px solid var(--etv-border);
    box-shadow: inset 0 1px 0 var(--etv-highlight), 0 2px 6px rgba(0,0,0,0.25);
    border-radius: var(--etv-radius-btn); height: 52px;
    cursor: pointer; color: var(--etv-text);
    transition: background 0.15s, box-shadow 0.15s, transform 0.1s;
    -webkit-tap-highlight-color: transparent;
  }
  @media (hover: hover) and (pointer: fine) {
    .pb-btn:hover  { background: var(--etv-btn-hover); box-shadow: inset 0 1px 0 var(--etv-highlight), 0 0 10px rgba(255,255,255,0.07); }
  }
  .pb-btn:active { background: var(--etv-btn-active); transform: scale(0.93); box-shadow: none; }
  .pb-btn ha-icon { --mdc-icon-size: 22px; }
  .app-row {
    display: flex; gap: var(--etv-app-gap); width: 100%;
    overflow-x: auto; padding-bottom: 4px;
    -webkit-overflow-scrolling: touch; scrollbar-width: none;
    scroll-snap-type: x mandatory;
    overflow: hidden; overflow-x: auto;
  }
  .app-row::-webkit-scrollbar { display: none; }
  .app-btn {
    flex: 0 0 calc((100% - (var(--etv-app-cols) - 1) * var(--etv-app-gap)) / var(--etv-app-cols));
    scroll-snap-align: start;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    gap: 5px; padding: 10px 6px; border-radius: 14px; cursor: pointer;
    transition: transform 0.15s, background 0.15s, box-shadow 0.15s;
    -webkit-tap-highlight-color: transparent; user-select: none;
    background: var(--etv-btn-bg);
    border: 1px solid var(--etv-border);
    box-shadow: 0 2px 8px rgba(0,0,0,0.4), inset 0 1px 0 var(--etv-highlight);
    box-sizing: border-box;
    color: var(--etv-text);
  }
  @media (hover: hover) and (pointer: fine) {
    .app-btn:hover  { filter: brightness(1.35); box-shadow: 0 4px 14px rgba(0,0,0,0.5), inset 0 1px 0 var(--etv-highlight); }
  }
  .app-btn:active { filter: brightness(0.9); transform: scale(0.91); box-shadow: none; }
  .app-btn ha-icon { --mdc-icon-size: 26px; color: rgba(255,255,255,0.9); }
  .app-btn span {
    font-size: 10px; font-weight: 600; letter-spacing: 0.01em;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; text-align: center;
    color: var(--etv-muted);
  }
  .etv-hidden { visibility: hidden; pointer-events: none; height: 0 !important; overflow: hidden; margin: 0 !important; padding: 0 !important; min-height: 0 !important; }
`;

// ── Editor Styles ─────────────────────────────────────────────────────────────

const EDITOR_STYLES = `
  * { box-sizing: border-box; }
  :host { display: block; font-family: var(--paper-font-body1_-_font-family, sans-serif); }

  /* ── Tab bar ── */
  .etv-tabs {
    display: flex; gap: 4px;
    padding: 12px 16px 0;
    border-bottom: 1px solid var(--divider-color, rgba(255,255,255,0.1));
    margin-bottom: 0;
  }
  .etv-tab {
    flex: 1; display: flex; align-items: center; justify-content: center; gap: 6px;
    padding: 10px 4px 11px;
    font-size: 12px; font-weight: 600; letter-spacing: 0.03em;
    color: var(--secondary-text-color, rgba(255,255,255,0.5));
    cursor: pointer; border: none; background: none;
    border-bottom: 2px solid transparent;
    margin-bottom: -1px;
    transition: color 0.18s, border-color 0.18s;
    white-space: nowrap; user-select: none;
  }
  .etv-tab ha-icon { --mdc-icon-size: 15px; }
  .etv-tab.active {
    color: var(--primary-color, #1976d2);
    border-bottom-color: var(--primary-color, #1976d2);
  }
  .etv-tab:hover:not(.active) { color: var(--primary-text-color, #fff); }

  /* ── Tab panels ── */
  .etv-panels { padding: 16px; display: flex; flex-direction: column; gap: 14px; }
  .etv-panel  { display: none; flex-direction: column; gap: 14px; }
  .etv-panel.active { display: flex; }

  /* ── Section card ── */
  .etv-section {
    display: flex; flex-direction: column; gap: 12px;
    padding: 14px; border-radius: 12px;
    background: var(--ha-card-background, var(--card-background-color, rgba(255,255,255,0.03)));
    border: 1px solid var(--divider-color, rgba(255,255,255,0.1));
  }
  .section-title {
    font-size: 11px; font-weight: 700; text-transform: uppercase;
    letter-spacing: 0.08em; color: var(--primary-color, #1976d2);
  }

  /* ── Fields ── */
  .field-wrap { display: flex; flex-direction: column; gap: 5px; }
  .field-wrap label { font-size: 12px; color: var(--secondary-text-color, rgba(255,255,255,0.6)); padding-left: 2px; }
  ha-entity-picker { width: 100%; display: block; }

  .etv-input, .etv-select {
    width: 100%; padding: 10px 12px; border-radius: 8px;
    border: 1px solid var(--divider-color, rgba(255,255,255,0.15));
    background: var(--secondary-background-color, #2a2a2a);
    color: var(--primary-text-color, #fff);
    font-size: 14px; font-family: inherit; outline: none;
    transition: border-color 0.15s;
  }
  .etv-input:focus, .etv-select:focus { border-color: var(--primary-color, #1976d2); }
  .etv-select {
    appearance: none; -webkit-appearance: none; cursor: pointer;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath fill='%23888' d='M6 8L0 0h12z'/%3E%3C/svg%3E");
    background-repeat: no-repeat; background-position: right 12px center; padding-right: 32px;
  }

  /* ── Toggle row ── */
  .toggle-row {
    display: flex; justify-content: space-between; align-items: center;
    padding: 4px 2px; gap: 12px;
  }
  .toggle-row label { font-size: 14px; color: var(--primary-text-color, #fff); flex: 1; }
  .toggle-row .hint { font-size: 11px; color: var(--secondary-text-color, rgba(255,255,255,0.5)); margin-top: 2px; }

  .version-badge {
    font-size: 11px; color: var(--secondary-text-color, rgba(255,255,255,0.4));
    text-align: center; padding: 4px 16px 12px;
  }
`;

// ── SVG D-pad builder ─────────────────────────────────────────────────────────

function buildSvgDpad(cmds, getHass, entityId) {
  const cx = 120, cy = 120, R = 112, rBtn = 38, gap = 5, d = gap / 2, Ri = rBtn + gap;
  const toRad = x => x * Math.PI / 180;
  // Corner where a petal's straight edge (a line offset by gap/2 from the
  // neighbour bisector) meets the circle of the given radius. Because the
  // edges are true parallel lines and the inner boundary hugs the button,
  // every gap ends up the same constant width.
  function corner(thetaB, rho, mid) {
    // Short signed angle (thetaB -> mid). The edge is pushed into its own
    // petal so adjacent petals leave the constant gap between them; the raw
    // comparison is wrong whenever thetaB wraps past 360.
    const rel = ((mid - thetaB + 540) % 360) - 180;
    const s = rel > 0 ? 1 : -1;
    const phi = thetaB + s * Math.asin(d / rho) * 180 / Math.PI;
    return { x: cx + rho * Math.cos(toRad(phi)), y: cy + rho * Math.sin(toRad(phi)) };
  }
  function petalPath(mid) {
    const A = corner(mid - 45, Ri, mid);
    const B = corner(mid - 45, R, mid);
    const C = corner(mid + 45, R, mid);
    const D = corner(mid + 45, Ri, mid);
    return `M${A.x},${A.y} L${B.x},${B.y} A${R},${R} 0 0,1 ${C.x},${C.y} L${D.x},${D.y} A${Ri},${Ri} 0 0,0 ${A.x},${A.y} Z`;
  }
  function arrowPoly(mid, dist) {
    const rad = toRad(mid), px = cx+dist*Math.cos(rad), py = cy+dist*Math.sin(rad), s = 7;
    const tx = px+s*Math.cos(rad), ty = py+s*Math.sin(rad);
    const b1x = px-s*Math.cos(rad)+s*Math.cos(rad+Math.PI/2), b1y = py-s*Math.sin(rad)+s*Math.sin(rad+Math.PI/2);
    const b2x = px-s*Math.cos(rad)+s*Math.cos(rad-Math.PI/2), b2y = py-s*Math.sin(rad)+s*Math.sin(rad-Math.PI/2);
    return `${tx},${ty} ${b1x},${b1y} ${b2x},${b2y}`;
  }
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 240 240');
  const defs = document.createElementNS(NS, 'defs');
  const gradDefs = [
    { id:'petalGrad',       cx:'50%',cy:'50%',r:'70%', s1:'rgba(255,255,255,0.14)', s2:'rgba(255,255,255,0.05)' },
    { id:'petalGradHover',  cx:'50%',cy:'50%',r:'70%', s1:'rgba(255,255,255,0.24)', s2:'rgba(255,255,255,0.12)' },
    { id:'petalGradActive', cx:'50%',cy:'50%',r:'70%', s1:'rgba(255,255,255,0.32)', s2:'rgba(255,255,255,0.18)' },
    { id:'centerGrad',      cx:'40%',cy:'35%',r:'65%', s1:'rgba(170,110,255,0.16)', s2:'rgba(120,60,220,0.05)' },
    { id:'centerGradHover', cx:'40%',cy:'35%',r:'65%', s1:'rgba(185,125,255,0.24)', s2:'rgba(140,75,230,0.12)' },
    { id:'centerGradActive',cx:'40%',cy:'35%',r:'65%', s1:'rgba(195,140,255,0.32)', s2:'rgba(155,95,240,0.18)' },
  ];
  gradDefs.forEach(({ id, cx: gcx, cy: gcy, r: gr, s1, s2 }) => {
    const g = document.createElementNS(NS, 'radialGradient');
    g.setAttribute('id', id); g.setAttribute('cx', gcx); g.setAttribute('cy', gcy); g.setAttribute('r', gr);
    const st1 = document.createElementNS(NS, 'stop'); st1.setAttribute('offset','0%'); st1.setAttribute('stop-color', s1);
    const st2 = document.createElementNS(NS, 'stop'); st2.setAttribute('offset','100%'); st2.setAttribute('stop-color', s2);
    g.appendChild(st1); g.appendChild(st2); defs.appendChild(g);
  });
  svg.appendChild(defs);
  const disc = document.createElementNS(NS, 'circle');
  disc.setAttribute('cx', cx); disc.setAttribute('cy', cy); disc.setAttribute('r', R); disc.setAttribute('class', 'dpad-disc');
  svg.appendChild(disc);
  [{ key:'up', mid:270 }, { key:'right', mid:0 }, { key:'down', mid:90 }, { key:'left', mid:180 }]
    .forEach(p => {
      const dist = (Ri + R) / 2;
      const path = document.createElementNS(NS, 'path');
      path.setAttribute('d', petalPath(p.mid)); path.setAttribute('class', 'dpad-petal');
      path.addEventListener('click', () => sendCmd(getHass(), entityId, cmds[p.key]));
      svg.appendChild(path);
      const arrow = document.createElementNS(NS, 'polygon');
      arrow.setAttribute('points', arrowPoly(p.mid, dist)); arrow.setAttribute('class', 'dpad-arrow-icon');
      svg.appendChild(arrow);
    });
  const circle = document.createElementNS(NS, 'circle');
  circle.setAttribute('cx', cx); circle.setAttribute('cy', cy); circle.setAttribute('r', rBtn);
  circle.setAttribute('class', 'dpad-center');
  circle.addEventListener('click', () => sendCmd(getHass(), entityId, cmds.select));
  svg.appendChild(circle);
  const okTxt = document.createElementNS(NS, 'text');
  okTxt.setAttribute('x', cx); okTxt.setAttribute('y', cy); okTxt.setAttribute('class', 'dpad-ok');
  okTxt.textContent = 'OK'; svg.appendChild(okTxt);
  return svg;
}

// ── Number pad builder ────────────────────────────────────────────────────────

const NUM_KEYS = [
  { digit: '1', label: '' },   { digit: '2', label: 'ABC' }, { digit: '3', label: 'DEF' },
  { digit: '4', label: 'GHI' },{ digit: '5', label: 'JKL' }, { digit: '6', label: 'MNO' },
  { digit: '7', label: 'PQRS'},{ digit: '8', label: 'TUV' }, { digit: '9', label: 'WXYZ' },
];

function buildNumpad(getHass, entityId, onBack, tvType) {
  const digitCmd = d => tvType === 'roku' ? `Lit_${d}` : d;
  const grid = document.createElement('div');
  grid.className = 'numpad-grid';
  NUM_KEYS.forEach(({ digit, label }) => {
    const btn = document.createElement('div'); btn.className = 'num-btn';
    btn.innerHTML = `<span class="num-digit">${digit}</span>${label ? `<span class="num-label">${label}</span>` : ''}`;
    btn.addEventListener('click', () => sendCmd(getHass(), entityId, digitCmd(digit)));
    grid.appendChild(btn);
  });
  const backCell = document.createElement('div'); backCell.className = 'num-back';
  backCell.innerHTML = `<ha-icon icon="mdi:arrow-left"></ha-icon>`;
  backCell.addEventListener('click', () => onBack()); grid.appendChild(backCell);
  const zeroBtn = document.createElement('div'); zeroBtn.className = 'num-btn';
  zeroBtn.innerHTML = `<span class="num-digit">0</span><span class="num-label">+</span>`;
  zeroBtn.addEventListener('click', () => sendCmd(getHass(), entityId, digitCmd('0'))); grid.appendChild(zeroBtn);
  const spacer = document.createElement('div'); spacer.className = 'num-spacer'; grid.appendChild(spacer);
  return grid;
}

// ── Source grid builder (overlay) ─────────────────────────────────────────────

function buildSourceGrid(cfg, getHass, onExit) {
  const tvType = cfg.tv_type || 'generic';
  const hdmiParse = parseInt(cfg.hdmi_inputs, 10);
  const hdmiCount = Number.isFinite(hdmiParse) ? Math.max(0, Math.min(8, hdmiParse)) : 4;
  const grid = document.createElement('div');
  grid.className = 'source-grid';
  const add = (label, cmd) => {
    const btn = document.createElement('div'); btn.className = 'src-btn';
    btn.innerHTML = `<span class="src-label">${label}</span>`;
    btn.addEventListener('click', () => { sendCmd(getHass(), cfg.entity, cmd); onExit(); });
    grid.appendChild(btn);
  };
  add('Home', resolveCmd(cfg, 'home'));
  if (tvType === 'roku') {
    add('Live TV', 'input_tuner');
    add('AV', 'input_av1');
  } else if (tvType === 'google_tv') {
    add('Input', 'TV_INPUT');
  }
  for (let i = 1; i <= hdmiCount; i++) {
    add(`HDMI ${i}`, tvType === 'roku' ? `input_hdmi${i}` : `TV_INPUT_HDMI_${i}`);
  }
  const backCell = document.createElement('div'); backCell.className = 'src-back';
  backCell.innerHTML = `<ha-icon icon="mdi:arrow-left"></ha-icon>`;
  backCell.title = 'Back to D-pad';
  backCell.addEventListener('click', () => onExit());
  grid.appendChild(backCell);
  return grid;
}

// ── App row builder (overlay) ─────────────────────────────────────────────────

function buildAppRow(cfg, getHass) {
  const row = document.createElement('div');
  row.className = 'app-row';
  const appIds = cfg.apps || DEFAULT_APPS;
  appIds.forEach(id => {
    const app = APP_SHORTCUT_MAP[id]; if (!app) return;
    const btn = document.createElement('div'); btn.className = 'app-btn';
    btn.style.background = `color-mix(in srgb, ${app.bg} 24%, transparent)`;
    btn.style.borderColor = `color-mix(in srgb, ${app.bg} 42%, transparent)`;
    btn.innerHTML = `<ha-icon icon="${app.icon}"></ha-icon><span>${app.label}</span>`;
    btn.addEventListener('click', () => sendApp(getHass(), cfg, id));
    row.appendChild(btn);
  });
  return row;
}

// ── Overlay Element ───────────────────────────────────────────────────────────

class EasyTVOverlayEl extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    // Keep taps on the remote to itself. Otherwise a pop-up underneath (Bubble Card
    // closes on any click outside it) treats every button press as a tap outside
    // and closes, so closing the remote dropped you back on the dashboard.
    this.addEventListener('click', (e) => e.stopPropagation());
  }

  _requestClose() {
    this.dispatchEvent(new CustomEvent('etv-close', { bubbles: true, composed: true }));
  }

  open(cfg, getHass, name) {
    const sr = this.shadowRoot;
    const cmds = buildCmds(cfg);
    let numpadMode = false;
    let sourceMode = false;
    let applyFit = () => {};

    const style = document.createElement('style');
    style.textContent = OVERLAY_STYLES;
    sr.appendChild(style);
    applyStyleVars(this, cfg);

    const stage = document.createElement('div'); stage.className = 'overlay-stage';
    const inner = document.createElement('div'); inner.className = 'overlay-inner';
    sr.appendChild(stage); stage.appendChild(inner);

    const header = document.createElement('div');
    header.className = 'overlay-header';
    header.innerHTML = `
      <ha-icon icon="mdi:television"></ha-icon>
      <span class="overlay-title">${name}</span>
      ${cfg.show_version === false ? '' : `<span class="overlay-version">v${CARD_VERSION}</span>`}
      <div class="close-btn" id="etv-close"><ha-icon icon="mdi:close"></ha-icon></div>`;
    inner.appendChild(header);
    sr.querySelector('#etv-close').addEventListener('click', () => this._requestClose());

    const body = document.createElement('div');
    body.className = 'overlay-body';
    inner.appendChild(body);

    const powerRow = document.createElement('div'); powerRow.className = 'power-row';
    const powerBtn = document.createElement('div'); powerBtn.className = 'power-btn';
    powerBtn.innerHTML = `<ha-icon icon="mdi:power"></ha-icon>`;
    powerBtn.addEventListener('click', () => sendCmd(getHass(), cfg.entity, cmds.power));
    powerRow.appendChild(powerBtn);
    const sourceBtn = document.createElement('div'); sourceBtn.className = 'source-btn';
    sourceBtn.innerHTML = `<ha-icon icon="mdi:import"></ha-icon>`; sourceBtn.title = 'Source';
    sourceBtn.addEventListener('click', () => {
      if (sourceMode) { exitSource(); return; }
      if (numpadMode) exitNumpad();
      enterSource();
    });
    powerRow.appendChild(sourceBtn);
    body.appendChild(powerRow);

    const enterNumpad = () => {
      numpadMode = true; dpadWrap.innerHTML = ''; dpadWrap.appendChild(numGrid);
      dpadScene.classList.add('numpad-mode'); toggleBtn.classList.add('etv-hidden');
      cornerBtnEls.forEach(b => b.classList.add('etv-hidden'));
      mediaSection.classList.add('etv-hidden');
      appRowEl && appRowEl.classList.add('etv-hidden');
      applyFit();
    };
    const exitNumpad = () => {
      numpadMode = false; dpadWrap.innerHTML = ''; dpadWrap.appendChild(navSvg);
      dpadScene.classList.remove('numpad-mode'); toggleBtn.classList.remove('etv-hidden');
      cornerBtnEls.forEach(b => b.classList.remove('etv-hidden'));
      mediaSection.classList.remove('etv-hidden');
      appRowEl && appRowEl.classList.remove('etv-hidden');
      applyFit();
    };
    const enterSource = () => {
      sourceMode = true;
      if (numpadMode) exitNumpad();
      dpadWrap.innerHTML = ''; dpadWrap.appendChild(sourceGrid);
      dpadScene.classList.add('source-mode'); toggleBtn.classList.add('etv-hidden');
      cornerBtnEls.forEach(b => b.classList.add('etv-hidden'));
      mediaSection.classList.add('etv-hidden');
      appRowEl && appRowEl.classList.add('etv-hidden');
      applyFit();
    };
    const exitSource = () => {
      sourceMode = false; dpadWrap.innerHTML = ''; dpadWrap.appendChild(navSvg);
      dpadScene.classList.remove('source-mode'); toggleBtn.classList.remove('etv-hidden');
      cornerBtnEls.forEach(b => b.classList.remove('etv-hidden'));
      mediaSection.classList.remove('etv-hidden');
      appRowEl && appRowEl.classList.remove('etv-hidden');
      applyFit();
    };

    const dpadScene = document.createElement('div'); dpadScene.className = 'dpad-scene';
    const dpadWrap = document.createElement('div'); dpadWrap.className = 'dpad-wrap';
    const navSvg = buildSvgDpad(cmds, getHass, cfg.entity);
    const numGrid = buildNumpad(getHass, cfg.entity, exitNumpad, cfg.tv_type);
    const sourceGrid = buildSourceGrid(cfg, getHass, exitSource);
    dpadWrap.appendChild(navSvg); dpadScene.appendChild(dpadWrap);

    const toggleBtn = document.createElement('div'); toggleBtn.className = 'corner-btn corner-toggle';
    toggleBtn.innerHTML = `<ha-icon icon="mdi:numeric"></ha-icon>`;
    toggleBtn.title = 'Switch to number pad';
    toggleBtn.addEventListener('click', () => {
      if (sourceMode) exitSource();
      if (numpadMode) exitNumpad(); else enterNumpad();
    });
    dpadScene.appendChild(toggleBtn);

    const cornerBtnsData = [
      { cls: 'corner-btn corner-info', icon: 'mdi:information-outline', key: 'info' },
      { cls: 'corner-btn corner-back', icon: 'mdi:arrow-left',          key: 'back' },
      { cls: 'corner-btn corner-home', icon: 'mdi:home-outline',        key: 'home' },
    ];
    const cornerBtnEls = cornerBtnsData.map(({ cls, icon, key }) => {
      const btn = document.createElement('div'); btn.className = cls;
      btn.innerHTML = `<ha-icon icon="${icon}"></ha-icon>`;
      btn.addEventListener('click', () => sendCmd(getHass(), cfg.entity, cmds[key]));
      dpadScene.appendChild(btn); return btn;
    });
    body.appendChild(dpadScene);

    const mediaSection = document.createElement('div'); mediaSection.className = 'media-section';
    const volPill = document.createElement('div'); volPill.className = 'pill-wrap-vol';
    const volUp = document.createElement('div'); volUp.className = 'pill-half';
    volUp.innerHTML = `<ha-icon icon="mdi:volume-plus"></ha-icon><span>VOL +</span>`;
    volUp.addEventListener('click', () => sendCmd(getHass(), cfg.entity, cmds.volume_up));
    const volDiv = document.createElement('div'); volDiv.className = 'pill-divider';
    const volDown = document.createElement('div'); volDown.className = 'pill-half';
    volDown.innerHTML = `<ha-icon icon="mdi:volume-minus"></ha-icon><span>VOL −</span>`;
    volDown.addEventListener('click', () => sendCmd(getHass(), cfg.entity, cmds.volume_down));
    volPill.appendChild(volUp); volPill.appendChild(volDiv); volPill.appendChild(volDown);
    mediaSection.appendChild(volPill);
    const centreControls = document.createElement('div'); centreControls.className = 'centre-controls';
    const playBtn = document.createElement('div'); playBtn.className = 'pb-btn-wide';
    playBtn.innerHTML = `<ha-icon icon="mdi:play-pause"></ha-icon>`;
    playBtn.addEventListener('click', () => sendCmd(getHass(), cfg.entity, cmds.play));
    centreControls.appendChild(playBtn);
    const centreRow2 = document.createElement('div'); centreRow2.className = 'centre-row2';
    [{ key:'reverse', icon:'mdi:rewind' }, { key:'volume_mute', icon:'mdi:volume-off' }, { key:'forward', icon:'mdi:fast-forward' }]
      .forEach(({ key, icon }) => {
        const btn = document.createElement('div'); btn.className = 'pb-btn';
        btn.innerHTML = `<ha-icon icon="${icon}"></ha-icon>`;
        btn.addEventListener('click', () => sendCmd(getHass(), cfg.entity, cmds[key]));
        centreRow2.appendChild(btn);
      });
    centreControls.appendChild(centreRow2);
    mediaSection.appendChild(centreControls);
    const chPill = document.createElement('div'); chPill.className = 'pill-wrap-ch';
    const chUp = document.createElement('div'); chUp.className = 'pill-half';
    chUp.innerHTML = `<ha-icon icon="mdi:chevron-up"></ha-icon><span>CH +</span>`;
    chUp.addEventListener('click', () => sendCmd(getHass(), cfg.entity, cmds.channel_up));
    const chDiv = document.createElement('div'); chDiv.className = 'pill-divider';
    const chDown = document.createElement('div'); chDown.className = 'pill-half';
    chDown.innerHTML = `<ha-icon icon="mdi:chevron-down"></ha-icon><span>CH −</span>`;
    chDown.addEventListener('click', () => sendCmd(getHass(), cfg.entity, cmds.channel_down));
    chPill.appendChild(chUp); chPill.appendChild(chDiv); chPill.appendChild(chDown);
    mediaSection.appendChild(chPill);
    body.appendChild(mediaSection);

    let appRowEl = null;
    if (cfg.show_apps !== false) {
      appRowEl = buildAppRow(cfg, getHass);
      body.appendChild(appRowEl);
    }

    applyFit = () => {
      const winW = window.innerWidth;
      const winH = window.innerHeight;
      const availW = Math.max(220, winW - 24);
      const availH = Math.max(220, winH - 24);
      inner.style.width = OVERLAY_DESIGN_WIDTH + 'px';
      inner.style.transform = 'none';
      stage.style.width = OVERLAY_DESIGN_WIDTH + 'px';
      stage.style.height = 'auto';
      const naturalH = inner.offsetHeight;
      const scale = Math.max(0.5, Math.min(
        availW / OVERLAY_DESIGN_WIDTH,
        availH / naturalH,
        OVERLAY_MAX_SCALE
      ));
      inner.style.transform = `scale(${scale})`;
      stage.style.width = `${Math.round(OVERLAY_DESIGN_WIDTH * scale)}px`;
      stage.style.height = `${Math.round(naturalH * scale)}px`;
    };
    applyFit();

    const onViewportChange = () => applyFit();
    window.addEventListener('resize', onViewportChange);
    window.addEventListener('orientationchange', onViewportChange);
    this._removeViewportListeners = () => {
      window.removeEventListener('resize', onViewportChange);
      window.removeEventListener('orientationchange', onViewportChange);
    };
  }

  disconnectedCallback() {
    if (this._removeViewportListeners) this._removeViewportListeners();
    this._removeViewportListeners = null;
  }
}

customElements.define('easytv-overlay-el', EasyTVOverlayEl);

// ── Main Card ─────────────────────────────────────────────────────────────────

class EasyTVCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._overlayOpen = false;
    this._renderedName = null;
    this._renderedConfig = null;
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._config) return;

    const configChanged = this._renderedConfig !== this._config;
    if (!this.shadowRoot.querySelector('.etv-card') || configChanged) {
      this._buildCard();
      return;
    }

    const stateObj = hass?.states[this._config.entity];
    const name = this._config.name || stateObj?.attributes?.friendly_name || this._config.entity;
    if (name !== this._renderedName) {
      const el = this.shadowRoot.querySelector('.tv-name');
      if (el) el.textContent = name;
      this._renderedName = name;
    }
    if (this._config.card_type === 'tile') {
      const st = tvStatus(hass, this._config);
      const key = st.on + '|' + st.label;
      if (key !== this._renderedStatus) {
        const card = this.shadowRoot.querySelector('.compact-tile');
        const lbl = this.shadowRoot.querySelector('.tv-state');
        if (card) card.classList.toggle('is-on', st.on);
        if (lbl) lbl.textContent = st.label;
        this._renderedStatus = key;
      }
    }
  }

  setConfig(config) {
    if (!config.entity) throw new Error('EasyTV: entity is required');
    this._config = config;
    this._overlayOpen = false;
    HAPTICS_ON = config.haptics !== false;
    if (this.isConnected) this._checkHash();
  }

  // `overlay_hash: '#bedroom-remote'` opens the full remote whenever the URL
  // hash matches, so any button (navigate to the hash) can open it, the way
  // Bubble Card pop-ups work. Leaving the hash closes it again.
  connectedCallback() {
    if (!this._onHash) this._onHash = () => this._checkHash();
    window.addEventListener('hashchange', this._onHash);
    window.addEventListener('location-changed', this._onHash);
    this._checkHash();
  }

  disconnectedCallback() {
    if (this._onHash) {
      window.removeEventListener('hashchange', this._onHash);
      window.removeEventListener('location-changed', this._onHash);
    }
  }

  _checkHash() {
    const hash = this._config && this._config.overlay_hash;
    if (!hash) return;
    const want = hash.startsWith('#') ? hash : '#' + hash;
    // Defer so HA's router has updated location before we read it.
    setTimeout(() => {
      const match = window.location.hash === want;
      if (match && !this._overlayOpen && !document.querySelector('easytv-overlay-el')) {
        this._openOverlay();
        this._openedByHash = true;
      } else if (!match && this._overlayOpen && this._openedByHash) {
        this._closeOverlay();
      }
    }, 0);
  }

  static getConfigElement() { return document.createElement('easytv-card-editor'); }
  static getStubConfig()    { return { entity: '', name: '', tv_type: 'google_tv', card_type: 'single' }; }

  _buildCard() {
    const sr = this.shadowRoot;
    const cfg = this._config;
    const stateObj = this._hass?.states[cfg.entity];
    const name = cfg.name || stateObj?.attributes?.friendly_name || cfg.entity;
    const cardType = cfg.card_type || 'single';

    sr.innerHTML = '';
    applyStyleVars(this, cfg);

    const s = document.createElement('style');
    s.textContent = CARD_STYLES;
    sr.appendChild(s);

    sr.addEventListener('click', e => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;
      if (action === 'open-overlay') { haptic('light'); this._openOverlay(); return; }
      if (action === 'quick-action') {
        const cmds = buildCmds(this._config);
        const def  = QUICK_ACTION_DEFS[btn.dataset.qa];
        if (def) sendCmd(this._hass, this._config.entity, def.cmd(cmds));
      }
    });

    const extraCls = [
      cfg.no_button_background ? 'no-btn-bg'    : '',
      cfg.no_button_border     ? 'no-btn-border' : '',
    ].filter(Boolean).join(' ');

    const wrapper = document.createElement('div');

    const enabledSet  = new Set(cfg.compact_buttons !== undefined ? cfg.compact_buttons : DEFAULT_COMPACT_BUTTONS);
    const orderedKeys = (cfg.compact_button_order || DEFAULT_COMPACT_BUTTONS).filter(k => enabledSet.has(k));
    const makeBtn = (key, cls) => {
      const def = COMPACT_BUTTON_DEFS.find(b => b.key === key);
      if (!def) return '';
      return `<div class="${cls}" data-action="quick-action" data-qa="${key}" title="${def.label}"><ha-icon icon="${def.icon}"></ha-icon></div>`;
    };

    if (cardType === 'tile') {
      const st = tvStatus(this._hass, cfg);
      wrapper.innerHTML = `
        <div class="etv-card compact-tile ${st.on ? 'is-on' : ''}" data-action="open-overlay" title="Open remote">
          <div class="tv-icon-wrap"><ha-icon class="tv-icon" icon="${cfg.icon || 'mdi:television'}"></ha-icon></div>
          <div class="tv-info">
            <div class="tv-name">${name}</div>
            <div class="tv-state">${st.label}</div>
          </div>
        </div>`;
      this._renderedStatus = st.on + '|' + st.label;
    } else if (cardType === 'single') {
      const qaPillBtns = orderedKeys.map(k => makeBtn(k, 'qa-pill-btn')).join('');
      wrapper.innerHTML = `
        <div class="etv-card compact-single ${extraCls}">
          <div class="c-left">
            <div class="tv-icon-wrap">
              <ha-icon class="tv-icon" icon="mdi:television"></ha-icon>
            </div>
            <div class="tv-info">
              <div class="tv-name">${name}</div>
            </div>
          </div>
          <div class="c-actions">
            <div class="qa-pill">${qaPillBtns}</div>
            <button class="icon-btn" data-action="open-overlay" title="Open remote"><ha-icon icon="mdi:remote"></ha-icon></button>
          </div>
        </div>`;
    } else {
      const qaRowBtns = orderedKeys.map(k => makeBtn(k, 'd-qa-btn')).join('');
      wrapper.innerHTML = `
        <div class="etv-card compact-double ${extraCls}">
          <div class="d-top">
            <div class="d-top-left">
              <div class="tv-icon-wrap">
                <ha-icon class="tv-icon" icon="mdi:television"></ha-icon>
              </div>
              <div class="tv-info">
                <div class="tv-name">${name}</div>
              </div>
            </div>
            <button class="icon-btn" data-action="open-overlay" title="Open remote"><ha-icon icon="mdi:remote"></ha-icon></button>
          </div>
          <div class="d-actions">${qaRowBtns}</div>
        </div>`;
    }

    sr.appendChild(wrapper.firstElementChild);
    this._renderedName = name;
    this._renderedConfig = cfg;
  }

  _openOverlay() {
    if (this._overlayOpen) return;
    this._overlayOpen = true;
    const cfg      = this._config;
    const stateObj = this._hass?.states[cfg.entity];
    const name     = cfg.name || stateObj?.attributes?.friendly_name || cfg.entity;
    const getHass  = () => this._hass;
    const overlay  = document.createElement('easytv-overlay-el');
    document.body.appendChild(overlay);
    overlay.open(cfg, getHass, name);
    this._overlayEl = overlay;
    overlay.addEventListener('etv-close', () => this._closeOverlay());
  }

  _closeOverlay() {
    if (this._overlayEl) { this._overlayEl.remove(); this._overlayEl = null; }
    this._overlayOpen = false;
    if (this._openedByHash) {
      this._openedByHash = false;
      const hash = this._config && this._config.overlay_hash;
      const want = hash && (hash.startsWith('#') ? hash : '#' + hash);
      if (want && window.location.hash === want) {
        history.replaceState(history.state, '', window.location.pathname + window.location.search);
        window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: true } }));
      }
    }
  }

  getCardSize() { const t = this._config?.card_type; return t === 'double' || t === 'tile' ? 2 : 1; }
}

// ── Editor ────────────────────────────────────────────────────────────────────

class EasyTVCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._config  = {};
    this._activeTab = 'global';
  }

  set hass(hass) {
    this._hass = hass;
    this.shadowRoot.querySelectorAll('ha-entity-picker').forEach(p => { p.hass = hass; });
  }

  setConfig(config) {
    this._config = { ...config };
    this._render();
  }

  _switchTab(tab) {
    this._activeTab = tab;
    const sr = this.shadowRoot;
    sr.querySelectorAll('.etv-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
    sr.querySelectorAll('.etv-panel').forEach(p => p.classList.toggle('active', p.dataset.panel === tab));
  }

  _render() {
    const cfg = this._config;
    const sr  = this.shadowRoot;
    sr.innerHTML = '';

    const style = document.createElement('style');
    style.textContent = EDITOR_STYLES;
    sr.appendChild(style);

    // ── Tab bar
    const tabBar = document.createElement('div');
    tabBar.className = 'etv-tabs';
    const TABS = [
      { id: 'global',  label: 'Global',       icon: 'mdi:cog-outline' },
      { id: 'compact', label: 'Compact Card',  icon: 'mdi:view-headline' },
      { id: 'overlay', label: 'Overlay',       icon: 'mdi:remote-tv' },
    ];
    TABS.forEach(({ id, label, icon }) => {
      const tab = document.createElement('button');
      tab.className = 'etv-tab' + (this._activeTab === id ? ' active' : '');
      tab.dataset.tab = id;
      tab.innerHTML = `<ha-icon icon="${icon}"></ha-icon>${label}`;
      tab.addEventListener('click', () => this._switchTab(id));
      tabBar.appendChild(tab);
    });
    sr.appendChild(tabBar);

    // ── Panel container
    const panels = document.createElement('div');
    panels.className = 'etv-panels';

    // ════ GLOBAL PANEL ════
    const globalPanel = document.createElement('div');
    globalPanel.className = 'etv-panel' + (this._activeTab === 'global' ? ' active' : '');
    globalPanel.dataset.panel = 'global';
    globalPanel.innerHTML = `
      <div class="etv-section">
        <div class="section-title">Entity</div>
        <div class="field-wrap">
          <label>Remote entity (required)</label>
          <ha-entity-picker data-key="entity" allow-custom-entity></ha-entity-picker>
        </div>
        <div class="field-wrap">
          <label>Display name (optional)</label>
          <input class="etv-input" data-key="name" value="${cfg.name || ''}" placeholder="Living Room TV">
        </div>
      </div>
      <div class="etv-section">
        <div class="section-title">TV Preset</div>
        <div class="field-wrap">
          <label>TV type</label>
          <select class="etv-select" data-key="tv_type">
            ${['google_tv','roku','samsung','generic'].map(t =>
              `<option value="${t}"${(cfg.tv_type || 'google_tv') === t ? ' selected' : ''}>${t.replace('_',' ').replace(/\b\w/g, c => c.toUpperCase())}</option>`
            ).join('')}
          </select>
        </div>
        <div class="field-wrap" id="roku-mp-wrap" style="${(cfg.tv_type || 'google_tv') === 'roku' ? '' : 'display:none'}">
          <label>Roku media player entity</label>
          <ha-entity-picker data-key="media_player_entity" allow-custom-entity></ha-entity-picker>
        </div>
        <div class="field-wrap">
          <label>HDMI inputs in source menu</label>
          <input class="etv-input" data-key="hdmi_inputs" type="number" min="0" max="8" step="1" value="${cfg.hdmi_inputs !== undefined ? cfg.hdmi_inputs : 4}">
        </div>
      </div>
    `;
    panels.appendChild(globalPanel);

    // ════ COMPACT CARD PANEL ════
    const compactPanel = document.createElement('div');
    compactPanel.className = 'etv-panel' + (this._activeTab === 'compact' ? ' active' : '');
    compactPanel.dataset.panel = 'compact';
    compactPanel.innerHTML = `
      <div class="etv-section">
        <div class="section-title">Layout</div>
        <div class="field-wrap">
          <label>Card style</label>
          <select class="etv-select" data-key="card_type">
            <option value="single"${(cfg.card_type || 'single') === 'single' ? ' selected' : ''}>Single row</option>
            <option value="double"${cfg.card_type === 'double' ? ' selected' : ''}>Double row</option>
            <option value="tile"${cfg.card_type === 'tile' ? ' selected' : ''}>Tile (tap opens remote)</option>
          </select>
        </div>
      </div>
      <div class="etv-section">
        <div class="section-title">Button Style</div>
        <div class="toggle-row">
          <label>No button background</label>
          <ha-switch data-key="no_button_background"></ha-switch>
        </div>
        <div class="toggle-row">
          <label>No button border</label>
          <ha-switch data-key="no_button_border"></ha-switch>
        </div>
      </div>
      <div class="etv-section">
        <div class="section-title">Sub Buttons</div>
        <div style="font-size:11px;color:var(--secondary-text-color,rgba(255,255,255,0.5));margin-bottom:4px;">
          Toggle visibility and use &#x25B2;&#x25BC; to reorder buttons on the compact card.
        </div>
        <div id="btn-order-list" style="display:flex;flex-direction:column;gap:6px;"></div>
      </div>
    `;
    panels.appendChild(compactPanel);

    // ── Wire up sub-button order/visibility list
    {
      const enabledKeys = cfg.compact_buttons !== undefined
        ? [...cfg.compact_buttons]
        : [...DEFAULT_COMPACT_BUTTONS];
      const orderKeys = cfg.compact_button_order !== undefined
        ? [...cfg.compact_button_order]
        : [...DEFAULT_COMPACT_BUTTONS];
      const allInOrder = [
        ...orderKeys,
        ...DEFAULT_COMPACT_BUTTONS.filter(k => !orderKeys.includes(k)),
      ];
      const listEl = compactPanel.querySelector('#btn-order-list');
      const saveButtonConfig = () => {
        const rows = listEl.querySelectorAll('[data-btn-key]');
        const newOrder   = [...rows].map(r => r.dataset.btnKey);
        const newEnabled = [...rows].filter(r => r.querySelector('ha-switch').checked).map(r => r.dataset.btnKey);
        this._config = { ...this._config, compact_button_order: newOrder, compact_buttons: newEnabled };
        this._fireChange();
      };
      allInOrder.forEach(key => {
        const def = COMPACT_BUTTON_DEFS.find(b => b.key === key);
        if (!def) return;
        const row = document.createElement('div');
        row.dataset.btnKey = key;
        row.style.cssText = 'display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:8px;background:var(--secondary-background-color,rgba(255,255,255,0.04));border:1px solid var(--divider-color,rgba(255,255,255,0.08));';
        const iconEl = document.createElement('ha-icon');
        iconEl.setAttribute('icon', def.icon);
        iconEl.style.cssText = '--mdc-icon-size:18px;flex-shrink:0;color:var(--primary-text-color,#fff);';
        row.appendChild(iconEl);
        const labelEl = document.createElement('span');
        labelEl.textContent = def.label;
        labelEl.style.cssText = 'flex:1;font-size:13px;color:var(--primary-text-color,#fff);';
        row.appendChild(labelEl);
        const upBtn = document.createElement('button');
        upBtn.textContent = '\u25b2';
        upBtn.title = 'Move up';
        upBtn.style.cssText = 'background:none;border:none;color:var(--secondary-text-color,rgba(255,255,255,0.5));cursor:pointer;font-size:12px;padding:2px 5px;';
        upBtn.addEventListener('click', () => { const p = row.previousElementSibling; if (p) { listEl.insertBefore(row, p); saveButtonConfig(); } });
        row.appendChild(upBtn);
        const downBtn = document.createElement('button');
        downBtn.textContent = '\u25bc';
        downBtn.title = 'Move down';
        downBtn.style.cssText = 'background:none;border:none;color:var(--secondary-text-color,rgba(255,255,255,0.5));cursor:pointer;font-size:12px;padding:2px 5px;';
        downBtn.addEventListener('click', () => { const n = row.nextElementSibling; if (n) { listEl.insertBefore(n, row); saveButtonConfig(); } });
        row.appendChild(downBtn);
        const sw = document.createElement('ha-switch');
        sw.checked = enabledKeys.includes(key);
        sw.addEventListener('change', () => saveButtonConfig());
        row.appendChild(sw);
        listEl.appendChild(row);
      });
    }

    // ════ OVERLAY PANEL ════
    const overlayPanel = document.createElement('div');
    overlayPanel.className = 'etv-panel' + (this._activeTab === 'overlay' ? ' active' : '');
    overlayPanel.dataset.panel = 'overlay';
    overlayPanel.innerHTML = `
      <div class="etv-section">
        <div class="section-title">App Shortcuts</div>
        <div class="toggle-row">
          <label>Show app shortcuts</label>
          <ha-switch data-key="show_apps"></ha-switch>
        </div>
        <div style="font-size:11px;color:var(--secondary-text-color,rgba(255,255,255,0.5));margin-bottom:4px;">
          Toggle which app shortcuts appear.
        </div>
        <div id="app-order-list" style="display:flex;flex-direction:column;gap:6px;"></div>
      </div>
    `;
    panels.appendChild(overlayPanel);

    // ── Wire up app shortcut visibility list
    {
      const enabledApps = cfg.apps !== undefined ? [...cfg.apps] : [...DEFAULT_APPS];
      const listEl = overlayPanel.querySelector('#app-order-list');
      const saveAppConfig = () => {
        const on = [...listEl.querySelectorAll('[data-app-id]')]
          .filter(r => r.querySelector('ha-switch').checked)
          .map(r => r.dataset.appId);
        this._config = { ...this._config, apps: on };
        this._fireChange();
      };
      APP_SHORTCUTS.forEach(app => {
        const row = document.createElement('div');
        row.dataset.appId = app.id;
        row.style.cssText = 'display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:8px;background:var(--secondary-background-color,rgba(255,255,255,0.04));border:1px solid var(--divider-color,rgba(255,255,255,0.08));';
        const iconEl = document.createElement('ha-icon');
        iconEl.setAttribute('icon', app.icon);
        iconEl.style.cssText = `--mdc-icon-size:18px;flex-shrink:0;color:${app.fg || '#fff'};border-radius:4px;padding:2px;background:${app.bg || 'transparent'};`;
        row.appendChild(iconEl);
        const labelEl = document.createElement('span');
        labelEl.textContent = app.label;
        labelEl.style.cssText = 'flex:1;font-size:13px;color:var(--primary-text-color,#fff);';
        row.appendChild(labelEl);
        const sw = document.createElement('ha-switch');
        sw.checked = enabledApps.includes(app.id);
        sw.addEventListener('change', () => saveAppConfig());
        row.appendChild(sw);
        listEl.appendChild(row);
      });
    }

    sr.appendChild(panels);

    // Version badge
    const badge = document.createElement('div');
    badge.className = 'version-badge';
    badge.textContent = `EasyTV Card v${CARD_VERSION}`;
    sr.appendChild(badge);

    // ── Wire up entity pickers
    sr.querySelectorAll('ha-entity-picker[data-key]').forEach(picker => {
      picker.hass  = this._hass;
      picker.value = cfg[picker.dataset.key] || '';
      picker.addEventListener('value-changed', e => {
        this._config = { ...this._config, [picker.dataset.key]: e.detail.value || undefined };
        if (picker.dataset.key === 'tv_type') {
          const wrap = sr.querySelector('#roku-mp-wrap');
          if (wrap) wrap.style.display = e.detail.value === 'roku' ? '' : 'none';
        }
        this._fireChange();
      });
    });

    // ── Wire up switches (global/overlay toggles only — compact buttons handled above)
    const switchDefaults = {
      no_button_background: false,
      no_button_border:     false,
      show_apps:            true,
    };
    sr.querySelectorAll('ha-switch[data-key]').forEach(sw => {
      const key = sw.dataset.key;
      sw.checked = cfg[key] !== undefined ? !!cfg[key] : !!switchDefaults[key];
      sw.addEventListener('change', () => {
        this._config = { ...this._config, [key]: sw.checked };
        this._fireChange();
      });
    });

    // ── Wire up text inputs & selects
    sr.querySelectorAll('.etv-input[data-key], .etv-select[data-key]').forEach(el => {
      el.addEventListener('change', () => {
        const val = el.value || undefined;
        this._config = { ...this._config, [el.dataset.key]: val };
        if (el.dataset.key === 'tv_type') {
          const wrap = sr.querySelector('#roku-mp-wrap');
          if (wrap) wrap.style.display = el.value === 'roku' ? '' : 'none';
        }
        this._fireChange();
      });
    });
  }

  _fireChange() {
    this.dispatchEvent(new CustomEvent('config-changed', {
      detail: { config: this._config }, bubbles: true, composed: true,
    }));
  }
}

customElements.define('easytv-card',        EasyTVCard);
customElements.define('easytv-card-editor', EasyTVCardEditor);

window.customCards = window.customCards || [];
window.customCards.push({
  type: 'easytv-card',
  name: 'EasyTV Card',
  description: 'Sleek TV remote card for Home Assistant',
  preview: false,
});

console.info(
  '%c EasyTV Card v' + CARD_VERSION + ' ',
  'color:#fff;background:#1976d2;font-weight:bold;border-radius:4px;padding:2px 6px;'
);
