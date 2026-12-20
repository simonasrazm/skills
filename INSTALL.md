# Narrate Video setup

If no preferences are saved, summarize the relevant [voice defaults](skills/narrate-video/assets/voice.yaml) and ask whether to keep them. English uses Kokoro INT8 (Michael), with Phonon (Micah) as a faster option. Other languages use the system voice. Mention Piper Ingutė only if the user needs Lithuanian narration.

Ask before downloads, charges or uploads. Set up dependencies for the chosen voices, including Kokoro when keeping the English default. Test each with a short captioned clip.

Save choices in a private `.narrate-video.yaml` in the agent’s global skills directory or at the project root. Keep it out of Git. On updates, preserve existing preferences and only set up new or changed voices.

Before replacing a skill, copy any settings inside it to the appropriate location above. Stop on settings symlinks or conflicts. Verify contents and permissions before and after replacement.
