# Software verification

The project's testing pyramid and defined checks remain authoritative. These modes describe feedback placement and cost, not code-versus-no-code techniques.

Test known edges directly. For risky input combinations or sequences, use property-based tests at the lowest relevant layer. Clarify ambiguous rules first. Isolate and reset disposable fixtures. Keep credentials, live accounts and external writes out of generated checks. Protect traces and stop unsafe runs.

Set a budget. Sample repeatable inputs in fast checks, vary sequences in slice checks and replay regressions in final checks. Test missed transitions or report gaps. Record starting state, seed or trace, cases and coverage. Minimize failures and replay against a conforming control. Generated passes cannot clear failed or blocked checks. Investigate changed verdicts and lost coverage.

When implementation supplies mutation or diff-based CRAP evidence, verify its source/test identity, fresh passing baseline, measured scope and unknowns. Check that claimed mutant kills come from relevant assertions; test-only changes invalidate prior kill evidence. Investigate consequential survivors and rerun a focused falsifier when needed. Use the implementation's project command and evidence contract; a score alone does not establish behavior or replace independent QA.

Match exit status to the expected outcome, including rejection.

Trace supported callers. Check for dead code across public, dynamic, configured, build and recovery paths. Verify both removal and retained behavior.

Challenge a plausible violation of the user request or domain rule that other checks could miss. For stateful behavior, look for a missing transition by varying prior state and checking the next observable effect. Verify that a retained test fails for the intended reason and accepts a conforming control. Distinguish invalid fixtures and wrong assertions from product defects. A temporary QA probe can establish current behavior but cannot by itself establish regression protection.
