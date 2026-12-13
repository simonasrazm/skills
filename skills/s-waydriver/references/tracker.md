# Tracker Operations

Prefer the project's configured issue tracker and its native child, dependency, assignment, label, notification, and query primitives. The tracker should make the frontier visible without reconstructing it from prose.

Before creating tickets in a shared tracker, establish the intended tracking location from explicit configuration or relevant existing work and ownership. Record the evidence connecting this effort to that location. When investigation leaves plausible alternatives unresolved, ask the person where the effort belongs and keep proposed tickets locally until answered. Bind the established location to its intended account/tenant, project or repository, and visibility. Verify native IDs and actual states rather than treating a local label mapping as a tracker mutation.

## Well-defined tasks

Use one ticket in the configured tracker or `.scratch/<effort>/delivery/NN-<slug>.md`. Keep status, acceptance, candidate and evidence together there through closure. When durable coordination becomes necessary, link the run from that ticket and follow the workflow below.

## Coordinated work

Maintain two linked carriers:

- a Wayfinder-compatible **decision map** with decision-ticket children;
- a **delivery map** with acceptance-bearing implementation children.

Create all units before wiring dependency edges when the tracker needs stable ids. Claim a unit before work. Resolve it with the answer or artifact, evidence pointer, newly exposed fog/frontier, and a concise pointer from its parent map. Keep detail in one authoritative location.

Without configured tracker operations, use:

```text
.scratch/<effort>/
├── map.md
├── delivery.md
├── issues/
│   └── NN-<decision-name>.md
└── delivery/
    └── NN-<unit-name>.md
```

Decision files carry `Type`, `Status`, and `Blocked by`. Delivery files carry `Status`, `Blocked by`, acceptance, candidate, and evidence pointers. The frontier is the open, unblocked, unclaimed set in the relevant carrier.

An executing delivery file also links its [execution run](execution-runs.md) at `.scratch/.sflo/NN-<slug>/run.md`. Resolve this path from the project root, independently of the tracker carrier; new run artifacts live inside `.scratch/`.

External trackers may express the two maps and their children differently; preserve the semantics rather than inventing provider commands. If native blocking is absent, record explicit dependencies in the unit and derive the frontier from them.

Carry each unit’s applicable source commitments, interfaces and acceptance evidence into its handoff, with a retrievable source. Reconcile existing work before creating duplicates. New in-scope findings remain linked to the map; changed decisions update their authoritative record in place and invalidate affected work; maps and tickets link the current record. Distinguish waiting from active claims, and verify claim ownership before releasing or taking over unfinished work.
