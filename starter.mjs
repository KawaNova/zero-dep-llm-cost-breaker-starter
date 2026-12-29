/**
 * Minimal zero-dependency starter for LLM token cost estimation and
 * string-aware balanced JSON extraction (Node 18+ ESM).
 *
 * Educational starter under the MIT License. For the full production kit
 * (Memory/File/KV REST CostBreaker, schema validator, 36-case regression runner,
 * baseline diff CLI, TypeScript .d.ts types & 6-page PDF guide), see README.md.
 */

export function estimateCostUsd(rate, inputTokens, outputTokens) {
  if (!rate || typeof rate.inputPer1M !== "number" || typeof rate.outputPer1M !== "number") {
    throw new Error("rate must include numeric inputPer1M and outputPer1M fields.");
  }
  const inCost = (Math.max(0, Number(inputTokens) || 0) / 1_000_000) * rate.inputPer1M;
  const outCost = (Math.max(0, Number(outputTokens) || 0) / 1_000_000) * rate.outputPer1M;
  return Number((inCost + outCost).toFixed(8));
}

export function extractBalancedJson(rawText) {
  if (typeof rawText !== "string") {
    return { ok: false, error: "Expected string input." };
  }
  const trimmed = rawText.trim();
  if (!trimmed) {
    return { ok: false, error: "Empty input string." };
  }

  // 1. Direct JSON fast path
  try {
    return { ok: true, value: JSON.parse(trimmed), source: "direct" };
  } catch {
    // Fall through to balanced scanner
  }

  // 2. String-aware balanced {...} / [...] scanner for prose-wrapped replies
  for (let i = 0; i < trimmed.length; i++) {
    const open = trimmed[i];
    if (open !== "{" && open !== "[") continue;
    const stack = [open === "{" ? "}" : "]"];
    let inString = false;
    let escape = false;

    for (let j = i + 1; j < trimmed.length; j++) {
      const ch = trimmed[j];
      if (inString) {
        if (escape) escape = false;
        else if (ch === "\\") escape = true;
        else if (ch === '"') inString = false;
        continue;
      }
      if (ch === '"') inString = true;
      else if (ch === "{") stack.push("}");
      else if (ch === "[") stack.push("]");
      else if (ch === stack[stack.length - 1]) {
        stack.pop();
        if (stack.length === 0) {
          try {
            return { ok: true, value: JSON.parse(trimmed.slice(i, j + 1)), source: "balanced" };
          } catch {
            break;
          }
        }
      }
    }
  }

  return { ok: false, error: "No valid JSON object or array found." };
}
