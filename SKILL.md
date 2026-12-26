---
name: swarmfish-free
description: Free original swarm-simulated customers — persona agents run exposure/interest/trial/pay rounds with social influence. Use to stress-test an idea's pricing/objections before a real test. No API keys, no network, stdlib only. Simulated, never customers/forecast.
---

# SwarmFish Free

Original code, MIT. Not a copy of MiroFish or any AGPL project.

## Run

```sh
python3 scripts/swarm.py --config examples/aegis.json --agents 500 --seed 20261226 --prices 5,9,12,19 --out-dir out
```

## Workflow

1. Ground scores in real evidence first; write `assumptions` and dated `real_evidence` into the config.
2. Run base price + a price sweep, same seed. Read objections by segment, not just headline paying %.
3. Turn top objections into a real $0 test with pre-set thresholds and a date.
4. Re-run only when real evidence changes a score.

## Honesty

Simulated agents are NOT customers: never quote paying %/MRR as forecast, traction, testimonial, or investor material. No invented users/revenue/reviews.
