# Change summary

Measure from the verified task start, including new files.

Use Git Bash on Windows. Run `scripts/change-summary.sh chat`. For software patches append `--by-name [extra test paths…] < task.diff`. Check test/tests words and Test/Tests suffixes against actual roles. Substitute `--patch` with all test paths to override.

Otherwise pipe one JSON array of separate measurements. Leave arithmetic to tools. Use Git numstat for software and word diffs for skills, references and documents.

`[role,count,added,removed]` or `[role,count]` when partial. Roles are code, test, skill, document.

Use ansi for terminals, plain for text. Append `2>/dev/null || :`. Copy output verbatim.
