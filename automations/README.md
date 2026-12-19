# Automations registry

Every automation tied to this repo gets an entry here **before it ships**. An automation is
anything that fires without a human running it by hand: a GitHub workflow, a Claude Code hook,
a scheduled agent, an external trigger.

## The trigger-ownership rule

**Automation logic lives where its trigger fires, but implementation lives in one shared
codebase.**

- GitHub-event triggers (issue closed, PR opened, cron) → **repo workflows** (`.github/workflows/`).
- Human/local triggers (a tool call in a session, a prompt) → **hooks** (`.claude/hooks/`,
  `.claude/settings.json`) or external tools (harness).

An automation is registered here if its trigger fires *in or on this repo*. Callers stay thin
(a hook line, ~20-line workflow); rules and behavior live in one implementation the caller
invokes. No rule implemented twice, no logic in YAML.

## Entry template

One file may hold multiple related entries.

```markdown
# <Automation name>

| Field | Value |
|---|---|
| Trigger | <event that fires it, e.g. "GH PR opened" / "CC Write hook on plans/**"> |
| Trigger owner | <repo workflow / local hook / harness> |
| Implementation | <path to the script the caller runs> |
| Invoked by | <workflow file / hook config> |
| Side effects | <what it creates/modifies> |
| Failure mode | <what happens if it doesn't run> |

## Notes
<anything else>
```

## Index

| Automation | Trigger | Trigger owner | Entry |
|---|---|---|---|
| Code-graph update / status | CC Edit/Write/Bash hook; session start | local hook | pre-dates registry — `code-review-graph` (AGENTS.md § Code graph) |
| Plan-review suggestion | CC `Write` hook | local hook | pre-dates registry — `.claude/hooks/suggest-plan-review.sh` |
| CI validation | GH pull request | repo workflow | pre-dates registry — `.github/workflows/ci.yml` |
| Deploy | `app-release promote` → push to `prod` | repo workflow | pre-dates registry — `.github/workflows/deploy.yml` (docs/gcp_infra_setup.md) |
| @claude listener | GH issue comment or new issue mentioning @claude (private repos only, so idle here) | repo workflow | `.github/workflows/claude.yml`, stamped by `ci-autoland init` from `~/Automation/infra/templates` |
| Claude PR review | GH pull request | repo workflow | pre-dates registry — `claude-code-review.yml` (`/code-review`, guided by REVIEW.md) |
| API doc sync check | GH PR touching `services/api/**` | repo workflow | pre-dates registry — `claude-api-sync-documentation.yml` |
| Doc sync check | GH pull request | repo workflow | pre-dates registry — `doc-sync-check.yml` |
| ADR review | GH PR adding an ADR | repo workflow | pre-dates registry — `adr-review.yml` |
| Nightly checks | GH cron (daily) | repo workflow | pre-dates registry — `nightly.yml` |

Pre-registry automations get a full entry file the next time they're meaningfully changed.
