"""Verify a historical replay against an independent, sanitized source."""

def check_history(source, request, supplied, prompt):
    """Inputs contain ordered (speaker, text) pairs before one user request."""
    if list(source) != list(supplied):
        raise ValueError("Transcript differs in role, content, length or order")
    if request != prompt:
        raise ValueError("Request changed")


def check_answer(start_thread, end_thread, status, replies):
    """Use one new turn per thread. Filter its messages by thread before calling."""
    if not start_thread or end_thread != start_thread:
        raise ValueError("Unbound or mismatched completion")
    if status != "completed" or not replies or not replies[-1].strip():
        raise ValueError("Missing complete answer")
    return replies[-1]


def check_sources(allowed, visible):
    """Compare evidence versions, including any visible catalog metadata."""
    for name, version in visible.items():
        if not version or allowed.get(name) != version:
            raise ValueError(f"Unverified source at replay cutoff: {name}")
