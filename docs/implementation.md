# Implementation

[Project guide](README.md) · [Product](product.md) · [Curriculum](curriculum.md) · [Verification](verification.md)

## Runtime and conventions

Hello is a statically generated Nuxt application. The browser runs the learning activities and stores progress. A GitHub Pages deployment needs the generated files and no application server, database service or account system.

The project uses Nuxt 4, Vue 3, TypeScript, Nuxt UI 4, Reka UI, Tailwind CSS 4, Tailwind Variants, VueUse, Nuxt ESLint, IndexedDB via `idb`, Hanzi Writer and Playwright. Exact dependencies are in [package.json](../package.json) and [pnpm-lock.yaml](../pnpm-lock.yaml). Node 24.15.0 and pnpm 12.6.0 match the deployment workflow.

Follow the Portfolio repository’s organization and coding style. Use typed Vue single-file components with `<script setup lang="ts">`, four-space indentation, double quotes and semicolons in code. Keep shared domain logic independent of the browser. Put feature composables in named folders with exports from `index.ts`. The [Nuxt config](../nuxt.config.ts), [ESLint config](../eslint.config.ts) and [editor settings](../.editorconfig) define the project conventions.

## Code map

| Location | Responsibility |
| --- | --- |
| [app/app.vue](../app/app.vue) | Root providers, Nuxt UI shell, navigation, page transitions, scroll reset, guide and search overlays |
| [app/app.config.ts](../app/app.config.ts) | Nuxt UI colors, component slots, sizes and variants |
| [app/assets/css/main.css](../app/assets/css/main.css) | Tailwind tokens, light and dark values, base styles, scrollbars and motion |
| [app/utils/styles.ts](../app/utils/styles.ts) | Shared Tailwind Variants for panels, tones, tiles and feedback |
| [app/pages](../app/pages/) | File-based routes. Pages compose features and connect route state to the learning model. |
| [app/components/studio](../app/components/studio/) | Brand, language picker, navigation, header actions, collapsible checklist, tour and command palette |
| [AppKbd](../app/components/AppKbd.vue) and [AppScrollArea](../app/components/AppScrollArea.vue) | Shared shortcut sequences and scrollable regions |
| [app/components/learning](../app/components/learning/) | Lesson cards, prompts, choices, feedback, progress, recording, handwriting and practice tiles |
| [app/components/library](../app/components/library/) | Reusable word cards for the Library and dashboard |
| [app/composables/learning](../app/composables/learning/index.ts) | IndexedDB, reactive state, local preferences and same-browser tab updates |
| [app/composables/audio](../app/composables/audio/index.ts) | Voice discovery, playback and cleanup |
| [app/composables/studio](../app/composables/studio/index.ts) | Theme and transient overlay state |
| [Course order](../shared/data/course.ts) and [lessons](../shared/data/lessons.ts) | Stable lesson slugs, unit order, prerequisite and next links, models, tasks, rules and practice sets |
| [Mandarin content](../shared/data/mandarin/) | Level scripts, Foundations, final tasks, vocabulary and supporting expressions |
| [Unit work](../shared/data/mandarin/units.ts), [messages](../shared/data/mandarin/messages.ts) and [decisions](../shared/data/mandarin/decisions.ts) | Matched recall, reading, paper notes, connected writing, source comparisons, follow-ups and revisions |
| [Review examples](../shared/data/mandarin/review.ts) and [lexicon](../shared/data/mandarin/lexicon.ts) | Contexts for each sense and explicit mappings for ambiguous forms |
| [Storage](../app/composables/learning/storage.ts) | IndexedDB compatibility, transactions and reset |
| [shared/data/mandarin.ts](../shared/data/mandarin.ts) | Target language, phrase catalogue, word IDs, examples, activities and sentence order |
| [shared/data/studio.ts](../shared/data/studio.ts) | Navigation, reading preferences, tools and guide content |
| [shared/types/learning.ts](../shared/types/learning.ts) | Content, answer, review and storage types |
| [shared/utils/learning.ts](../shared/utils/learning.ts) | Pure progress, answer, skip, review and search operations |
| [shared/data/routes.ts](../shared/data/routes.ts) | Static route manifest built from navigation, words and practice tools |
| [scripts](../scripts/) and [tests](../tests/) | Asset preparation, content and artifact checks, local static preview, unit and browser tests |

## Styling and integrations

**Implemented.** Use the following order for new UI work.

1. Start with Nuxt UI component props. Use `UButton` with the default solid primary action, `variant="soft"` for secondary actions, `variant="ghost" size="sm"` for text actions and `color="neutral" variant="ghost"` for icon-only controls. Set an accessible name on icon-only controls. Use `color="secondary"` for the paper action in the lesson hero and `color="error"` for destructive confirmation. Use `aria-pressed` on toggle buttons.
2. Change shared component styling in [app.config.ts](../app/app.config.ts). Inspect `.nuxt/ui/button.ts` or the matching generated theme for slot names and variant shapes. Use a local `ui` prop for an exceptional slot, such as the guide dialog width. Keep layout utilities such as `mt-4` or `self-start` at the call site. [Nuxt UI component theming](https://ui.nuxt.com/docs/getting-started/theme/components#customize-theme)
3. Use `tv()` from `tailwind-variants` for reusable components with state or multiple coordinated slots. Reuse [shared styles](../app/utils/styles.ts) across features and keep component-specific variants close to their templates. Pass the data value to the variant, as in `tileStyle({ tone: tool.color })`. Write complete utility strings so Tailwind can discover every class. A unique or invariant element uses Tailwind utilities directly. [Tailwind Variants slots](https://www.tailwind-variants.org/docs/slots)
4. Define colors, typography, breakpoints, shadows and animations with `@theme` in [main.css](../app/assets/css/main.css). Use `@layer base` for theme overrides and global defaults, `@utility` for shared utilities and `@layer components` for framework transition hooks. Reserve custom CSS for complex effects that utilities cannot express clearly. Use inline style bindings for runtime values such as progress percentages.

Nuxt UI and the app share Tailwind Variants 3.2.2 and Tailwind Merge 3.7.3. The [LLMs.txt index](https://www.tailwind-variants.org/llms.txt) helps agents find the relevant Markdown page. Check examples against the installed major version. The [Tailwind Variants MCP server](https://www.tailwind-variants.org/docs/mcp-server) offers remote documentation search, page lists and Markdown retrieval. The index covers routine work. MCP is optional for editors that need repeated full-text searches. The project uses local package types and generated themes for version-specific checks.

| Integration | Configuration and usage |
| --- | --- |
| Images | `@nuxt/image` provides `NuxtImg` and the image component used by Nuxt UI. Use a root-relative local source such as `/flags/cn.svg`. Static generation writes both flag densities under `_ipx`. Check `src` and `srcset` under the deployed base. [Nuxt Image](https://nuxt.com/modules/image) |
| Icons | Nuxt UI registers Nuxt Icon. Use `UIcon` or component icon props with local Lucide names. Keep `provider: "none"` and include data-driven icons in `icon.clientBundle.icons` when they come from shared data. [Icons](https://ui.nuxt.com/docs/getting-started/integrations/icons/nuxt) |
| Fonts | Nuxt UI registers Nuxt Fonts. The npm provider reads the four installed Fontsource packages and emits local WOFF2 files. Declare the families through `--font-*` tokens. Keep the font notices in the generated site. [Fonts](https://ui.nuxt.com/docs/getting-started/integrations/fonts) |
| Color mode | Nuxt UI registers Nuxt Color Mode. Use `useStudio()` for the animated toggle and `useColorMode()` for the preference. The `.dark` class updates shared tokens and Nuxt UI semantic colors. [Color mode](https://ui.nuxt.com/docs/getting-started/integrations/color-mode/nuxt) |
| Locale | `UApp` receives `en` from `@nuxt/ui/locale`. Read the theme labels through `useLocale` from `@nuxt/ui/composables/useLocale`. Keep `lang="zh-Hans"` on Simplified Chinese text. The learning language and the interface locale have independent roles. [Internationalization](https://ui.nuxt.com/docs/getting-started/integrations/i18n/nuxt) |
| ESLint | Register `@nuxt/eslint` before `@nuxt/ui`. The `ui.eslint` option adds `eslint-plugin-better-tailwindcss` to the generated flat config. `withNuxt` supplies the project ignores. Run `pnpm exec nuxt prepare` after changing modules and `pnpm lint` to check unknown utilities, conflicting classes and palette usage. [ESLint](https://ui.nuxt.com/docs/getting-started/integrations/eslint/nuxt) |

**Component choices.** Use [Select](https://ui.nuxt.com/docs/components/select) for a short fixed list such as playback speed. Use [SelectMenu](https://ui.nuxt.com/docs/components/select-menu) for searchable browser voices. Both use the shared select slots in `app.config.ts`. Keep the speed numeric. Pass the full voice option with `by="value"` so Automatic can store an empty URI. A missing saved voice falls back to Automatic. Disable the menu when the browser offers no compatible voices.

Use [CommandPalette](https://ui.nuxt.com/docs/components/command-palette) in a modal for global actions and [Collapsible](https://ui.nuxt.com/docs/components/collapsible) for the checklist. Keep the Library filter scoped to its current collection. Use the shared theme for option highlights, list spacing and motion. Place layout widths at the call site.

Use `AppKbd` with a `keys` array for visible shortcuts. Each key uses [Nuxt UI Kbd](https://ui.nuxt.com/docs/components/kbd). Use `meta` for the platform modifier and the soft variant on dark tooltips. The expanded sidebar shows the Search shortcut alone.

Use [AppScrollArea](../app/components/AppScrollArea.vue) for app-owned vertical scroll regions. It wraps [Reka UI ScrollArea](https://reka-ui.com/docs/components/scroll-area) and accepts one content root. Give the container a bounded height. Use `sticky-header` for the command palette to reserve space for its input. The workspace resets its viewport to the top when the path changes. Nuxt UI owns the select dropdown viewports, which use the thin native scrollbar colors in `main.css`.

**Review before changing architecture.** Authentication and account management require a hosting and privacy decision. Localized routes require a translation catalogue and a plan for existing links. A Vitest migration would change the unit-test pipeline. Keep the current Node tests for pure functions and use Playwright for browser behavior, with role and name locators where practical.

## Static routes

Use app-relative route strings in Vue. Nuxt adds the base path. Development uses `/`. The production default and GitHub Pages workflow use lowercase `/hello/`. The local preview redirects `/hello` to `/hello/`. Use `useRuntimeConfig().app.baseURL` once for direct public links such as the stroke license. Let Nuxt Image resolve its own sources.

| Route inside the app | Purpose |
| --- | --- |
| `/` | Dashboard |
| `/learn`, `/learn?tab=rules` | Course and Rules tabs |
| `/learn/:lesson` | Player, using the saved activity when there is no explicit selection |
| `/learn/rules/:rule` | Grammar explanation and optional quiz |
| `/library`, `/library?tab=saved` | Browse, search and favorites |
| `/library/:word` | One generated detail page per word ID |
| `/practice`, `/practice/:tool` | Topic and skill selection plus eight dedicated tools |
| `/practice/review` | Smart Review |
| `/progress`, `/settings` | Activity history, milestones and preferences |

The [order fixture](../tests/fixtures/course-order.json) records the approved sequence of slugs. Change it only when the order itself is approved. Keep teaching order independent of the slug. The [pattern fixture](../tests/fixtures/lesson-patterns.json) records the target forms for each practical lesson in that order. Keep the [course map](course-map.md) aligned with the models and activity IDs.

The `github-pages` Nitro preset prerenders the explicit `contentRoutes` list with link crawling disabled and errors treated as failures. The manifest has 550 routes. It includes 97 lesson pages, 88 rules, 350 word pages, six destinations, eight practice tools and Smart Review. The dynamic Nuxt pages validate slugs against the catalogue. The café and 吗 rule retain their original URLs. Query strings represent states within those pages. Nuxt also generates payloads and fallback pages. Add new dynamic content to the manifest and verify direct visits and refreshes.

The [navigation data](../shared/data/studio.ts) supplies five primary links for the mobile bar and six destinations including Settings for desktop, keyboard navigation, static route generation and the palette. [RailHint](../app/components/studio/RailHint.vue) uses Nuxt UI tooltips so the labels can extend past the scrolling sidebar. The [studio composable](../app/composables/studio/index.ts) wraps the Nuxt color mode change in a browser view transition when supported and motion is enabled.

The [command palette](../app/components/studio/Search.vue) builds groups from the shared destinations, reading settings, course, activities, words and practice tools. Use `to` for links and `onSelect` for actions. Reuse `preference` for live reading settings. Theme searches lead to Settings, where `toggleTheme` handles appearance changes. The palette clears its query on dismissal. The [checklist](../app/components/studio/Checklist.vue) keeps its expanded state in the component and reads completion from the learning record.

## From a page to a saved answer

1. The app shell provides learning and pronunciation services once. Views consume them with `useLearning()` and `usePronunciation()`.
2. After the client mounts, the learning composable reads IndexedDB. Home and the player wait for readiness before showing a first visit or resume state. The static HTML has no personal data.
3. The [lesson route](../app/pages/learn/[lesson].vue) selects the [café player](../app/components/learning/CafeLesson.vue) or [course player](../app/components/learning/CoursePlayer.vue). The explicit activity query takes priority over the saved cursor. On a normal visit, the learner resumes the last step.
4. The [task component](../app/components/learning/CourseTask.vue) emits a draft or an evaluated response. Typed replies wait for composition to finish. A text change saves a draft. Short answers accept normalized models and listed alternatives. For open writing, `missingDetails` checks groups of allowed forms and any required paragraph count. The learner checks meaning, audience and wording. The result is a reflection.
5. Advancing records credit and study, removes the completed draft and replaces the current query. The learner can reopen a model or replay a lesson. A separate record retains topic practice evidence without advancing the lesson.
6. Rule links carry the originating slug and activity. The café uses `from=lesson` and the replay flag. A quiz counts attempts separately. Return to the exercise to restore its selection, draft and feedback.

Use `recallLesson` to link a unit to its Beginner exchange. The player selects the matching earlier context and final notices for each replay. Comparison prompts show the conversation and the second source together. A reading fallback records reading evidence.

For a revision, retain `firstDraft` until the learner edits the response and checks it again. A changed retry clears the old response and carries `priorHelp` forward. Reviewing examples, showing a model or seeing it after an attempt counts as model help. Copy checklist selections to plain arrays before saving the answer. The content edition and storage version are independent.

The [choice](../app/components/learning/Choice.vue), [drink match](../app/components/learning/DrinkMatch.vue) and [sentence builder](../app/components/learning/Builder.vue) components are also used by independent practice. Keep lesson advancement in the player. A tool may record study without awarding lesson credit.

## Local data and compatibility

IndexedDB uses database `hello`, database version 1 and object store `progress`. The learning record is version 2. The course edition is independent of the record version. Nuxt color mode uses `hello-theme`.

The first read checks `mandarin/profile`. If absent, the store reads the original `mandarin/ordering-a-drink` record and copies the shared fields and café session in one transaction. Retain the original record for recovery until an explicit reset. The [captured fixture](../tests/fixtures/cafe-v1.json) exercises this migration.

| Stored field | Meaning |
| --- | --- |
| `mandarin/profile` | Language-wide fields including current lesson, preferences and independent practice |
| `mandarin/lessons/<slug>` | One lesson or dedicated practice set with a cursor, drafts and evidence |
| `lesson.current` | Current activity ID or `recap` |
| `lesson.completed`, `lesson.previous` | Unique activity IDs completed here and marked previously studied |
| `lesson.answers` | In-progress choices or ordered tiles indexed by activity ID |
| `lesson.attempts` | Café outcomes by activity, including retries |
| `lesson.evidence`, `practice` | Skill, variant, assistance, outcome and optional paper or screen method |
| `lesson.replays` | Replay count used to select the next version of the exercise |
| `quiz` | Grammar quiz attempt and correct totals |
| `favorites`, `studied`, `characters` | Saved words, studied word IDs and practiced characters |
| `review`, `reviews` | Word ID, next review time and repetition count per item, plus total ratings |
| `guide` | Completed tutorial step IDs |
| `preferences` | Sidebar state, pinyin, translations, autoplay, voice and playback speed |

The composable applies changes to a cloned session state for immediate feedback. Each write reads the latest record inside a read/write transaction before applying the change. A broadcast on `hello-progress` tells other tabs to reload the record where supported. Changes made during initialization are retained. Failed storage falls back to temporary session state and a visible notice.

The reset action replaces the current record with defaults and restores the light theme after confirmation. Clearing site data also clears the local history. Recordings stay in memory and are outside this schema.

The store reads the current record inside each transaction and writes only changed lesson records alongside the profile. The shell exposes the pending save through the main region’s `aria-busy` state. An unsupported version or failed read uses temporary storage. Explicit reset removes the earlier record and all lesson keys.

### State management and catalogue growth

**Current approach.** Keep static content in typed `shared/data` modules with stable IDs, lookup maps and pure selectors. Use Nuxt `useState` for transient shell state such as the open palette and active guide step. Use the provided `useLearning` composable for progress and preferences. [Nuxt state management](https://nuxt.com/docs/4.x/getting-started/state-management)

**Proposal.** Split a larger catalogue by language and course, with a small index of titles, IDs and search terms. Load detailed lessons on demand. Measure the generated bundles and search time before adding a search index or a content library.

Consider Pinia when several features need independent reactive stores, coordinated actions or store inspection in DevTools. A migration would need tests for IndexedDB transactions, pending edits, hydration and tab synchronization. Keep those persistence responsibilities explicit. [Pinia overview](https://pinia.vuejs.org/introduction.html) · [Nuxt integration](https://pinia.vuejs.org/ssr/nuxt.html)

## Progress rules

- `lessonProgress` counts known activity IDs. Local completion takes precedence if an ID appears in both groups. A lesson is finished when no activity remains outside those groups.
- `skipTo` marks only earlier unfinished activities as previously studied and sets the cursor. It leaves attempts, vocabulary, review and drafts alone.
- `undoSkip` removes one prior-study mark and recalculates the next unfinished activity.
- `completeActivity` adds local credit once, removes the corresponding prior mark, clears the completed draft and studies the activity’s vocabulary. Replay can add new attempts without duplicating completions.
- The café milestone includes prior study. Course metrics count local completions separately. A replay retains credit, and a self-rating counts as reflection. The progress bar uses a text label and accessible value alongside the visual segments.

The [worked example](product.md#skip-seen-content) is the acceptance case for every change to these operations.

## Inline meanings

Use [LearningGloss](../app/components/learning/Gloss.vue) for explanatory prose containing Mandarin. It reads the [glossary](../shared/data/mandarin/glossary.ts), which draws on the catalogue and adds components, sound cues and short expressions. Longest matches keep 一起 and nǐ hǎo together. The lookup distinguishes phone digits from counting numbers and uses the context for 得 and 了. Keep exercise choices and hidden answers outside the lookup.

[GlossTerm](../app/components/learning/GlossTerm.vue) uses a Nuxt UI hover popover with touch support. One active ID coordinates the open term. Focus and tap reveal the reading, meaning and usage. Preserve the visible sentence and use the original text as plain Vue content.

## Library and recall

Each sense belongs to one family. The [catalogue](../shared/data/mandarin.ts) assigns the entry type and the [lexicon](../shared/data/mandarin/lexicon.ts) groups entries by meaning. The ordered list of Numbers includes every numeral. Put counters, quantities, dates and clock times in their respective families. A word can still appear in multiple lessons. Keep its ID stable when adjusting its family or type.

A compound such as 学校 is a word. A combination such as 明天见 is a phrase. Use the explicit type for filtering and use the width of the written form for layout. Library and Saved share the same filters.

The Library and command palette search the same word objects that the player uses. Search normalizes case, combining marks, spaces and hyphens before comparing text, pinyin and English meanings. A single entry for `tea` serves 茶, *chá*, *cha* and *tea*. The palette uses `searchWords` for the Words group and ranks exact matches first. Nuxt UI filters the other groups by label, description and keywords.

Opening a word has no side effect. A favorite is independent of a review entry. The first study of a word adds it to review if absent. An explicit add also creates an entry. A manually removed item stays out on repeat study of an already studied word until explicitly added again.

[Smart Review](../app/pages/practice/review.vue) sorts by next review time and starts with up to six items. The learner can start a set early. A remembered word is scheduled after 1, 2, 4, 8 and then at most 14 days. **Practice again** resets its repetition count, sets the next time one minute ahead and puts the item back in the current set. The schedule persists. The active set and revealed card are session state.

Every sense has at least two distinct examples. A missed card returns with its category, part of speech and a different example. A scheduled miss also restores the hint when the learner starts another session. Link the degree and obligation readings of 得 and the change and completion uses of 了 to their own examples. The scheduler tracks vocabulary ratings by word. Skill evidence stays in the lesson and practice records.

## Audio and handwriting

- **Playback.** Discover browser voices on mount and when the voice list changes. Use the learner’s selected Mandarin voice where available, then prefer a mainland or Simplified Chinese locale. Filter out Cantonese and Hong Kong voices. Settings offers 0.7×, 0.85×, 1× and 1.15×. Stop speech on navigation and unmount.
- **Fallback.** If a Mandarin voice is unavailable, present a reading alternative or an explanation and allow continuation. The listening exercise offers **Use reading instead**. The lesson’s speaking activity retains the reading and English meaning.
- **Recording.** [Recorder.vue](../app/components/learning/Recorder.vue) requests microphone access only after **Record**. Capture at most 20 seconds. Stop tracks after use, discard temporary object URLs on replacement or exit and keep captured data out of progress records. Learners compare their own voice. The microphone is optional.
- **Handwriting.** [Handwriting.vue](../app/components/learning/Handwriting.vue) loads Hanzi Writer and the stroke data for 72 target characters and two components on demand. It supports watch, trace, memory and recognition modes. A paper check provides an alternative to drawing. Independent sentence prompts require practice of their constituent characters. The drawing surface adapts to its container. Avoid fetching external stroke data at runtime.
- **Assets.** [prepare-assets.mjs](../scripts/prepare-assets.mjs) copies the font and handwriting notices during installation. The app bundles local fonts and Lucide icons. The supplied syllable recordings and download script stay outside the application and generated site.

## Extending the catalogue

For new content, start with the [authoring checklist](curriculum.md#authoring-and-review). Add the language material and stable references in shared data, reuse an existing exercise where possible, then extend the route list and validators. Test the same material through the player, Library, practice and review.

For additional languages, move toward a language catalogue with independent courses, dictionaries, rules, scripts, voice selection and local history. Separate English instructional text from target-language content so translated instructions can be added later. Use language-specific tools where needed and share the basic activity types. The current picker and Mandarin catalogue are the starting point for that work.
