---
name: narrate-video
description: Make a narrated video with karaoke-style subtitles. Use for video walkthroughs, explanations, comparisons and demonstrations in any field.
---

# Narrate Video

Make a video that feels like a person sitting next to the viewer, talking them through what they see.

Start with what the viewer needs to understand. Show the real action when visible. If the point is a relationship hidden in prose, draw it. Trace one example through a simple diagram. Keep the same people and objects in place, even when the order changes. Animate the handoff, change or consequence as you name it.

Give yourself full drawing and animation capabilities. Represent the underlying information visually. Let the viewer see quantities, relationships and changes directly. Avoid restricting the design to predefined shapes or slide templates.

- **Preserve real evidence.** Show the source, recording or result. Label examples, reconstructions and proposals. If blocked, show how far you got and say what’s missing. For software, see [software evidence](references/software.md).
- **Frame it.** What matters should fill the screen and be easy to read, even on a small screen.
- **Highlight what changed.** Mark the exact detail on both sides as you name it. Follow moving targets. Alternate matched close-ups if side by side is too small.
- **Show what must remain unchanged.** When comparing, show the nearby control or constraint most likely to break, or say what remains unchecked.
- **Narrate.** Use short labels. Let the picture show what happens and the voice explain why it matters. Show the exact names, values and conditions the viewer needs to act. Say numbers and units naturally.
- **Voice it.** Use natural-sounding speech according to the [voice preferences](#preferences). Flag unavailable voices instead of switching.
- **Fit the footage to the voice.** It's fine to edit the recording, like pausing, holding, slowing down, or cutting, so it lines up with the narration and subtitles.
- **Karaoke subtitles at the top.** Burn the narration in at the top of the video, highlighting each word as it's spoken. Keep them clear of what matters on screen.
- **Check it.** Mute speech and hide captions. Can the viewer still follow the change? Then watch at delivery size with sound. Verify each arrow and spoken claim against the source. Keep uncertainty visible. A later observation cannot establish an earlier state. Check timing and what stayed fixed. Fix errors, repetition and unreadable details.

When you're making several videos of the same thing, like a before and after, keep them in the same style so they're easy to compare.

Embed the video.

## Preferences

For each preference, use the first value in `.narrate-video.yaml` from the project, the agent’s global skills directory, then this skill’s folder. Fall back to the [bundled voice defaults](assets/voice.yaml).
