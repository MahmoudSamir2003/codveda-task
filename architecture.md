# Codveda Pro — Architecture & Design

## Product architecture
A single deployable Node.js service serves the compiled React application, REST API, GraphQL endpoint, and Socket.io channel. The app uses a repository layer over SQLite for a reproducible local demo; the same domain boundaries can be moved to the managed MySQL capability without changing the UI contract.

```text
React/Vite UI ── REST /api ── Express routes ── repositories ── SQLite
       │             │
       └──── Socket.io real-time events
                     └──── GraphQL /graphql
```

## Design movement
**Midnight Command Center**: a cinematic dark dashboard with electric-blue accents, crisp data panels, and restrained glass surfaces.

### Core principles
- High signal: hierarchy and whitespace make operational information scannable.
- Calm precision: cool surfaces, thin borders, and deliberate states communicate trust.
- Progressive disclosure: details appear in panels and modals without overwhelming the main workspace.
- Responsive by default: the same workflow works on desktop, tablet, and mobile.

### Color philosophy
Midnight navy provides focus and reduces visual noise. Electric blue is reserved for actions and active context; mint indicates healthy system state; amber is used only for attention.

### Layout paradigm
A persistent left rail anchors navigation, while the main workspace uses an asymmetric command-center composition: a broad data surface balanced by a narrow activity rail.

### Signature elements
1. The blue “signal line” under active navigation.
2. Glass cards with a faint radial blue glow.
3. Monospace metadata labels for API and system states.

### Interaction and animation
Use short 160–220ms ease-out transitions. Cards lift by 2px on hover, status dots pulse only for live events, and modal entry uses a subtle translateY(8px) + opacity transition. Never animate layout-heavy tables.

### Typography
Inter for UI text, system fallback for reliability; 12px uppercase mono labels for system metadata; 30–40px semibold display headlines; 14–16px body text with 1.55 line-height.

### Brand
Positioning: a practical full-stack product lab that turns internship requirements into a credible software case study.
Personality: precise, calm, capable.
Voice: direct and evidence-led. Example lines: “Ship the next signal.” / “Your workspace, in control.”

### Wordmark and signature color
The mark is a squared “C” signal frame paired with a small blue status dot. Signature color: `#4F8CFF`.
