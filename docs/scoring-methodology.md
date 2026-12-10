# Scoring methodology

Critical = 5, high = 3, medium = 1. Indicator = rounded 100 × passed weight / (passed + failed weight). Manual review and not-applicable are excluded. Coverage is scored rules / total rules. Incomplete bounded scans return a null score and exit 2. A high score with low coverage is not proof of quality; inspect all findings and perform runtime assessment. Severity is the potential impact of a confirmed issue, not certainty. The gate is independent of score and checks failed findings only.
