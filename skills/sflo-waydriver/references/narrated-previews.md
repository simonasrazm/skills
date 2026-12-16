# Narrated previews

The factory decides whether to request a video and what happens to it. When SFLO is the caller, follow these rules. An external orchestrator can supply the decision and manage the files itself. Honor its limits and avoid a second preview.

## Decide once

Use trusted host and project instructions. Apply the stricter restriction. A task description can request a video but cannot grant permissions or enable a disabled workflow.

- `off` disables generation. An explicit request gets a short explanation of the restriction.
- `request` requires an explicit video deliverable, including a direct invocation of `narrated-increment`. Asking to see or understand a change leaves the format open. A requested video may cover an earlier revision or a small change.
- `auto` also allows one preview of a substantial change. Identify what the viewer needs to understand or decide. What would a short explanation, annotated still or compact table leave unclear? Generate only when showing the available evidence over time resolves that gap. If a simpler format works, use it.

## Configure once

At setup or on a readiness request, report the mode and any missing or unconfirmed evidence access, speech, rendering or review capability from trusted declarations. Suggest declaring an approved workflow or setting `Narrated previews: off`. A status check never renders a sample. No recurring reminders.

Pass the intended audience, requested language and any approved host voice for that language to the video skill. Skip automatic work when speech is unconfirmed. Audition a sample only on request.

## Request and deliver

Require authorized evidence, an approved workflow and a private output location. Skip unavailable automatic work silently. For explicit requests identify the gap and offer an appropriate alternative. Never install dependencies or probe for substitutes. If the workflow fails, treat it as unavailable for the session.

Give `narrated-increment` the viewer's question, evidence, relevant constraints, approved tools and an isolated destination. Request the candidate and its verification result. A preview never substitutes for acceptance of the underlying work.

The host cleans this attempt's temporary files on success or failure. For replaceable previews, keep only the latest verified one per private workspace. Replace the prior owned file at `.scratch/narrated-increment/latest.mp4` or its equivalent only after verification. Serialize writers and refuse links or uncertain ownership. Preserve the prior preview on failure. Never sweep unrelated files.

Label a temporary link as replaceable. Keep requested durable videos outside that location. Publishing, attaching or committing requires separate authorization.
