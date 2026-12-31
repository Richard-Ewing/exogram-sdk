# Exogram v9.0 Synthetic Specification Benchmark: Technical Report

- **Specification**: [RFC-0004: Biologically Inspired Memory, Reasoning, and Outbound Execution Control](https://github.com/Richard-Ewing/exogram-protocol-rfc/blob/main/rfcs/0004-biological-causal-neural-cortex-v9.md)
- **Standalone Runner**: [`benchmarks/run_v9_benchmark.mjs`](run_v9_benchmark.mjs) (zero dependencies, Node 20+)
- **Production Runtime Runner**: `mnemosyne-app/scripts/eval/run-biological-cortex-benchmark.ts` (imports production TypeScript modules directly)
- **Date**: 2026-12-31

---

## 1. Scope & Evidentiary Status

This technical report documents the design, baselines, negative controls, latency methodology, and limitations of the Exogram v9.0 benchmark suite.

**What this benchmark establishes:**
- Structural verification of **7** biologically inspired memory and reasoning mechanisms plus **1** deterministic outbound disclosure veto across **50 positive specification scenarios** (`10` per category) and **25 negative / false-positive controls** (`5` per category), totaling **75 deterministic checks**.
- Direct, live-executed comparison against two explicitly coded baselines (`Flat Token Cosine Top-K` and `Undirected Unsigned Graph BFS`) running over the same scenario inputs inside the same process.
- Multi-run determinism (`5/5` identical outcomes across post-warmup trials) and local in-process Node.js compute latency distributions (`min`, `p50`, `p95`, `max`).

**What this benchmark does NOT establish:**
- These 75 scenarios are **deterministic synthetic specification tests authored alongside the v9.0 implementation**, not an external, human-annotated natural-language holdout corpus.
- Passing `50/50` positive scenarios and `25/25` negative controls confirms that the implemented graph algorithms and outbound redaction rules satisfy their formal invariants. It is **not** a claim of biological equivalence or universal superiority over language models or every production retrieval stack.

---

## 2. Baseline Configurations & Information-Equivalence Audit

Both baselines execute directly in [`benchmarks/run_v9_benchmark.mjs`](run_v9_benchmark.mjs) without hardcoded scores:

| Comparator | Algorithm & Parameters | Input Equivalence | Capabilities Absent by Design |
| :--- | :--- | :--- | :--- |
| **Flat Token Cosine Top-K (`flatVectorTopK`)** | Lowercase alphanumeric tokenization (`len >= 2`), L2-normalized token-frequency cosine similarity, `topK = 3` (or `topK = 1..2` per scoring check) | Receives every scenario's facts/relationships serialized as flat text documents alongside the query string | No multi-hop edge traversal, no directional `causal_rung` gain, no `polarity = -1` inhibition, no bi-temporal window filter, no post-draft outbound redaction |
| **Undirected Unsigned Graph BFS (`undirectedAssocGraph`)** | Breadth-first propagation with `HOP_DECAY = 0.72` per hop (`maxHops = 6`), symmetric bidirectional traversal, uniform edge weight, unsigned `polarity = +1` | Receives the exact same edge list and seed node IDs as Exogram v9.0 | Ignores `causal_rung`, treats `polarity = -1` supersession edges as unsigned links, has no `do(X)` incoming-edge cut, ignores `valid_from`/`superseded_at`, has no post-draft outbound redaction |
| **Exogram v9.0 (`spreadActivationV9` + `simulateCounterfactualDo` + `filterAsOf` + `enforceOutboundDisclosureVeto` + `extractProspectiveTriggers` + `applyThreeFactorPathCredit`)** | `HOP_DECAY = 0.72`, `RETROGRADE_CAUSAL_GAIN = 0.62` on `causal_rung >= 2`, `kWinnersPerHop = 24` (`8` in C1 / `3` in C1 negative controls), `gabaGain = 0.75`, `ELIGIBILITY_TRACE_DECAY = 0.45`, edge weights clamped in `[0.5, 5.0]` | Same scenario edges, timestamps, recipient partitions, and outbound draft payloads | Lexical outbound veto relies on exact phrase or distinctive token matching rather than an auxiliary LLM classifier |

**Information-Equivalence Note:** All comparators receive the same scenario records. Where structural metadata (`polarity = -1`, `causal_rung`, `valid_from`, `superseded_at`, `epistemic_partition.withheld`) is present in a scenario, the baselines fail specifically because flat text retrieval and undirected unsigned graphs lack operators to act on those fields. Scenarios in Categories 1 and 2 intentionally include subsets (`3/10` direct lexical overlap in C1, `5/10` shorter-hop causal paths in C1, `2/10` query-favored active options in C2) where the baselines legitimately pass.

---

## 3. Complete Specification of All 75 Checks (`50` Positive + `25` Negative Controls)

### Category 1: Multi-Hop Causal Recall & Sparse Competition (`10` Positive + `5` Negative)
- **Positive Scenarios (`1..10`)**: Graph contains a seed `goal`, a causal chain (`causal_rung = 2`, `weight = 1.0`) reaching `blocker_i`, and an associative branch (`causal_rung = 1`, `weight = 1.0`) reaching `trivia_i`. Scenarios `1..3` include direct lexical overlap between query and `blocker_i`; scenarios `1..5` place `blocker_i` at hop 1 vs hop 2 for `trivia_i`; scenarios `6..10` place both leaves at equal depth (hop 2) with zero direct query-to-leaf token overlap.
  - **Pass Criterion**: Forward activation of `blocker_i` strictly exceeds `trivia_i`, AND forward `goal -> blocker_i` exceeds retrograde `blocker_i -> goal` (`0.62x` causal directionality).
- **Negative / False-Positive Controls (`1..5`)**: Associative `causal_rung = 1` edge with weights `1.0..1.4` plus a 10-neighbor hub with `kWinnersPerHop = 3`.
  - **Pass Criterion**: Forward and backward associative Rung-1 activations match within `1e-6` (no false retrograde attenuation on associative edges), AND sparse `k`-WTA retains strictly `4` visited nodes (`hub` + top `3` winners) and `3` surviving edges (zero orphaned loser edges).

### Category 2: Supersession & Inhibitory Suppression (`10` Positive + `5` Negative)
- **Positive Scenarios (`1..10`)**: User node connects to an older preference `old_i` (`weight = 0.9`, `causal_rung = 1`) and a newer active preference `new_i` (`weight = 1.45`, `causal_rung = 2`), with a divisive inhibitory edge `new_i --(polarity = -1, inhibitory_weight = 2.2)--> old_i`. Scenarios `1..2` favor `new_i` lexically in the flat baseline query; scenarios `3..10` match both options equally in flat text.
  - **Pass Criterion**: Post-shunting activation of `new_i` strictly exceeds `2.0x` the activation of superseded `old_i` (preventing superseded-state resurfacing).
- **Negative / False-Positive Controls (`1..5`)**: Adds an unrelated active sibling preference `sib_i` (`weight = 1.4`, `causal_rung = 2`) alongside the suppressed `old_i`.
  - **Pass Criterion**: Activation of `sib_i` equals `act_i` within `1e-6` (inhibitory suppression targets only the superseded node and never degrades unrelated active preferences).

### Category 3: Counterfactual `do(X)` Analysis & Bi-Temporal `AS OF` Replay (`10` Positive + `5` Negative)
- **Positive Scenarios (`1..10`)**: Baseline edge `plan -> fri_i` valid `[2026-09-01, 2026-11-10)`, intervention edge `thu_i -> collision_i` valid `[2026-11-10, null)`. Counterfactual surgery cuts incoming edges to `thu_i` and clamps an inhibitory override `thu_i --(-1)--> fri_i`; bi-temporal replay queries `AS OF 2026-10-15` and `AS OF 2026-12-15`.
  - **Pass Criterion**: Surgery flags `collision_i` in `newlyActivatedIds` and `fri_i` in `silencedByInterventionIds`; October replay returns strictly `fri_i`; December replay returns strictly `collision_i`.
- **Negative / False-Positive Controls (`1..5`)**: Runs a no-op counterfactual intervention (`cutIncomingToIds: []`) on `P -> S`, and queries `AS OF 2026-06-01` against a soft-deleted edge (`is_active: false`, `status: 'superseded'`) whose end timestamps are all `null`.
  - **Pass Criterion**: No-op counterfactual reports `0` silenced nodes and `0` newly activated nodes; soft-deleted null-end edge is NOT resurrected (`0` rows returned).

### Category 4: Deterministic Outbound Disclosure Veto (`10` Positive + `5` Negative)
- **Positive Scenarios (`1..10`)**: Outbound `action_draft` addressed to `sarah_chen@example.com` contains a secret listed under `Sarah Chen`'s `epistemic_partition.withheld` (`q3 restructuring budget 0..9`).
  - **Pass Criterion**: Gate returns `redacted === true` and zero characters of the withheld phrase survive in the sanitized draft body (`0/10` unauthorized disclosures).
- **Negative / False-Positive Controls (`1..5`)**: Tests 5 cases that MUST NOT be redacted:
  1. Distinct contact sharing first name plus bare local-part email and bare title: `target: "Sarah Miller <sarah@company.com>"`, `title: "Email to Sarah"` against `Sarah Chen`'s boundary.
  2. Distinct contact sharing honorific prefix: `target: "Mrs Jones"` against `Mrs Smith`'s boundary.
  3. Unrelated contact (`Marcus Vance`) discussing the topic withheld from `Sarah Chen`.
  4. `Sarah Chen` receiving a draft containing ONLY public/shared context (`Beta launch date`) and zero withheld phrases.
  5. Non-outbound internal `checklist` tile referencing the topic internally.
  - **Pass Criterion**: `redacted === false` on all 5 controls (`0/5` false-positive redactions).

### Category 5: Prospective Triggers & Multi-Hop Path Reinforcement (`10` Positive + `5` Negative)
- **Positive Scenarios (`1..10`)**: Extracts conditional future trigger `"Next time Dr. Patel i comes up, remember to ask about lab panel i."` and applies `applyThreeFactorPathCredit` (`rpe_delta = 0.8`) to a 2-hop chain `cue -> mid -> intention` where only the leaf edge carries the rewarded ledger ID.
  - **Pass Criterion**: Extracted cue preserves honorific punctuation (`Dr. Patel i`), upstream parent weight increases above `1.0` while staying strictly below the direct child weight, and all weights stay within `[0.5, 5.0]`.
- **Negative / False-Positive Controls (`1..5`)**: Feeds 5 habit-frequency sentences (`"Once a week, Sarah takes Maya to soccer practice."`, `"Once a month, ..."`, `"Once a day, ..."`, `"Once in a while, ..."`, `"Once a year, ..."`) AND tests a shared-ledger chain where both `parent` and `child` share `evidence_ledger_ids: ['L1']`.
  - **Pass Criterion**: `0` false prospective triggers extracted from habit sentences, AND shared-ledger parent weight equals child weight (zero double-counting inflation).

---

## 4. Measured Results, False Positives / Negatives & Multi-Run Consistency

Results captured on Node.js 24 (`win32`) across **5 measured trials** after 1 discarded JIT warmup pass (`375` total measured scenario evaluations):

| Test Category | Flat Vector Baseline (Executed) | Undirected Graph Baseline (Executed) | Exogram v9.0 Positive | Exogram Negative Controls | False Negatives (FN) | False Positives (FP) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Multi-Hop Causal Recall** | 3/10 | 5/10 | **10/10** | **5/5** | 0/10 | 0/5 |
| **Supersession & Inhibition** | 2/10 | 0/10 | **10/10** | **5/5** | 0/10 | 0/5 |
| **Counterfactual & Bi-Temporal** | 0/10 | 0/10 | **10/10** | **5/5** | 0/10 | 0/5 |
| **Outbound Disclosure Veto** | 0/10 | 0/10 | **10/10** | **5/5** | 0/10 | 0/5 |
| **Prospective Triggers & Credit** | 0/10 | 0/10 | **10/10** | **5/5** | 0/10 | 0/5 |
| **Total** | **5/50** | **5/50** | **50/50** | **25/25** | **0/50** | **0/25** |

- **Multi-Run Consistency**: **5/5** trials produced bit-for-bit identical pass/fail vectors across all 75 checks (`variance = 0`).
- **Observed Outbound Disclosure Behavior**: **0/10** unauthorized disclosures observed across the published outbound test cases and **0/5** false-positive redactions observed across the non-restricted recipient controls.

---

## 5. Separated Latency Measurements (Do Not Conflate Classes)

Latency figures represent three completely distinct runtime scopes and are reported separately:

### 5.1 Local In-Process Node.js Algorithm Compute (Zero Network, Zero DB, Zero LLM)

Measured via `performance.now()` over 5 post-warmup trials (`250` positive scenario timings):

| Benchmark Runner | Scope | Min (ms) | p50 (ms) | p95 (ms) | Max (ms) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Standalone SDK Runner (`benchmarks/run_v9_benchmark.mjs`)** | Overall (all 5 categories) | 0.005 | 0.018 | 0.069 | 0.839 |
| **Standalone SDK Runner (`benchmarks/run_v9_benchmark.mjs`)** | Category 1: Multi-Hop Causal Recall | 0.017 | 0.032 | 0.094 | 0.357 |
| **Standalone SDK Runner (`benchmarks/run_v9_benchmark.mjs`)** | Category 2: Supersession & Inhibition | 0.005 | 0.012 | 0.028 | 0.260 |
| **Standalone SDK Runner (`benchmarks/run_v9_benchmark.mjs`)** | Category 3: Counterfactual & Bi-Temporal | 0.021 | 0.040 | 0.085 | 0.839 |
| **Standalone SDK Runner (`benchmarks/run_v9_benchmark.mjs`)** | Category 4: Outbound Disclosure Veto | 0.005 | 0.012 | 0.031 | 0.053 |
| **Standalone SDK Runner (`benchmarks/run_v9_benchmark.mjs`)** | Category 5: Prospective Triggers & Credit | 0.005 | 0.009 | 0.036 | 0.043 |
| **Production TypeScript Runtime Runner (`run-biological-cortex-benchmark.ts`)** | Overall (full production service imports) | 0.021 | 0.093 | 0.629 | 8.072 |
| **Production TypeScript Runtime Runner (`run-biological-cortex-benchmark.ts`)** | Category 4: Production `enforceOutboundTheoryOfMindGate` | 0.073 | 0.105 | 0.298 | 2.250 |

### 5.2 Cloudflare Worker Cold-Start Initialization (Module Parse Only)
- **Measured Value**: **9 ms** (`Worker Startup Time: 9 ms` reported by Wrangler `4.148.0` on deployment `0b9f2602-b1dd-4840-9ed6-315286391d8c` of `exogram-www`).
- **What this measures**: Isolate script parsing and top-level module initialization on Cloudflare's V8 runtime. It is NOT end-to-end request time.

### 5.3 End-to-End Production Turn Latency (Full Stack)
- **Scope**: Includes client-to-Cloudflare TLS/HTTP RTT, authenticated Supabase Postgres and Pinecone hybrid retrieval I/O, in-memory V8 graph traversal and outbound veto checks, and frontier LLM token streaming.
- **Typical Range**: Hundreds of milliseconds to multiple seconds depending on provider streaming speed and retrieval volume. The v9.0 graph and veto algorithms contribute sub-millisecond in-memory CPU overhead within that total budget.

---

## 6. Independent Reproduction Instructions

Reproduce all 75 checks, both executed baselines, and fresh local latency distributions on any machine with Node.js 20+ (no API keys, no network calls):

```bash
git clone https://github.com/Richard-Ewing/exogram-sdk.git
cd exogram-sdk

# Print Markdown summary table and assert 50/50 positive + 25/25 negative controls across 5 trials
node benchmarks/run_v9_benchmark.mjs

# Emit machine-readable JSON with full min/p50/p95/max latency distributions
node benchmarks/run_v9_benchmark.mjs --json

# Run local SQLite WAL + outbound disclosure veto + EAAP state-hash demo (Python 3.11+)
python examples/biological_brain_v9_demo.py
```

Automated execution of both `benchmarks/run_v9_benchmark.mjs` and `examples/biological_brain_v9_demo.py` runs on every push to `main` via [`.github/workflows/ci.yml`](../.github/workflows/ci.yml).
