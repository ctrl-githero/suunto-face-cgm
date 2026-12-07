# Suunto Core Like

A Suunto Core / Ambit-style watchface for Pebble Time 2 (emery) and Pebble Round 2 (gabbro).

Large dot-matrix time digits, two looks — the pale Core LCD and the black Ambit — and four rotating lower pages:

- **DATE** — the classic Suunto lower display
- **WEATHER** — condition icon, current / high / low temperature, humidity, wind
- **TREND** — temperature trend graph for the last hours
- **FIT** — steps against your goal, distance, calories, sleep, HRV

Data is real only: weather from the Pebble Weather plugin (Open-Meteo fallback), activity and health from the watch.

## Optional color (v0.9.8)

Pure black-and-white is the default and stays exactly as it was. Two settings add color only if you want it:

- **Trend Area Fill** — fills the area under the TREND graph in cobalt blue
- **Color Accents** — semantic color for the weather icon, the FIT progress bar (blue in progress, green at goal), TREND peak/valley markers, and low-battery / high-heart-rate / disconnected alerts

## Build

Pebble SDK 3 with Clay configuration:

```
pebble build
```

Published on the RePebble store as "Suunto Core Like".

## Credits

The raise-to-wake detection in this watchface is adapted from [Raise to Wake](https://github.com/lucaboox/pebble-raise-to-wake) by Lucaboox (MIT License), which is itself based on [pebble_backlight](https://github.com/rajid/pebble_backlight) by rajid. Thank you to both authors for publishing their work. The original MIT license text is included in the source code.
