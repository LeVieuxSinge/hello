# Verification and deployment

[Project guide](README.md) · [Implementation](implementation.md) · [Roadmap](roadmap.md)

## Run locally

Use Node 24.15.0 and pnpm 12.6.0. Run commands at the repository root. Installation prepares Nuxt types and copies the font and handwriting notices to `public/licenses/`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

The development server uses `/`. Nuxt DevTools 4.4.0 is installed and enabled in [nuxt.config.ts](../nuxt.config.ts). Click the Nuxt icon in the dock or press **Shift+Alt+D** (**Shift+Option+D** on macOS). Open the Nuxt group in Vite DevTools to inspect components, routes, imports and modules. [Nuxt DevTools](https://devtools.nuxt.com/guide/getting-started)

For the production path, generate the static site, then serve it locally.

```sh
pnpm generate
pnpm preview
```

Open [the static preview](http://127.0.0.1:4173/hello/). The preview server mounts `.output/public` under `/hello/` and redirects `/hello` to the trailing-slash URL. Stop it before starting another server on the same port. The [Playwright configuration](../playwright.config.ts) can start its own preview.

## Validation sequence

Run the same checks used by the [deployment workflow](../.github/workflows/nuxt-deploy.yml). The default production base is `/hello/`. GitHub Actions also sets `NUXT_APP_BASE_URL` explicitly.

```sh
pnpm install --frozen-lockfile
pnpm lint
pnpm typecheck
pnpm test
pnpm check:content
pnpm generate
pnpm check:output
pnpm check:routes
pnpm exec playwright install chromium firefox webkit
pnpm test:browser
```

The Linux workflow installs browser dependencies with `--with-deps`. The browser installation is only needed when the matching binaries are missing.

| Check | Coverage |
| --- | --- |
| `lint`, `typecheck` | Nuxt ESLint, Nuxt UI Tailwind rules, Vue and TypeScript types |
| [Unit tests](../tests/learning.test.mjs) | Prior study, undo, repeated completion, drafts, cursor recovery, favorites, review scheduling and search |
| [Content check](../scripts/check-content.mjs) | Course order, sources, words, examples, required written forms, character data, rules and published routes |
| [Output check](../scripts/check-output.mjs) | Generated paths, titles, local assets, fonts, notices, `.nojekyll`, duplicate base paths and prohibited audio and script files |
| [Route check](../scripts/check-routes.mjs) | Direct requests under `/hello/`, linked resources, generated image sources and density variants, and expected 404 responses |
| [Lesson browser tests](../tests/browser/lesson.spec.ts) | First greeting, café, migration, grammar, draft reload, composition, prior study, replay, topic practice, review, guide, favorites, tabs and missing capabilities |
| [Studio browser tests](../tests/browser/studio.spec.ts) | Language picker, brand, sidebar geometry, checklist, shortcut visibility, tooltips, palette scrolling, view shortcuts, theme button sizes, voice and speed menus, handwriting, simulated speech, microphone denial and local storage status |

## Mandarin course audit and handoff

Edition `2026.12.1` includes six Foundations activities, 88 practical lessons and three final tasks. All 97 positions are authored. The [course map](course-map.md) gives the goal, examples, activity IDs and rule for each position. Compared all 88 practical titles and positions with the approved course order and checked the 72 handwriting targets by group.

### Implementation changes

- Each Intermediate unit recalls its own Beginner exchange. Each now includes a reading task, a short handwritten note and a report. All 32 tasks for typed messages use different models from their spoken replies.
- Each Advanced unit opens with a four-turn conversation, a second source and a decision. Learners ask a follow-up and revise three paragraphs for a specified reader. The final presents conflicting times, a transport update and a quote that includes the cost of water.
- The price lesson uses two price labels. The meeting lesson distinguishes the original time from the suggested one and asks for a spoken reply. The group update checks the time, place, audience and action before offering self-assessment. A revision requires a change to the draft.
- All 350 senses have two or more distinct examples. The two readings of 得 and the two uses of 了 link to separate contexts. The entry for 一 includes the isolated numeral. Reviewing a model before a changed retry carries guidance into the next attempt.
- The content checker looks for required Hanzi and matching catalogue words in the material available by the time of production. It checks target forms against the [pattern fixture](../tests/fixtures/lesson-patterns.json) and tests the open-message checks against the authored replies. These checks use form matching. A reader still needs to judge whether a response conveys the right meaning.

### Local verification

The Windows run used Node 24.15.0, pnpm 12.6.0 and the generated site under `/hello/`.

| Check | Result |
| --- | --- |
| `pnpm lint` and `pnpm typecheck` | Passed. |
| `pnpm test` | Ten tests passed. Added tests for required details, help on retry and saving a restored checklist. |
| `pnpm check:content` | Passed for all 97 positions, 192 guided Beginner entries, 149 recognition characters, 72 handwriting targets, 99 core Beginner utterances, eight Beginner dialogues, 350 senses and 88 rules. |
| `pnpm generate` and `pnpm check:output` | Passed for 2,009 paths and 550 HTML pages. Vite reported a chunk over 500 kB and a deprecated CSS source-map option. Nitro reported an external cache-driver import. |
| `pnpm check:routes` | Verified 550 routes and 593 linked resources. |
| `pnpm test:browser` | All 57 tests passed on the final run across desktop Chromium, desktop Firefox and WebKit with iPhone 13 emulation. |

**Course journeys** · In desktop Chromium, followed all six Foundations activities through Say hello to Exchange names. Opened the other practical lessons by slug and reached every recap using the authored answers. The café browser test completed its seven steps. Played all three finals and the changed replay of each at 1440 × 1024 and 390 × 844 in Chromium. Used self-report buttons for speaking and paper work.

**Evidence** · Checked the four Library entries for 得 and 了 and the isolated 一. Rated 得 for degree **Practice again**, reloaded and saw the hint with a different example. Confirmed the 吗 rule links across all three levels. Opened **Review examples** before typing 四点在学校见。, reloaded and confirmed the response counted as guided. Tested price labels, both notices in the Advanced final, incomplete and corrected group replies, and the saved first draft of an Advanced revision.

**Saving** · A reactive checklist prevented IndexedDB from saving some checked answers. The player now saves a plain array. During a mobile WebKit run, reloading immediately after a skip lost the skip and opening the café immediately after a speed change used the previous speed. The tests now wait for the main region to report `aria-busy="false"` before navigating. Review the pending-write window separately if the app needs to guarantee immediate reloads.

### Review before publication

1. Have a Mandarin-fluent reviewer check all levels, the 350 senses, examples, rules, tone changes, English explanations, natural alternatives and open-message checklists. Record decisions by ID in the [source register](sources.md#language-content-and-permissions). All language review is pending.
2. Confirm redistribution rights for the 25 candidate spellings in that register.
3. Test real Mandarin speech, microphone capture, stroke practice and Chinese input on physical devices. Time the Beginner lessons with learners and check the pacing of longer exercises.
4. Verify the [published site](#github-pages) after deployment, including direct visits, assets and resuming local study on the same origin.

The course, checks and documentation use the catalogue and fixtures. After approving the handoff, the owner can remove the temporary implementation prompt.

## Earlier verification · Library and inline meanings

Checked the generated `/hello/` site on Windows. Lint, type checking, seven unit tests, the content check and static generation passed. The output check covered 2,009 paths and 550 HTML pages. The route check covered 550 routes and 593 linked resources. All 45 Playwright tests passed across desktop Chromium, desktop Firefox and WebKit with iPhone 13 emulation.

Checked the underlined terms in Agree on the visit. The reading and English meaning appeared on hover, tap and keyboard focus. Switching terms left one popover open. Escape closed it. Checked the pinyin cue for 杯 in the café lesson and the digit-by-digit reading of 0123.

Verified the 16 entries in Numbers and the Words and Phrases filters for 明天 and 明天见. Compared the rendered size of each Hanzi label with its container in all 350 cards at 1440 × 1024 and 390 × 844 in Chromium. All fit. Checked both skill names in Practice and refreshed the five dashboard and exercise screenshots.

## Earlier verification · First Mandarin course edition

The local Windows run used Node 24.15.0, pnpm 12.6.0 and the generated site under `/hello/`. The [course map](course-map.md) lists the activities covered by each objective.

| Check | Result |
| --- | --- |
| `pnpm lint`, `pnpm typecheck` | Passed. |
| `pnpm test` | Six tests passed, including skip, undo, replay credit and the captured café migration. |
| `pnpm check:content` | Passed for six Foundations activities, 88 practical lessons, three final tasks, 88 rules and 350 senses. Checked 190 beginner expressions, 148 recognition characters, 72 handwriting targets, 88 practical script sentences and eight dialogues. |
| `pnpm generate`, `pnpm check:output` | Built and checked 2,008 generated paths, including 550 HTML pages. Vite reported a chunk over 500 kB and a deprecated CSS source-map option. |
| `pnpm check:routes` | Verified 550 direct routes and 592 linked resources. |
| `pnpm test:browser` | All 39 tests passed across Chromium desktop, Firefox desktop and WebKit with iPhone 13 emulation. |

**Course order.** Compared all 88 practical titles in order with the approved prompt. The independent [order fixture](../tests/fixtures/course-order.json) checks the stable slugs. The content check covers individual written forms, references and expected answers. It cannot judge natural usage or the quality of an open response.

**Journeys.** Tested all six Foundations activities and Say hello in Chromium at 1440 × 1024 and 390 × 844. Reached Exchange names, refreshed and checked seven completions. The browser suite covered the café, rule visits, a version 1 draft, review, replay, missing storage, a denied microphone, a missing voice and simulated Chinese composition. In Meeting time the paper prompt hid the model. A wrong hour led to a changed retry and the shorter five o’clock reply was accepted.

**Additional checks.** Followed the 吗 rule from the café to a shared interest and a guest interview. Used a simulated Mandarin voice to verify the initial listening prompt hid the transcript. Followed tea from an intermediate café exchange to an advanced substitution and refreshed the lesson. Searched for Clarify a substitution and `ni3 hao3` from desktop and phone layouts, opened both results and refreshed. Verified that 二十岁 was accepted as a short age reply. Simulated an unavailable SVG drawing surface on a phone viewport, selected the paper alternative for 茶 and used recognition. Refreshed the five [dashboard and exercise images](design.md#current-screens).

**Course playthroughs.** In a separate local Chromium run, opened each of the 87 scripted or introductory practical lessons by slug and used the authored answers to reach the recap. The café suite completed the remaining practical lesson. Played each of the three final tasks and its changed replay at both viewport sizes. Checked that each final counted once. These checks exercise the controls and expected answers. Speaking and paper checks used the learner’s self-report buttons.

**Open checks.** All levels are authored. Automated verification covers the catalogue, direct links and the journeys above. A Mandarin-fluent reviewer still needs to check each lesson, including pronunciation, acceptable alternatives, translations and usage. Real Mandarin audio, microphone capture, physical handwriting, actual Chinese keyboards and live Pages verification remain open.

## First-build verification record

This record covers the local first build on `feature/revamp-2026`. The checks ran on Windows with Node 24.15.0 and pnpm 12.6.0.

### Tailwind and Nuxt UI migration

| Area | Result |
| --- | --- |
| Install, lint, typecheck and generation | `pnpm install --frozen-lockfile`, `pnpm exec nuxt prepare`, `pnpm lint`, `pnpm typecheck` and `pnpm generate` passed. The generated ESLint config included Nuxt UI’s Tailwind checks. Vite warned about a 500,062-byte JavaScript chunk and a deprecated CSS sourcemap option. Nitro reported an external cache-driver import. |
| Unit tests | 4 passed |
| Content, output and routes | 13 study targets, 7 activities, 28 content routes, 361 generated paths and 64 linked resources checked, including both flag densities |
| Browser tests | `pnpm test:browser` passed all 24 tests across Chromium 161, Firefox 162 and mobile WebKit 27.2 |
| Sidebar motion | The earlier sidebar review sampled both directions in Chromium at 1440 × 1024, 1280 × 768, 1280 × 720 and 768 × 600. The migration reran the sidebar height, tooltip, keyboard and reload checks in Playwright. |
| Appearance and scrolling | The earlier appearance review recorded 240 ms crossfades in both directions and immediate switches with reduced motion. The migration rechecked theme persistence and equal button sizes, and refreshed the desktop and phone screenshots. |
| Settings persistence | One immediate reload after toggling pinyin restored the previous value. Four subsequent immediate reloads retained the change. Reloading after **Progress saved locally** also retained it. The timing of writes during navigation needs further review. |
| Responsive review | Chromium checked Home, Learn, Library, Practice, Progress, Settings, the tea detail, the question exercise and handwriting at 320, 375, 390, 760, 761, 768, 900, 1024, 1280 and 1440 px. Home also used the collapsed rail above 760 px. The final pass found no horizontal overflow, missing icons or broken images. |
| Speech and microphone | Simulated Mandarin voice at normal and slow speeds. Tested unavailable speech, microphone denial and missing recording support. |
| Publishing | Static build validated locally. Live GitHub Pages deployment remains open. |

### Command palette, checklist and settings

The generated site passed `pnpm lint`, `pnpm typecheck`, `pnpm test` (4 tests), `pnpm check:content`, `pnpm generate`, `pnpm check:output` and `pnpm check:routes`. The checks covered 13 study targets, 7 activities, 363 generated paths, 28 HTML pages and 66 linked resources under `/hello/`. The largest client script was 621,428 bytes. The production build still reported the chunk size, CSS sourcemap and external cache-driver warnings.

In Chromium the palette opened the course, lesson, activity, rule, Smart Review and vocabulary practice from the keyboard. The compact rail opened the tour. The voice picker handled Automatic, a simulated Mandarin voice and a browser without a compatible voice. The earlier immediate-reload observation remains open for review.

`pnpm test:browser` passed 27 tests across Chromium, Firefox and mobile WebKit. The new checks cover all six command groups, word ranking, quick settings, checklist toggling, voice and speed selection and both the local and session-only progress messages.

Chromium checked the nine views listed in the earlier responsive review at the same ten widths from 320 to 1440 px. The pages and navigation showed no horizontal overflow. Desktop checks also collapsed and expanded the sidebar. The dashboard and lesson screenshots in [Design](design.md) reflect the new navigation.

After tightening the menu spacing on short screens, the three navigation tests passed again. Chromium verified that the sidebar fit without scrolling at 761 × 600, 768 × 600, 1280 × 720, 768 × 756, 1280 × 768 and 1440 × 1024 with the default checklist state.

### Navigation, keyboard hints and scrolling

The frozen lockfile install with `--ignore-scripts`, `pnpm exec nuxt prepare`, lint, type checking, all 4 unit tests, content validation and static generation passed. The output and route checks covered 363 generated paths, 28 pages and 66 linked resources under `/hello/`. The build reported the earlier CSS sourcemap, external Nitro import and chunk size warnings. The largest client script was 637,477 bytes.

All 27 Playwright tests passed in Chromium, Firefox and mobile WebKit. The suite checked that expanded links omit keycaps, compact tooltips show shortcuts, the palette keeps its search field visible while navigating results, and theme searches reach Settings. The theme persisted on reload.

Chromium checked the dashboard and palette at ten widths from 320 to 1440 px. Both sidebar widths fit at 761 × 600 and 768 × 600. At 768 × 360, the guide scrolled to the next step. The workspace thumb widened to 6 px on hover, moved the page when dragged and disappeared after idle time. The [design screenshots](design.md#current-screens) show the revised spacing.

The mobile browser project emulates an iPhone viewport. Physical iOS and Android playback, successful microphone capture and actual voice quality still require device checks. The browser tests exercise handwriting mode switches and recognition. Complete a manual trace and memory attempt before release.

## Learner acceptance checks

Use fresh browser profiles for independent learners and a single profile for tab synchronization.

1. **First visit.** Open Home without an account. Start the lesson, explore the Library and open practice without completing the tutorial. Fold and reopen the checklist. Complete all four guide steps, reload and verify the single **Get Started ✓** row. Replay it from Settings.
2. **Resume.** Finish four activities, exit, reload Home and choose Continue. Confirm activity 5 opens. Answer incorrectly, open the rule, try its quiz and return. Check the original feedback. Finish again with the quiz skipped.
3. **Drafts.** Place 我 and 想要 in the final order, reload and verify both tiles. Try an incorrect order, remove or undo a tile and finish. The recap shows the full exchange. Replay retains one lesson milestone.
4. **Prior study.** In a second profile, choose activity 5. Check 4 previously studied and 0 completed here after reload. Finish and check 4 and 3. Complete activity 2 and check 3 and 4. Undo a skip and check that the lesson reopens. Verify the first profile’s history is intact.
5. **Library and review.** Find tea with `tea`, `茶`, `chá` and `cha` in the Library and command palette. Press Enter to open the first palette result. Save it, add it to review and study it in the lesson. Confirm one review entry. Remove the favorite and verify the review entry remains. Rate an item **Practice again** and check it returns in the current set.
6. **Settings and storage.** Toggle pinyin, translations and sidebar width. Change the theme in Settings → Appearance. Select a voice and speed. Check the example preview and reload. Edit in two tabs and confirm both changes persist. Try a blocked database and a failed write. Check the storage message on Progress and confirm session-only study remains possible. Cancel a reset, then test a confirmed reset in a disposable profile.
7. **Audio.** Test a real Mandarin voice, slow playback, alternate voices, no voice and permission denial. Record, stop, replay, replace and discard a clip. Leave while recording and check the microphone is released. Confirm recording data stays outside the saved state and public artifact.
8. **Writing and accessibility.** Watch, trace and write 茶 from memory. Try the recognition alternative using a keyboard. Check focus order, screen-reader labels, feedback announcements, 200% zoom, reduced motion, color contrast and touch targets. Verify both themes and full mobile scrolling.
9. **Content.** Review the English instructions, translations, pinyin, contextual pronunciation, distractors and feedback with a Mandarin-fluent reviewer. Verify sources and licenses. Include a short visit and a longer multi-lesson session as the course grows.

## GitHub Pages

The [workflow](../.github/workflows/nuxt-deploy.yml) adapts Portfolio’s deployment pattern. Pull requests run validation. Pushes to `master` and manual dispatches from `master` can publish after a successful build. The deploy job uses the `github-pages` environment and receives Pages write and identity-token permissions. The build job has read access to the repository.

1. Confirm the repository’s Pages source is **GitHub Actions** and the deployment environment permits the publishing branch.
2. Verify the workflow on a pull request. Check that any failed validation prevents the deploy job. The artifact should contain `.output/public` directly, including `.nojekyll`, fonts and license notices.
3. After an approved push to `master`, inspect the successful deployment and use the reported Pages URL. Confirm the path is lowercase `/hello/`.
4. Open Home, a word detail, a lesson at each level, a rule and the character tool directly. Refresh each nested URL. Check fonts, icons, payloads, audio controls and stroke data. Verify the language picker and local progress on the live origin.
5. Record the passing commit and deployment URL. After a compatible update, reopen a browser with existing progress and check that it resumes. Retain the last passing commit for recovery.

A local preview and a live deployment use separate browser origins. Test live persistence on the same live origin across releases.

[Nuxt on GitHub Pages](https://nuxt.com/deploy/github-pages) · [Nuxt prerendering](https://nuxt.com/docs/4.x/getting-started/prerendering) · [GitHub Pages workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
