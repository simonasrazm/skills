---
name: experiment
description: Design and run bounded experiments to test explanations or choose between alternatives. Use for A/B tests, isolating causes, evaluating skill changes, measurement, power and stopping decisions.
---

# Experiment

Start with the question and reuse adequate evidence. State the competing explanations, what each predicts and an observation that would distinguish them. For a change, identify current practice and the smallest gain worth acting on.

## Measure the intended effect

Choose one primary outcome and define success, unit, denominator, population, time window and handling of missing observations. Count eligible attempts including failures before the first logged event. Preserve hard obligations separately. Specify unacceptable regressions, resource costs and whose choice governs a trade-off.

Reconstruct failures from evidence available at the time. Include a near miss, a valid control and another case testing the same mechanism. Keep private details local. Check that the grader accepts a good result and detects a planted fault.

For conversation replays, [verify](scripts/verify_replay.py) the original roles, visible turns and answering thread. Restore files and catalog entries as of the request or hide them. Score shortened history and forced routing separately.

## Choose a design before running

### Required invariant

Exercise the actual implementation on matched valid and violating inputs. A deterministic breach rejects that version. Verify the control and retest the repair.

### Change with variable outcomes

Pair alternatives on the same inputs where carryover can be prevented. Randomize assignment within blocks, balance run order and reset state. For lasting exposure, randomize independent users, teams or projects instead. Select the [statistical analysis](statistics.md) before sampling.

### Several plausible causes

Reproduce the original contrast. Change one factor against the same baseline. For coupled changes, compare each alone and together. Check whether each effect persists with the other factor present and absent. Repeat noisy contrasts. Record what remains unexplained when the baseline also succeeds.

### Isolate a decision

Hold evidence fixed across variants. Vary only the relevant difference across cases, including gain, tie, loss and missing information. Check the decision, every recommendation and actual execution separately. Trace the first divergence. Then remove supplied conclusions and test the full path.

### Skill changes

Separate discovery from instruction use. Match fresh sessions on model settings, tools, evidence and authority. Verify actual reads and artifacts. Test order with identical clauses, wording with fixed order, branching with fixed meaning. Test reuse with a cold reader after the writer exits. Score discovery, application and reopening on changed evidence separately.

### Baseline headroom

Before funding a comparison, show the required gain and the best attainable gain in the same units. Account for fixed successes, locked cases and subgroup limits. For fresh observations, estimate the range from separate pilot evidence. When the target is unreachable, stop that comparison. Preserve the target and use untouched, discriminating cases for a new test. State which population they represent.

### Full adoption rule

Write the complete decision rule, including the worthwhile gain, statistical threshold, costs and vetoes. Check a passing result and a near miss. [Calculate or bound the chance of meeting all conditions together](statistics.md#joint-decision-probability) under plausible effects and the null.

### Minimum funding probability

Before committing resources, freeze the minimum chance of passing the full rule and its basis in the owner's policy or the stakes. Compare the joint forecast across credible scenarios with that minimum. Fund confirmation only when the lower bound clears the agreed cutoff. Stop when even the upper bound falls short.

### Missing threshold or uncertain forecast

State the missing decision input. Propose a justified cutoff for review or bound the uncertainty with a separately budgeted screen. Specify what would release further spending. Keep confirmation on hold until the criterion is met.

## Set a budget and stop rule

Freeze inputs, variants, primary comparison, key, assignment, sample plan, escalation and exclusions in the existing record. Price a matched block including grading and resets. Reserve unseen cases and capacity for confirmation and independent acceptance first. Show the remaining allowance for setup, exploration, retries and repair. Check costs after a pilot.

- **Screen.** Run the cheapest discriminating check. Shared passes verify coverage. Escalate only if a harder contrast could change the decision. A confirmed veto ends that candidate and releases unused capacity.
- **Confirm.** Freeze the exact candidate. Compare it with the original through normal use to the delivered result on untouched cases. Recheck affected behavior after edits. Run to the planned endpoint or prespecified futility bound. Report early stops.
- **At the limit.** Keep failures and incomplete runs. Apply the same retry rule to both arms. Distinguish rejection, insufficient evidence and demonstrated equivalence. Retain an acceptable incumbent when evidence is insufficient. Report screening alone when confirmation is unaffordable.

## Evaluate and report

Run deterministic checks first. Give a blind reviewer the original task and sources before anonymous outputs. Separate decision quality from factual fidelity. Recompute consequential counts and flag unsupported claims. Have an independent reviewer challenge disputed claims against the strongest alternative and specify a decisive observation. Grade revisions separately.

Report the effect in natural units, uncertainty, costs, failures, controls, scope and decision. Retain the exact procedure and raw observations privately. Identify which part of a bundle earned the recommendation and which parts remain untested.
