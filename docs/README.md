# Hello project guide

Hello is a free, self-paced Mandarin learning studio. A learner can start with 你好, study an everyday conversation, leave in the middle of an exercise and return to the same work in the same browser. The interface uses English and the course teaches Simplified Chinese.

**Implemented locally** · The three-level course includes 6 Foundations activities, 88 practical lessons, 3 final tasks, 88 rules and 350 vocabulary entries. The [course map](course-map.md) connects each objective to the teaching examples and checks. [Worked examples](lesson-examples.md) show how feedback and retries work.

**Before release** · A Mandarin-fluent reviewer needs to check the authored material. Confirm rights for the 25 supplied spellings, test voices, microphones, Chinese input and drawing on physical devices, check lesson timing with learners and verify the published GitHub Pages site. The [verification record](verification.md) and [source register](sources.md#language-content-and-permissions) cover the remaining review.

| Area | Current behavior |
| --- | --- |
| Learn | Meet Mandarin starts the recommended path. Each level has eight units. Ordering a drink remains available directly at Beginner 5.1. |
| Library | Search by Chinese, English or pinyin. Filter words and phrases by family. Open an entry for examples, related senses and character practice. |
| Practice | Select a topic and skill, try a dedicated tool or use Smart Review. |
| Progress | Study in one browser profile. Track prior study, completed lessons, guided work and independent answers separately. |
| Audio | Use a browser Mandarin voice or a reading alternative. Optional comparisons stay in memory. |

## Find the right document

| Document | Use it when |
| --- | --- |
| [Product and learner journeys](product.md) | Deciding how the app behaves, what a learner can do and how the dashboard connects to each destination |
| [Visual design and interactions](design.md) | Changing layout, typography, themes, navigation, motion or the tutorial. Includes FigCraft references and current screenshots. |
| [Mandarin curriculum and content](curriculum.md) | Writing a lesson, checking an answer, introducing a word or reviewing a source |
| [Implementation](implementation.md) | Working on routes, Vue components, [styling and integrations](implementation.md#styling-and-integrations), local state, review, audio or character writing |
| [Course map](course-map.md) and [worked examples](lesson-examples.md) | Matching objectives to activities, models, feedback and later recall |
| [Development roadmap](roadmap.md) | Choosing the next milestone and checking the criteria for completion |
| [Verification and deployment](verification.md) | Running the project, using Nuxt DevTools, checking a change or publishing the static site |
| [Source documents](sources.md) | Tracing a decision back to the original plans, design files or research |

## Maintain these documents

1. Begin here each time work resumes. Use the latest user decision for product intent and the current code and tests for observed behavior. If they diverge, describe the gap in the relevant document.
2. Edit the section that owns the decision. Link to it from other pages. Keep the course inventory here short and update the roadmap when a milestone changes.
3. Mark work as **implemented**, **approved target** or **proposal**. A prototype can illustrate a future feature. A passing local check covers the tested build and environment.
4. When adding content, preserve stable IDs and update the source record, activity references and validation. When changing storage, document compatibility with earlier records and test a previously saved session.
5. Update screenshots when the corresponding visual state changes. Record the exact checks run, the device or browser used and any outstanding verification in [Verification and deployment](verification.md).

Use repository-relative links for code and images. Keep the original plans as dated context for design decisions. The documents here should provide enough information to continue work without the chat transcript.
