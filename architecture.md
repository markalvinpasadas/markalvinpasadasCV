# Architecture and Design

## Architecture

A static, standards-based website served from the project root. `index.html` owns semantic content, `styles.css` owns responsive visual modes, and `script.js` owns the accessible mode switch, copy changes, navigation menu, and print action. The alternate hero illustration is served from managed public storage; a compact project icon lives under `assets/`. No framework, database, or server-side state is needed; the mode preference is stored in local storage with a safe fallback.

## Design direction

**Movement:** a clean editorial résumé that can flip into a deliberately low-budget late-night internet-video fever dream, fan-inspired by Pink Guy and Filthy Frank without borrowing their photographs or claiming official affiliation.

**Core principles:** (1) trust-first presentation in professional mode, (2) surprise without obscuring profile facts, (3) a discreet but operable mode switch, and (4) legibility before spectacle.

**Color philosophy:** deep ink green, warm paper, and muted chartreuse signal credibility; chaos mode turns the dial to loud bubblegum pink, hazard yellow, acid green, and near-black.

**Layout paradigm:** an asymmetric résumé layout remains intact in both modes, while chaos mode reframes it like an aggressively annotated, low-budget video page rather than hiding or rearranging the facts.

**Signature elements:** a compact two-state switch; rough sticker and warning-label shapes; restrained scanlines, hazard stripes, and poster-like typography; an original pink-suit character illustration.

**Interaction philosophy:** switching feels like flipping a backstage toggle. Preserve scroll position; announce the active mode; persist the selection; retain keyboard operation and usable contact actions.

**Animation:** short color and switch transitions; subtle, brief motion only; honor `prefers-reduced-motion`.

**Typography system:** professional mode uses expressive editorial serif display type and a readable sans-serif; chaos mode switches to bold condensed system display type and monospace copy for an intentionally DIY look.

**Brand essence:** a capable, adaptable people-and-operations professional with a mischievous, self-aware alter ego. Personality: grounded, adaptable, absurd.

**Brand voice:** professional mode is concise and credible; chaos mode is dry, self-aware, and cheerfully unhinged without changing résumé facts. Example lines: “People support, operations, and detail-focused work.” / “A functional adult. Allegedly. Please enjoy the title sequence.”

**Wordmark & logo:** compact MP monogram in an editorial seal; chaos mode squares and tilts the treatment without changing the initials.

**Signature brand color:** electric rose, used sparingly in professional mode and loudly in chaos mode.
