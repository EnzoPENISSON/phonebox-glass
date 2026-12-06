<p align="center"><img src="agent/PhoneBox.Agent/phonebox.ico" width="72" alt="PhoneBox Glass icon"></p>

<h1 align="center">PhoneBox Glass</h1>

<p align="center"><b>An old Android phone or tablet as a desk panel for your computer, with a glass look and a
renderer tuned for hardware that has no usable GPU.</b><br>
PC stats, music, AI coding sessions and touch controls over USB or Wi-Fi. Windows, Linux and macOS.</p>

<p align="center">
  <a href="#install-from-source"><b>Install</b></a> ·
  <a href="#whats-different-in-this-fork"><b>What's different</b></a> ·
  <a href="#credits-and-licence"><b>Credits</b></a> ·
  <a href="https://buymeacoffee.com/enzop2503o"><b>☕ Buy me a coffee</b></a>
</p>

PhoneBox Glass is a fork of [PhoneBox](https://github.com/ersinkoc/phonebox) by Ersin KOÇ. It keeps everything the
original does (a full-screen Android app, a small desktop agent, a browser-based layout editor with **153 widgets** and
**31 templates**) and changes three things: how the panel looks, how fast it runs on old tablets, and how much it shows
you on day one.

<table>
  <tr>
    <td width="34%" align="center"><img src="docs/screenshots/glass-tablet.png" alt="The panel upright on an old tablet without a GPU: clock and weather, a GPU card, now playing, CPU, GPU, RAM and network tiles with charts, and a floating tab bar"></td>
    <td width="66%" align="center"><img src="docs/screenshots/glass-panel.png" alt="The panel in landscape with a GPU: see-through glass tiles over a dark wallpaper and a frosted tab bar"><br><br>
      <img src="docs/screenshots/glass-settings.png" alt="The agent's settings page: a floating glass sidebar, the page list and the layout editor"></td>
  </tr>
  <tr>
    <td align="center"><sub>A 2015 Galaxy Tab E, upright: solid glass, drawn by the CPU</sub></td>
    <td align="center"><sub>Landscape with a GPU: real glass · the agent's settings page and layout editor</sub></td>
  </tr>
</table>

<p align="center"><img src="docs/screenshots/glass-agent.png" width="900" alt="The desktop agent's settings page on a real computer: the glass sidebar, the page list and the layout editor of the Home page"><br>
<sub>The desktop agent's settings page (http://127.0.0.1:8765) on a real computer.</sub></p>

<sub>The tablet capture and the agent capture come from a real setup, with the computer's name, the town, the song and
its cover replaced (and any address, user name or key hidden); the other two come from the web demo, which only has
made-up data.</sub>

## What's different in this fork

### A glass look, by default

The panel and the settings page share a new **Glass** theme, after the glass of current iPhones and iPads:

- **Panel:** true black, tiles with large continuous corners and a crisp rim, bold tight type, grey sentence-case
  labels with a coloured dot per metric, plain transport controls, and the system colours for each metric.
- **Navigation:** a **floating capsule tab bar** at the foot of the screen (icon over a short name, the current page
  under a lens, the overview as a round key at the end). With a single page it shrinks to that round key in the
  corner, so the widgets keep the whole screen. It replaces the strip of dots or the side bar, which cost a lot of
  room on an upright tablet.
- **Two tiers.** Where the WebView has a GPU you get real glass: a wallpaper, see-through tiles with a bright rim
  and a highlight along the top edge, and a frosted tab bar. Where it has none you get *solid glass*, the same shapes
  drawn opaque, because translucency is what makes a CPU-drawn panel slow (see below).
- **Settings page** (http://127.0.0.1:8765): frosted cards and a floating glass sidebar over a soft wallpaper,
  capsule buttons and segmented controls, iOS-style switches, large titles; light and dark follow your system.

The earlier looks (Default, AMOLED, Midnight, Warm, Graphite, White, Instrument, Terminal) are still under
**Settings → General → Display → Theme**.

### Fast on old tablets without a GPU

Recent Android System WebViews no longer use OpenGL ES 2.0–only GPUs (a Mali-400, as in a Galaxy Tab E), so the
whole panel is drawn by the CPU. Measured on such a tablet, idle on the home page:

| | Before | After |
|---|---|---|
| WebView renderer CPU | ~107 % of a core | ~35 % |
| Time to draw a frame | 344 ms | 23–45 ms |
| Page swipe, median / 90th-percentile frame | 750–850 / 900 ms | 150 / 200 ms |

What changed (the panel detects such a WebView itself and only changes its behaviour there; phones with a GPU are
untouched):

- The full-screen **ambient glow** behind the widgets is left out: it cost ~300 ms on every frame.
- The **media progress bar** moves once a second, with the clock, instead of four times a second from two places.
- A stream **"open" signal lost at start-up** on a slow device no longer leaves the panel polling the computer every
  second next to the live stream (this fix applies everywhere).
- Unchanged **song text** is no longer rewritten every second (everywhere).
- **Charts** are drawn as SVG: such a WebView draws into a `<canvas>` but never shows it, so the metric charts used
  to stay blank.
- The **tab bar** is positioned so the same WebView paints it at its real size.

Rules of thumb for anyone theming the panel for these devices, from the measurements: a solid 1 px border is free;
a translucent border, an inset highlight, a text shadow or a gradient fill doubles or triples a frame; anything
see-through over a full-screen background costs about 13×.

### One page to start

A fresh install starts with the **Home** page only (clock and weather, now playing, CPU, GPU, RAM and network).
Every other template is a click away in the layout editor (**Pages → New page**).

### Smaller things

- The GPU card says **Fan stopped** instead of "Fan 0 rpm" when a card rests in its zero-RPM mode (AMD and most
  others stop their fans when cool).
- The "all pages" overview keeps each page in the screen's shape, also when there is only one.

## Install from source

This fork has no release builds yet. The original project's `setup.ps1` / `setup.sh` one-liners install the
**original** PhoneBox, not this fork.

You need the [.NET 10 SDK](https://dotnet.microsoft.com/download) for the agent, and JDK 17–21 with the Android SDK
(platform 35) for the phone app.

**Desktop agent (Windows):**

```powershell
git clone <this repository's URL> phonebox-glass
cd phonebox-glass
.\scripts\install.ps1            # builds the agent, installs it in %LOCALAPPDATA%\PhoneBox\app and starts it
.\scripts\install.ps1 -Apk       # also builds and installs the Android app over USB (adb)
```

Linux and macOS: `./scripts/install.sh` does the same.

**Android app by hand:**

```sh
cd android
./gradlew assembleDebug
adb install -r app/build/outputs/apk/debug/app-debug.apk
```

Then open <http://127.0.0.1:8765>, connect the phone over USB (USB debugging on) or pair it over Wi-Fi, and arrange
your pages. Your settings live in `%APPDATA%\PhoneBox\config.json` (Windows), `~/.config/PhoneBox` (Linux) or
`~/Library/Application Support/PhoneBox` (macOS); updating the agent keeps them.

> A debug build of the app is signed with your own debug key, so Android won't install it over the original app:
> uninstall that first (which resets the app's own settings and pairing on the phone).

The [installation guide](docs/SETUP.md), the [user guide](docs/GUIDE.md) and the
[development guide](docs/DEVELOPMENT.md) come from the original project and still apply.

## Development

- Panel (HTML/CSS/JS, runs in the Android WebView): `android/app/src/main/assets/www`. The Glass theme is
  `theme-glass.css`; the no-GPU detection is at the top of `compat.js`.
- Desktop agent (.NET 10): `agent/PhoneBox.Agent`, tests in `agent/PhoneBox.Agent.Tests` (`dotnet test`).
- Browser tests of the panel and settings page against the web demo: `tools/ui-tests` (Playwright).
- Web demo with made-up data: `python tools/pages/build.py .ui-site`, then serve `.ui-site`.

To profile the panel on a device: enable USB debugging, `adb forward tcp:9222 localabstract:webview_devtools_remote_<pid>`,
and use Chrome DevTools (or `adb shell dumpsys gfxinfo net.oxog.phonebox.deskpanel` for frame times).

## Support

If PhoneBox Glass brought an old tablet back to life on your desk, you can
[buy me a coffee](https://buymeacoffee.com/enzop2503o). To support the original PhoneBox, see
[its project page](https://github.com/ersinkoc/phonebox#sponsor).

## Credits and licence

PhoneBox Glass is built on [PhoneBox](https://github.com/ersinkoc/phonebox) by **Ersin KOÇ** and its contributors;
almost all of the code here is theirs. Please report problems with the original features to the original project,
and problems with the glass look or the tablet performance work here.

MIT licence, as the original: see [LICENSE](LICENSE). Third-party notices are in
[agent/PhoneBox.Agent/THIRD-PARTY-NOTICES.txt](agent/PhoneBox.Agent/THIRD-PARTY-NOTICES.txt).
