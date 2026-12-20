## Behavior checks

Derive the expected outcome from the user request or domain rule. Confirm the public seam test fails for the intended reason.

Use contrasting cases that isolate the deciding condition. For stateful rules, vary the prior state before repeating an action and check the next observable effect. Assert the effect the user relies on even when an internal success flag agrees.

For each rule claimed as protected, show that a plausible violation fails the intended assertion in a retained test and that the correct implementation passes. Reuse a red-to-green result or focused mutation that shows both. If the evidence is missing, identify the gap in the handoff.
