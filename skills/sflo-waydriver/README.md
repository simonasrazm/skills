# SFLO Waydriver

Use `sflo-waydriver` to carry a problem from discovery through execution, independent checks and repair. A well-defined task stays in one ticket. Decisions or dependencies that need coordination use a durable work map.

```text
Use sflo-waydriver to fix the duplicate submission bug.
```

Before answering, Waydriver checks its own draft and resolves any research, comparison or design work the user would otherwise have to request. It leaves preferences and permission with the user. The defaults are five nested follow-ups per branch and ten repair rounds overall. You can override either limit.

```text
Use sflo-waydriver to decide which subscriptions we can retire. Allow up to eight levels of follow-up. Make no changes.
```

## Skills

| Skill | Use independently for |
| --- | --- |
| `sflo-waydriver` | Delivering an outcome with discovery and independent acceptance |
| `s-waydriver` | Mapping decisions, coordinating dependencies and resuming work; supply execution and verification capabilities |
| `s-domain-modeling` | Clarifying domain language, rules and boundary scenarios |
| `s-dev` | Implementing or repairing a scoped change |
| `s-qa` | Independently checking an increment or accumulated behavior |
| `security-check` | Assessing security risks and review coverage |
| `slop-sweep` | Removing unjustified filler and complexity |
| `present-clearly` | Presenting substantive explanations, decisions and comparisons; compact or deeper catch-up |
| `s-ui-check` | Verifying rendered presentation and interaction |

The conductor selects applicable skills. Smart Shot and Dig Deeper provide optional discovery and diagnosis; available evidence and tools provide the fallback. A small change normally needs one builder and one fresh reviewer.

Components return results in-channel. For work with an execution run, workers also save their reports and the conductor records the current candidate and next action before each handoff. Independent checks are read-only; implementation and authorized slop repairs may modify artifacts.
