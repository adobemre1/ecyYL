---
description: Run automated self-correction for common issues (linting, formatting)
---

1. Attempt to fix linting issues automatically
// turbo
2. npm run lint -- --fix

3. Format code with Prettier (if available, or standard formatter)
// turbo
4. npx prettier --write .

5. Re-run verification to ensure no regressions
// turbo
6. npm run build
