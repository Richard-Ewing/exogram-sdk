# Exogram Open-Core SDK & MCP Server (`v0.2.0`)

[![CI](https://github.com/Richard-Ewing/exogram-sdk/actions/workflows/ci.yml/badge.svg)](https://github.com/Richard-Ewing/exogram-sdk/actions/workflows/ci.yml)
[![PyPI exogram](https://img.shields.io/pypi/v/exogram?color=4C2B4B&label=PyPI%20exogram)](https://pypi.org/project/exogram/)
[![PyPI mcp-server-exogram](https://img.shields.io/pypi/v/mcp-server-exogram?color=4C2B4B&label=MCP%20Server)](https://pypi.org/project/mcp-server-exogram/)
[![Glama MCP Score](https://glama.ai/mcp/servers/Richard-Ewing/exogram-sdk/badges/score.svg)](https://glama.ai/mcp/servers/Richard-Ewing/exogram-sdk)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

**Give Claude Desktop, Cursor, Antigravity, or your own Python and TypeScript apps persistent local memory (`SQLite WAL`) and pre-action safety checks with zero signup required.**

Most AI tools forget your context on Monday, overwrite changed preferences with stale facts, or leak private notes into public web searches. This open-source repository is the developer SDK and local MCP server behind **[Exogram.ai](https://exogram.ai)**.

---

## 30-Second Quickstart (Zero Signup, Runs Locally)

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

# Store a dated memory record across Work, People, or Life
record = client.vault.store(
    "Production edge deploys to Cloudflare Workers via OpenNext",
    namespace="work",
    sphere="Work",
    confidence=0.98,
    temporal_horizon="durable_trait",
)
print(f"Stored {record.id} | State Hash: {record.state_hash}")

# Retrieve linked context across spheres
context = client.neural_network.retrieve(
    query="How does our production edge deploy?",
    spheres=["Work", "People", "Life"],
    max_hops=4,
)
print(f"Claims retrieved: {len(context.claims)}")

# Run deterministic state-hash check before mutating external state
judgment = client.governance.evaluate_action(
    agent_id="deployment-sentinel",
    action_type="deploy_cloudflare_worker",
    parameters={"service": "exogram-edge", "environment": "production"},
    state_hash=context.state_hash,
)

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

The TypeScript package lives in `typescript/` (not yet published to `npmjs.com` -- build directly from source):

```bash
git clone https://github.com/Richard-Ewing/exogram-sdk.git
cd exogram-sdk/typescript
npm install && npm test
```

---

## Reproducible Local Benchmark (`benchmarks/run_v9_benchmark.mjs`)

Run the zero-dependency 50-scenario evaluation harness directly on Node 20+ (no API keys required):

```bash
node benchmarks/run_v9_benchmark.mjs
```

> **Qualification:** These numbers come from our open, synthetic 50-scenario Node/V8 benchmark harness in [`benchmarks/run_v9_benchmark.mjs`](./benchmarks/run_v9_benchmark.mjs) (10 scenarios per axis), not an external third-party leaderboard. Inspect and modify the scenarios directly to verify behavior against your own edge cases.

| Test Category (10 Synthetic Scenarios Each) | Flat Keyword/Vector Lookup | Basic Graph Lookup | Local Exogram Engine | Measured V8 Median |
| :--- | :--- | :--- | :--- | :--- |
| Multi-hop constraint lookup | 30% | 50% | **100%** | ~0.36 ms |
| Preference override (`A -> B -> A` toggles) | 20% | 40% | **100%** | ~0.02 ms |
| Time-ordered state replay | 0% | 20% | **100%** | ~0.08 ms |
| Outbound private-data redaction veto | 0% | 75% | **100%** | ~0.08 ms |
| Conditional reminders and credit updates | 0% | 10% | **100%** | ~0.01 ms |

---

## Scope & Limitations (Open-Source Repo vs. Hosted App)

To keep claims clear and verifiable:

| What Runs Locally In This MIT Repo | What Runs On Hosted [Exogram.ai](https://exogram.ai) |
| :--- | :--- |
| Local SQLite WAL memory vault (`~/.exogram/vault.db`) | Encrypted cloud sync across web and desktop |
| Python SDK (`python/`), TypeScript SDK (`typescript/`), FastMCP server (`mcp-server/`) | 16-provider multi-model chat router and parallel swarms |
| JSON Schema for workspace cards (`schemas/living-tiles-v5.schema.json`) | Interactive workspace UI, live screen/voice, and Mac/Windows Desktop Companion |
| 50-scenario local V8 benchmark (`benchmarks/run_v9_benchmark.mjs`) | Production multi-user evaluation and OAuth connectors |

---

## Run All Tests Locally

```bash
# Local 50-scenario benchmark (Node 20+, 0 dependencies)
node benchmarks/run_v9_benchmark.mjs

# Python SDK demo and unit tests
python examples/quickstart_local_and_cloud.py
pytest python/tests/

# MCP server unit tests
pytest mcp-server/tests/

# TypeScript SDK unit tests
cd typescript && npm test
```

## Related Links & License

- Open architecture specification: [`Richard-Ewing/exogram-protocol-rfc`](https://github.com/Richard-Ewing/exogram-protocol-rfc)
- Hosted workspace (`$0` Free / `$19/mo` Pro): [exogram.ai](https://exogram.ai)
- Security policy: [SECURITY.md](./SECURITY.md)
- License: MIT ([LICENSE](./LICENSE))
