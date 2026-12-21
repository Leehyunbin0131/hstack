<div align="center">

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/hstack-wordmark-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="./assets/hstack-wordmark-light.svg">
  <img alt="hstack" src="./assets/hstack-wordmark-light.svg" width="320">
</picture>

<br>
<br>

**모두가 토큰 부르주아는 아닙니다.**

Claude Code, Codex CLI, Antigravity에서 AI에게 코드 조사·수정·검증을 맡길 수 있는 명령어 모음입니다.

[![Version](https://img.shields.io/badge/version-v0.1.0-059669?style=flat-square&labelColor=0F172A)](https://github.com/Leehyunbin0131/hstack/releases) [![License: MIT](https://img.shields.io/badge/license-MIT-475569?style=flat-square&labelColor=0F172A)](./LICENSE)

[English](./README.md) · **한국어**

</div>

멀티 에이전트 오케스트레이션에는 분명한 강점이 있습니다. 하지만 오타 하나를 수정하는 데도 에이전트 팀이 필요할까요?

**hstack**은 작업의 위험도에 따라 필요한 만큼만 에이전트를 사용합니다. 간단한 수정은 직접 처리하고, 중요한 변경은 다른 모델이 독립적으로 검증합니다. 리뷰에 필요한 변경 내역과 호출부, 테스트 결과는 로컬 스크립트가 모읍니다.

사전 벤치마크에서 **hstack은 Claude Opus 5.5 (max) 단독 실행 대비 토큰 사용량을 75.3%, 작업 시간을 79.7% 줄였습니다.** 작업당 추정 API 비용도 평균 **72.5%** 낮았습니다.

## 빠른 시작

### 1. 터미널에서 설치하기

Bash와 curl을 준비하세요. 다운로드에는 Git이나 tar 중 하나가 필요합니다. 변경 사항을 점검하고 리뷰 자료를 모으려면 Node.js도 준비하세요. 아래 명령은 메뉴 설명을 한국어로 설치합니다.

```bash
curl -fsSL https://raw.githubusercontent.com/Leehyunbin0131/hstack/main/install.sh | bash -s -- --lang ko
```

### 2. AI 대화창에서 첫 요청 보내기

프로젝트를 열고 아래에서 사용하는 도구에 맞는 한 줄을 보내세요.

| 도구 | 대화창에 입력할 내용 |
| --- | --- |
| Claude Code · Antigravity | `/hstack:mode 이 프로젝트를 어떻게 실행해? 파일은 수정하지 말고 설명해 줘.` |
| Codex CLI | `$hstack:mode 이 프로젝트를 어떻게 실행해? 파일은 수정하지 말고 설명해 줘.` |

같은 작업을 이어갈 때는 평소처럼 대화하세요. 새 작업을 시작할 때만 다시 명령어를 붙이세요.

**여러 모델을 함께 쓰려면 T3 Code가 필요합니다.** T3 Code에서 첫 작업 전에 `/hstack:setup`(Codex는 `$hstack:setup`)으로 역할별 모델을 선택하세요. 한 모델로 작업할 때는 설정을 건너뛰세요.

<details>
<summary>저장소 복제 설치, 프로젝트별 설치, 업데이트</summary>

기본 설치 경로는 `~/.claude/skills/`, `~/.codex/skills/`, 감지된 T3 Code Antigravity 프로필의 `config/skills/`입니다.

영어 메뉴로 설치하려면 위 명령에서 `-s -- --lang ko`를 생략하세요. 저장소를 직접 받아 설치하려면 다음 명령을 실행하세요.

```bash
git clone https://github.com/Leehyunbin0131/hstack.git
cd hstack
./install.sh --lang ko
```

저장소를 직접 받았다면 설치할 경로 하나만 지정할 수도 있습니다.

```bash
GEMINI_SKILLS_DIR="/absolute/path/to/project/.agents/skills" ./install.sh --lang ko
```

업데이트할 때는 최신 소스에서 설치 명령을 다시 실행하세요. 모델 설정은 유지되며 기존 `omo-*` 및 `my-orchestration` 스킬은 설치 경로 옆의 `hstack-legacy.*`에 보관됩니다. `./install.sh --help`에서 `T3CODE_HOME`, `HSTACK_REPO`, `HSTACK_REF` 옵션을 확인할 수 있습니다.

</details>

## 언제 다른 모델이 참여하나요?

T3 Code에서 모델을 설정해 두면 매번 누가 무엇을 할지 정할 필요가 없습니다. `hstack:mode`가 수정할 범위와 테스트 결과를 보고 판단합니다.

| 요청이나 상황 | 누가 무엇을 하나요? |
| --- | --- |
| “버튼의 오타를 고쳐 줘.” | 지금 대화 중인 모델이 직접 고치고 확인합니다. |
| “검색 결과가 중복돼.” | 원인을 찾으려면 여러 곳에 흩어진 코드를 폭넓게 읽어야 할 때 별도 모델이 조사합니다. |
| “웹과 모바일 앱에 검색 기능을 추가해 줘.” | 규모가 크고 두 앱을 따로 수정할 수 있다면 여러 모델이 나눠서 동시에 작업할 수 있습니다. |
| 여러 화면이 함께 쓰는 검색 방식을 바꿨을 때 | 코드를 작성한 모델과 다른 계열의 모델이 기존 기능까지 제대로 작동하는지 검토합니다. |
| 검토 중 중대한 문제가 발견됐을 때 | 수정 후 새 리뷰어가 같은 조건에서 문제가 해결됐는지 다시 확인합니다. |

한 곳에만 영향을 주는 버그는 수정 전 실패한 테스트가 수정 후 통과하면 별도 리뷰를 생략합니다. 이런 테스트가 없으면 다른 모델이 검토합니다.

[작업 분배와 리뷰 기준, 추천 모델 구성 보기 →](./docs/routing.ko.md)

## 한 가지 작업만 맡기려면

스킬은 특정 작업을 위한 명령어입니다. 아래처럼 `hstack:mode` 대신 원하는 명령어를 바로 쓰세요. Codex CLI에서는 `/`를 `$`로 바꾸세요.

```text
/hstack:how 검색 버튼을 누르면 결과가 표시되기까지 어떤 코드가 실행돼?
/hstack:blast-radius 검색 방식을 바꾸면 다른 화면에서도 검색이 되는지 확인해 줘.
/hstack:correct 검색 결과가 다시 중복되면 실패하는 테스트를 추가해 줘.
```

## 스킬 31개와 작업 원칙 24개

원칙은 AI가 작업할 때 따르는 기준입니다. 사용자가 따로 입력할 필요는 없습니다.

<details>
<summary>스킬 31개 전체 보기</summary>

| 스킬 | 언제 쓰나 |
| --- | --- |
| [`hstack:setup`](./skills/hstack-setup/SKILL.md) | T3 Code에서 조사·구현·리뷰를 맡을 모델을 고르거나 바꿀 때 |
| [`hstack:architect`](./skills/hstack-architect/SKILL.md) | 구현 전에 타입, 시그니처, 모듈 구조를 먼저 잡고 싶을 때 |
| [`hstack:how`](./skills/hstack-how/SKILL.md) | 코드를 수정하지 않고 기능이 어디서 어떻게 작동하는지 알고 싶을 때 |
| [`hstack:why`](./skills/hstack-why/SKILL.md) | 코드가 왜 이렇게 만들어졌는지 커밋·PR 근거로 알고 싶을 때 |
| [`hstack:blast-radius`](./skills/hstack-blast-radius/SKILL.md) | 코드 변경이 다른 기능에 미치는 영향을 직접 실행해 확인할 때 |
| [`hstack:typescript-best-practices`](./skills/hstack-typescript-best-practices/SKILL.md) | TypeScript 코드를 읽거나 수정할 때 엄격한 타입 규율을 적용하고 싶을 때 |
| [`hstack:tdd`](./skills/hstack-tdd/SKILL.md) | 버그를 재현하는 테스트를 먼저 작성하고 코드를 고칠 때 |
| [`hstack:interrogate`](./skills/hstack-interrogate/SKILL.md) | 다른 모델이 변경을 파고들어 실제 실행으로 증명된 결함만 보고받기를 원할 때 |
| [`hstack:benchmark-checklist`](./skills/hstack-benchmark-checklist/SKILL.md) | 성능 측정·속도 개선 수치를 보고하기 전 신뢰성을 점검하고 싶을 때 |
| [`hstack:correct`](./skills/hstack-correct/SKILL.md) | 에이전트가 반복하는 실수를 아키텍처·타입·린트·테스트 규칙으로 승격할 때 |
| [`hstack:no-prose`](./skills/hstack-no-prose/SKILL.md) | 에이전트용 마크다운 산문 비대화를 줄이고 코드 체크로 치환하고 싶을 때 |
| [`hstack:create-verification-skill`](./skills/hstack-create-verification-skill/SKILL.md) | 앱의 UI/CLI/서비스 동작을 자동으로 증명하는 프로젝트 로컬 `verify-<app>` 스킬을 만들 때 |
| [`hstack:maintain-verification-skill`](./skills/hstack-maintain-verification-skill/SKILL.md) | 로컬 `verify-<app>` 피처 맵이 실제 앱과 어긋났을 때 감사하고 갱신할 때 |
| [`hstack:create-formal-verification-skill`](./skills/hstack-create-formal-verification-skill/SKILL.md) | 레이스·재시도·상태 머신·파서·unsafe 코드에 테스트 이상의 모델 체커·증명 스킬을 만들 때 |
| [`hstack:maintain-formal-verification-skill`](./skills/hstack-maintain-formal-verification-skill/SKILL.md) | 형식 검증 대상 코드가 바뀐 뒤 모델·증명을 갱신하고 드리프트와 실제 버그를 가릴 때 |
| [`hstack:statechart`](./skills/hstack-statechart/SKILL.md) | TLA+(TLC) 모델이나 Lean 4 증명을 검사하고 반례·증명 트리를 Mermaid로 보고 싶을 때 |
| [`hstack:deslop`](./skills/hstack-deslop/SKILL.md) | 동작을 바꾸지 않으면서 AI 특유의 군더더기 코드와 스타일을 정리할 때 |
| [`hstack:fix-ci`](./skills/hstack-fix-ci/SKILL.md) | 실패한 PR 체크 로그를 보고 일시 오류는 재실행, 내 변경 원인은 집중 수정할 때 |
| [`hstack:fix-merge-conflicts`](./skills/hstack-fix-merge-conflicts/SKILL.md) | 머지 충돌을 비대화형으로 해결하고 빌드·테스트까지 검증할 때 |
| [`hstack:get-pr-comments`](./skills/hstack-get-pr-comments/SKILL.md) | 현재 PR의 리뷰 코멘트를 가져와 요약하고 싶을 때 |
| [`hstack:make-pr-easy-to-review`](./skills/hstack-make-pr-easy-to-review/SKILL.md) | 지저분한 커밋을 정돈하고 PR 설명과 리뷰어 가이드를 보강하고 싶을 때 |
| [`hstack:recall`](./skills/hstack-recall/SKILL.md) | 작업을 재개할 때 최근 컨텍스트를 압축한 현재 상태 브리프로 복원하고 싶을 때 |
| [`hstack:ketchup`](./skills/hstack-ketchup/SKILL.md) | 마지막 메시지 이후 바뀐 내용과 한 번에 답할 수 있는 보류 결정을 요약받을 때 |
| [`hstack:show-me-your-work`](./skills/hstack-show-me-your-work/SKILL.md) | 장시간·무인 작업의 의사결정 기록을 리뷰 가능한 TSV 로그로 남기고 싶을 때 |
| [`hstack:what-did-i-get-done`](./skills/hstack-what-did-i-get-done/SKILL.md) | 특정 기간 동안 내가 작성한 커밋을 간결하게 요약하고 싶을 때 |
| [`hstack:reflect`](./skills/hstack-reflect/SKILL.md) | 긴 작업을 마친 뒤 대화에서 얻은 교훈을 기존 스킬 편집으로 반영하고 싶을 때 |
| [`hstack:reframe`](./skills/hstack-reframe/SKILL.md) | 만들고 싶은 것의 정확한 이름을 모를 때 인접 분야 전문 용어로 프롬프트를 다시 쓰고 싶을 때 |
| [`hstack:sharpen`](./skills/hstack-sharpen/SKILL.md) | 작업을 바로 돌리기 전에 프롬프트의 깊이를 먼저 다듬고 싶을 때 |
| [`hstack:teach`](./skills/hstack-teach/SKILL.md) | `hstack:how` + `hstack:why`를 엮어 변경이나 서브시스템을 제대로 이해하고 싶을 때 |
| [`hstack:bro`](./skills/hstack-bro/SKILL.md) | 직전 메시지를 전문 용어 없는 쉬운 말로 다시 듣고 싶을 때 |
| [`hstack:in-your-own-words`](./skills/hstack-in-your-own-words/SKILL.md) | 시작 전에 에이전트가 내 목표와 문제를 자기 말로 먼저 되짚게 하고 싶을 때 |

</details>

<details>
<summary>24개 원칙 전체 보기</summary>

| 원칙 | 핵심 규칙 |
| --- | --- |
| [`attack-the-premise`](./skills/hstack-mode/library/principles/principle-attack-the-premise.md) | 같은 전제의 수정이 반복 실패하면 패치를 멈추고 전제 자체를 직접 검증한다. |
| [`boundary-discipline`](./skills/hstack-mode/library/principles/principle-boundary-discipline.md) | 신뢰할 수 없는 입력은 시스템 경계에서 검증하고 내부 로직은 순수하게 유지한다. |
| [`build-the-lever`](./skills/hstack-mode/library/principles/principle-build-the-lever.md) | 수작업 대신 작업을 수행하거나 증명하는 재사용 가능한 스크립트·도구를 만든다. |
| [`encode-lessons-in-structure`](./skills/hstack-mode/library/principles/principle-encode-lessons-in-structure.md) | 반복되는 규칙은 문장 추가 대신 린트·타입·런타임 검사·스크립트로 강제한다. |
| [`exhaust-the-design-space`](./skills/hstack-mode/library/principles/principle-exhaust-the-design-space.md) | 새로운 설계에서는 확정 전 경쟁 프로토타입을 나란히 비교한다. |
| [`experience-first`](./skills/hstack-mode/library/principles/principle-experience-first.md) | 구현 편의보다 최종 사용자 경험을 우선한다. |
| [`explain-the-number`](./skills/hstack-mode/library/principles/principle-explain-the-number.md) | 수치를 보고하기 전 병목 요인과 실제로 의도한 작업을 측정했는지 확인한다. |
| [`fix-root-causes`](./skills/hstack-mode/library/principles/principle-fix-root-causes.md) | 증상을 최초의 잘못된 상태까지 추적해 그 지점에서 고친다. |
| [`foundational-thinking`](./skills/hstack-mode/library/principles/principle-foundational-thinking.md) | 로직을 쓰기 전에 핵심 데이터 모델과 소유권 구조를 먼저 정한다. |
| [`guard-the-context-window`](./skills/hstack-mode/library/principles/principle-guard-the-context-window.md) | 대용량 읽기·원시 출력은 서브에이전트로 격리하고 메인 스레드는 요약만 유지한다. |
| [`laziness-protocol`](./skills/hstack-mode/library/principles/principle-laziness-protocol.md) | 삭제와 문제를 푸는 가장 작은 변경을 우선한다. |
| [`make-operations-idempotent`](./skills/hstack-mode/library/principles/principle-make-operations-idempotent.md) | 부분 실행 후 재시도해도 같은 최종 상태에 수렴하도록 만든다. |
| [`migrate-callers-then-delete-legacy-apis`](./skills/hstack-mode/library/principles/principle-migrate-callers-then-delete-legacy-apis.md) | 호환 레이어를 쌓지 말고 호출부를 옮긴 뒤 구 API를 한 단위로 삭제한다. |
| [`minimize-reader-load`](./skills/hstack-mode/library/principles/principle-minimize-reader-load.md) | 질문에서 답까지의 계층을 줄이고 단일 호출자 래퍼와 가변 범위를 축소한다. |
| [`model-the-domain`](./skills/hstack-mode/library/principles/principle-model-the-domain.md) | 흩어진 조건문 대신 지원되는 도메인 상태를 구조로 명시적으로 표현한다. |
| [`never-block-on-the-human`](./skills/hstack-mode/library/principles/principle-never-block-on-the-human.md) | 되돌릴 수 있는 결정은 합리적 기본값을 밝히고 진행하며 확인은 비가역 작업에만 쓴다. |
| [`outcome-oriented-execution`](./skills/hstack-mode/library/principles/principle-outcome-oriented-execution.md) | 계획된 재작성·마이그레이션에서는 임시 호환 코드 대신 목표 아키텍처로 수렴한다. |
| [`prove-it-works`](./skills/hstack-mode/library/principles/principle-prove-it-works.md) | 자기보고나 "컴파일됨"이 아니라 실제 산출물과 동작을 직접 검증한다. |
| [`redesign-from-first-principles`](./skills/hstack-mode/library/principles/principle-redesign-from-first-principles.md) | 요구사항이 바뀌면 덧대기 대신 처음부터 가정했던 것처럼 설계를 재검토한다. |
| [`separate-before-serializing-shared-state`](./skills/hstack-mode/library/principles/principle-separate-before-serializing-shared-state.md) | 락이나 직렬화를 도입하기 전에 공유 쓰기 자체를 먼저 제거한다. |
| [`sequence-verifiable-units`](./skills/hstack-mode/library/principles/principle-sequence-verifiable-units.md) | 다단계 작업은 각 단계가 독립 검증 가능한 상태로 끝나도록 쪼개어 순차 반영한다. |
| [`subtract-before-you-add`](./skills/hstack-mode/library/principles/principle-subtract-before-you-add.md) | 새 기능을 쌓기 전에 죽은 코드와 중복 검증기부터 덜어낸다. |
| [`test-behavior-not-implementation`](./skills/hstack-mode/library/principles/principle-test-behavior-not-implementation.md) | 내부 구현이 아닌 관찰 가능한 동작을 단언해 회귀를 잡고 리팩터링을 견디게 한다. |
| [`type-system-discipline`](./skills/hstack-mode/library/principles/principle-type-system-discipline.md) | 잘못된 상태를 타입 수준에서 표현 불가능하게 만들고 경계에서 외부 데이터를 파싱한다. |

</details>

## 설정과 참고 자료

- [사전 점검](./skills/hstack-mode/scripts/hstack-preflight.mjs)은 승인부터 받아야 하는 파일을 찾고, [리뷰 도구](./skills/hstack-mode/scripts/hstack-pack.mjs)는 변경 내용과 관련 코드, 검사 결과를 모읍니다.
- [hstack:setup](./skills/hstack-setup/SKILL.md)으로 역할별 모델을 바꾸거나 대화에서 이번 작업에 쓸 모델을 지정하세요.
- `--lang ko`는 메뉴 설명만 바꿉니다. 답변 언어와 작업·리뷰 규칙은 [hstack:mode](./skills/hstack-mode/SKILL.md)에서 확인하세요.
- Claude Code에서 [도구 실행 전후 훅](./examples/claude-code-hooks/README.md)과 [읽기 전용 리뷰어](./examples/claude-code-subagents/reviewer-readonly.md)를 추가할 수 있습니다.
- hstack은 제가 쓰던 멀티 에이전트 워크플로에 [pstack](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/SKILL.md)의 결과 검증 방식을 결합했습니다. [원본 스킬과 저작권 고지](./skills/hstack-mode/library/NOTICE.md)

저장소 루트에서 전체 테스트를 실행하려면 다음 명령을 사용하세요.

```bash
node --test test/*.test.mjs skills/hstack-setup/scripts/test/hstack-sheet.test.mjs skills/hstack-mode/scripts/test/*.test.mjs
```
