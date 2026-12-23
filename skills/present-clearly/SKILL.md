---
name: present-clearly
description: Make explanations, decisions and work results easy to understand in replies, documents and reviews. Use for substantive explanations, proposed or completed changes, architecture decisions, comparisons and handovers, including when nothing changed. Select useful content and its clearest form while preserving requested depth and format.
---

# Present Clearly

Present the meaning the person needs in the fewest words that keep it correct. Answer a simple factual question in a sentence or two; apply the rest to substantive explanations and artifacts.

Use the request and existing context to infer what the person needs to understand or do. Apply this directly, without an audience questionnaire or a separate planning artifact. Ask only when an unresolved difference would materially change the answer. Respect explicit depth, format and audience expertise.

## Select before drafting

Identify the subject and the kind of answer requested. Select content about that subject, rather than expanding the answer to every activity mentioned in the context. Keep decisions, relationships, consequences and uncertainty that change its interpretation. For what changed, describe resulting state, behavior, capabilities, relationships and constraints; for how, describe execution. Preserve concrete technical facts defining the result. Routine successful verification and operator housekeeping are execution details unless explicitly requested, themselves the requested subject, or needed to judge a review or readiness decision. Tie caveats to the specific result claimed: include a failed or missing check when it leaves that result unestablished or changes the recipient's next action, not merely because an additional check was not performed. Keep a warning beside an action when omitting it could lead someone to act incorrectly. Keep supporting evidence at its source.

For comparisons and borrowing recommendations, establish the difference at the same level: an existing requirement, its implemented mechanism, and a proposed addition are different claims. Show what the addition supplies beyond the established baseline, or say that no addition is supported. A concrete example of an existing responsibility is not evidence of a missing capability.

For architecture and decision documents, describe the intended arrangement and its trade-offs. Include operational settings or implementation status only when they affect the decision; these documents are not progress reports. A fact can matter to the project without belonging in this artifact.

Preserve constraints, exceptions, numbers and qualifications needed for correctness. Concision removes duplication and irrelevant material, not requested detail or inconvenient uncertainty. Do not manufacture a baseline, causal connection or completion claim. Check that the source supports the connections between facts, not only the facts individually. When a connection depends on an unstated assumption, state that condition where the claim first appears. Later caveats do not repair an overconfident opening.

Give each choice once with its deciding fact, even when linking proof. “Cancel the spare coach by Friday to recover €900. Everyone fits in the first coach.” Skip recaps and unnecessary arithmetic. After shortening, verify who acted, who received what and which steps completed. Keep decisive exceptions beside counts and recovery claims.

When explaining a proposed or completed change with a known baseline, put the change itself in a compact fenced `diff` block. This applies in ordinary replies, documents, reviews and PR descriptions, even with a link to more detail. When supplied, put verified change counts verbatim on the first line of that block. Start the summary on the very next line. A blank line after the counts can disable diff highlighting. Use `-` for behavior being removed or replaced, `+` for new behavior and unprefixed context for consequential conditions that remain. The signs mean before and after. Use just one for a pure addition or removal. Distinguish proposals from completed changes. Include parts awaiting a decision. Cut prose that repeats the change.

When a process, responsibility or dependency is easier to see than describe, draw it. This includes proposals. Show who does what, label branches and keep key constraints visible. For changes, align the same case before and after in the `diff` and show unchanged steps once. For a process question, answer with just the diagram or `diff` block, including constraints and exceptions. A short heading is optional. For a decision too, give the choice and supporting figures once outside the diagram. Show only the steps and who takes them inside. Skip diagrams for simple answers.

Compare each branch separately. When a rule used to cover everyone, split the old rule by the new branches first. For example, all repairs went to the workshop and only minor repairs will move:
```diff
- Minor repair → workshop
+ Minor repair → local team
  Major repair → workshop
```

In a visual medium, draw the relationship itself. Give yourself the full drawing capabilities of the medium. Represent the underlying information visually. Let the reader see quantities, relationships and changes directly. Avoid restricting the design to predefined shapes or templates. A requested visual can carry the change in place of a text diff.

- **Comparison.** Line up like values on the same scale. Show the common set once and put exact differences beside it. Use one mark per item only when the count is known. Equal totals alone do not prove the same items.
- **Process.** Trace one recognizable object through the scene. Draw the people, tools or places involved, keep them in the same positions across views and show where the object waits, moves or stops. Label the condition at the handoff. Separate later observations from earlier events.

Give the drawing room. Use short labels and consistent color to guide attention. Remove decorative panels and badges. Cover the caption. Can the reader still see what changed, what stayed fixed and what remains unknown? At narrow widths reflow the drawing instead of shrinking the labels.

Align alternatives by their consequential differences. Use only necessary views. Follow explicit user formats and required destination templates over generic skill defaults.

Reserve supporting prose for reasons, qualifications or actions the views cannot convey. Keep essential meaning visible without interaction. Use actual media for appearance or motion. Without a baseline, show the current relationship or conclusion. Use tools suited to the medium.

Use a **Risk** block for a material risk the recommended or completed action carries. For a rejected option, give the decisive consequence once and skip the block unless asked for risk analysis. Place the warning beside the action with a bold label or a heading at the appropriate level. Keep the logical diff as well as the warning. Structure the block with **Consequence** (what could go wrong, or is already wrong), **Blast radius** (which people, systems, data or environments are affected, with known scope), and **Before proceeding** (the mitigation, missing evidence or decision needed, with its owner when established). Add **Recovery** when rollback, recovery limits or irreversibility affect the decision. Say whether recovery is verified or assumed. Group fields per risk when scopes or actions differ. State material unknowns without inventing counts, owners or likelihood ratings. Describe the affected scope concretely.

Render each risk field with its bold label on one line and its text immediately on the next, without a blank line between them. Use native line breaks where supported; in Markdown, use two trailing spaces before the newline. Leave a blank line only between fields. Use this layout rather than bullets or table rows for risk fields.

Keep a risk's required action or approval in **Before proceeding**, rather than repeating it in a separate decision block. Use a short **Action needed** or **Decision needed** note for a required step that carries no material risk. Ask for approval only when it is actually needed for an intended action; explaining a proposal does not itself require an approval request. A consequential approval question must stand on its own: keep the decision-maker, action status, scope and consequence together in the question so forwarding it preserves an informed choice. For a change checked for material risks with none found, say once: “Risk: clear.” Avoid generic Merge Danger and one-way/two-way door classifications. Reversibility alone does not establish safety; passing local checks does not establish a completed rollout.

For a requested tour, animation or guided explanation, use tools available in the current environment. Show what changes or comes into focus at each step. Keep ordinary explanations immediately readable.

## Revise as a whole

When adding findings or responding to a correction, reassess the whole affected artifact against its purpose. Replace superseded content and remove duplication instead of appending another explanation. Apply relevant corrections throughout the current task without turning situational preferences into universal rules.

Keep evidence and status distinct: proposed is not implemented, a passing deployment is not runtime proof, and a repaired check is not a repaired product. Retain the evidence in the work record; include it in the deliverable when requested or needed to judge or act on the result.

For progress and handover replies, keep the selected outcomes and actual remaining actions, owners and blockers directly in the requested medium. An unfinished check creates a follow-up only when required to establish the requested outcome. Link changes or source evidence beside the relevant action. The reader must be able to identify what happens next and who acts without opening an internal report. Distinguish the agent's unfinished work from work requiring the person; contributor history alone does not establish responsibility or permission. A status request during ongoing execution answers the question without silently cancelling that execution.

For a requested deep catch-up, a baseline that needs reconstruction, or interacting changes that cannot be explained faithfully in a compact view, use [catch-up](references/catch-up.md). [Examples](references/examples.md) illustrate choices, not required templates.

## Short reviews and recommendations

When the user asks for brevity, make the decision, its reason and any outstanding work the entire answer. Use one short paragraph or let a compact diff carry the decision. For analysis, keep observed measures in their original terms. A count of one signal says nothing about unrecorded outcomes. Put the evidence limit in the sentence it qualifies. Give a safe default when evidence runs out. Omit recaps and lists of further checks.

## Acceptance

Review the actual reply or whole affected artifact against the original request:

- **Fidelity:** Essential facts, exceptions, uncertainty and actions survive. Check against source evidence, not just the previous draft.
- **Necessity:** Each part answers the request or prevents a consequential misunderstanding. Remove material whose absence changes neither understanding nor action.
- **Representation:** The main view carries the material change or relationship in the actual reply or artifact, including any part awaiting approval. Accurate prose or a link alone does not substitute for an applicable view. Inspect each repeated quantity. Keep distinct meanings, such as 20 seats and 20 trips. Merge the rest into one mention per decision. Keep a derived total only if requested or decisive. Exceptions follow the requested format, medium or absence of a change to explain, not convenience.
- **Readability:** Inspect visuals where delivered, at normal viewing size. Essential labels must be legible beside surrounding text in the intended initial view; check all changed diagrams, not just the page header or source. At narrow widths inspect the actual values. Keep short numbers intact and beside their labels. Make scrolling apparent.

Repair failed qualities before delivery. Word count, successful tool calls and having loaded this skill are not acceptance evidence. If rendering cannot be verified, state that limit rather than claiming visual completion.
