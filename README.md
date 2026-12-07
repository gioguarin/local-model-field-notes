# Local Model Field Notes

Static research site for **Local Model Field Notes** — measurements and evaluations of
models running on local hardware. Study 02, this site, covers a DGX Spark (GB10, 128 GB)
in a friend's lab. Study 01, *Fifty hours with uncensored local models*, is published
separately at <https://gioguarin.github.io/fifty-hours/> and is unchanged.

- `index.html` — overview: the ladder, what improved, at-a-glance scoreboard
- `study-01/index.html` — the Fifty Hours article, merged unchanged
- `data.html` — every score in one table, with a CSV
- `throughput.html` — decode, prefill, TTFT, concurrency
- `security.html` — 14-task authorized-CTF evaluation
- `method.html` — protocol, caveats, reproduction notes

Everything is plain HTML, CSS and JS with inline SVG charts. No frameworks, no
external fonts or images, no build step at deploy time.

**Data policy.** The site publishes measured aggregates and curated examples only.
Raw run logs, model file manifests and access credentials are not published.

Measured 2026-12-06. Text and charts: CC BY 4.0.
Live: <https://gioguarin.github.io/local-model-field-notes/>
