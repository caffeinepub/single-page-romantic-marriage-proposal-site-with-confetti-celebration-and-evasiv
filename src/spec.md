# Specification

## Summary
**Goal:** Create a single-page romantic marriage proposal experience featuring a fixed “Yes” button that triggers a confetti celebration and an evasive “No” button, with floating heart background animations.

**Planned changes:**
- Build a single-page UI that displays the heading text exactly: “Gul, will you be my wife?”
- Apply a clean, elegant romantic theme using soft pink/red accents with consistent typography, spacing, and layout.
- Add continuous floating heart animations in the background that do not block interactions.
- Add a large stationary “Yes” button that, when clicked/tapped, shows a full-screen celebration overlay with confetti and the exact message: “I knew you'd say yes! I love you!”
- Add an “unclickable” “No” button that teleports instantly within the viewport on hover/proximity (desktop) and on touchstart (mobile).
- Constrain “No” teleporting so it stays fully on-screen and never overlaps or appears behind the “Yes” button.
- Ensure responsiveness and correct interaction/viewport calculations across mobile and desktop, including after resize/orientation changes.

**User-visible outcome:** Users see a romantic proposal page with animated floating hearts, can tap “Yes” to trigger a full-screen confetti celebration with the specified message, and cannot click “No” because it jumps away while staying on-screen and not overlapping “Yes”.
