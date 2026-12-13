---
name: s-qa
description: Independently verify a frozen candidate through fast, vertical-slice, or final QA and return evidence, defects, boundaries, and useful feedback. Use for QA after product changes, final simulations, or a standalone quality check.
---

# S QA

Establish the deliverable under review from the supplied acceptance and candidate evidence before choosing or loading specialist checks.

Protect the product and improve the next decision. Inspect a frozen candidate without modifying maintained product or maintained tests. Temporary probes and evidence may live outside maintained output for the check. Bind every observation to the exact candidate; a product mutation invalidates affected evidence.

Independent acceptance starts in a fresh context with the accepted contract, candidate identity, and relevant project constraints, without inherited builder conversation or rationale. A review performed in the builder's context remains self-verification.

For a well-defined task, derive valid inputs and precision from the contract and types. Check the general rule and preserved behavior against an independent expectation. Where practical, sweep combinations at each boundary and its nearest valid neighbors.

Preserve each verifier-chosen probe as a complete executable command or link its saved file with the invocation and result.

## Select the evidence depth

- **Fast:** focused feedback near a mutation unit. Check the changed behavior, core journey, applicable acceptance, boundaries, and silent wrong output. Exclude simulations and known long-running checks. Fast QA cannot claim final acceptance.
- **Slice:** exercise a meaningful vertical slice across its real layers and interfaces. Use rendered interaction or simulation when that is where the failure can exist.
- **Final:** exercise accumulated acceptance, cross-slice behavior, regressions, integration, and the destination as a whole. This mode owns justified end-to-end simulations and reuses current unaffected evidence.

The project's testing pyramid and defined checks remain authoritative. These modes describe feedback placement and cost, not code-versus-no-code techniques.

## Produce actionable evidence

For every applicable acceptance condition, record the action or command, observed result, evidence location, and pass/fail/blocked verdict. Add a verifier-chosen probe against the riskiest plausible false pass.

Before issuing a defect, locate the exact failing evidence and recheck that location with a focused observation or discriminating probe. Reconcile conflicting observations so the finding supports a repair rather than an inspection error.

A probe's exit status must match its stated expectation: required rejection is a passing outcome, not a failed test. For a new defect probe, demonstrate that the same assertion passes a contract-conforming control and fails the suspected behavior, using isolated fixtures when necessary. If a control cannot be established, report that limitation and keep the probe's verdict provisional.

Report supported observations as defects, observed boundaries or undecided policy, coverage gaps, user/operator friction, or actionable opportunities. When visual presentation or interaction is material to the requested outcome, established quality target or a concrete presentation risk, read and apply [S UI Check](../s-ui-check/SKILL.md) in its delivered medium. When it contains content intended for people, read and apply [Slop Sweep](../slop-sweep/SKILL.md). Select checks appropriate to the medium and intended use. Report applicable coverage outcomes distinctly; missing rendered evidence leaves visual acceptance open. Avoid quotas and tracker pollution; connect related symptoms to the smallest evidenced cause.

After repair, independently recheck the finding and relevant regressions against the new candidate. A checker that does not return identifiable, retrievable evidence is unavailable, not passed and not pending forever.

Return the report in-channel; create no report or run-state artifact unless requested.

Keep the verdict compact. Use one coverage table when several checks need comparison. Cover identity, checks, observed outcomes, coverage, gaps and verdict once. Expand for material findings or limitations. If a report file is requested, create its parent directory and write the complete report in one invocation; after a successful write, return its exact path and verdict without routinely rereading it. Reinspect when the write failed or its contents are uncertain.
