# Development roadmap

[Project guide](README.md) · [Curriculum targets](curriculum.md#approved-production-targets) · [Verification](verification.md)

The [three-level Mandarin course](course-map.md) is implemented locally. Keep editorial review, physical device checks and deployment separate from automated verification. The local course is a candidate for review.

## Implemented milestones

| Area | Current behavior | Release check |
| --- | --- | --- |
| Studio | Responsive Nuxt shell, desktop rail, mobile navigation, settings, search and guide | Recheck keyboard, touch, zoom, both themes and screen readers. |
| Local progress | Separate language and lesson records with a version 1 café migration | Verify a return visit on the live origin. |
| Course | Six Foundations activities, 88 practical lessons, 24 units and three final tasks. Intermediate adds reading and handwritten notes. Advanced adds source comparisons and three-paragraph revisions. | Review the complete learning sequence and the quality of the prompts. |
| Rules and Library | Searchable rules, quizzes, 350 vocabulary entries and linked character practice | Review meanings, pinyin, contextual readings, accepted variants and provenance. |
| Audio and writing | Browser synthesis, a 20-second comparison recorder, 72 handwriting targets, paper checks and typed messages | Test Mandarin voices, permission handling, input methods, recording and stroke order on real devices. |
| Review and progress | Topic and skill selection, separate evidence, favorites, review and prior study | Verify that learners can resume and choose another activity after a missed answer. |
| Deployment | Static GitHub Pages generation under `/hello/` | Follow the [release checks](verification.md#github-pages) on an approved publishing branch. |

## Before publication

1. Have a Mandarin-fluent reviewer work through all three levels. Record the reviewer, date, changes and approved edition by item ID in the [source register](sources.md#language-content-and-permissions). Review the eight Beginner dialogues, the eight Advanced conversations and the three final tasks as complete exchanges.
2. Confirm permissions for the supplied candidate spellings. Verify attribution and the local stroke and font notices. Keep the excluded audio outside the output.
3. Test the entire path from the first greeting through each final task with a learner. Measure the time required and adjust lesson length or scaffolding where needed.
4. Verify audio, touch, recording and Chinese input on physical devices. Check the production bundle size and navigation performance.
5. Run the full [verification sequence](verification.md#validation-sequence), then verify the deployed Pages URL.

## Later possibilities

- Verified Mandarin recordings, an interactive pinyin chart and optional mixed-skill review.
- Further target languages, with separate course material, progress, appropriate fonts and voice settings. French is a design preview.
- Translated instruction languages and explanations.
- Optional PWA installation and offline learning after the browser release.

Keep the experience free, accountless and self-paced as the catalogue grows.
