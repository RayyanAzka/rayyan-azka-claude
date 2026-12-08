# Portfolio website

## Commands
- Dev: npm run dev
- Build: npm run build (exit code 0 = healthy)
- Preview: npm run preview

## Artifacts (SDLC)
- intent/portfolio.md -> spec.md -> plan.md. Read them before coding.
- If the implementation departs from plan.md, update plan.md in the same commit.

## Workflow
- Never commit to main. One branch per issue, PR with "Closes #N".
- Plan first. No code before plan.md is approved.

## Verifying your work
- Run `npm run build` before reporting a task done and paste the output.
- If a check fails, fix the code, not the check.

## Conventions
- Static site only. No backend, no secrets, no tracking scripts.
- Page copy lives in src/content/, not inside components.
- Ask before adding a dependency.
- Never publish employer projects or internal details.

## Things Claude gets wrong
- (add a line when the same mistake happens twice)
