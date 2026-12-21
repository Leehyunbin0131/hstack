# When does hstack bring in another model?

[English README](../README.md) · [한국어](./routing.ko.md)

“Search results appear twice. Can you fix it?” If one screen draws the list twice, the model you’re chatting with may handle the entire fix. If shared search code sends duplicate results to every screen, another model reviews the change.

**Routing means deciding who does the work and who checks it.** The size of the job and whether parts can be done independently determine who implements it. The impact of the change and the test evidence determine who reviews it.

## Choosing models

To use multiple models, run `/hstack:setup` (`$hstack:setup` in Codex) in **T3 Code**. Your current model leads the task. Choose models for investigation and design, implementation, and review. Skip setup for single-model work in a standalone CLI.

### Recommended setup

This is the combination I recommend.

| Role | Model | Reasoning effort |
| --- | --- | --- |
| Director | Claude Opus 5.5 | `xhigh` |
| Builder | Claude Opus 5.5 | `low` |
| Reviewer | GPT-6.3 Astra | Set automatically by risk |

The Director makes decisions and checks results at high effort, while the Builder handles well-scoped implementation at low effort. Claude writes the code and GPT reviews it, so the author and reviewer come from different model families.

Pick the Director's model and effort in T3 Code when you start a conversation, then save the Builder and Reviewer in setup. Builder effort defaults to `medium`, so set it to `low` for this combination.

## How a code change moves through hstack

```mermaid
flowchart TD
    A["Identify what needs to change and what it affects"] --> B{"Sensitive or hard to undo?"}
    B -->|Yes| C["Wait for approval before editing"]
    B -->|No| D["Implement directly or divide the work"]
    C -->|Approved| D
    D --> E["Verify behavior and reassess the actual changes"]
    E --> F{"Independent review needed?"}
    F -->|No| G["Report verification results"]
    F -->|Yes| H["Review by a different model family"]
    H -->|No blockers| G
    H -->|Serious issue| I["Fix and rerun the original case and tests"]
    I --> J["Fresh reviewer repeats the checks"]
    J -->|Resolved| G
    J -->|Still failing| I
```

Your current model answers questions directly. For code changes, it checks the affected behavior even when it skips independent review.

## Which changes need review?

R0 through R3 describe the impact of a change. A one-file edit can be R2 if it affects several features.

| Risk | Search example | Default action |
| --- | --- | --- |
| R0 · No behavior change | Correct a typo on the search button. | Check the displayed text and skip review. |
| R1 · Local behavior | Fix duplicate results on one screen. | Skip review if the same test fails because of the bug before the fix and passes afterward. Otherwise, request review. |
| R2 · Shared behavior | Change the search result format used by both web and mobile apps. | A model from a different family than the author reviews the change even if tests pass. |
| R3 · Sensitive or hard to undo | Convert existing search history to a new storage format. | Get approval before editing files, then have an independent model review the change. |

[Preflight](../skills/hstack-mode/scripts/hstack-preflight.mjs) estimates risk from file paths. If a local fix turns out to require changes to shared code, hstack reassesses the impact based on the actual changes.

## Who does what?

Each role comes into play only when needed. For example, if web and mobile search both require edits to the same code, only one model edits that part at a time.

| Role | When it gets involved |
| --- | --- |
| Director | The model you’re chatting with handles work directly when practical and checks any work it delegates. |
| Scout | Investigates an unknown cause when tracing it requires reading more than ten files across packages. One or two searches that narrow the scope can save this step. |
| Architect | Reviews designs for irreversible architectural changes, after two failed design attempts, when a critical structural issue forces a rethink, or at your request. |
| Builder | Implements large changes across subsystems. Independent parts, such as web and mobile clients, can proceed in parallel in separate workspaces. |
| Reviewer | Reproduces and checks issues without editing code. It must come from a different model family than the actual author. |

## When is review complete?

The [review script](../skills/hstack-mode/scripts/hstack-pack.mjs) collects the changes, related code it finds, and check results. Review effort starts at `medium`, rises to `high` for R2 changes involving security, authentication, or potential data loss, and reaches `xhigh` for R3.

After a serious issue is fixed, **a fresh reviewer repeats the original steps and runs the relevant tests**. If the reviewer cannot verify the fix, the issue stays open. If the required reviewer is unavailable, hstack asks you to choose a compatible model before proceeding.

[Execution rules](../skills/hstack-mode/SKILL.md) · [Model selection](../skills/hstack-mode/models.md) · [Setup instructions](../skills/hstack-setup/SKILL.md)
