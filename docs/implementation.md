# Implementation

[Project guide](README.md) · [Product](product.md) · [Curriculum](curriculum.md) · [Verification](verification.md)

## Runtime and conventions

Hello is a statically generated Nuxt application. The browser runs the learning activities and stores progress. A GitHub Pages deployment needs the generated files and no application server, database service or account system.

The first build uses Nuxt 4, Vue 3, TypeScript, Nuxt UI 4, Tailwind CSS, VueUse, Nuxt ESLint, IndexedDB via `idb`, Hanzi Writer and Playwright. Exact dependencies are in [package.json](../package.json) and [pnpm-lock.yaml](../pnpm-lock.yaml). Node 24.15.0 and pnpm 12.6.0 match the deployment workflow.

Follow the Portfolio repository’s organization and coding style. Use typed Vue single-file components with `<script setup lang="ts">`, four-space indentation, double quotes and semicolons in code. Keep shared domain logic independent of the browser. Put feature composables in named folders with exports from `index.ts`. The [Nuxt config](../nuxt.config.ts), [ESLint config](../eslint.config.ts) and [editor settings](../.editorconfig) define the project conventions.

## Code map

| Location | Responsibility |
| --- | --- |
| [app/app.vue](../app/app.vue) | Root providers, Nuxt UI shell, navigation, skip link, page transitions, scroll reset, guide and search overlays |
| [app/pages](../app/pages/) | File-based routes. Pages compose features and connect route state to the learning model. |
| [app/components/studio](../app/components/studio/) | Brand, language picker, navigation, header actions, tutorial and search |
| [app/components/learning](../app/components/learning/) | Lesson cards, prompts, choices, feedback, progress, recording, handwriting and practice tiles |
| [app/components/library](../app/components/library/) | Reusable word cards for the Library, dashboard and search |
| [app/composables/learning](../app/composables/learning/index.ts) | IndexedDB, reactive state, local preferences and same-browser tab updates |
| [app/composables/audio](../app/composables/audio/index.ts) | Voice discovery, playback and cleanup |
| [app/composables/studio](../app/composables/studio/index.ts) | Theme and transient overlay state |
| [shared/data/mandarin.ts](../shared/data/mandarin.ts) | Target language, phrase catalogue, word IDs, examples, activities and sentence order |
| [shared/data/studio.ts](../shared/data/studio.ts) | Navigation, tools and guide content |
| [shared/types/learning.ts](../shared/types/learning.ts) | Content, answer, review and storage types |
| [shared/utils/learning.ts](../shared/utils/learning.ts) | Pure progress, answer, skip, review and search operations |
| [shared/data/routes.ts](../shared/data/routes.ts) | Static route manifest built from navigation, words and practice tools |
| [scripts](../scripts/) and [tests](../tests/) | Asset preparation, content and artifact checks, local static preview, unit and browser tests |

## Static routes

Use app-relative route strings in Vue. Nuxt adds the base path. Development uses `/`. The production default and GitHub Pages workflow use lowercase `/hello/`. The local preview redirects `/hello` to `/hello/`. Resolve public asset URLs through `useRuntimeConfig().app.baseURL` exactly once.

| Route inside the app | Purpose |
| --- | --- |
| `/` | Dashboard |
| `/learn`, `/learn?tab=rules` | Course and Rules tabs |
| `/learn/ordering-a-drink` | Player, using the saved activity when there is no explicit selection |
| `/learn/rules/questions-with-ma` | Grammar explanation and optional quiz |
| `/library`, `/library?tab=saved` | Browse, search and favorites |
| `/library/:word` | One generated detail page per word ID |
| `/practice`, `/practice/:tool` | Practice overview and six individual tools |
| `/practice/review` | Smart Review |
| `/progress`, `/settings` | Activity history, milestones and preferences |

The `github-pages` Nitro preset prerenders the explicit `contentRoutes` list with link crawling disabled and errors treated as failures. The first build has 28 content routes. Query strings represent states within those pages. Nuxt also generates payloads and fallback pages. Add new dynamic content to the manifest and verify direct visits and refreshes.

The [navigation data](../shared/data/studio.ts) supplies the five primary links and their shortcut letters. [Navigation](../app/components/studio/Navigation.vue) adds Settings on desktop and uses the same destinations for keyboard navigation. [RailHint](../app/components/studio/RailHint.vue) uses Nuxt UI tooltips so the labels can extend past the scrolling sidebar. The [studio composable](../app/composables/studio/index.ts) wraps the Nuxt color mode change in a browser view transition when supported and motion is enabled.

## From a page to a saved answer

1. The app shell provides learning and pronunciation services once. Views consume them with `useLearning()` and `usePronunciation()`.
2. After the client mounts, the learning composable reads IndexedDB. Home and the player wait for readiness before showing a first visit or resume state. The static HTML has no personal data.
3. The [player](../app/pages/learn/ordering-a-drink.vue) checks an explicit `?activity=question` style selection, then falls back to the stored cursor. `?replay=1` starts a replay. The activity ID selects the exercise and its saved answer.
4. Shared exercise components emit a typed `Answer`. A choice or tile change updates the draft immediately. An evaluated response records a boolean outcome. An incomplete sentence is a draft.
5. Advancing commits the completion, learned vocabulary and next activity together. The player replaces the current query state. During replay it walks the activities in order. Otherwise it finds the next unfinished activity and eventually displays the recap.
6. The rule link carries `from=lesson` and the replay flag. The grammar quiz updates its own attempt and correct totals. Back to lesson reopens activity 5 with its previous answer.

The [choice](../app/components/learning/Choice.vue), [drink match](../app/components/learning/DrinkMatch.vue) and [sentence builder](../app/components/learning/Builder.vue) components are also used by independent practice. Keep lesson advancement in the player. A tool may record study without awarding lesson credit.

## Local data and compatibility

The first build uses IndexedDB database `hello`, database version 1, object store `progress` and key `mandarin/ordering-a-drink`. The stored `LearningState` also has a version field. Nuxt color mode uses the browser storage key `hello-theme`.

| Stored field | Meaning |
| --- | --- |
| `lesson.current` | Current activity ID or `recap` |
| `lesson.completed`, `lesson.previous` | Unique activity IDs completed here and marked previously studied |
| `lesson.answers` | In-progress choices or ordered tiles indexed by activity ID |
| `lesson.attempts` | Evaluated outcomes by activity, including retries |
| `quiz` | Grammar quiz attempt and correct totals |
| `favorites`, `studied`, `characters` | Saved words, studied word IDs and practiced characters |
| `review`, `reviews` | Word ID, next review time and repetition count per item, plus total ratings |
| `guide` | Completed tutorial step IDs |
| `preferences` | Sidebar state, pinyin, translations, autoplay, voice and playback speed |

The composable applies changes to a cloned session state for immediate feedback. Each write reads the latest record inside a read/write transaction before applying the change. A broadcast on `hello-progress` tells other tabs to reload the record where supported. Changes made during initialization are retained. Failed storage falls back to temporary session state and a visible notice.

The reset action replaces the current record with defaults and restores the light theme after confirmation. Clearing site data also clears the local history. Recordings stay in memory and are outside this schema.

**Before expanding the course**, separate language-wide collections and preferences from lesson-specific records. Today the single lesson key contains both. Preserve existing favorites, review, guide progress and preferences when introducing more keys. Add explicit schema migrations before changing the stored version. The current `restoreState` initializes unknown versions and repairs a missing cursor by choosing the first unfinished activity or the recap.

## Progress rules

- `lessonProgress` counts known activity IDs. Local completion takes precedence if an ID appears in both groups. A lesson is finished when no activity remains outside those groups.
- `skipTo` marks only earlier unfinished activities as previously studied and sets the cursor. It leaves attempts, vocabulary, review and drafts alone.
- `undoSkip` removes one prior-study mark and recalculates the next unfinished activity.
- `completeActivity` adds local credit once, removes the corresponding prior mark, clears the completed draft and studies the activity’s vocabulary. Replay can add new attempts without duplicating completions.
- The first milestone is derived from the finished lesson. The progress bar uses a text label and accessible value alongside the visual segments.

The [worked example](product.md#skip-seen-content) is the acceptance case for every change to these operations.

## Library and recall

The Library searches the same word objects that the player uses. Search normalizes case, combining marks, spaces and hyphens before comparing text, pinyin and English meanings. A single entry for `tea` serves 茶, *chá*, *cha* and *tea*.

Opening a word has no side effect. A favorite is independent of a review entry. The first study of a word adds it to review if absent. An explicit add also creates an entry. A manually removed item stays out on repeat study of an already studied word until explicitly added again.

[Smart Review](../app/pages/practice/review.vue) sorts by next review time and starts with up to six items. The learner can start a set early. A remembered word is scheduled after 1, 2, 4, 8 and then at most 14 days. **Practice again** resets its repetition count, sets the next time one minute ahead and puts the item back in the current set. The schedule persists. The active set and revealed card are session state.

This is a small word-based scheduler. The [roadmap](roadmap.md) describes the proposed per-skill model and evaluation of an adaptive scheduler.

## Audio and handwriting

- **Playback.** Discover browser voices on mount and when the voice list changes. Use the learner’s selected Mandarin voice where available, then prefer a mainland or Simplified Chinese locale. Filter out Cantonese and Hong Kong voices. Settings offers 0.7×, 0.85×, 1× and 1.15×. Stop speech on navigation and unmount.
- **Fallback.** If a Mandarin voice is unavailable, present a reading alternative or an explanation and allow continuation. The listening exercise offers **Use reading instead**. The lesson’s speaking activity retains the reading and English meaning.
- **Recording.** [Recorder.vue](../app/components/learning/Recorder.vue) requests microphone access only after **Record**. Capture at most 20 seconds. Stop tracks after use, discard temporary object URLs on replacement or exit and keep captured data out of progress records. Learners compare their own voice. The microphone is optional.
- **Handwriting.** [Handwriting.vue](../app/components/learning/Handwriting.vue) loads Hanzi Writer and the stroke data for 茶 on demand. It supports watch, trace, memory and recognition modes. The drawing surface adapts to its container. Avoid fetching external stroke data at runtime.
- **Assets.** [prepare-assets.mjs](../scripts/prepare-assets.mjs) copies the font and handwriting notices during installation. The app bundles local fonts and Lucide icons. The supplied syllable recordings and download script stay outside the application and generated site.

## Extending the catalogue

For new content, start with the [authoring checklist](curriculum.md#authoring-and-review). Add the language material and stable references in shared data, reuse an existing exercise where possible, then extend the route list and validators. Test the same material through the player, Library, practice and review.

For additional languages, move toward a language catalogue with independent courses, dictionaries, rules, scripts, voice selection and local history. Separate English instructional text from target-language content so translated instructions can be added later. Use language-specific tools where needed and share the basic activity types. The current picker and Mandarin catalogue are the starting point for that work.
