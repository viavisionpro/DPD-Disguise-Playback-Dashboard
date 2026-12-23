Disguise Playback Dashboard — native Plugin 0.5.23

INSTALL
Extract DPD-0.5.23 into your project's Plugins folder. Close DPD and move the
previous DPD plugin folder from Plugins to avoid duplicate entries. Open the
project and choose DPD - Plugin from Designer's Plugins menu.

No JSON editing, runtime installation or separate server is needed. Director and
transports are detected automatically. With multiple transports, choose the main
one once; the project remembers it. Change it later in Diagnostics (D).

VIEWS
Compact opens inside Designer GUI, including layer colours from Designer's
Layer Colour Rules. Advanced and Simple are available through Designer's web
interface in a browser: open the Director's IP address, then select DPD - Plugin.
Advanced is the browser default; the footer switches between Advanced and Simple.

PERFORMANCE / DIAGNOSTICS
On Designer r34.2.3, video and track catalogue subscriptions send compact
JSON. DPD restores the timing and resource references and
matches layer names by UID.
Compact loads section annotations when Diagnostics is open. Closing Diagnostics
pauses its annotation requests.
On Designer r34.2.3, 0.5.17 groups the verified transport, active-layer,
media catalogue and FPS properties. Video timing and colours use individual
subscriptions. A rejected group or missing initial value restores individual
subscriptions on that connection.
0.5.15 releases temporary layer rows even when the WebView declines to start
an animation. On Designer builds with live Notes, transport settings arrive
through Live Update. The list of transports refreshes every five seconds and
immediately when the saved choice changes. Notes REST remains available if the
stream is unavailable or stale.
0.5.14 resolves filenames once per visible clip and version via Designer's
read-only API and uses the resource name if a unique file is unavailable. This
replaces the expensive whole-project filename subscription. The saved transport
selection is reused when notes return the same fields in a different order.
Compact starts at width 800 with initial height 285 and minimum size 760 × 307.
Performance Probe02 separately records automatic timestamped metrics for diagnosis.
Version, duration and preview metadata refresh every 5 seconds. Reopen the
dashboard after replacing a file in place without changing its clip version.
The Event log is kept in memory (last 1,000 lines). Use Copy log in the web
launcher's Diagnostics to copy that window's log. Copy browser link gives you an
address you can open in a browser tab. Save log downloads that tab's log.
The approx sign means timing is based on timeline/layer bounds, as for stills.

Designer r31+ is the target. The earlier window/colour behavior was confirmed
on r33.2.4; the processing improvement was measured locally, not as host FPS.
DPD monitors playback and does not control it. Diagnostics opens in the current
page. Native height resizing is still allowed by Designer.

GPL-3.0-only: docs/LICENSE. Copyright 2026 Vladimir Zakharov / viavision.pro.
Vue MIT license: docs/VUE-LICENSE.txt.
