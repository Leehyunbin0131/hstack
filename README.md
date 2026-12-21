<div align="center">

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/hstack-wordmark-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="./assets/hstack-wordmark-light.svg">
  <img alt="hstack" src="./assets/hstack-wordmark-light.svg" width="320">
</picture>

<br>
<br>

**Not everyone is token-bourgeois.**

Commands for Claude Code, Codex CLI, and Antigravity that help AI investigate, change, and test your code.

[![Version](https://img.shields.io/badge/version-v0.1.0-059669?style=flat-square&labelColor=0F172A)](https://github.com/Leehyunbin0131/hstack/releases) [![License: MIT](https://img.shields.io/badge/license-MIT-475569?style=flat-square&labelColor=0F172A)](./LICENSE)

**English** · [한국어](./README.ko.md)

</div>

Multi-agent orchestration has real strengths. But do you need a team of agents to fix a typo?

**hstack** uses only as many agents as the risk of a change warrants. It handles simple fixes directly and brings in a different model to independently review higher-risk changes. Local scripts collect the diff, callers, and test results for review.

In our preliminary benchmark, **hstack used 75.3% fewer tokens and took 79.7% less time than Claude Opus 5.5 (max) alone.** Estimated API cost per run was **72.5% lower** on average.

## Quick start

### 1. Install from your terminal

You’ll need Bash, curl, and either Git or tar. Install Node.js as well for checks and review reports.

```bash
curl -fsSL https://raw.githubusercontent.com/Leehyunbin0131/hstack/main/install.sh | bash
```

### 2. Send your first request in chat

Open your project and send the line for your tool.

| Tool | Message to send |
| --- | --- |
| Claude Code · Antigravity | `/hstack:mode How do I run this project? Explain without editing files.` |
| Codex CLI | `$hstack:mode How do I run this project? Explain without editing files.` |

Ask follow-up questions as usual. Include the command again when you start a new task.

**Using multiple models requires T3 Code.** Before your first multi-model task, run `/hstack:setup` (`$hstack:setup` in Codex) in T3 Code to choose a model for each role. Skip setup for single-model use.

<details>
<summary>Install from a clone, choose a project directory, or upgrade</summary>

The installer writes to `~/.claude/skills/`, `~/.codex/skills/`, and `config/skills/` in each detected T3 Code Antigravity profile.

For Korean menu descriptions, append `-s -- --lang ko` to the Bash command above. To install from a local clone, run the following commands.

```bash
git clone https://github.com/Leehyunbin0131/hstack.git
cd hstack
./install.sh
```

From a local clone, you can target a single directory.

```bash
GEMINI_SKILLS_DIR="/absolute/path/to/project/.agents/skills" ./install.sh
```

To update, rerun the installer from the latest source. It preserves your model choices and archives older `omo-*` and `my-orchestration` skills in `hstack-legacy.*` next to the skills directory. Run `./install.sh --help` for `T3CODE_HOME`, `HSTACK_REPO`, and `HSTACK_REF` options.

</details>

## When does another model get involved?

Once you choose models in T3 Code, `hstack:mode` decides when to involve them based on the scope of the change and the test results.

| Request or situation | Who does what? |
| --- | --- |
| “Fix the typo on this button.” | The model you’re chatting with fixes it and checks the result. |
| “Search results show up twice.” | If tracking down the cause requires reading many files across packages, a separate model investigates. |
| “Add search to the web and mobile apps.” | If the work is substantial and the apps can be changed independently, models can work on them in parallel. |
| The change affects how search works across screens. | A model from a different family than the author checks whether existing features still work. |
| A reviewer finds a serious bug. | After the fix, a fresh reviewer repeats the steps that exposed the bug to verify the fix. |

For a bug confined to one part of the code, hstack skips independent review if a test fails before the fix and passes afterward. Without that evidence, another model reviews the change.

[See how hstack assigns work, decides when to review, and pairs models →](./docs/routing.md)

## Ask for one specific task

A skill is a command for a particular job. Use one directly in place of `hstack:mode`. In Codex CLI, replace `/` with `$`.

```text
/hstack:how What code runs between clicking Search and seeing results?
/hstack:blast-radius Check whether search still works on other screens after this change.
/hstack:correct Add a test that fails if duplicate search results come back.
```

## 31 on-demand skills and 24 principles

The principles guide how the AI works. You don’t need to enter them as commands.

<details>
<summary>All 31 on-demand skills</summary>

| Skill | Use it when |
| --- | --- |
| [`hstack:setup`](./skills/hstack-setup/SKILL.md) | You want to choose which models investigate, implement, and review changes in T3 Code. |
| [`hstack:architect`](./skills/hstack-architect/SKILL.md) | You want types, signatures, and module shape settled before writing implementation code. |
| [`hstack:how`](./skills/hstack-how/SKILL.md) | You want a read-only walkthrough of how a subsystem works or which package owns what. |
| [`hstack:why`](./skills/hstack-why/SKILL.md) | You want the cited commit and PR rationale behind why something was built this way. |
| [`hstack:blast-radius`](./skills/hstack-blast-radius/SKILL.md) | You have a small-looking diff and want to check what else it could break by running code. |
| [`hstack:typescript-best-practices`](./skills/hstack-typescript-best-practices/SKILL.md) | You are reading or editing TypeScript and want strict type-system discipline applied. |
| [`hstack:tdd`](./skills/hstack-tdd/SKILL.md) | You want TDD or have a bug with a cheap local test path—failing test first, then the fix. |
| [`hstack:interrogate`](./skills/hstack-interrogate/SKILL.md) | You want different models to try to break a diff, keeping only findings proven by a run. |
| [`hstack:benchmark-checklist`](./skills/hstack-benchmark-checklist/SKILL.md) | You measured a speedup or regression and want to vet the number before trusting or reporting it. |
| [`hstack:correct`](./skills/hstack-correct/SKILL.md) | Agents keep making the same mistake; turn it into architecture, types, lint, or a test. |
| [`hstack:no-prose`](./skills/hstack-no-prose/SKILL.md) | You want to trim agent-facing markdown bloat and replace enforceable rules with code checks. |
| [`hstack:create-verification-skill`](./skills/hstack-create-verification-skill/SKILL.md) | Your project has no scripted way to prove UI/CLI/service behavior; generates a local `verify-<app>` skill. |
| [`hstack:maintain-verification-skill`](./skills/hstack-maintain-verification-skill/SKILL.md) | Your local `verify-<app>` feature map drifted from the live app and needs an audited refresh. |
| [`hstack:create-formal-verification-skill`](./skills/hstack-create-formal-verification-skill/SKILL.md) | Races, retries, state machines, parsers, or unsafe code need a model checker or proof beyond tests. |
| [`hstack:maintain-formal-verification-skill`](./skills/hstack-maintain-formal-verification-skill/SKILL.md) | Formally verified code changed and you want to update the model/proof and separate drift from real bugs. |
| [`hstack:statechart`](./skills/hstack-statechart/SKILL.md) | You want to check a TLA+ model (TLC) or Lean 4 proof and render counterexamples or proof trees as Mermaid. |
| [`hstack:deslop`](./skills/hstack-deslop/SKILL.md) | You want AI-generated code slop removed and style cleaned up without changing behavior. |
| [`hstack:fix-ci`](./skills/hstack-fix-ci/SKILL.md) | PR checks are failing; inspects logs, reruns transient flakes once, and fixes failures caused by your change. |
| [`hstack:fix-merge-conflicts`](./skills/hstack-fix-merge-conflicts/SKILL.md) | You want merge conflicts resolved non-interactively and verified with build and tests. |
| [`hstack:get-pr-comments`](./skills/hstack-get-pr-comments/SKILL.md) | You want review comments from the active PR fetched and summarized. |
| [`hstack:make-pr-easy-to-review`](./skills/hstack-make-pr-easy-to-review/SKILL.md) | You want noisy commits tidied, PR descriptions improved, and reviewer guidance added. |
| [`hstack:recall`](./skills/hstack-recall/SKILL.md) | You are resuming work and want your recent context rebuilt into a tight current-state brief. |
| [`hstack:ketchup`](./skills/hstack-ketchup/SKILL.md) | You want what changed since your last message, with every pending decision answerable in one reply. |
| [`hstack:show-me-your-work`](./skills/hstack-show-me-your-work/SKILL.md) | You want a reviewable TSV decision log for long or unattended runs. |
| [`hstack:what-did-i-get-done`](./skills/hstack-what-did-i-get-done/SKILL.md) | You want a concise summary of your authored commits over a time period. |
| [`hstack:reflect`](./skills/hstack-reflect/SKILL.md) | A long task landed and you want durable learnings captured as a concrete skill edit. |
| [`hstack:reframe`](./skills/hstack-reframe/SKILL.md) | You can't name what you're building; borrows expert terms from neighboring fields and rewrites your prompt. |
| [`hstack:sharpen`](./skills/hstack-sharpen/SKILL.md) | You want a prompt made deeper—not bigger—before you send it. |
| [`hstack:teach`](./skills/hstack-teach/SKILL.md) | You want to actually understand a change or subsystem through `hstack:how` + `hstack:why` in one clear walkthrough. |
| [`hstack:bro`](./skills/hstack-bro/SKILL.md) | You want the last message restated in plain human language with no jargon. |
| [`hstack:in-your-own-words`](./skills/hstack-in-your-own-words/SKILL.md) | You want the agent to play back your goals and problem in its own words before starting. |

</details>

<details>
<summary>All 24 principles</summary>

| Principle | Rule |
| --- | --- |
| [`attack-the-premise`](./skills/hstack-mode/library/principles/principle-attack-the-premise.md) | Test the shared assumption directly after repeated fixes fail the same check. |
| [`boundary-discipline`](./skills/hstack-mode/library/principles/principle-boundary-discipline.md) | Validate untrusted input at system boundaries; keep internal logic pure. |
| [`build-the-lever`](./skills/hstack-mode/library/principles/principle-build-the-lever.md) | Build the reusable script or tool that performs or proves the work instead of doing it by hand. |
| [`encode-lessons-in-structure`](./skills/hstack-mode/library/principles/principle-encode-lessons-in-structure.md) | Enforce recurring rules via lint, types, runtime checks, or scripts instead of more prose. |
| [`exhaust-the-design-space`](./skills/hstack-mode/library/principles/principle-exhaust-the-design-space.md) | Compare competing prototypes side by side for a novel design before committing. |
| [`experience-first`](./skills/hstack-mode/library/principles/principle-experience-first.md) | Favor user experience over implementation convenience. |
| [`explain-the-number`](./skills/hstack-mode/library/principles/principle-explain-the-number.md) | Establish what limits a measurement and confirm it measured the intended work before reporting it. |
| [`fix-root-causes`](./skills/hstack-mode/library/principles/principle-fix-root-causes.md) | Trace symptoms to the first invalid state and correct it there. |
| [`foundational-thinking`](./skills/hstack-mode/library/principles/principle-foundational-thinking.md) | Choose the core data model and ownership before writing downstream logic. |
| [`guard-the-context-window`](./skills/hstack-mode/library/principles/principle-guard-the-context-window.md) | Keep bulk reads and raw outputs out of the main thread. |
| [`laziness-protocol`](./skills/hstack-mode/library/principles/principle-laziness-protocol.md) | Bias toward deletion and the smallest change that solves the problem. |
| [`make-operations-idempotent`](./skills/hstack-mode/library/principles/principle-make-operations-idempotent.md) | Make retries converge to the same end state regardless of partial prior runs. |
| [`migrate-callers-then-delete-legacy-apis`](./skills/hstack-mode/library/principles/principle-migrate-callers-then-delete-legacy-apis.md) | Move callers and delete the legacy API as one unit instead of stacking compatibility layers. |
| [`minimize-reader-load`](./skills/hstack-mode/library/principles/principle-minimize-reader-load.md) | Shorten the path from question to answer; collapse one-caller wrappers and shrink mutable scope. |
| [`model-the-domain`](./skills/hstack-mode/library/principles/principle-model-the-domain.md) | Represent supported domain states explicitly instead of scattering conditionals. |
| [`never-block-on-the-human`](./skills/hstack-mode/library/principles/principle-never-block-on-the-human.md) | Proceed on reversible decisions with stated defaults; reserve confirmation for irreversible actions. |
| [`outcome-oriented-execution`](./skills/hstack-mode/library/principles/principle-outcome-oriented-execution.md) | Converge directly on the target architecture during planned rewrites and migrations. |
| [`prove-it-works`](./skills/hstack-mode/library/principles/principle-prove-it-works.md) | Verify against the real artifact or live behavior—never proxies, self-reports, or "it compiles." |
| [`redesign-from-first-principles`](./skills/hstack-mode/library/principles/principle-redesign-from-first-principles.md) | Revisit the underlying design when requirements change instead of bolting patches on top. |
| [`separate-before-serializing-shared-state`](./skills/hstack-mode/library/principles/principle-separate-before-serializing-shared-state.md) | Eliminate shared writers before adding locks or serialization. |
| [`sequence-verifiable-units`](./skills/hstack-mode/library/principles/principle-sequence-verifiable-units.md) | Land multi-step work in small units that each end in an independently verifiable state. |
| [`subtract-before-you-add`](./skills/hstack-mode/library/principles/principle-subtract-before-you-add.md) | Remove dead code and redundant validators before building on top. |
| [`test-behavior-not-implementation`](./skills/hstack-mode/library/principles/principle-test-behavior-not-implementation.md) | Assert observable behavior so tests catch regressions and survive internal refactors. |
| [`type-system-discipline`](./skills/hstack-mode/library/principles/principle-type-system-discipline.md) | Make illegal states unrepresentable and parse external data at boundaries. |

</details>

## Configuration and resources

- [Preflight](./skills/hstack-mode/scripts/hstack-preflight.mjs) flags files that need approval before editing. The [review tool](./skills/hstack-mode/scripts/hstack-pack.mjs) gathers changes, related code, and check results.
- Rerun [hstack:setup](./skills/hstack-setup/SKILL.md) to change delegate models and reasoning effort, or specify a model in chat for the current task.
- `--lang ko` changes menu descriptions only. See [hstack:mode](./skills/hstack-mode/SKILL.md) for the default Korean reply policy, routing rules, and review requirements.
- Claude Code users can add [tool hooks](./examples/claude-code-hooks/README.md) and a [read-only reviewer](./examples/claude-code-subagents/reviewer-readonly.md).
- hstack combines my multi-agent workflow with the way [pstack](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/SKILL.md) verifies results. [Upstream skills and credits](./skills/hstack-mode/library/NOTICE.md)

Run the full test suite from the repository root.

```bash
node --test test/*.test.mjs skills/hstack-setup/scripts/test/hstack-sheet.test.mjs skills/hstack-mode/scripts/test/*.test.mjs
```
