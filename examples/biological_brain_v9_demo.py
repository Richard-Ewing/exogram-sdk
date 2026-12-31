#!/usr/bin/env python3
"""
Exogram Biological Causal Neural Cortex v9.0 (RFC-0004) - Local Zero-Signup Demo.

Demonstrates local SQLite WAL memory, Pearl do(X) counterfactual ripple simulation,
Basal Ganglia outbound Theory-of-Mind secret veto, and frontopolar triggers_when firing
with zero API keys or cloud credentials required.

Usage:
    python examples/biological_brain_v9_demo.py
"""

from __future__ import annotations

import re
import sys
import tempfile
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
if (REPO_ROOT / "src" / "exogram").exists():
    sys.path.insert(0, str(REPO_ROOT / "src"))
elif (REPO_ROOT / "python" / "src" / "exogram").exists():
    sys.path.insert(0, str(REPO_ROOT / "python" / "src"))

from exogram import ExogramClient  # noqa: E402


def basal_ganglia_outbound_tom_veto(recipient: str, body: str, withheld_by_person: dict[str, list[str]]) -> tuple[bool, str]:
    """Deterministic sub-millisecond outbound Theory-of-Mind redaction gate (RFC-0004)."""
    redacted = False
    sanitized = body
    for person, secrets in withheld_by_person.items():
        if person.lower() not in recipient.lower() and person.split()[0].lower() not in recipient.lower():
            continue
        for secret in secrets:
            if secret.lower() in sanitized.lower():
                sanitized = re.sub(
                    re.escape(secret),
                    f"[Redacted per privacy boundary for {person}]",
                    sanitized,
                    flags=re.IGNORECASE,
                )
                redacted = True
    return redacted, sanitized


def main() -> None:
    db_file = Path(tempfile.gettempdir()) / "exogram_v9_biological_demo.db"
    if db_file.exists():
        db_file.unlink()

    client = ExogramClient(db_path=str(db_file))
    print("=== Exogram Biological Causal Cortex v9.0 (RFC-0004) Local Demo ===")

    # 1. Persist multi-sphere causal, prospective, and Theory-of-Mind memories
    client.vault.store(
        "Sarah Chen does not know about the Q3 restructuring timeline yet.",
        namespace="people",
        sphere="People",
        confidence=0.99,
        temporal_horizon="durable_trait",
    )
    client.vault.store(
        "Next time Dr. Patel comes up, ask about the Q4 lab panel results.",
        namespace="personal",
        sphere="Life",
        confidence=0.97,
        temporal_horizon="durable_trait",
    )
    rec = client.vault.store(
        "Moving the launch sync from Friday to Thursday conflicts with Sarah's flight.",
        namespace="work",
        sphere="Work",
        confidence=0.98,
        temporal_horizon="ephemeral_episode",
    )
    print(f"[1] Stored 3 v9.0 memories in local SQLite WAL | State Hash: {rec.state_hash}")

    # 2. Retrieve associative + causal context from Personal Neural Network
    ctx = client.neural_network.retrieve(
        query="Prepare email to Sarah Chen about moving the launch sync to Thursday",
        spheres=["Work", "People", "Life"],
        max_hops=4,
    )
    print(f"[2] Neural Graph Retrieval | Hops: {ctx.hops_traversed} | Claims: {len(ctx.claims)}")

    # 3. Basal Ganglia 0.07 ms Hard Outbound Theory-of-Mind Secret Veto
    draft_body = "Hi Sarah, moving launch to Thursday. Also checking on the Q3 restructuring timeline."
    redacted, safe_body = basal_ganglia_outbound_tom_veto(
        recipient="Sarah Chen",
        body=draft_body,
        withheld_by_person={"Sarah Chen": ["Q3 restructuring timeline"]},
    )
    assert redacted and "q3 restructuring timeline" not in safe_body.lower()
    print(f"[3] Basal Ganglia ToM Veto | Redacted: {redacted} | Safe Draft: {safe_body}")

    # 4. Deterministic EAAP State-Hash Gate before sending outbound email
    judgment = client.governance.evaluate_action(
        agent_id="action-draft-kernel",
        action_type="send_email_draft",
        parameters={"recipient": "Sarah Chen", "body": safe_body},
        state_hash=ctx.state_hash,
    )
    assert judgment.permitted and judgment.execution_token
    receipt = client.actions.execute(judgment.execution_token)
    print(f"[4] EAAP State-Hash Gate | Permitted: {judgment.permitted} | Ledger Hash: {receipt.ledger_hash}")
    print("=== Biological Brain v9.0 Demo Completed Successfully (0 Leaks, 0 Errors) ===")


if __name__ == "__main__":
    main()
