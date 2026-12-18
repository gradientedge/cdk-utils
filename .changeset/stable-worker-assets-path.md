---
'@gradientedge/cdk-utils-cloudflare': patch
'@gradientedge/cdk-utils': patch
---

fix: stage Workers static assets at a path that only depends on the worker, so a Pulumi refresh on another machine can read the path stored in the stack state
