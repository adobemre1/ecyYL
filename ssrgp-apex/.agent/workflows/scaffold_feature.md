---
description: Create a new feature with standardized architecture
---

1. Create feature directory
// turbo
2. mkdir src/components/features/[feature_name]

3. Create the client component
// turbo
4. echo "export default function [FeatureName]Client() { return <div>[FeatureName] Feature</div>; }" > src/components/features/[feature_name]/client.tsx

5. Create the page file (if it's a route)
// turbo
6. echo "import [FeatureName]Client from '@/components/features/[feature_name]/client'; export default function Page() { return <[FeatureName]Client />; }" > src/app/[feature_name]/page.tsx
