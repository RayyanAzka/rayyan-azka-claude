# Review instructions

## Passes
- Bugs: logic errors, broken links, broken build
- Security: secrets in the diff, tracking scripts, exposed personal data
- Compliance: the change matches spec.md and plan.md; no employer-confidential content

## What Important means here
Important = breaks the build or a page, leaks data, or violates spec.md.
Style and naming are nits.

## Cap the nits
Report at most five nits per review; summarize the rest as a count.

## Do not report
Generated files under dist/ and anything CI already enforces.
