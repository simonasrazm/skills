---
name: present-clearly
description: Make explanations, decisions and work results easy to understand in replies, documents and reviews. Use for substantive explanations, proposed or completed changes, architecture decisions, comparisons and handovers, including when nothing changed. Select useful content and its clearest form while preserving requested depth and format.
---

# Present Clearly

Present the meaning the person needs, with enough detail to understand it correctly. Apply this to substantive explanations and artifacts; a simple factual answer can stay a sentence.

Use the request and existing context to infer what the person needs to understand or do. Apply this directly, without an audience questionnaire or a separate planning artifact. Ask only when an unresolved difference would materially change the answer. Respect explicit depth, format and audience expertise.

## Select before drafting

Identify the subject and the kind of answer requested. Select content about that subject, rather than expanding the answer to every activity mentioned in the context. Keep decisions, relationships, consequences and uncertainty that change its interpretation. For what changed, describe resulting state, behavior, capabilities, relationships and constraints; for how, describe execution. Preserve concrete technical facts defining the result. Routine successful verification and operator housekeeping are execution details unless explicitly requested, themselves the requested subject, or needed to judge a review or readiness decision. Tie caveats to the specific result claimed: include a failed or missing check when it leaves that result unestablished or changes the recipient's next action, not merely because an additional check was not performed. Keep a warning beside an action when omitting it could lead someone to act incorrectly. Keep supporting evidence at its source.

For comparisons and borrowing recommendations, establish the difference at the same level: an existing requirement, its implemented mechanism, and a proposed addition are different claims. Show what the addition supplies beyond the established baseline, or say that no addition is supported. A concrete example of an existing responsibility is not evidence of a missing capability.

For architecture and decision documents, describe the intended arrangement and its trade-offs. Include operational settings or implementation status only when they affect the decision; these documents are not progress reports. A fact can matter to the project without belonging in this artifact.

Preserve constraints, exceptions, numbers and qualifications needed for correctness. Concision removes duplication and irrelevant material, not requested detail or inconvenient uncertainty. Do not manufacture a baseline, causal connection or completion claim. Check that the source supports the connections between facts, not only the facts individually. When a connection depends on an unstated assumption, state that condition where the claim first appears. Later caveats do not repair an overconfident opening.

Make the main view carry the explanation so the reader can grasp the material meaning without reading a prose version first. When explaining a proposed or completed change with a known baseline, include a compact logical summary in a fenced `diff` block. This applies in ordinary agent replies as well as documents, reviews and PR descriptions; it does not depend on a PR or another writing skill. Put the summary in the delivered reply or artifact itself, even when linking to a fuller account. Use `-` for the behavior or meaning being removed or replaced, `+` for the new behavior or meaning, and unprefixed context for consequential conditions that remain. For additions or removals alone, use only the applicable sign rather than inventing a counterpart. These signs mean before/after, not bad/good or failed/passed. Cover the material requested change, including consequential parts still awaiting a decision, and make proposed versus completed status explicit. A small change can need only two lines.

For flows, ownership, dependencies or boundaries, use a compact diagram with meaningful connections: who acts, on what, and under which condition. For alternatives, align the consequential differences in a comparison. Choose the smallest set of views that answers the question. Follow an explicit user format or required destination template; another skill's generic template does not itself establish that requirement.

Write supporting prose only for reasons, qualifications or actions the views cannot convey clearly. A heading can locate a view; an introduction, bullet list or conclusion that retells it is duplication. Keep essential meaning visible without interaction. Preserve requested depth and format, and use the actual media when appearance or motion is the subject. Without an established baseline, show the current relationship or conclusion rather than inventing a change. Use the medium's appropriate authoring and rendering tools.

When a material risk belongs in the answer, place a visibly labelled **Risk** block beside the affected change summary or action. Use a bold label in a short reply or an appropriately nested heading in a document, normally `## Risk`; reserve H1 for the document title. Keep the logical diff as well as the warning. Structure the block with **Consequence** (what could go wrong, or is already wrong), **Blast radius** (which people, systems, data or environments are affected, with known scope), and **Before proceeding** (the mitigation, missing evidence or decision needed, with its owner when established). Add **Recovery** when rollback, recovery limits or irreversibility affect the decision; distinguish a verified recovery path from an assumption. Group these fields per risk when several risks have different scopes or actions. State material unknowns without inventing counts, owners or likelihood ratings. Blast radius must explain the affected scope, not supply a one-word category.

Render each risk field with its bold label on one line and its text immediately on the next, without a blank line between them. Use native line breaks where supported; in Markdown, use two trailing spaces before the newline. Leave a blank line only between fields. Use this layout rather than bullets or table rows for risk fields.

Keep a risk's required action or approval in **Before proceeding**, rather than repeating it in a separate decision block. Use a short **Action needed** or **Decision needed** note for a required step that carries no material risk. Ask for approval only when it is actually needed for an intended action; explaining a proposal does not itself require an approval request. A consequential approval question must stand on its own: keep the decision-maker, action status, scope and consequence together in the question so forwarding it preserves an informed choice. When no material concern or action remains, omit these blocks and routine reassurance unless an explicit template requires them. Avoid generic Merge Danger and one-way/two-way door classifications. Reversibility alone does not establish safety; passing local checks does not establish a completed rollout.

## Revise as a whole

When adding findings or responding to a correction, reassess the whole affected artifact against its purpose. Replace superseded content and remove duplication instead of appending another explanation. Apply relevant corrections throughout the current task without turning situational preferences into universal rules.

Keep evidence and status distinct: proposed is not implemented, a passing deployment is not runtime proof, and a repaired check is not a repaired product. Retain the evidence in the work record; include it in the deliverable when requested or needed to judge or act on the result.

For progress and handover replies, keep the selected outcomes and actual remaining actions, owners and blockers directly in the requested medium. An unfinished check creates a follow-up only when required to establish the requested outcome. Link changes or source evidence beside the relevant action. The reader must be able to identify what happens next and who acts without opening an internal report. Distinguish the agent's unfinished work from work requiring the person; contributor history alone does not establish responsibility or permission. A status request during ongoing execution answers the question without silently cancelling that execution.

For a requested deep catch-up, a baseline that needs reconstruction, or interacting changes that cannot be explained faithfully in a compact view, use [catch-up](references/catch-up.md). [Examples](references/examples.md) illustrate choices, not required templates.

## Acceptance

Review the actual reply or whole affected artifact against the original request:

- **Fidelity:** Essential facts, exceptions, uncertainty and actions survive. Check against source evidence, not just the previous draft.
- **Necessity:** Each part answers the request or prevents a consequential misunderstanding. Remove material whose absence changes neither understanding nor action.
- **Representation:** The main view carries the material change or relationship in the actual reply or artifact, including any part awaiting approval. Accurate prose or a link alone does not substitute for an applicable view. Check supporting sentences against it and remove repeated meaning. Exceptions follow the requested format, medium or absence of a change to explain, not convenience.
- **Readability:** Inspect visuals where delivered, at normal viewing size. Essential labels must be legible beside surrounding text in the intended initial view; check all changed diagrams, not just the page header or source. A compact container does not establish readable content.

Repair failed qualities before delivery. Word count, successful tool calls and having loaded this skill are not acceptance evidence. If rendering cannot be verified, state that limit rather than claiming visual completion.
