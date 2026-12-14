# Security policy

## Report a suspected vulnerability privately

Use the [repository security page](https://github.com/brajesh31-dev/lumen-weir-ui/security) and its private reporting option if available. If private reporting is not enabled, ask for an appropriate private handoff without posting exploit details, tokens, real user data, or secrets in a public issue. Include affected revision or version, affected component or workflow, expected vs. observed behavior, and the minimum safe information needed to reproduce or assess it.

## Scope and support

Review the latest `main` preview and, once versions are published, the latest stable release. No hosted hardware service is provided. The static visualization and UI controls do not implement a real hydraulic safety system and must not be used for process interlocks, monitoring, or emergency operation.

The project ships no runtime dependencies. GitHub Actions dependencies are tracked by Dependabot; compatible updates still require passing verification before integration. Packaging credentials and Actions permissions are release concerns; never keep npm credentials in repository files.
