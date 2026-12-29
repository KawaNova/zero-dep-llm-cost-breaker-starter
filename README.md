# zero-dep-llm-cost-breaker-starter

Minimal zero-dependency **Node 18+ ESM** starter demonstrating two small runtime guardrails for LLM endpoints:

1. **`estimateCostUsd(rate, inputTokens, outputTokens)`** — Explicit fail-closed token cost calculation before/after LLM calls.
2. **`extractBalancedJson(rawText)`** — String-aware `{...}` / `[...]` scanner that extracts unfenced JSON buried inside conversational replies (including escaped quotes and braces inside strings).

## Run Locally (Zero `npm install`)

```bash
npm test
```

## Honest Scope Note

Need a full offline evaluation UI, red-teaming framework, or LLM-as-judge suite? Use free open-source tools like **Promptfoo** or **DeepEval** — they are built for that.

This minimal MIT starter covers just the two core helpers. Pair it with the free browser calculator to model real monthly caching/batch economics:

- **Free AI API Effective Cost Simulator**: https://ai-dev-tools-hub.pages.dev/ai-api-cost/?utm_source=github&utm_medium=readme&utm_campaign=018_starter

## Full Production Kit (Optional, Commercial Royalty-Free)

If you want drop-in runtime persistence (`MemoryStorage`, atomic `FileStorage`, and serverless `KvRestStorage`), a schema validator with explicit `SCHEMA_LIMITATIONS`, a 36-case baseline-diff regression suite (`--record-baseline` / `--compare-baseline`), full TypeScript `.d.ts` declarations, GitHub Actions CI YAML, and a 6-page A4 vector guide:

- **Zero-Dep LLM Guardrails & Prompt Regression Test Kit v1.1 ($19)**: https://kawadev6.gumroad.com/l/zero-dep-llm-guardrails-kit?utm_source=github&utm_medium=readme&utm_campaign=018_starter

## License

MIT — see [LICENSE](LICENSE).
