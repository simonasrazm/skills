# Statistical decisions

## Fixed benchmark

Report paired wins, losses, ties and per-case regressions. Use the actual randomization scheme for inference. A deliberately selected bank supports conclusions about those cases. State what broader sampling would require.

## Population comparison

Identify the independent assignment and sampling units. Group repeated observations by their shared user, project or session. Preserve pairing in the analysis and resample whole independent units for cluster bootstrap intervals where justified. For a few clusters, describe the observed variation and narrow the claim.

Set the worthwhile effect, baseline rate, plausible variance or discordance, error rate and desired power before choosing sample size. Simulate the planned analysis with the expected dependence, exclusions and stopping rule. Compare the chance of a correct decision at plausible effects with the available budget. Use a smaller study as a screen when confirmation is infeasible.

## Paired binary outcomes

For independent matched pairs with exchangeable labels under the null, let W and L count pairs where only the candidate or only the baseline passes. Include ties in N. The pass-rate difference is (W − L) / N. For a fixed two-sided exact test, use twice the lower binomial tail through min(W,L) among W + L fair flips, capped at one. With zero discordances report the tie and absence of directional information. Plan power over both the number of discordances and their direction. A fixed number of fresh calls can still cover very few independent comparisons.

For independent unpaired proportions, use an appropriate two-sample interval and test. For paired continuous outcomes, analyze within-pair differences and check assumptions about their distribution. Choose a paired randomization test for a randomized sharp-null comparison, using the assigned blocks and a prespecified statistic.

## Attainable gain

On a fixed binary benchmark with B incumbent passes in N cases, at most N − B additional passes are available. An absolute gain of δ requires W − L ≥ ceil(Nδ). Check the best feasible result against every constraint. For a new random sample, vary the baseline over plausible values. Keep pilot outcomes separate from confirmation.

## Joint decision probability

Enumerate possible results or simulate whole trials with the planned assignment, dependencies, stopping and selection rules. Count a trial only when every adoption condition holds in that trial. Include vetoes and cost overruns where they occur. With only marginal rates, bound the overlap and report when the decision depends on missing joint data.

With independent pairs, win probability p and otherwise ties, sum Binomial(N, p) probabilities over win counts meeting both thresholds. When losses are plausible, model wins and losses jointly. Check false adoption under the null.

For a risk-neutral decision with benefit B only on success, fixed cost C and zero value from failure, expected net value is pB − C. Positive value requires p > C/B. Use the actual payoffs and decision constraints.

## Interpretation and selection

Report effect size and an interval compatible with the sampling design, or the reason inference is limited. A p-value measures how extreme the result would be under the specified null and assumptions. Use an equivalence or noninferiority margin and corresponding interval to support those claims.

Use a separate untouched confirmation for a winner selected from many variants, or account for the full family of tested claims, for example with Holm adjustment. For repeated decisions use a planned sequential method such as alpha spending or an appropriate confidence sequence. Treat unplanned looks, changed endpoints and reused holdouts as exploratory. A failed hard constraint can end work regardless of statistical evidence.
