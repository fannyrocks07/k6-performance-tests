# k6 Performance Tests

![Smoke](https://github.com/fannyrocks07/k6-performance-tests/actions/workflows/smoke.yml/badge.svg)

Smoke, load and spike tests for [QuickPizza](https://quickpizza.grafana.com), a demo app built by Grafana for practicing k6.

| Test  | Question it answers             | Peak users | p(95) limit |
| ----- | ------------------------------- | ---------- | ----------- |
| Smoke | Does it work with minimal load? | 2          | 300 ms      |
| Load  | Does it hold normal traffic?    | 10         | 300 ms      |
| Spike | Does it survive a sudden jump?  | 20         | 1000 ms     |

## Run

```bash
k6 run tests/smoke.js
PERF_BASE_URL=https://example.com k6 run tests/load.js
```

## Baseline

Single local run, December 2026. Limits were set from these numbers.

| Test  | Requests | Median | p(95)  | Errors |
| ----- | -------- | ------ | ------ | ------ |
| Smoke | 54       | 86 ms  | 132 ms | 0%     |
| Load  | 765      | 84 ms  | 109 ms | 0%     |
| Spike | 514      | 88 ms  | 446 ms | 0%     |

During the spike the median barely moved, but p(95) grew about four times: most users noticed nothing, a few waited much longer.

## Decisions

- **Low load on purpose.** QuickPizza is shared. Only test systems you have permission to load.
- **Failed checks fail the run** through a threshold; k6 only counts them by default.
- **A spike may be slower, but not broken:** the time limit is relaxed, the error limit is not.