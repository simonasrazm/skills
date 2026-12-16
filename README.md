# Skills

[![Skills](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fsimonasrazm%2Fskills%2Fmain%2Fskills.catalog.json&query=%24.skills.length&label=skills&color=blue)](skills.catalog.json) [![Validate skills](https://github.com/simonasrazm/skills/actions/workflows/validate.yml/badge.svg)](https://github.com/simonasrazm/skills/actions/workflows/validate.yml)

Skills for Software (or any work) Factory, deep diagnosis, hard decisions and verified outcomes. Built for Codex, Claude Code and other compatible agents.

## Skills

| Skill | Use it for | Version |
|---|---|---|
| [SFLO Waydriver](skills/sflo-waydriver/) | Best of SFLO and Wayfinder (from Matt Pocock). Throw at any problem, not just software development or quick fixes | `1.0.1-rc.2` |
| [Smart Shot](skills/smart-shot/) | Read between the lines: discover hidden intents. Identify domains touched and discover unknown unknowns. Assemble ad hoc expert agents | `2.0.0` |
| [Dig Deeper](skills/dig-deeper/) | Diagnose nasty, deep bugs using logs, system state and other read-only evidence. Do not allow AI to present assumptions as facts or conclusions | `2.0.1` |
| [Dig Deeper Probe](skills/dig-deeper-probe/) | Reproduce failures and run controlled experiments when observation is not enough. Install tools with consent or within your established execution boundary | `2.0.1` |
| [Fast Shot](skills/fast-shot/) | Get a moderately better result from a weak prompt through a lighter, much faster Smart Shot | `0.1.0` |
| [Retrospective](skills/retrospective/) | Find why skills and workflows fell short. Suggest evidence-backed improvements for future work. | `0.1.0` |
| [Narrated Increment](skills/narrated-increment/) | Show a change, decision or prototype in a short narrated video. Optional, experimental. | `0.1.0` |
| [Slop Sweep](skills/slop-sweep/) | Remove unjustified filler and complexity from prose, plans, interfaces or code; repair presentation when authorized. | `1.0.1-rc.2` |
| [Security Check](skills/security-check/) | First line for the security risks. Use linters, scanners and other means for any professional delivery. | `1.0.1-rc.2` |

[Skill Compressor](skills/skill-compressor/) is my own utility for optimizing my skills. It saves tokens and improves speed without breaking it. You can find many other variants of the same problem on the wild internet.

See [release notes](CHANGELOG.md).

### SFLO Waydriver components

These also work independently, but are meant for the factory

| Skill | Use independently for | Version |
|---|---|---|
| [S Waydriver](skills/s-waydriver/) · [adapted](#credits) | Map decisions, coordinate dependencies and resume work. Supply the project's execution and acceptance policy. | `1.0.1-rc.2` |
| [S Domain Modeling](skills/s-domain-modeling/) · [adapted](#credits) | Sharpen domain language and rules; reconcile glossaries, behavior and decisions. | `1.0.1-rc.2` |
| [S Dev](skills/s-dev/) | Implement or repair a scoped change and return builder checks. Independent acceptance follows through S QA. | `1.0.1-rc.2` |
| [S QA](skills/s-qa/) | Verify an increment candidate against acceptance criteria with fast, slice or final coverage. | `1.0.1-rc.2` |
| [S UI Check](skills/s-ui-check/) | Verify visual presentation and interaction in the delivered medium. | `1.0.1-rc.2` |
| [Present Clearly](skills/present-clearly/) | Select useful content and clear views for explanations, decisions and handovers. | `1.0.1-rc.2` |

### Dependencies

Retrospective uses Present Clearly for its findings and recommendations. Both are included in the bundle.

The complete bundle includes SFLO Waydriver and its execution, review and discovery skills.

**Narrated Increment** contains instructions for producing and checking a video. It can use recorded evidence, an installed voice and an approved compositor. A provider with a fixed toolchain owns its lockfile, models and fonts. This lets a desktop and a restricted worker use the same skill without sharing a runtime. Installing the skill alone does not provision video tools.

The [factory or SFLO](skills/sflo-waydriver/references/narrated-previews.md) selects the work, checks permissions and manages retention and delivery. At SFLO setup, ask “Check narrated preview readiness.” Set `Narrated previews: auto`, `request` or `off` in trusted project or harness instructions, alongside your tracker preference.

| Default context | Mode | Behavior |
|---|---|---|
| Ordinary use | `auto` | One preview for a substantial change if an approved workflow is ready and seeing the change unfold explains something a short explanation, still or table would miss. |
| Unknown environment | `request` | “Explain the change” gets an explanation. “Make a video comparing the two drafts” requests a video. |
| Regulated or approval-gated environment | `off` | No video until an authorized owner enables it. |

Require the host to declare a ready workflow for automatic use. Respect stricter project or organization policy. Without a declaration, automatic handoffs skip silently. A factory can surface the readiness check once during provisioning. There is no background installer or per-task reminder. A verified preview replaces the prior disposable video at `.scratch/narrated-increment/latest.mp4` or its harness equivalent.

Narrated Increment also works on its own. Its [voice defaults](skills/narrated-increment/assets/voice.yaml) use the system voice for the narration language. No setup or copy step is required. To pin a voice, ask your agent to set it for a language in the project or folder's `.narrated-increment.yaml`. The nearest file inside the project wins and survives skill updates. A caller can supply an approved voice directly. Preferences never enable previews or authorize a service.

On Linux or Kubernetes, provision the approved speech runtime and model files once in the worker image or a mounted volume. Pass the voice through the caller or mount a [ConfigMap](https://kubernetes.io/docs/concepts/configuration/configmap/) as `.narrated-increment.yaml` in the task folder. For Lithuanian, Piper needs Lithuanian phonemization and its stress dictionary.

Choose the narration language from the request, audience or conversation. The [voice examples](skills/narrated-increment/assets/voice.yaml) show alternatives for each language. Piper quality is part of the installed model name. For `speed: 1.15`, divide the model's own [length scale](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/API_PYTHON.md) by 1.15. Actual durations vary by phrase.

## Install

Install the complete bundle for Codex and other compatible agents:

```shell
npx skills@latest add simonasrazm/skills --skill '*'
```

Claude Code: the marketplace package includes the same complete bundle.

```shell
claude plugin marketplace add simonasrazm/skills
claude plugin install simon-skills@simonasrazm
```

## Try them

```text
Use retrospective: what should we improve from this session?
```

```text
Use sflo-waydriver: develop a convincing offer for this product.
```

```text
Use dig-deeper: why is my computer slow today?
```

```text
Use dig-deeper-probe: why does the payment workflow fail end-to-end?
```

```text
Use smart-shot: analyze incident.io.
```

```text
Use sflo-waydriver: prepare the presentation for tomorrow's product review.
```

```text
Use slop-sweep: review this strategy for filler and unnecessary complexity.
```

See the [Waydriver guide](skills/sflo-waydriver/) for composition and standalone use.

## Why I build these

I want agents to investigate thoroughly, challenge assumptions and catch their own mistakes. I keep instructions broad enough for frontier models to apply their capabilities, then test them in personal and professional work. Delegating legwork doesn't mean cognitive surrender.

My approach combines software development, product, privacy, security and work management.

## Project

MIT licensed. [Report an issue](https://github.com/simonasrazm/skills/issues) or read [contribution guidance](CONTRIBUTING.md). Browse the [public catalogue](https://finallydone.ai/skills/) for HTML descriptions.

## Credits

S Waydriver adapts [Wayfinder](https://github.com/mattpocock/skills/tree/main/skills/engineering/wayfinder); S Domain Modeling adapts [domain-modeling](https://github.com/mattpocock/skills/tree/main/skills/engineering/domain-modeling), by [Matt Pocock](https://github.com/mattpocock/skills). The upstream notices accompany [S Waydriver](skills/s-waydriver/THIRD_PARTY_NOTICES.md) and [S Domain Modeling](skills/s-domain-modeling/THIRD_PARTY_NOTICES.md).
