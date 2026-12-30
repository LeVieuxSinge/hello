# Development roadmap

[Project guide](README.md) · [Curriculum targets](curriculum.md#approved-production-targets) · [Verification](verification.md)

The first build demonstrates a complete learner journey with one practical lesson. The next goal is to make that journey work across the Foundations sequence and several lessons while keeping the same local history. The roadmap tracks the full beginner release.

## First-build sequence

The approved implementation plan started with the static Nuxt project, then added the café catalogue, local progress, responsive shell, seven activities, connected tools and release checks. The local build passes the automated checks. Publishing and live-site verification remain open.

The original roadmap’s first three milestones have working examples. The later milestones describe the additional depth needed for the full course. Content writing can proceed alongside feature development once the shared data model is stable.

## Milestones

### 1. Project foundations and interface

**Implemented locally.** Nuxt, Nuxt UI, Vue, VueUse, ESLint, TypeScript, pinned Node and pnpm versions, responsive navigation, two themes and static generation under `/hello/` are in place. The desktop sidebar collapses to an icon rail and includes a collapsible tour checklist. Mobile uses a fixed bottom bar and a header with Settings. Both layouts offer the grouped command palette.

**Completion criteria.** The application builds with the frozen lockfile, opens at the repository path, handles direct navigation and presents usable first-visit and empty states. Check keyboard focus, contrast, reduced motion and touch sizing as the shell evolves.

### 2. Catalogue and local learning state

**First build.** The café catalogue has stable word, phrase and activity references. The browser stores the lesson cursor, prior study, answer drafts, attempts, favorites, review entries, preferences and guide completion.

**Next work.** Add course, unit, lesson, rule, category, sense and character identifiers. Define the content version independently of the storage version. Record source evidence, licenses, canonical and display readings and editorial review. Split language-wide records from lesson-specific data and migrate existing café sessions.

**Completion criteria.** A compatible update preserves the learner’s saved words, review history, lesson cursor and earlier study marks. Invalid IDs, references, readings and missing source information fail validation. Exercise a migration with an existing browser record.

### 3. A complete beginner journey

**First build.** Ordering a drink connects dashboard, course, rule, quiz, word details, practice and review. The learner can finish the lesson after a reload or after crediting prior study elsewhere.

**Next work.** Introduce the first Foundations activity, **Meet Mandarin**, with a greeting and its pronunciation. Use it to test the transition between a foundation activity and a practical lesson. Keep the café directly accessible.

**Completion criteria.** A learner can open a word before studying, start a lesson, resume a draft, check a rule, finish and review. A word has a single identity in every destination. Verify the flow in development and a static build.

### 4. Course player, rules and Library

**First build.** The player handles introduction, choices, a dialogue, speaking and sentence construction. Learn includes one grammar explanation and a quiz. Library supports three categories, search, favorites and word details.

**Next work.** Build unit summaries, recommended next steps and direct access to every lesson. Add matching, completion, pinyin and character recognition. Expand Rules into a searchable collection with optional quizzes. Add category practice, character links and reusable examples. Consider optional challenges with fewer hints and a feedback recap.

**Completion criteria.** Learners can find a rule independently or from a lesson, take or skip the quiz and return to the original exercise. Keyboard and touch work throughout. Lessons and the Library stay open regardless of progress.

### 5. Pronunciation, listening, speaking and writing

**First build.** The app uses browser Mandarin voices, optional recording and handwriting for 茶. A reading mode and character recognition provide alternatives.

**Next work.** Develop an interactive pinyin chart and drills for initial and final sounds, tones, neutral tone and changes in connected speech. Add verified whole-word and sentence recordings with documented permissions. Expand dialogues, handwriting data, components, hints and stroke-level correction.

**Completion criteria.** A Mandarin-fluent reviewer confirms the tone contrasts and contextual readings. Test voice selection, playback rates, microphone permission and release, trace and memory modes, plus the alternatives when a capability is unavailable. Check the attribution for each published item.

### 6. Independent practice, Smart Review and progress

**First build.** Six café tools, word-based recall, local attempt counts and a first-lesson milestone are available.

**Next work.** Allow practice by topic and selection. Track recognition of meaning, listening, pronunciation recall and writing separately where the exercise supplies evidence. Store speaking self-ratings as reflections. Evaluate an adaptive scheduler such as `ts-fsrs` for optional mixed-skill review. Add unit progress, recent activities and meaningful milestones.

**Completion criteria.** Each attempt updates the appropriate skill. Recommendations survive reloads and reflect actual study. Learners can choose the material, stop or skip a suggestion without penalties. Prior-study marks never manufacture mastery evidence.

### 7. Beginner content and editorial review

**Approved target.** Complete six Foundations activities, eight practical units, 24 lessons and the [catalogue and character targets](curriculum.md#approved-production-targets). Include eight dialogues and a capstone.

**Next work.** Author original, level-appropriate examples and feedback. Reuse vocabulary across lessons and layer grammar gradually. Review each content batch as it is added. Track pronunciation, source evidence, alternatives, translations and asset permissions.

**Completion criteria.** Every released item is linked, reviewed and available by direct URL. Automated checks verify the catalogue, language fields, answers, audio references and stroke data. A reviewer checks natural Mandarin usage, tone, context and the clarity of the English explanations.

### 8. Release verification and GitHub Pages

**First build.** The workflow and local static checks are in place. The live site and physical phone audio remain unverified.

**Next work.** Run the [release checks](verification.md), configure the Pages environment, validate the publishing branch and verify the resulting URL. Test real devices and browser capability differences. Review performance as course and media coverage expand.

**Completion criteria.** The live site serves the approved beginner course under lowercase `/hello/`. Direct links, refreshes, saved progress and media work. A compatible release preserves previous learning. A failed validation stops deployment and a passing push publishes the validated artifact.

## Later possibilities

- Intermediate and advanced Mandarin and additional open-library topics.
- Further target languages, with separate course material, progress, appropriate fonts and voice settings. French is a design preview.
- Translated instruction languages and explanations.
- Optional PWA installation and offline learning after the browser release.

Keep the experience free, accountless and self-paced as the catalogue grows.
