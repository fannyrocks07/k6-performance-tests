# k6 Performance Tests

![Smoke](https://github.com/fannyrocks07/k6-performance-tests/actions/workflows/smoke.yml/badge.svg)

Smoke, load and spike tests for [QuickPizza](https://quickpizza.grafana.com), a demo app built by Grafana for practicing k6.

| Test  | Question it answers             | Peak users | p(95) limit |
| ----- | ------------------------------- | ---------- | ----------- |
| Smoke | Does it work with minimal load? | 2          | 500 ms      |
| Load  | Does it hold normal traffic?    | 10         | 500 ms      |
| Spike | Does it survive a sudden jump?  | 20         | 1000 ms     |

## Run

```bash
k6 run tests/smoke.js
PERF_BASE_URL=https://example.com k6 run tests/load.js
```

## Baseline

Two local runs, December 2026. Every run finished with 0% errors.

| Test  | p(95), run 1 | p(95), run 2 |
| ----- | ------------ | ------------ |
| Smoke | 132 ms       | 147 ms       |
| Load  | 109 ms       | 222 ms       |
| Spike | 446 ms       | 181 ms       |

The first run suggested that the spike made p(95) about four times slower. The second run did not repeat it, so I do not treat it as a finding. With two runs against a public site, network noise can be larger than the effect being measured.

Limits leave room for that noise. They should be tightened after more runs.

## Decisions

- **Low load on purpose.** QuickPizza is shared. Only test systems you have permission to load.
- **Failed checks fail the run** through a threshold; k6 only counts them by default.
- **A spike may be slower, but not broken:** the time limit is relaxed, the error limit is not.
