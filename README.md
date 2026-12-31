# Exogram Open-Core SDK & MCP Server (`v0.2.0` · `RFC-0004` v9.0)

<p align="center">
  <img src="docs/assets/exogram-biological-brain-vs-llm.svg" alt="Exogram v9.0: Biologically Inspired Memory, Reasoning, and Execution Control Architecture" width="100%" />
</p>

[![CI](https://github.com/Richard-Ewing/exogram-sdk/actions/workflows/ci.yml/badge.svg)](https://github.com/Richard-Ewing/exogram-sdk/actions/workflows/ci.yml)
[![PyPI exogram](https://img.shields.io/pypi/v/exogram?color=4C2B4B&label=PyPI%20exogram)](https://pypi.org/project/exogram/)
[![PyPI mcp-server-exogram](https://img.shields.io/pypi/v/mcp-server-exogram?color=4C2B4B&label=MCP%20Server)](https://pypi.org/project/mcp-server-exogram/)
[![Glama MCP Score](https://glama.ai/mcp/servers/Richard-Ewing/exogram-sdk/badges/score.svg)](https://glama.ai/mcp/servers/Richard-Ewing/exogram-sdk)
[![RFC-0004](https://img.shields.io/badge/RFC_0004-Exogram_v9.0-AEBD9A)](https://github.com/Richard-Ewing/exogram-protocol-rfc/blob/main/rfcs/0004-biological-causal-neural-cortex-v9.md)
[![Benchmark Report](https://img.shields.io/badge/Benchmark-Technical_Report-4C2B4B)](./benchmarks/BENCHMARK_REPORT_V9.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

**A biologically inspired memory, reasoning, and execution-control architecture for AI agents: give Claude Desktop, Cursor, Antigravity, or your own Python and TypeScript apps persistent local memory (`SQLite WAL`) and deterministic pre-action checks with zero signup required.**

**[Exogram.ai](https://exogram.ai)** (**$0** Free Forever / **$19/mo** Pro) is a 16-model conversational AI and multi-agent workspace with permanent memory (RAG + Knowledge Graph + Neural Network), 3-stage parallel swarms, 30+ interactive Living Tiles, live screen/voice, and a Mac/Windows Desktop Companion with `Approve Step` safety. This open-source repository is the developer SDK, local SQLite WAL MCP server, and reproducible v9.0 specification benchmark behind Exogram.ai.

---

## What Exogram Looks Like In Real Use

Before diving into the SDK and four-layer architecture below, here is what one plain-English turn looks like inside **[Exogram.ai](https://exogram.ai)** (combining personal context across work and life with interactive workspace cards):

<p align="center">
  <img src="./docs/assets/exogram-workspace-retina.png" alt="Live Exogram.ai conversational workspace turning one plain sentence into a finished weekend plan and interactive cost calculator" width="100%" />
</p>

---

## How Exogram's Four Layers Fit Together

Exogram started with deterministic execution governance (`RFC-0001..0003` EAAP) and expanded in v9.0 (`RFC-0004`) to add a structured memory and reasoning layer. Rather than presenting memory, reasoning, and governance as unrelated features, Exogram composes them sequentially:

| Layer | Role in the Runtime | Open Artifacts |
| :--- | :--- | :--- |
| **1. Memory** | Determines what structured, provenance-linked, bi-temporal information is available across Work, People, and Life | Local SQLite WAL (`~/.exogram/vault.db`) or encrypted Cloud Vault (`RFC-0001`, `RFC-0004`) |
| **2. Reasoning** | Evaluates directional causal relationships, sparse competition, inhibitory supersession, prospective triggers, and counterfactual dependencies | **7** biologically inspired computational graph mechanisms (`RFC-0004`) |
| **3. Governance** | Determines which proposed outbound drafts and tool mutations are permitted before execution | Deterministic outbound disclosure veto (`RFC-0004`) + EAAP SHA-256 `state_hash` authorization (`RFC-0001..0003`) |
| **4. Evidence** | Records audit chains, provenance bindings, reproducible benchmark results, and automated CI tests so behavior is independently inspectable | [`benchmarks/run_v9_benchmark.mjs`](./benchmarks/run_v9_benchmark.mjs), [`benchmarks/BENCHMARK_REPORT_V9.md`](./benchmarks/BENCHMARK_REPORT_V9.md), GitHub Actions CI |

---

## Exogram v9.0: 7 Memory & Reasoning Mechanisms + 1 Deterministic Execution Veto

Exogram v9.0 explicitly separates **7 memory and reasoning mechanisms** from **1 deterministic pre-execution control gate**. These mechanisms are computational implementations inspired by principles in biological memory systems, not claims that Exogram reproduces biological neural circuits or universally outperforms language models.

| Category | Mechanism | What It Does |
| :--- | :--- | :--- |
| **Memory & Reasoning (1/7)** | **Directional causal relationships** | Applies `0.62x` reverse damping on causal edges (`causal_rung >= 2`) while preserving symmetric `1.0x` recall on associative edges (`causal_rung = 1`). |
| **Memory & Reasoning (2/7)** | **Sparse traversal competition** | Limits graph traversal at each hop to the top `24` highest-scoring candidates and prunes loser edges before downstream ranking. |
| **Memory & Reasoning (3/7)** | **Inhibitory state suppression** | Applies divisive shunting `E / (1 + g * I)` on `polarity = -1` supersession edges to suppress replaced preferences without affecting unrelated siblings. |
| **Memory & Reasoning (4/7)** | **Multi-hop path reinforcement** | Propagates `+0.45x` decayed credit to upstream parent edges during consolidation (bounded in `[0.50, 5.0]` with shared-ledger deduplication). |
| **Memory & Reasoning (5/7)** | **Counterfactual graph surgery** | Severs incoming edges (`G_bar_X`) to inspect how removing or overriding a dependency changes downstream activation. |
| **Memory & Reasoning (6/7)** | **Bi-temporal memory replay** | Preserves validity windows (`valid_from`, `valid_to`, `superseded_at`) for point-in-time `AS OF` replay and `T1 -> T2` belief diffs. |
| **Memory & Reasoning (7/7)** | **Prospective trigger edges** | Stores conditional `cue --triggers_when--> intention` links that activate when matching future cues resurface. |
| **Execution Control (+1)** | **Deterministic outbound veto & EAAP gate** | Checks outbound `action_draft` and `ActionDraftBox` payloads against recipient `epistemic_partition.withheld` rules prior to post-redaction SHA-256 authorization signing. |

---

## Reproducible Specification Benchmark (`75` Checks, Executed Baselines)

Run the zero-dependency 75-check specification suite directly on Node 20+ (no API keys, no network calls):

```bash
git clone https://github.com/Richard-Ewing/exogram-sdk.git
cd exogram-sdk
node benchmarks/run_v9_benchmark.mjs
# Emit machine-readable JSON with full min/p50/p95/max latency distributions:
node benchmarks/run_v9_benchmark.mjs --json
# Run zero-signup local SQLite WAL + outbound disclosure veto demo (Python 3.11+):
python examples/biological_brain_v9_demo.py
```

Both baselines (`Flat Token Cosine Top-K` and `Undirected Unsigned Graph BFS`) execute live inside [`benchmarks/run_v9_benchmark.mjs`](./benchmarks/run_v9_benchmark.mjs) across **50 positive specification scenarios** (`10` per category) and **25 negative / false-positive controls** (`5` per category) over **5 post-warmup trials** (`5/5` identical deterministic outcomes):

| Test Category | Flat Vector Baseline (Executed) | Undirected Graph Baseline (Executed) | Exogram v9.0 Positive | Negative Controls | Standalone Local p50 / p95 (ms) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Multi-Hop Causal Recall** | 3/10 | 5/10 | **10/10** | **5/5** (0 FP) | 0.032 / 0.094 |
| **Supersession & Inhibition** | 2/10 | 0/10 | **10/10** | **5/5** (0 FP) | 0.012 / 0.028 |
| **Counterfactual & Bi-Temporal** | 0/10 | 0/10 | **10/10** | **5/5** (0 FP) | 0.040 / 0.085 |
| **Outbound Disclosure Veto** | 0/10 | 0/10 | **10/10** (0 FN) | **5/5** (0 FP) | 0.012 / 0.031 |
| **Prospective Triggers & Credit** | 0/10 | 0/10 | **10/10** | **5/5** (0 FP) | 0.009 / 0.036 |
| **Total** | **5/50** | **5/50** | **50/50** | **25/25** | **0.018 / 0.069** |

> **Scope & Latency Separation:** These 75 checks are deterministic synthetic specification tests authored alongside v9.0 to verify structural invariants, not an external natural-language holdout corpus. Read all 75 scenario definitions, baseline equivalence audit, FP/FN breakdowns, and full distributions in **[`benchmarks/BENCHMARK_REPORT_V9.md`](./benchmarks/BENCHMARK_REPORT_V9.md)**. Three latency classes are kept strictly separate:
> 1. **Local in-process Node.js algorithm compute**: **0.018 ms** p50 (**0.069 ms** p95) in the standalone runner; **0.093 ms** p50 overall (**0.105 ms** p50 outbound veto) in the production TypeScript service runner (excludes network, database, and LLM I/O).
> 2. **Cloudflare Worker cold-start initialization**: **9 ms** reported by Wrangler on production Worker upload (module parse/init only).
> 3. **End-to-end production turn latency**: Hundreds of milliseconds to multiple seconds including TLS/HTTP RTT, Supabase/Pinecone I/O, and LLM streaming.

---

## 30-Second Quickstart (Python & MCP Live on PyPI; TypeScript From Source)

Everything below runs directly on your machine using a local SQLite WAL database (`~/.exogram/vault.db`) with **no account or API key required**. Set `EXOGRAM_API_KEY` whenever you want the same code to sync with Exogram Cloud (`https://api.exogram.ai`).

### 1. Python SDK (Live on PyPI)

```bash
pip install exogram
```

```python
from exogram import ExogramClient

# Uses local ~/.exogram/vault.db when no API key is set,
# or routes to https://api.exogram.ai when EXOGRAM_API_KEY is set.
client = ExogramClient()

# 1. Memory: Store a dated memory record across Work, People, or Life
record = client.vault.store(
    "Production edge deploys to Cloudflare Workers via OpenNext",
    namespace="work",
    sphere="Work",
    confidence=0.98,
    temporal_horizon="durable_trait",
)
print(f"Stored {record.id} | State Hash: {record.state_hash}")

# 2. Reasoning: Retrieve linked context across spheres
context = client.neural_network.retrieve(
    query="How does our production edge deploy?",
    spheres=["Work", "People", "Life"],
    max_hops=4,
)
print(f"Claims retrieved: {len(context.claims)}")

# 3. Governance: Run deterministic state-hash check before mutating external state
judgment = client.governance.evaluate_action(
    agent_id="deployment-sentinel",
    action_type="deploy_cloudflare_worker",
    parameters={"service": "exogram-edge", "environment": "production"},
    state_hash=context.state_hash,
)

# 4. Evidence: Commit and log cryptographic ledger hash
if judgment.permitted:
    receipt = client.actions.execute(judgment.execution_token)
    print(f"Committed | Ledger Hash: {receipt.ledger_hash}")
```

### 2. Connect Claude Desktop, Cursor, or Antigravity via MCP (Live on PyPI)

Add this block to `claude_desktop_config.json` or `.cursor/mcp.json` for zero-signup local mode:

```json
{
  "mcpServers": {
    "exogram": {
      "command": "uvx",
      "args": ["mcp-server-exogram", "--local"]
    }
  }
}
```

To connect the same MCP server to your hosted Exogram account instead:

```json
{
  "mcpServers": {
    "exogram": {
      "command": "uvx",
      "args": ["mcp-server-exogram"],
      "env": {
        "EXOGRAM_API_KEY": "exo_live_your_key_here",
        "EXOGRAM_API_URL": "https://api.exogram.ai"
      }
    }
  }
}
```

### 3. TypeScript / Node.js SDK (Build From Source)

The TypeScript package lives in `typescript/` (not yet published to `npmjs.com`; build directly from source):

```bash
git clone https://github.com/Richard-Ewing/exogram-sdk.git
cd exogram-sdk/typescript
npm install && npm test
```

---

## Technical Evidence (Claim -> Source -> Test)

Every claim in this repository maps directly to inspectable source code, automated tests, and the executed benchmark report:

| Claim | Source File | Verification / Test |
| :--- | :--- | :--- |
| Zero-signup local SQLite WAL vault | [`python/src/exogram/local_vault.py`](./python/src/exogram/local_vault.py) | [`python/tests/test_client.py`](./python/tests/test_client.py) |
| Python SDK local and cloud routing | [`python/src/exogram/client.py`](./python/src/exogram/client.py) | [`examples/quickstart_local_and_cloud.py`](./examples/quickstart_local_and_cloud.py) |
| TypeScript and Node.js SDK | [`typescript/src/index.ts`](./typescript/src/index.ts) | [`typescript/test/sdk.test.mjs`](./typescript/test/sdk.test.mjs) |
| MCP server (`Claude`, `Cursor`, `Antigravity`) | [`mcp-server/src/mcp_server_exogram/server.py`](./mcp-server/src/mcp_server_exogram/server.py) | [`mcp-server/tests/test_server.py`](./mcp-server/tests/test_server.py) |
| 75-check memory, override, and outbound veto | [`benchmarks/run_v9_benchmark.mjs`](./benchmarks/run_v9_benchmark.mjs) | [`benchmarks/BENCHMARK_REPORT_V9.md`](./benchmarks/BENCHMARK_REPORT_V9.md) (50/50 + 25/25) |
| Workspace card JSON schema | [`schemas/living-tiles-v5.schema.json`](./schemas/living-tiles-v5.schema.json) | [`.github/workflows/ci.yml`](./.github/workflows/ci.yml) |

---

## Scope & Limitations (Open-Source Repo vs. Hosted App)

To keep claims clear and verifiable:

| What Runs Locally In This MIT Repo | What Runs On Hosted [Exogram.ai](https://exogram.ai) |
| :--- | :--- |
| Local SQLite WAL memory vault (`~/.exogram/vault.db`) | Encrypted cloud sync across web and desktop |
| Python SDK (`python/`), TypeScript SDK (`typescript/`), FastMCP server (`mcp-server/`) | 16-provider multi-model chat router and parallel swarms |
| JSON Schema for workspace cards (`schemas/living-tiles-v5.schema.json`) | Interactive workspace UI, live screen/voice, and Mac/Windows Desktop Companion |
| 75-check local V8 benchmark (`benchmarks/run_v9_benchmark.mjs`) & [`BENCHMARK_REPORT_V9.md`](./benchmarks/BENCHMARK_REPORT_V9.md) | Production multi-user evaluation and OAuth connectors |

---

## Run All Tests Locally

```bash
# Local 75-check specification benchmark (Node 20+, 0 dependencies, 2 executed baselines)
node benchmarks/run_v9_benchmark.mjs

# Zero-signup Python demos and unit tests
python examples/biological_brain_v9_demo.py
python examples/quickstart_local_and_cloud.py
pytest python/tests/

# MCP server unit tests
pytest mcp-server/tests/

# TypeScript SDK unit tests
cd typescript && npm test
```

## Related Links & License

- Benchmark Technical Report: [`benchmarks/BENCHMARK_REPORT_V9.md`](./benchmarks/BENCHMARK_REPORT_V9.md)
- Open architecture specification (`RFC-0001..0004`): [`Richard-Ewing/exogram-protocol-rfc`](https://github.com/Richard-Ewing/exogram-protocol-rfc)
- Hosted workspace (`$0` Free / `$19/mo` Pro): [exogram.ai](https://exogram.ai)
- Security policy: [SECURITY.md](./SECURITY.md)
- License: MIT ([LICENSE](./LICENSE))
