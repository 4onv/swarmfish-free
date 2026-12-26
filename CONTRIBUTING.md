# Contributing to SwarmFish Free

Thanks for helping. This project stays free, original, and dependency-free.

## Ground rules

- Python stdlib only. No API keys, no network calls, no telemetry.
- Simulated agents are not customers. Never add copy that presents results as forecasts, testimonials, or traction.
- Keep `assumptions` and `real_evidence` separate in configs and reports.
- Original code only — do not copy MiroFish or other AGPL code.

## Setup

```sh
git clone https://github.com/pro451/swarmfish-free
cd swarmfish-free
python3 tests/test_swarm.py
python3 scripts/swarm.py --config examples/aegis.json --agents 500 --out-dir out
```

## Good areas to contribute

See [docs/GOOD_FIRST_ISSUES.md](docs/GOOD_FIRST_ISSUES.md): persona packs for other markets, example configs, clearer objection wording, accessibility of the Markdown report, config validation messages.

## Pull requests

- One change per PR, with a test if behaviour changes.
- Run `python3 tests/test_swarm.py` before opening.
- Explain what real-world objection/test your change helps design — simulation alone is not proof.
