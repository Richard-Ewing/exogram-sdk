# Exogram MCP Server — Automated Setup Guide (`llms-install.md`)

Exogram (`mcp-server-exogram`) provides persistent, cross-session encrypted AI memory and a Layer-2 Knowledge Graph (`search_memory_vault`, `update_memory_vault`, `query_graph`, `get_neural_cluster`, `check_action_safety`, `record_decision`, `verify_audit_trail`).

## Option 1: Zero-Signup Local Mode (Recommended Default — Zero API Key Needed)

If the user does not yet have an Exogram cloud API key, configure `mcp-server-exogram` in **local SQLite WAL mode** (`~/.exogram/vault.db`). It works immediately offline with zero environment variables required.

### Prerequisite Check
Check whether `uvx` is installed (`uvx --version`).
- If `uvx` is installed, add the following entry to `cline_mcp_settings.json` under `"mcpServers"`:
```json
{
  "mcpServers": {
    "exogram": {
      "command": "uvx",
      "args": ["mcp-server-exogram", "--local"],
      "disabled": false,
      "autoApprove": ["search_memory_vault", "query_graph", "get_neural_cluster"]
    }
  }
}
```
- If `uvx` is not installed, install via `pip install mcp-server-exogram` and use:
```json
{
  "mcpServers": {
    "exogram": {
      "command": "exogram-mcp",
      "args": ["--local"],
      "disabled": false,
      "autoApprove": ["search_memory_vault", "query_graph", "get_neural_cluster"]
    }
  }
}
```

## Option 2: Cloud-Synced Personal Neural Network (Optional API Key)

If the user provides an Exogram API key from `https://exogram.ai/dashboard/api`, configure either:

### 2A. Hosted Streamable HTTP (`https://api.exogram.ai/mcp` — Zero Local Python Required)
```json
{
  "mcpServers": {
    "exogram": {
      "type": "streamableHttp",
      "url": "https://api.exogram.ai/mcp",
      "headers": {
        "Authorization": "Bearer <USER_EXOGRAM_API_KEY>"
      },
      "disabled": false
    }
  }
}
```

### 2B. Local `uvx` with Cloud Sync
```json
{
  "mcpServers": {
    "exogram": {
      "command": "uvx",
      "args": ["mcp-server-exogram"],
      "env": {
        "EXOGRAM_BEARER_TOKEN": "<USER_EXOGRAM_API_KEY>",
        "EXOGRAM_API_URL": "https://api.exogram.ai"
      },
      "disabled": false
    }
  }
}
```

## Post-Install Verification
Call `search_memory_vault` with `{"query": "architecture preferences"}` to verify the MCP connection responds cleanly.
