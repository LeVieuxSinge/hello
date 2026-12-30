# Hello project guide

Hello is a free, self-paced language learning studio. The first build teaches a complete beginner how to order a drink in Mandarin using Simplified Chinese and English explanations. The learner can leave halfway through an exercise and return to the same work in the same browser.

**Current state** · The responsive first build is implemented locally on `feature/revamp-2026`. The broader Foundations and beginner course is planned. GitHub Pages deployment is configured for `master` and still needs live verification.

| Area | First build | Longer-term goal |
| --- | --- | --- |
| Navigation | Grouped command palette, view shortcuts and a collapsible Get Started checklist | Search across the expanded catalogue |
| Course | **Ordering a drink**, seven activities, one rule and an optional quiz | Six Foundations activities, eight practical units, 24 practical lessons and a capstone |
| Library | 13 terms in Drinks, Ordering and Questions | 300–350 reviewed entries across everyday topics |
| Practice | Six café exercises, handwriting for 茶 (tea) and optional vocabulary recall | Practice by skill and category, broader writing coverage and adaptive review |
| Languages | English instruction, Mandarin target language | Additional courses and instruction languages |
| Progress | Local browser storage, resume, replay and **Skip seen content** | Course and skill history with compatible upgrades |
| Audio | Browser Mandarin speech synthesis and optional local recording | Independently verified recordings for key contrasts and listening tasks |

## Find the right document

| Document | Use it when |
| --- | --- |
| [Product and learner journeys](product.md) | Deciding how the app behaves, what a learner can do and how the dashboard connects to each destination |
| [Visual design and interactions](design.md) | Changing layout, typography, themes, navigation, motion or the tutorial. Includes FigCraft references and current screenshots. |
| [Mandarin curriculum and content](curriculum.md) | Writing a lesson, checking an answer, introducing a word or reviewing a source |
| [Implementation](implementation.md) | Working on routes, Vue components, [styling and integrations](implementation.md#styling-and-integrations), local state, review, audio or character writing |
| [Development roadmap](roadmap.md) | Choosing the next milestone and checking the criteria for completion |
| [Verification and deployment](verification.md) | Running the project, using Nuxt DevTools, checking a change or publishing the static site |
| [Source documents](sources.md) | Tracing a decision back to the original plans, design files or research |

## Maintain these documents

1. Begin here each time work resumes. Use the latest user decision for product intent and the current code and tests for observed behavior. If they diverge, describe the gap in the relevant document.
2. Edit the section that owns the decision. Link to it from other pages. Keep the first-build inventory here short and update the roadmap when a milestone changes.
3. Mark work as **implemented**, **approved target** or **proposal**. A prototype can illustrate a future feature. A passing local check covers the tested build and environment.
4. When adding content, preserve stable IDs and update the source record, activity references and validation. When changing storage, document compatibility with earlier records and test a previously saved session.
5. Update screenshots when the corresponding visual state changes. Record the exact checks run, the device or browser used and any outstanding verification in [Verification and deployment](verification.md).

Use repository-relative links for code and images. Keep the original plans as dated context for design decisions. The documents here should provide enough information to continue work without the chat transcript.
