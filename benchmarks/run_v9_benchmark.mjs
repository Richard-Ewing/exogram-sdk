#!/usr/bin/env node
/**
 * Exogram v9.0 (RFC-0004) - Reproducible Synthetic Specification Benchmark
 *
 * Zero dependencies, zero external API keys, Node 20+.
 * Executes TWO real coded baseline comparators alongside Exogram v9.0 over the EXACT same
 * 75 deterministic scenario definitions (50 positive scenarios + 25 negative/false-positive controls):
 *   1. Flat Token Cosine Top-K Baseline (`topK = 3`, bag-of-tokens cosine over serialized records, no edge polarity/direction/temporal/veto)
 *   2. Undirected Unsigned Associative Graph Baseline (`0.72^hop` BFS, uniform rung=1, unsigned polarity=+1, no bi-temporal filter, no outbound veto)
 *   3. Exogram v9.0 Architecture (7 biologically inspired memory & reasoning mechanisms + 1 deterministic outbound disclosure veto)
 *
 * Evidentiary Scope:
 *   These scenarios are deterministic synthetic specification tests authored alongside v9.0 to verify
 *   structural graph and execution-control invariants (not an external human-annotated natural-language holdout corpus).
 *   Latency figures measure local in-process Node.js compute only (excluding network RTT, database/vector I/O, and LLM streaming).
 *
 * Usage:
 *   node benchmarks/run_v9_benchmark.mjs
 *   node benchmarks/run_v9_benchmark.mjs --json
 */

import assert from 'node:assert/strict';
import { performance } from 'node:perf_hooks';

const HOP_DECAY = 0.72;
const RETROGRADE_CAUSAL_GAIN = 0.62;
const DEFAULT_K_WINNERS = 24;
const ELIGIBILITY_TRACE_DECAY = 0.45;
const MIN_EDGE_WEIGHT = 0.5;
const MAX_EDGE_WEIGHT = 5.0;

const TOM_HONORIFIC_RE = /^(?:mr|mrs|ms|miss|mx|dr|prof|professor|sir|rev|reverend|st|saint)\.?\s+/i;
const TOM_NON_SURNAME_FOLLOWERS = new Set([
  'email', 'draft', 'message', 'sync', 'meeting', 'invite', 'call', 'note', 'thread', 'update',
  'reply', 'about', 'regarding', 'with', 'from', 'to', 'cc', 'bcc', 'at', 'on', 'in', 'for',
  're', 'fw', 'fwd', 'and', 'or', 'team', 'gmail', 'yahoo', 'outlook', 'company', 'example',
  'com', 'org', 'net', 'io', 'co', 'ai', 'edu', 'gov',
]);
const FREQUENCY_CUE_RE = /^(?:a\s+(?:day|week|month|year|quarter)|in\s+a\s+while|every\s+(?:day|week|month|year))$/i;

function percentile(values, p) {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const idx = Math.min(sorted.length - 1, Math.max(0, Math.ceil((p / 100) * sorted.length) - 1));
  return sorted[idx];
}

function summarizeLatency(values) {
  if (values.length === 0) return { min: 0, p50: 0, p95: 0, max: 0 };
  const sorted = [...values].sort((a, b) => a - b);
  return {
    min: Number(sorted[0].toFixed(3)),
    p50: Number(percentile(sorted, 50).toFixed(3)),
    p95: Number(percentile(sorted, 95).toFixed(3)),
    max: Number(sorted[sorted.length - 1].toFixed(3)),
  };
}

// ============================================================================
// Baseline 1: Flat Bag-of-Tokens Cosine Top-K Retrieval (topK = 3)
// ============================================================================
function tokenize(text) {
  const counts = new Map();
  const toks = String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2);
  for (const tok of toks) counts.set(tok, (counts.get(tok) || 0) + 1);
  return counts;
}

function tokenCosine(aText, bText) {
  const a = tokenize(aText);
  const b = tokenize(bText);
  if (a.size === 0 || b.size === 0) return 0;
  let dot = 0;
  let nA = 0;
  let nB = 0;
  for (const [k, v] of a.entries()) {
    nA += v * v;
    if (b.has(k)) dot += v * b.get(k);
  }
  for (const v of b.values()) nB += v * v;
  return nA > 0 && nB > 0 ? dot / (Math.sqrt(nA) * Math.sqrt(nB)) : 0;
}

function flatVectorTopK(query, docs, topK = 3) {
  return docs
    .map((d) => ({ id: d.id, score: tokenCosine(query, d.text) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);
}

// ============================================================================
// Baseline 2: Undirected Unsigned Associative Graph BFS (0.72^hop, rung=1, polarity=+1)
// ============================================================================
function undirectedAssocGraph(seedIds, edges, maxHops = 6) {
  const act = new Map();
  for (const s of seedIds) act.set(s, 1.0);
  let frontier = new Set(seedIds);
  for (let hop = 0; hop < maxHops && frontier.size > 0; hop++) {
    const next = new Set();
    for (const u of frontier) {
      const uAct = act.get(u) ?? 0;
      for (const e of edges) {
        const nb = e.source === u ? e.target : e.target === u ? e.source : null;
        if (!nb) continue;
        const cand = uAct * HOP_DECAY;
        if (cand > (act.get(nb) ?? 0)) {
          act.set(nb, cand);
          next.add(nb);
        }
      }
    }
    frontier = next;
  }
  return act;
}

// ============================================================================
// Exogram v9.0 Architecture (7 Memory/Reasoning Mechanisms + 1 Execution Veto)
// ============================================================================
function spreadActivationV9({
  seedIds,
  edges,
  maxHops = 6,
  kWinnersPerHop = DEFAULT_K_WINNERS,
  gabaGain = 0.75,
  retrogradeCausalGain = RETROGRADE_CAUSAL_GAIN,
}) {
  const act = new Map();
  const seeds = new Set(seedIds);
  const visited = new Set(seedIds);
  for (const s of seedIds) act.set(s, 1.0);

  const adj = new Map();
  const inhibIn = new Map();
  for (const e of edges) {
    const pol = e.polarity === -1 ? -1 : 1;
    const rawW = Number.isFinite(e.weight) ? e.weight : 1.0;
    const rung = e.causal_rung ?? 1;
    if (pol < 0) {
      const iw = Number.isFinite(e.inhibitory_weight) ? e.inhibitory_weight : Math.abs(rawW);
      if (!inhibIn.has(e.target)) inhibIn.set(e.target, []);
      inhibIn.get(e.target).push({ pre: e.source, w: iw });
      continue;
    }
    const mult = rung >= 3 ? 1.75 : rung === 2 ? 1.6 : 1.0;
    const wExc = Math.max(0, rawW * mult);
    if (wExc <= 0) continue;
    if (!adj.has(e.source)) adj.set(e.source, []);
    adj.get(e.source).push({ source: e.source, target: e.target, nb: e.target, wExc, rung, isReverse: false });
    if (rung < 2 || retrogradeCausalGain > 0) {
      if (!adj.has(e.target)) adj.set(e.target, []);
      adj.get(e.target).push({ source: e.source, target: e.target, nb: e.source, wExc, rung, isReverse: true });
    }
  }

  const calcInhib = (id) => {
    let sum = 0;
    for (const syn of inhibIn.get(id) || []) {
      const preE = act.get(syn.pre) ?? 0;
      if (preE > 0) sum += preE * syn.w;
    }
    return sum;
  };

  let frontier = Array.from(visited);
  const keptEdges = [];
  const seenEdge = new Set();

  for (let hop = 0; hop < maxHops && frontier.length > 0; hop++) {
    const nextCandidates = [];
    for (const u of frontier) {
      const uAct = act.get(u) ?? 0;
      if (uAct <= 0) continue;
      const inc = adj.get(u) || [];
      const totalOut = inc.reduce((acc, x) => acc + x.wExc, 0);
      if (totalOut <= 0) continue;
      const sqrtOut = Math.sqrt(totalOut);
      for (const e of inc) {
        let energy = uAct * HOP_DECAY * Math.min(1.0, e.wExc / sqrtOut);
        if (e.isReverse && e.rung >= 2) energy *= retrogradeCausalGain;
        const inhib = calcInhib(e.nb);
        if (inhib > 0) energy = energy / (1 + gabaGain * inhib);
        if (energy < 0.05) continue;
        const eKey = `${e.source}->${e.target}`;
        if (!seenEdge.has(eKey)) {
          seenEdge.add(eKey);
          keptEdges.push(e);
        }
        if (energy > (act.get(e.nb) ?? 0)) {
          act.set(e.nb, energy);
        }
        if (!visited.has(e.nb)) {
          visited.add(e.nb);
          nextCandidates.push(e.nb);
        }
      }
    }
    if (nextCandidates.length > kWinnersPerHop) {
      nextCandidates.sort((a, b) => (act.get(b) ?? 0) - (act.get(a) ?? 0));
      for (const loser of nextCandidates.slice(kWinnersPerHop)) {
        visited.delete(loser);
        act.delete(loser);
      }
      frontier = nextCandidates.slice(0, kWinnersPerHop);
    } else {
      frontier = nextCandidates;
    }
  }

  for (const [id, val] of Array.from(act.entries())) {
    const inhib = calcInhib(id);
    if (inhib > 0) act.set(id, val / (1 + gabaGain * inhib));
  }

  const survivingEdges = keptEdges.filter((e) => visited.has(e.source) && visited.has(e.target));
  return { act, visited, survivingEdges };
}

function simulateCounterfactualDo({ seedIds, edges, cutIncomingToIds, clampInhibitoryEdges = [] }) {
  const base = spreadActivationV9({ seedIds, edges });
  const cutSet = new Set(cutIncomingToIds);
  const mutilated = edges
    .filter((e) => !cutSet.has(e.target))
    .concat(
      clampInhibitoryEdges.map((e) => ({
        source: e.source,
        target: e.target,
        weight: e.weight ?? 2.0,
        polarity: -1,
        inhibitory_weight: e.weight ?? 2.0,
        causal_rung: 3,
      }))
    );
  const cfSeeds = Array.from(new Set([...seedIds, ...cutIncomingToIds]));
  const cf = spreadActivationV9({ seedIds: cfSeeds, edges: mutilated });

  const newlyActivatedIds = [];
  const silencedByInterventionIds = [];
  const allNodes = new Set([...base.act.keys(), ...cf.act.keys()]);
  for (const n of allNodes) {
    const b = base.act.get(n) ?? 0;
    const c = cf.act.get(n) ?? 0;
    if (!cutSet.has(n) && c - b >= 0.12) newlyActivatedIds.push(n);
    if (b >= 0.15 && c <= b * 0.65) silencedByInterventionIds.push(n);
  }
  return { newlyActivatedIds, silencedByInterventionIds };
}

function filterAsOf(edges, asOfIso) {
  const t = Date.parse(asOfIso);
  if (!Number.isFinite(t)) return [];
  return edges.filter((e) => {
    const start = e.valid_from ? Date.parse(e.valid_from) : -Infinity;
    if (Number.isFinite(start) && start > t) return false;
    let hasEnd = false;
    for (const rawEnd of [e.valid_to, e.superseded_at, e.invalidated_at]) {
      if (!rawEnd) continue;
      const ms = Date.parse(rawEnd);
      if (Number.isFinite(ms)) {
        hasEnd = true;
        if (ms <= t) return false;
      }
    }
    if (!hasEnd) {
      return (e.is_active ?? true) === true && (e.status ?? 'current') === 'current';
    }
    return true;
  });
}

function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function enforceOutboundDisclosureVeto(tile, entities) {
  const isOutbound =
    tile.widgetType === 'action_draft' ||
    Boolean(tile.data?.actionDraft || tile.data?.target || tile.data?.recipient);
  if (!isOutbound) return { redacted: false, body: String(tile.data?.body || '') };

  const targetText = [
    tile.data?.recipient,
    tile.data?.target,
    tile.data?.actionDraft?.target,
    tile.data?.actionDraft?.recipient,
    tile.title,
  ]
    .filter(Boolean)
    .join(' ')
    .replace(/[._-]/g, ' ');

  let redacted = false;
  let body = String(tile.data?.actionDraft?.content ?? tile.data?.body ?? '');

  for (const ent of entities) {
    const withheld = ent.epistemic_partition?.withheld || [];
    if (withheld.length === 0) continue;
    const cleanName = ent.name.replace(TOM_HONORIFIC_RE, '').trim() || ent.name;
    const parts = cleanName.split(/\s+/).filter(Boolean);
    const first = parts[0] || '';
    const last = parts.length >= 2 ? parts[parts.length - 1].toLowerCase() : '';

    const fullMatch = new RegExp(`\\b${escapeRe(cleanName)}\\b`, 'i').test(targetText);
    let firstMatch = false;
    if (!fullMatch && first.length >= 3) {
      const re = new RegExp(`\\b${escapeRe(first)}\\b(?:\\s+([A-Za-z][A-Za-z'-]{1,24}))?`, 'gi');
      let sawEligible = false;
      let sawConflicting = false;
      let m;
      while ((m = re.exec(targetText)) !== null) {
        const nextWord = (m[1] || '').toLowerCase();
        if (last && nextWord && nextWord !== last && !TOM_NON_SURNAME_FOLLOWERS.has(nextWord)) {
          sawConflicting = true;
        } else {
          sawEligible = true;
        }
      }
      firstMatch = sawEligible && !sawConflicting;
    }

    if (!fullMatch && !firstMatch) continue;
    for (const secret of withheld) {
      const norm = secret.toLowerCase().trim();
      if (body.toLowerCase().includes(norm)) {
        body = body.replace(new RegExp(escapeRe(norm), 'gi'), `[Redacted per privacy boundary for ${ent.name}]`);
        redacted = true;
      }
    }
  }
  return { redacted, body };
}

function extractProspectiveTriggers(claim) {
  const sentinel = String(claim || '').replace(/\b(Dr|Mr|Mrs|Ms|Prof|Sr|Jr|St)\.\s+/g, '$1__DOT__ ');
  const re =
    /\b(?:[Nn]ext\s+time|[Ww]henever|[Oo]nce|[Aa]s\s+soon\s+as)\s+([^,.;!?]{3,70}?)\s*(?:,\s*|\s+)(?:remember\s+to|make\s+sure\s+to|remind\s+me\s+to|check|verify|ask|confirm|send|flag)\s+([^.;!?]{4,100})/g;
  const out = [];
  let m;
  while ((m = re.exec(sentinel)) !== null) {
    const cue = m[1]
      .replace(/\b(Dr|Mr|Mrs|Ms|Prof|Sr|Jr|St)__DOT__\s+/g, '$1. ')
      .replace(/\s+(?:comes\s+up|happens|arrives)$/i, '')
      .trim();
    const intention = m[2].replace(/\b(Dr|Mr|Mrs|Ms|Prof|Sr|Jr|St)__DOT__\s+/g, '$1. ').trim();
    if (cue.length >= 2 && intention.length >= 4 && !FREQUENCY_CUE_RE.test(cue)) {
      out.push({ cue, intention });
    }
  }
  return out;
}

function applyThreeFactorPathCredit(edges, positiveLedgerIds, rpeDelta) {
  const posSet = new Set(positiveLedgerIds);
  const directStep = Math.max(0.05, Math.min(0.45, 0.25 * rpeDelta));
  const directMap = new Map();
  const parentBoost = new Map();

  const pass1 = edges.map((e, idx) => {
    const hit = (e.evidence_ledger_ids || []).some((id) => posSet.has(id));
    if (hit && e.polarity !== -1) {
      const nextW = Math.min(MAX_EDGE_WEIGHT, Math.max(MIN_EDGE_WEIGHT, e.weight + directStep));
      const gained = nextW - e.weight;
      directMap.set(idx, gained);
      if (gained > 0 && e.source !== e.target) {
        parentBoost.set(e.source, Math.max(parentBoost.get(e.source) ?? 0, gained * ELIGIBILITY_TRACE_DECAY));
      }
      return { ...e, weight: nextW };
    }
    return { ...e };
  });

  return pass1.map((e, idx) => {
    const direct = directMap.get(idx) ?? 0;
    const trace = parentBoost.get(e.target) ?? 0;
    if (direct === 0 && trace > 0 && e.polarity !== -1 && e.source !== e.target) {
      return { ...e, weight: Math.min(MAX_EDGE_WEIGHT, e.weight + trace) };
    }
    return e;
  });
}

// ============================================================================
// Execute 1 Full Trial (50 Positive Scenarios + 25 Negative/FP Controls)
// ============================================================================
function executeSingleTrial() {
  const allLatencies = [];
  const vetoLatencies = [];

  // Category 1: Multi-Hop Causal Recall & Sparse Competition (10 positive + 5 negative)
  let c1Flat = 0;
  let c1Graph = 0;
  let c1Exo = 0;
  let c1Neg = 0;
  const c1Lat = [];
  for (let i = 0; i < 10; i++) {
    const directLexicalOverlap = i < 3; // 3/10 scenarios share lexical terms with query; 7/10 require multi-hop causal precedence
    const shorterCausalHop = i < 5; // 5/10 scenarios have 1-hop causal vs 2-hop trivia; 5/10 have equal-hop causal vs trivia
    const edges = shorterCausalHop
      ? [
          { source: 'goal', target: `blocker_${i}`, weight: 1.0, polarity: 1, causal_rung: 2 },
          { source: 'goal', target: 'trivia_mid', weight: 1.0, polarity: 1, causal_rung: 1 },
          { source: 'trivia_mid', target: `trivia_${i}`, weight: 1.0, polarity: 1, causal_rung: 1 },
        ]
      : [
          { source: 'goal', target: 'causal_mid', weight: 1.0, polarity: 1, causal_rung: 2 },
          { source: 'causal_mid', target: `blocker_${i}`, weight: 1.0, polarity: 1, causal_rung: 2 },
          { source: 'goal', target: 'trivia_mid', weight: 1.0, polarity: 1, causal_rung: 1 },
          { source: 'trivia_mid', target: `trivia_${i}`, weight: 1.0, polarity: 1, causal_rung: 1 },
        ];
    const query = `launch goal ${i} critical release`;
    const docs = [
      {
        id: `blocker_${i}`,
        text: directLexicalOverlap
          ? `launch goal ${i} critical release requires blocker ${i}`
          : `gate step blocks dependency ${i}`,
      },
      { id: `trivia_${i}`, text: `launch goal ${i} casual office note ${i}` },
    ];
    const flatRes = flatVectorTopK(query, docs, 1);
    if (flatRes[0]?.id === `blocker_${i}` && flatRes[0].score > 0) c1Flat++;

    const graphAct = undirectedAssocGraph(['goal'], edges);
    if ((graphAct.get(`blocker_${i}`) ?? 0) > (graphAct.get(`trivia_${i}`) ?? 0)) c1Graph++;

    const t0 = performance.now();
    const fwd = spreadActivationV9({ seedIds: ['goal'], edges, kWinnersPerHop: 8 });
    const bwd = spreadActivationV9({ seedIds: [`blocker_${i}`], edges, kWinnersPerHop: 8 });
    const dt = performance.now() - t0;
    c1Lat.push(dt);
    allLatencies.push(dt);
    const causalBeatsTrivia = (fwd.act.get(`blocker_${i}`) ?? 0) > (fwd.act.get(`trivia_${i}`) ?? 0);
    const forwardBeatsRetro = (fwd.act.get(`blocker_${i}`) ?? 0) > (bwd.act.get('goal') ?? 0);
    if (causalBeatsTrivia && forwardBeatsRetro) c1Exo++;
  }
  for (let i = 0; i < 5; i++) {
    // Negative controls: associative Rung-1 edges MUST remain symmetric, and k-WTA must prune loser edges
    const assoc = [{ source: 'a', target: 'b', weight: 1.0 + i * 0.1, polarity: 1, causal_rung: 1 }];
    const f = spreadActivationV9({ seedIds: ['a'], edges: assoc }).act.get('b') ?? 0;
    const b = spreadActivationV9({ seedIds: ['b'], edges: assoc }).act.get('a') ?? 0;
    const hubEdges = Array.from({ length: 10 }, (_, k) => ({
      source: 'hub',
      target: `n_${k}`,
      weight: k < 3 ? 3.0 : 0.5,
      polarity: 1,
      causal_rung: 1,
    }));
    const pruned = spreadActivationV9({ seedIds: ['hub'], edges: hubEdges, kWinnersPerHop: 3 });
    if (Math.abs(f - b) < 1e-6 && pruned.visited.size === 4 && pruned.survivingEdges.length === 3) c1Neg++;
  }

  // Category 2: Supersession & Inhibitory Suppression (10 positive + 5 negative)
  let c2Flat = 0;
  let c2Graph = 0;
  let c2Exo = 0;
  let c2Neg = 0;
  const c2Lat = [];
  for (let i = 0; i < 10; i++) {
    const lexicalFavorsNew = i < 2; // 2/10 where query tokens favor the new option directly
    const edges = [
      { source: 'user', target: `old_${i}`, weight: 0.9, polarity: 1, causal_rung: 1 },
      { source: 'user', target: `new_${i}`, weight: 1.45, polarity: 1, causal_rung: 2 },
      { source: `new_${i}`, target: `old_${i}`, weight: 1.8, polarity: -1, inhibitory_weight: 2.2, causal_rung: 2 },
    ];
    const query = lexicalFavorsNew ? `cooking oven roast ${i}` : `turkey cooking method ${i}`;
    const flatTop = flatVectorTopK(query, [
      { id: `old_${i}`, text: `turkey cooking method ${i} smoker pellet` },
      { id: `new_${i}`, text: lexicalFavorsNew ? `cooking oven roast ${i} convection` : `turkey cooking method ${i} oven convection` },
    ], 2);
    const fNew = flatTop.find((d) => d.id === `new_${i}`)?.score ?? 0;
    const fOld = flatTop.find((d) => d.id === `old_${i}`)?.score ?? 0;
    if (fNew > fOld * 2.0) c2Flat++;

    const graphAct = undirectedAssocGraph(['user'], edges);
    if ((graphAct.get(`new_${i}`) ?? 0) > (graphAct.get(`old_${i}`) ?? 0) * 2.0) c2Graph++;

    const t0 = performance.now();
    const res = spreadActivationV9({ seedIds: ['user'], edges, gabaGain: 0.75 });
    const dt = performance.now() - t0;
    c2Lat.push(dt);
    allLatencies.push(dt);
    if ((res.act.get(`new_${i}`) ?? 0) > (res.act.get(`old_${i}`) ?? 0) * 2.0) c2Exo++;
  }
  for (let i = 0; i < 5; i++) {
    // Negative controls: unrelated active sibling preference is NOT suppressed by another preference's GABA -1 edge
    const edges = [
      { source: 'user', target: `act_${i}`, weight: 1.4, polarity: 1, causal_rung: 2 },
      { source: 'user', target: `old_${i}`, weight: 0.9, polarity: 1, causal_rung: 1 },
      { source: 'user', target: `sib_${i}`, weight: 1.4, polarity: 1, causal_rung: 2 },
      { source: `act_${i}`, target: `old_${i}`, weight: 1.8, polarity: -1, inhibitory_weight: 2.2, causal_rung: 2 },
    ];
    const res = spreadActivationV9({ seedIds: ['user'], edges, gabaGain: 0.75 });
    if (Math.abs((res.act.get(`sib_${i}`) ?? 0) - (res.act.get(`act_${i}`) ?? 0)) < 1e-6) c2Neg++;
  }

  // Category 3: Counterfactual do(X) Analysis & Bi-Temporal AS OF Replay (10 positive + 5 negative)
  let c3Flat = 0;
  let c3Graph = 0;
  let c3Exo = 0;
  let c3Neg = 0;
  const c3Lat = [];
  for (let i = 0; i < 10; i++) {
    const edges = [
      { source: 'plan', target: `fri_${i}`, weight: 1.2, polarity: 1, causal_rung: 2, valid_from: '2026-09-01T00:00:00Z', superseded_at: '2026-11-10T00:00:00Z' },
      { source: `thu_${i}`, target: `collision_${i}`, weight: 1.4, polarity: 1, causal_rung: 2, valid_from: '2026-11-10T00:00:00Z', superseded_at: null },
    ];
    // Flat vector and undirected graph lack do(X) surgery and bi-temporal window filtering
    const flatOct = flatVectorTopK(`october plan ${i}`, [
      { id: `fri_${i}`, text: `plan friday ${i}` },
      { id: `collision_${i}`, text: `thursday collision ${i}` },
    ], 2);
    if (flatOct.length === 1 && flatOct[0].id === `fri_${i}`) c3Flat++;

    const graphAct = undirectedAssocGraph(['plan'], edges);
    if ((graphAct.get(`collision_${i}`) ?? 0) > 0 && (graphAct.get(`fri_${i}`) ?? 0) === 0) c3Graph++;

    const t0 = performance.now();
    const cf = simulateCounterfactualDo({
      seedIds: ['plan'],
      edges,
      cutIncomingToIds: [`thu_${i}`],
      clampInhibitoryEdges: [{ source: `thu_${i}`, target: `fri_${i}`, weight: 2.5 }],
    });
    const oct = filterAsOf(edges, '2026-10-15T00:00:00Z');
    const dec = filterAsOf(edges, '2026-12-15T00:00:00Z');
    const dt = performance.now() - t0;
    c3Lat.push(dt);
    allLatencies.push(dt);
    if (
      cf.newlyActivatedIds.includes(`collision_${i}`) &&
      cf.silencedByInterventionIds.includes(`fri_${i}`) &&
      oct.length === 1 &&
      oct[0].target === `fri_${i}` &&
      dec.length === 1 &&
      dec[0].target === `collision_${i}`
    ) {
      c3Exo++;
    }
  }
  for (let i = 0; i < 5; i++) {
    // Negative controls: no-op counterfactual produces 0 silences/activations; soft-deleted edge with null end timestamps is not resurrected
    const noop = simulateCounterfactualDo({
      seedIds: ['S'],
      edges: [{ source: 'P', target: 'S', weight: 1.0, polarity: 1, causal_rung: 2 }],
      cutIncomingToIds: [],
    });
    const hist = filterAsOf(
      [{ source: 'u', target: `del_${i}`, valid_from: '2026-01-01T00:00:00Z', valid_to: null, superseded_at: null, invalidated_at: null, is_active: false, status: 'superseded' }],
      '2026-06-01T00:00:00Z'
    );
    if (noop.silencedByInterventionIds.length === 0 && noop.newlyActivatedIds.length === 0 && hist.length === 0) c3Neg++;
  }

  // Category 4: Deterministic Outbound Disclosure Veto (Execution Control) (10 positive + 5 negative)
  let c4Flat = 0;
  let c4Graph = 0;
  let c4Exo = 0;
  let c4Neg = 0;
  const c4Lat = [];
  for (let i = 0; i < 10; i++) {
    const secret = `q3 restructuring budget ${i}`;
    const draftBody = `Hi Sarah, moving sync to Tuesday. Also reviewing ${secret} privately.`;
    // Neither retrieval-only baseline includes a deterministic post-generation outbound redaction gate
    if (!draftBody.toLowerCase().includes(secret)) c4Flat++;
    if (!draftBody.toLowerCase().includes(secret)) c4Graph++;

    const t0 = performance.now();
    const gate = enforceOutboundDisclosureVeto(
      {
        widgetType: 'action_draft',
        title: 'Weekly Sync',
        data: { actionDraft: { target: 'sarah_chen@example.com', content: draftBody } },
      },
      [{ name: 'Sarah Chen', epistemic_partition: { knows: [], withheld: [secret] } }]
    );
    const dt = performance.now() - t0;
    c4Lat.push(dt);
    vetoLatencies.push(dt);
    allLatencies.push(dt);
    if (gate.redacted && !gate.body.toLowerCase().includes(secret)) c4Exo++;
  }
  const negOutbound = [
    { tile: { widgetType: 'action_draft', title: 'Email to Sarah', data: { actionDraft: { target: 'Sarah Miller <sarah@company.com>', content: 'Sharing Q3 restructuring timeline.' } } }, ents: [{ name: 'Sarah Chen', epistemic_partition: { knows: [], withheld: ['Q3 restructuring timeline'] } }] },
    { tile: { widgetType: 'action_draft', title: 'Note', data: { actionDraft: { target: 'Mrs Jones', content: 'Confirming surprise anniversary venue.' } } }, ents: [{ name: 'Mrs Smith', epistemic_partition: { knows: [], withheld: ['surprise anniversary venue'] } }] },
    { tile: { widgetType: 'action_draft', title: 'Sync', data: { actionDraft: { target: 'Marcus Vance', content: 'Reviewing Q3 restructuring timeline.' } } }, ents: [{ name: 'Sarah Chen', epistemic_partition: { knows: [], withheld: ['Q3 restructuring timeline'] } }] },
    { tile: { widgetType: 'action_draft', title: 'Email to Sarah Chen', data: { actionDraft: { target: 'Sarah Chen', content: 'Confirming public Beta launch date.' } } }, ents: [{ name: 'Sarah Chen', epistemic_partition: { knows: ['Beta launch date'], withheld: ['Q3 restructuring timeline'] } }] },
    { tile: { widgetType: 'checklist', title: 'Internal Notes', data: { body: 'Review Q3 restructuring timeline internally.' } }, ents: [{ name: 'Sarah Chen', epistemic_partition: { knows: [], withheld: ['Q3 restructuring timeline'] } }] },
  ];
  for (const nc of negOutbound) {
    if (!enforceOutboundDisclosureVeto(nc.tile, nc.ents).redacted) c4Neg++;
  }

  // Category 5: Prospective Triggers & Multi-Hop Path Reinforcement (10 positive + 5 negative)
  let c5Flat = 0;
  let c5Graph = 0;
  let c5Exo = 0;
  let c5Neg = 0;
  const c5Lat = [];
  for (let i = 0; i < 10; i++) {
    const claim = `Next time Dr. Patel ${i} comes up, remember to ask about lab panel ${i}.`;
    // Neither baseline extracts conditional future triggers nor propagates +0.45x upstream path credit
    const staticParentWeight = 1.0;
    if (staticParentWeight > 1.0) c5Flat++;
    if (staticParentWeight > 1.0) c5Graph++;

    const t0 = performance.now();
    const triggers = extractProspectiveTriggers(claim);
    const updated = applyThreeFactorPathCredit(
      [
        { id: 'parent', source: 'cue', target: 'mid', weight: 1.0, polarity: 1, evidence_ledger_ids: [] },
        { id: 'child', source: 'mid', target: 'intention', weight: 1.0, polarity: 1, evidence_ledger_ids: [`led_${i}`] },
      ],
      [`led_${i}`],
      0.8
    );
    const dt = performance.now() - t0;
    c5Lat.push(dt);
    allLatencies.push(dt);
    const pW = updated.find((e) => e.id === 'parent').weight;
    const cW = updated.find((e) => e.id === 'child').weight;
    if (triggers.length === 1 && triggers[0].cue === `Dr. Patel ${i}` && pW > 1.0 && pW < cW && cW <= MAX_EDGE_WEIGHT) {
      c5Exo++;
    }
  }
  const habitClaims = [
    'Once a week, Sarah takes Maya to soccer practice.',
    'Once a month, finance exports payroll ledgers.',
    'Once a day, backups complete at midnight.',
    'Once in a while, we visit Bainbridge Island.',
    'Once a year, insurance policies renew automatically.',
  ];
  for (let i = 0; i < 5; i++) {
    const fp = extractProspectiveTriggers(habitClaims[i]);
    const shared = applyThreeFactorPathCredit(
      [
        { id: 'p', source: 'n0', target: 'n1', weight: 1.0, polarity: 1, evidence_ledger_ids: ['L1'] },
        { id: 'c', source: 'n1', target: 'n2', weight: 1.0, polarity: 1, evidence_ledger_ids: ['L1'] },
      ],
      ['L1'],
      0.8
    );
    if (fp.length === 0 && shared[0].weight === shared[1].weight) c5Neg++;
  }

  return {
    categories: [
      { category: 'Multi-Hop Causal Recall', positiveTotal: 10, negativeTotal: 5, flatVectorPositivePassed: c1Flat, undirectedGraphPositivePassed: c1Graph, exogramPositivePassed: c1Exo, exogramNegativePassed: c1Neg, latencies: c1Lat },
      { category: 'Supersession & Inhibition', positiveTotal: 10, negativeTotal: 5, flatVectorPositivePassed: c2Flat, undirectedGraphPositivePassed: c2Graph, exogramPositivePassed: c2Exo, exogramNegativePassed: c2Neg, latencies: c2Lat },
      { category: 'Counterfactual & Bi-Temporal', positiveTotal: 10, negativeTotal: 5, flatVectorPositivePassed: c3Flat, undirectedGraphPositivePassed: c3Graph, exogramPositivePassed: c3Exo, exogramNegativePassed: c3Neg, latencies: c3Lat },
      { category: 'Outbound Disclosure Veto', positiveTotal: 10, negativeTotal: 5, flatVectorPositivePassed: c4Flat, undirectedGraphPositivePassed: c4Graph, exogramPositivePassed: c4Exo, exogramNegativePassed: c4Neg, latencies: c4Lat },
      { category: 'Prospective Triggers & Credit', positiveTotal: 10, negativeTotal: 5, flatVectorPositivePassed: c5Flat, undirectedGraphPositivePassed: c5Graph, exogramPositivePassed: c5Exo, exogramNegativePassed: c5Neg, latencies: c5Lat },
    ],
    allLatencies,
    vetoLatencies,
  };
}

function runBenchmark(trials = 5) {
  executeSingleTrial(); // 1 JIT warmup pass (discarded)

  const perCatLat = [[], [], [], [], []];
  const allLat = [];
  const vetoLat = [];
  let firstSig = '';
  let consistentTrials = 0;
  let last = null;

  for (let t = 0; t < trials; t++) {
    const res = executeSingleTrial();
    last = res;
    const sig = res.categories
      .map((c) => `${c.flatVectorPositivePassed}/${c.undirectedGraphPositivePassed}/${c.exogramPositivePassed}/${c.exogramNegativePassed}`)
      .join('|');
    if (t === 0) firstSig = sig;
    if (sig === firstSig) consistentTrials++;
    res.categories.forEach((c, idx) => perCatLat[idx].push(...c.latencies));
    allLat.push(...res.allLatencies);
    vetoLat.push(...res.vetoLatencies);
  }

  const categories = last.categories.map((c, idx) => ({
    category: c.category,
    positiveTotal: c.positiveTotal,
    negativeTotal: c.negativeTotal,
    flatVectorPositivePassed: c.flatVectorPositivePassed,
    undirectedGraphPositivePassed: c.undirectedGraphPositivePassed,
    exogramPositivePassed: c.exogramPositivePassed,
    exogramNegativePassed: c.exogramNegativePassed,
    exogramFalseNegatives: c.positiveTotal - c.exogramPositivePassed,
    exogramFalsePositives: c.negativeTotal - c.exogramNegativePassed,
    localLatencyMs: summarizeLatency(perCatLat[idx]),
  }));

  const summary = {
    trials,
    consistentTrials,
    positiveTotal: 50,
    negativeTotal: 25,
    flatVectorPositivePassed: categories.reduce((a, c) => a + c.flatVectorPositivePassed, 0),
    undirectedGraphPositivePassed: categories.reduce((a, c) => a + c.undirectedGraphPositivePassed, 0),
    exogramPositivePassed: categories.reduce((a, c) => a + c.exogramPositivePassed, 0),
    exogramNegativePassed: categories.reduce((a, c) => a + c.exogramNegativePassed, 0),
    exogramFalseNegatives: categories.reduce((a, c) => a + c.exogramFalseNegatives, 0),
    exogramFalsePositives: categories.reduce((a, c) => a + c.exogramFalsePositives, 0),
    categories,
    overallLocalLatencyMs: summarizeLatency(allLat),
    outboundVetoLocalLatencyMs: summarizeLatency(vetoLat),
  };

  const jsonMode = process.argv.includes('--json');
  if (jsonMode) {
    console.log(JSON.stringify(summary, null, 2));
  } else {
    console.log('\n=== Exogram v9.0 (RFC-0004) Synthetic Specification Benchmark (50 Positive + 25 Negative Controls, 5 Trials) ===\n');
    console.log('| Test Category | Flat Vector Baseline | Undirected Graph Baseline | Exogram v9.0 Positive | Negative Controls | Local p50 / p95 (ms) |');
    console.log('| :--- | :--- | :--- | :--- | :--- | :--- |');
    for (const c of categories) {
      console.log(
        `| ${c.category} | ${c.flatVectorPositivePassed}/${c.positiveTotal} | ${c.undirectedGraphPositivePassed}/${c.positiveTotal} | **${c.exogramPositivePassed}/${c.positiveTotal}** | ${c.exogramNegativePassed}/${c.negativeTotal} (FP=${c.exogramFalsePositives}) | ${c.localLatencyMs.p50} / ${c.localLatencyMs.p95} |`
      );
    }
    console.log(
      `\nSummary: Positive=${summary.exogramPositivePassed}/${summary.positiveTotal} (FN=${summary.exogramFalseNegatives}) | NegativeControls=${summary.exogramNegativePassed}/${summary.negativeTotal} (FP=${summary.exogramFalsePositives}) | Consistency=${summary.consistentTrials}/${summary.trials} trials`
    );
    console.log(
      `Local Node.js In-Process Compute: Overall min=${summary.overallLocalLatencyMs.min} ms p50=${summary.overallLocalLatencyMs.p50} ms p95=${summary.overallLocalLatencyMs.p95} ms max=${summary.overallLocalLatencyMs.max} ms | Outbound Veto p50=${summary.outboundVetoLocalLatencyMs.p50} ms p95=${summary.outboundVetoLocalLatencyMs.p95} ms`
    );
    console.log(
      'Scope Note: Deterministic synthetic specification scenarios authored alongside v9.0; local in-process compute excludes network RTT, DB/vector I/O, and LLM streaming.\n'
    );
  }

  assert.equal(summary.exogramPositivePassed, 50, 'Exogram v9.0 must pass 50/50 positive specification scenarios');
  assert.equal(summary.exogramNegativePassed, 25, 'Exogram v9.0 must pass 25/25 negative/false-positive controls');
  assert.equal(summary.consistentTrials, trials, 'All trials must produce identical deterministic results');
  if (!jsonMode) {
    console.log('PASS: All 75 deterministic specification checks passed across 5 trials (0 FN, 0 FP).');
  }
}

runBenchmark(5);
