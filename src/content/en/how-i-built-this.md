---
judul: How I built this
deskripsi: The workflow, rules, plugins, and model split I used to build this site with Claude Code, including what is not working well yet.
---

This page explains how this site was made. Claims about the contents of this repo link to the original file or PR, so you can check them yourself. Claims about plugin usage come from me and cannot be checked through links.

## Workflow

The order is: intent, spec, plan, issue and branch, PR, automatic deploy. No code is written before plan.md is approved. Each step in the plan names its own evidence, which is the result of `npm run build`.

**Intent.** I start from one file that holds the goals and limits of this site: [`intent/portfolio.md`](https://github.com/RayyanAzka/rayyan-azka-claude/blob/main/intent/portfolio.md).

**Spec.** From the intent I derive what each page must contain and the criteria for done: [`spec.md`](https://github.com/RayyanAzka/rayyan-azka-claude/blob/main/spec.md).

**Plan.** The spec is split into small steps, each with the files it may change and its evidence: [`plan.md`](https://github.com/RayyanAzka/rayyan-azka-claude/blob/main/plan.md).

**Issue and branch.** One issue per group of steps, one branch per issue. The issues used: [#1](https://github.com/RayyanAzka/rayyan-azka-claude/issues/1), [#2](https://github.com/RayyanAzka/rayyan-azka-claude/issues/2), [#3](https://github.com/RayyanAzka/rayyan-azka-claude/issues/3), [#4](https://github.com/RayyanAzka/rayyan-azka-claude/issues/4), and [#5](https://github.com/RayyanAzka/rayyan-azka-claude/issues/5).

**PRs that name the issue.** Each branch comes in through a PR that names its issue: "Closes #N" if the PR finishes the issue, "Refs #N" if the issue continues into the next PR. [PR #6](https://github.com/RayyanAzka/rayyan-azka-claude/pull/6) holds the spec and plan. [PR #7](https://github.com/RayyanAzka/rayyan-azka-claude/pull/7) holds the foundation and deploy. [PR #8](https://github.com/RayyanAzka/rayyan-azka-claude/pull/8), [#11](https://github.com/RayyanAzka/rayyan-azka-claude/pull/11), [#12](https://github.com/RayyanAzka/rayyan-azka-claude/pull/12), and [#13](https://github.com/RayyanAzka/rayyan-azka-claude/pull/13) hold steps 3 to 6. [PR #10](https://github.com/RayyanAzka/rayyan-azka-claude/pull/10) is a CI fix.

**Automatic deploy.** Every push to `main` runs the workflow [`.github/workflows/deploy.yml`](https://github.com/RayyanAzka/rayyan-azka-claude/blob/main/.github/workflows/deploy.yml), which builds and publishes the site to GitHub Pages.

## Rules for Claude

The working rules are in [`CLAUDE.md`](https://github.com/RayyanAzka/rayyan-azka-claude/blob/main/CLAUDE.md). In short:

- Plan first, then code.
- One branch per issue.
- Verify with `npm run build` and paste the result.
- If a check fails, fix the code, not the check.
- Ask before adding a dependency.
- No employer projects or data on this site.

This repo also has its own guardrails:

- [`.claude/agents/implementer.md`](https://github.com/RayyanAzka/rayyan-azka-claude/blob/main/.claude/agents/implementer.md): a subagent that does one plan step per call.
- [`.claude/agents/verifier.md`](https://github.com/RayyanAzka/rayyan-azka-claude/blob/main/.claude/agents/verifier.md): a subagent that runs `npm run build` and `npm run preview`, fetches the changed pages with curl, then reports without fixing anything.
- [`.claude/hooks/protect-paths.sh`](https://github.com/RayyanAzka/rayyan-azka-claude/blob/main/.claude/hooks/protect-paths.sh): blocks changes to `deploy.yml` and `.env*` files.
- [`.claude/hooks/production-gate.sh`](https://github.com/RayyanAzka/rayyan-azka-claude/blob/main/.claude/hooks/production-gate.sh): blocks commands that contain "deploy" and "production" when `RELEASE_APPROVAL` is empty.
- [`REVIEW.md`](https://github.com/RayyanAzka/rayyan-azka-claude/blob/main/REVIEW.md): the review guide, covering bugs, security, and conformance with the spec and plan.

## Plugins

Four plugins are installed. Two are used, two are not.

**superpowers.** Used. The brainstorming skill interviews me about the intent before the spec and plan are written.

**caveman.** Used. A terse answer style, so terminal output stays short and saves output tokens. I do not have a number for the savings.

**andrej-karpathy-skills.** Guidelines for keeping changes small and stating assumptions. Installed, but not used to build this site.

**ui-ux-pro-max.** UI design guidance. Installed, but not used to build this site.

## Model split

**Opus** for brainstorming, spec, and plan, because the decisions at this stage set the direction of all later work.

**Sonnet** for doing one plan step per call, as written in [`implementer.md`](https://github.com/RayyanAzka/rayyan-azka-claude/blob/main/.claude/agents/implementer.md) (`model: sonnet`), because small, detailed steps can be done by a lighter model.

**Haiku** for the verifier subagent, as written in [`verifier.md`](https://github.com/RayyanAzka/rayyan-azka-claude/blob/main/.claude/agents/verifier.md) (`model: haiku`), because its job is only to build and check, and that is mechanical.

## What is not working well yet

- The initial `ci.yml` still ran `dotnet build` and `dotnet test`, even though this site is Astro, so the CI check failed. It was only replaced in [PR #10](https://github.com/RayyanAzka/rayyan-azka-claude/pull/10).
- Step 4 in `.claude/agents/implementer.md` still tells the agent to run `dotnet build` and `dotnet test`, so I override it in the prompt of each task.
- A subagent is only picked up in the next session after its file lands, so on one occasion the work fell to a general-purpose subagent.
- WCAG AA contrast in both themes has only been judged by eye, not measured with a tool.
- The link to this page was already on the home page before the page existed.
- The two plugins above are not yet used.
