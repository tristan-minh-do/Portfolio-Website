# File Moves

No production source moves yet. Log every move after it happens.

| Date | From | To | Reason | References updated | Verification | Git checkpoint |
|------|------|----|--------|--------------------|--------------|----------------|
| — | — | — | — | — | — | — |

## Rules

1. Inspect importers/exports/dynamic imports/CSS/assets/tests before moving.
2. Prefer `git mv` for tracked files.
3. Update imports in the same batch.
4. Do not continue while new errors remain.
5. Record the commit SHA after verification.
