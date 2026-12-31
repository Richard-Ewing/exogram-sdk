# Exogram Open-Core SDK & FastMCP Server (`v0.2.0`)

<p align="center">
  <img src="docs/assets/exogram-workspace-preview.png" alt="Exogram Plum Mineral AI Workspace & Personal Neural Network Preview" width="100%" />
</p>

<p align="center">
  <a href="https://github.com/Richard-Ewing/exogram-sdk/actions/workflows/ci.yml"><img src="https://github.com/Richard-Ewing/exogram-sdk/actions/workflows/ci.yml/badge.svg" alt="CI Status" /></a>
  <a href="https://pypi.org/project/exogram/"><img src="https://img.shields.io/pypi/v/exogram?color=4C2B4B&label=PyPI%20exogram" alt="PyPI exogram" /></a>
  <a href="https://pypi.org/project/mcp-server-exogram/"><img src="https://img.shields.io/pypi/v/mcp-server-exogram?color=4C2B4B&label=FastMCP%20Server" alt="PyPI mcp-server-exogram" /></a>
  <a href="https://www.npmjs.com/package/@exogram/sdk"><img src="https://img.shields.io/npm/v/@exogram/sdk?color=4C2B4B&label=npm%20%40exogram%2Fsdk" alt="npm @exogram/sdk" /></a>
  <a href="https://glama.ai/mcp/servers/Richard-Ewing/exogram-sdk"><img src="https://glama.ai/mcp/servers/Richard-Ewing/exogram-sdk/badges/score.svg" alt="Glama MCP Server Score" /></a>
  <a href="https://mcpservers.org/servers/richard-ewing/exogram-sdk"><img src="https://mcpservers.org/badge.svg" alt="Listed on mcpservers.org" /></a>
  <a href="https://tensorblock.co/mcp/servers/github-richard-ewing-exogram-sdk-bb4b5cf1"><img src="https://mcp-index.tensorblock.co/v1/servers/github-richard-ewing-exogram-sdk-bb4b5cf1/badge.svg" alt="Indexed on TensorBlock MCP Index" /></a>
  <a href="https://github.com/Richard-Ewing/exogram-protocol-rfc/blob/main/rfcs/0004-biological-causal-neural-cortex-v9.md"><img src="https://img.shields.io/badge/RFC_0004-Biological_Cortex_v9.0-AEBD9A" alt="Exogram Protocol RFC-0004" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="MIT License" /></a>
</p>

**[Exogram.ai](https://exogram.ai)** (**$0 Free Forever / $19/mo Pro**) is a complete 16-model conversational AI and multi-agent workspace built to replace paying $60 to $100+ a month across ChatGPT, Claude, Gemini, Perplexity, and Grok. Powered by **Biological Causal Neural Cortex v9.0 (`RFC-0004`, `< 1 ms` V8 edge)**, it pairs RAG + Knowledge Graph + Neural Network memory with 3-stage parallel swarms, 30+ interactive Living Tiles, live screen/voice, and a Mac/Windows Desktop Companion with `Approve Step` safety.

<p align="center">
  <img src="docs/assets/exogram-biological-brain-vs-llm.svg" alt="Static Frozen LLMs vs Exogram Biological Causal Cortex v9.0" width="100%" />
</p>

---

## Run the Biological Brain v9.0 Proof Locally (`< 50 ms`, Zero API Keys)

Verify Exogram's **7 biological microcircuits** (`RFC-0004`) directly on your machine with zero external API keys or signups:

```bash
# 1. Run the 50-scenario 5-Axis Benchmark (0 dependencies, < 50 ms on Node 20+)
node benchmarks/run_v9_benchmark.mjs

# 2. Run the zero-signup Local SQLite WAL + Outbound Theory-of-Mind Secret Veto demo
python examples/biological_brain_v9_demo.py
```

| Benchmark Axis (10 Scenarios Each) | Flat Vector RAG | Assoc GraphRAG | **Exogram v9.0** | Median V8 CPU |
| :--- | :--- | :--- | :--- | :--- |
| **Multi-Hop Causal Constraint Recall** | 30% | 50% | **100%** | 0.727 ms |
| **GABA `-1` Toggle Supersession (`A -> B -> A`)** | 20% | 40% | **100% (0% zombie leaks)** | 0.058 ms |
| **Pearl `do(X)` Counterfactual & Time-Cell Replay** | 0% | 20% | **100%** | 0.154 ms |
| **Basal Ganglia Outbound Theory-of-Mind Veto** | 0% | 75% | **100% (0% secret leaks)** | 0.599 ms |
| **Prospective `triggers_when` + 3-Factor STDP Credit** | 0% | 10% | **100%** | 0.161 ms |

Read the full normative specification in **[RFC-0004: Biological Causal Neural Cortex v9.0](https://github.com/Richard-Ewing/exogram-protocol-rfc/blob/main/rfcs/0004-biological-causal-neural-cortex-v9.md)**.

This open-core repo is the **optional developer SDK and FastMCP bridge** (`mcp-server-exogram`, with Streamable HTTP and Glama SSE discovery) for people who also want Claude Desktop, Cursor, Windsurf, VS Code, or Google Antigravity connected directly to the same Exogram brain and action guardrails:
- **`benchmarks/`:** Zero-dependency 50-scenario Biological Brain v9.0 benchmark (`run_v9_benchmark.mjs`).
- **`python/` (`exogram`):** Python SDK with zero-signup local SQLite WAL mode (`~/.exogram/vault.db`) and Exogram Cloud routing (`https://api.exogram.ai`).
- **`typescript/` (`@exogram/sdk`):** TypeScript and Node.js SDK with CJS/ESM/DTS builds and zero-signup local mode.
- **`mcp-server/` (`mcp-server-exogram`):** FastMCP server for Claude Desktop, Cursor, Google Antigravity, and OpenAI Agents.
- **`schemas/living-tiles-v5.schema.json`:** JSON Schema for editable workspace cards and kernel contracts.

---

## 60-Second Zero-Signup Quickstart (Local SQLite WAL & Cloud)

Every SDK and MCP tool runs immediately on your machine using an embedded **SQLite WAL vault (`~/.exogram/vault.db`)** with **zero account signup or API key required**. When you set `EXOGRAM_API_KEY`, the exact same code routes to **Exogram Cloud (`https://exogram.ai`)**.

### 1. Run the Python SDK in 30 Seconds

```bash
pip install exogram
# Or install directly from source:
pip install git+https://github.com/Richard-Ewing/exogram-sdk.git
```

```python
from exogram import ExogramClient

# Automatically initializes ~/.exogram/vault.db (SQLite WAL) when no API key is set,
# or routes to https://api.exogram.ai when api_key="exo_live_..." or EXOGRAM_API_KEY is set.
client = ExogramClient()

# 1. Store memory claims across Work, People, and Life spheres
record = client.vault.store(
    "Architecture decision: Production edge deploys to Cloudflare Workers via OpenNext",
    namespace="work",
    sphere="Work",
    confidence=0.98,
    temporal_horizon="durable_trait",
)
print(f"Stored {record.id} | State Hash: {record.state_hash}")

# 2. Traverse the Personal Neural Network (Infinite-Hop Spreading Activation + HippoRAG 2 PPR)
context = client.neural_network.retrieve(
    query="How does our production edge deploy?",
    spheres=["Work", "People", "Life"],
    max_hops=4,
)
print(f"PPR Converged: {context.ppr_converged} | Claims: {len(context.claims)}")

# 3. Deterministic 0.07ms State-Hash & Instinct Pre-Mutation Action Gate
judgment = client.governance.evaluate_action(
    agent_id="deployment-sentinel",
    action_type="deploy_cloudflare_worker",
    parameters={"service": "exogram-edge", "environment": "production"},
    state_hash=context.state_hash,
)

if judgment.permitted:
    receipt = client.actions.execute(judgment.execution_token)
    print(f"Committed! Ledger Hash: {receipt.ledger_hash}")
```

Or run the self-contained demo script directly from this repository:

```bash
python examples/quickstart_local_and_cloud.py
```

### 2. Connect Claude Desktop, Cursor, or Antigravity via FastMCP (`<30s`)

#### Option A: Zero-Signup Local SQLite WAL Mode (`~/.exogram/vault.db`)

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

#### Option B: Hosted Exogram Cloud MCP (`https://exogram.ai/api/mcp`)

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

### 3. TypeScript / Node.js Quickstart (`@exogram/sdk`)

```bash
npm install @exogram/sdk
```

```typescript
import { ExogramClient } from '@exogram/sdk';

const client = new ExogramClient(); // Zero-signup local mode or pass { apiKey: process.env.EXOGRAM_API_KEY }

const rec = await client.vault.store('Deploy target is Cloudflare Workers Global Edge', {
  namespace: 'work',
  sphere: 'Work',
  confidence: 0.96,
});

const context = await client.neuralNetwork.retrieve('What is our deploy target?', {
  spheres: ['Work', 'People', 'Life'],
  maxHops: 4,
});

const judgment = await client.governance.evaluateAction({
  agentId: 'ts-agent',
  actionType: 'deploy_worker',
  parameters: { target: 'cloudflare' },
  stateHash: context.stateHash,
});

if (judgment.permitted && judgment.executionToken) {
  const receipt = await client.actions.execute(judgment.executionToken);
  console.log('Committed Ledger Hash:', receipt.ledgerHash);
}
```

---

## Architecture Overview (Master Plan v5)

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                     User Prompt / External MCP Agent Call                    │
└──────────────────────────────────────┬───────────────────────────────────────┘
                                       ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│ 1. Sub-15ms Deterministic Preflight (In-Memory Vault Understanding)           │
│    Resolves vault subjects, intent, sphere routing (Work · People · Life),   │
│    and search queries in <15ms over profileDigest + priorTurns.              │
└──────────────────────────────────────┬───────────────────────────────────────┘
                                       ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│ 2. Personal Neural Network (Infinite-Hop Spreading Activation + HippoRAG 2)  │
│    • Hybrid RRF Retrieval (Vector + BM25 + Entity Overlap)                   │
│    • Personalized PageRank (PPR, damping α = 0.85) across multi-hop edges    │
│    • 3-Horizon Episodic Memory (ephemeral_episode, recurring_event, durable) │
│    • Read-Time/Write-Time Scalar Conflict Supersession & /api/memory/undo    │
└──────────────────────────────────────┬───────────────────────────────────────┘
                                       ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│ 3. Two-Tier Inference Gateway & 6 Honest First-Party Kernels                 │
│    • PERSONAL Subtasks → Paid Gemini 3.x (Zero PII leaves encrypted boundary)│
│    • PUBLIC_ONLY Subtasks → PII-stripped & compressed before Free-Token Pool │
│    • Post-Synthesis Citation Verification (Complete · Cited vs Standby)      │
└──────────────────────────────────────┬───────────────────────────────────────┘
                                       ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│ 4. Instinct Pre-Mutation Governance (0.07ms Gate) & A2UI Living Tiles        │
│    • Deterministic SHA-256 State-Hash Drift Guard before any tool mutation   │
│    • Progressive JSON Patching (AG-UI) & Claim-Predicate Entailment Scoring  │
└──────────────────────────────────────────────────────────────────────────────┘
```

### The 6 First-Party Cognitive Kernels

Every turn is orchestrated by six specialized first-party kernels and audited by `verifyAgentContributionsAgainstTurnOutput` so only kernels whose outputs are genuinely cited in the final synthesis display **`Complete · Cited`**:

| Kernel | Responsibility |
| :--- | :--- |
| **`Neural Graph Kernel`** | Traverses multi-hop associative paths across `Work`, `People`, and `Life` using Spreading Activation and HippoRAG 2 Spectral PPR. |
| **`Generative UI Kernel`** | Synthesizes and validates Composable A2UI Living Tiles against `schemas/living-tiles-v5.schema.json`. |
| **`Live Web & Places Scout`** | Executes PII-stripped public web & place verification for `PUBLIC_ONLY` subtasks. |
| **`Action & Draft Kernel`** | Prepares governed emails, calendar events, and external tool mutations gated by the `0.07ms` Instinct Action Gate. |
| **`Analytical Synthesis Kernel`** | Performs multi-constraint reasoning, tradeoff matrices, and structured comparisons. |
| **`Grounded Citation Kernel`** | Enforces contrastive claim-predicate entailment (`scoreClaimPredicateEntailment`) and Perplexity-style `[1]`, `[2]` citations. |

### Composable A2UI Living Tiles (`schemas/living-tiles-v5.schema.json`)

Exogram dispatches structured inline Living Tiles validated for epistemic provenance:
- `action_draft` - Governed outbound drafts (email, message, calendar, PR) with approval controls.
- `checklist` - Interactive execution checklists anchored to vault goals.
- `decision_matrix` - Multi-criteria weighted scoring tables.
- `curated_places` - Grounded venue & location cards with verified ratings.
- `comparison_table` - Side-by-side technical or product breakdowns.
- `retail_deals_tile` - Verified merchant pricing and availability cards.
- `media_watch_tile` - Film, series, book, and podcast recommendations with streaming provenance.
- `occasion_countdown_tile` - Recurring event (`RRULE:FREQ=YEARLY`) countdowns and preparation steps.
- `memory_undo_tile` - Transparent memory consolidation card with one-click `/api/memory/undo`.
- `agent_hud_tile` - Real-time telemetry of the 6 First-Party Kernels (`Complete · Cited` vs `Standby`).
- `branded_diagram_tile` - Publication-grade Plum Mineral (`#FAF7F2`, `#201B20`, `#4C2B4B`, `#AEBD9A`) SVG diagrams.
- `hyperframes_video_tile` - Frame-accurate deterministic HTML/CSS/SVG motion briefings (`window.__renderFrame`).
- `instinct_computer_tile` - Stateful browser/errand operator HUD with `Approve Step` and `Take Over` controls.

---

## Repository Structure & Verification

```text
exogram-sdk/
├── benchmarks/              # Zero-dependency 50-scenario Biological Cortex v9.0 benchmark
├── python/                  # Official Python SDK (pip install exogram)
├── typescript/              # Official TypeScript SDK (npm install @exogram/sdk)
├── mcp-server/              # FastMCP Server (uvx mcp-server-exogram)
├── schemas/                 # JSON Schemas (living-tiles-v5.schema.json)
├── examples/                # Runnable Local, Cloud & Biological Brain v9.0 demos
└── docs/assets/             # Plum Mineral UI previews & Biological Brain architecture SVG
```

### Run the Benchmark & Test Suites Locally

```bash
# 1. Run the 50-scenario Biological Causal Cortex v9.0 benchmark (< 50 ms)
node benchmarks/run_v9_benchmark.mjs

# 2. Run the zero-signup Biological Brain v9.0 & Quickstart demos
python examples/biological_brain_v9_demo.py
python examples/quickstart_local_and_cloud.py

# 3. Run Python SDK unit tests
pytest python/tests/

# 4. Run FastMCP Server unit tests
pytest mcp-server/tests/

# 5. Run TypeScript SDK unit tests
cd typescript && npm test
```

## License

MIT - see [LICENSE](LICENSE) for details.
