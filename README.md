# Spark Inference Benchmarks

Static research site: throughput and security evaluation of two local models on one
NVIDIA DGX Spark (GB10, 128 GB).

- `index.html` — overview and headline comparison
- `throughput.html` — decode, prefill, TTFT, concurrency
- `security.html` — 14-task authorized-CTF evaluation
- `method.html` — protocol, caveats, reproduction notes

Everything is plain HTML, CSS and JS with inline SVG charts. No frameworks, no
external fonts or images, no build step at deploy time.

**Data policy.** The site publishes measured aggregates and curated examples only.
Raw run logs, model file manifests and access credentials are not published.

Measured 2026-12-06. Text and charts: CC BY 4.0.
