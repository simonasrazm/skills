# Software evidence

- **Show real use.** Drive the product the way a normal user would, at a pace a viewer can follow. Make every action visible: the pointer, what's typed, and any file or image being used. Cut dead time like loading and typing delays.
- **Draw the pointer.** Headless browser recordings don't show the mouse. Inject a cursor element that follows `mousemove` events, for example with Playwright's `addInitScript`, and move the mouse in steps so it glides.
- **Service.** Compare the same request against named versions. Highlight the changed response field and verify the resulting state when success depends on a side effect.
- **Data.** Use a repeatable query on a safe fixture. Show the changed cell and a nearby control, keeping the key and units visible. Label reformatted output and preserve the query.
- **Prototype.** Identify proposals and shared constraints. Distinguish a recorded result from a deployed change.

Keep secrets, personal identifiers and unrelated data out of both picture and speech.
