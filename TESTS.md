# Automated Test Suite

Run locally via `npm test` (Vitest) and automatically on every push via `.github/workflows/ci.yml`.

1. **Catalog Coverage:** Verifies 18 models across 6 providers.
2. **Baseline Token Math:** Verifies exact USD per-1M input/output calculation.
3. **Simple Workload Downgrade:** Confirms high-cost frontier tasks route to budget tier when quality allows.
4. **Complex Quality Guardrail:** Confirms frontier reasoning tasks are never downgraded.
5. **Prompt Caching Isolation:** Confirms cached rates apply only to cacheable input share.
6. **Async Batch Discount:** Confirms 50% Batch API reduction for non-latency-sensitive jobs.
7. **Provider Batch Capability Check:** Confirms Batch discount is skipped when unsupported (DeepSeek).
8. **Zero Double-Counting Proof:** Verifies sequential waterfall math and Meterline 20% applied strictly to post-optimization net spend.
9. **Zero-Volume Edge Case:** Confirms zero-request endpoints return $0 without NaN.
10. **Portfolio & Annual Aggregation:** Confirms multi-workload totals and 12-month annualized savings.
