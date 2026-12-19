# Security & privacy

This repository contains a read-only public catalog client. Review core/flows.mjs
for the fixed HTTPS destination, GET requests and projected price fields.
The CLI and local stdio process share the same reader. There is no login,
browser automation, clipboard access, credential upload or checkout in this edition.

The client keeps results in memory, writes output to stdout and creates no
state files. The catalog sees ordinary network metadata, client version,
channel and requested product identifiers. The host can retain tool calls
and outputs. Shells, package managers and the operating system have their
own storage policies. Never paste private account data into a prompt.

Run npm test offline before enabling network access. Review changes to the
tool list, destinations, package scripts and dependencies on every update.
Use only trusted checkout directories and review the host's permissions.

## Reporting an issue

Use GitHub's private vulnerability reporting option under Security if enabled.
Otherwise ask for a private contact in a public issue without sharing details.
Include a version, platform, expected behavior and a minimal synthetic example
in the private report. Remove personal data. Only the latest release is supported.
