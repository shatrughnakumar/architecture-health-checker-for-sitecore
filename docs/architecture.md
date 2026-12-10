# Architecture

```mermaid
flowchart TD
 A[Application root] --> B[Bounded read-only scanner]
 B --> C[SDK declaration detector]
 C --> D[Rule engine]
 D --> E[Weighted indicator and coverage]
 E --> F[Console / JSON / HTML]
```

The scanner reads text files, skips symlinks and common generated directories, then uses Git's index when available. It does not load app modules or execute application scripts. Rules receive an in-memory context and return metadata, status, explanation and relative paths. Reporters escape HTML and avoid source excerpts. CLI gates apply only to failed rules. Treat filenames as potentially sensitive. The tool is designed for trusted local workspaces, not hostile concurrent filesystem changes or untrusted multi-tenant scanning.

ADR-001: use dependency-free Node.js ESM for offline reproducibility; no TypeScript compiler dependency. ADR-002: use manual review where a configuration signal cannot establish correctness. ADR-003: separate rules, scanning, and rendering for extension.
