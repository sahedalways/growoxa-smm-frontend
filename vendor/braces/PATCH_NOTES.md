# Local security patch

This vendored package is based on upstream `braces` 3.0.3 (MIT; see `LICENSE`).
Upstream has no fixed release for GHSA-vfj7-8cjw-p6xm / CVE-2026-93687. The
local 3.0.4 version adds a maximum AST nesting depth of 64 in the parser and
checks recursive AST walkers, so a deeply nested pattern fails with a bounded
`RangeError`/`SyntaxError` instead of exhausting the Node.js call stack.

When upstream publishes an official release that addresses the issue, replace
this local package and remove the `file:` dependency.
