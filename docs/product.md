# Product and learner journeys

[Project guide](README.md) · [Design](design.md) · [Curriculum](curriculum.md) · [Implementation](implementation.md)

## Who Hello serves

The first learner is starting Mandarin from zero. Explain each new sound, character and expression in ordinary English. Show what the learner can do with it before asking for an answer. Use Simplified Chinese for writing and pinyin for pronunciation. Pinyin is a way to spell Mandarin sounds with Latin letters.

The recommended course gives beginners a starting point. The Library, Rules and individual practice tools are open from the first visit. A learner can study for two minutes or two hours, take a break for any length of time and resume without losing credit.

Access is free without accounts or subscriptions. Learning stays voluntary. There are no required visits, streaks, daily quotas, lives, energy limits or time-based locks. A milestone recognizes work completed. A review suggestion is an invitation.

## Home and destinations

| Destination | First-build behavior |
| --- | --- |
| **Home** | Opens directly into the personal dashboard. The lesson card, Smart Review, progress, practice tools, saved words and a milestone share the same local records. |
| **Learn** | Lists all seven activities in the recommended order. Individual activities remain selectable. **Rules** opens a short explanation of yes-or-no questions and a repeatable quiz. |
| **Library** | Browse all words by category or choose **Saved**. Open a word for its spelling, reading, meaning, examples, usage note, related words and audio controls. |
| **Practice** | Choose one of six tools or Smart Review. Each tool uses the café vocabulary independently of the lesson. |
| **Progress** | Shows lesson completion, per-activity status, studied words, practiced characters, attempt counts and the first lesson milestone. Open an activity or undo a skip here. The message below the metrics explains local storage, saving or session-only progress. |
| **Settings** | Choose theme, reading aids, voice, playback speed and autoplay. Search the available Mandarin voices or use Automatic. Replay the guide, read the local-storage explanation or confirm a reset. |

Choose **Search** in the sidebar or mobile header, or press **Ctrl+K** on Windows and Linux or **⌘K** on macOS. The command palette groups results into **Navigation**, **Quick settings**, **Courses & lessons**, **Rules**, **Words** and **Practice tools**. Use the arrow keys to highlight an item, Enter to select it and Escape to close. Search for an activity by title or skill, or find a word by Chinese text, pinyin or English meaning. Quick settings switch pinyin, translations or autoplay directly. Search for **dark**, **light** or **theme** to find **Settings**, then choose a theme under **Appearance**.

Press **G** and then the displayed letter within one second to switch views. Use **H** for Home, **L** for Learn, **B** for Library, **P** for Practice, **R** for Progress and **S** for Settings. The desktop command palette shows each sequence beside its destination. On the icon rail, hover or focus a link to see its shortcut. Text entry and open dialogs suspend these shortcuts.

The [dashboard](../app/pages/index.vue) waits for local state before displaying personal information. A new learner sees **Welcome to Hello** and **Start lesson**. The paper card for 茶 (chá, tea) opens the word detail. The empty review and saved sections explain how to populate them.

After some work, **Continue lesson** shows the current activity and the progress bar. A learner with saved words can also see **Welcome back.** before starting a lesson. A finished lesson offers **Replay lesson**, **Review words** and the first-lesson milestone. The dashboard shows up to three saved words, with the full list in the Library.

## A first visit

1. Open **Library** and search for `cha`. The result for 茶 also appears for `chá`, `茶` and `tea`.
2. Choose **Save** to keep tea on Home and in Saved. Choose **Add to Smart Review** to practice it separately. Browsing alone changes neither collection.
3. Start **Ordering a drink**. Meet the drinks, identify water, learn a request and choose a coffee order.
4. Leave after activity 4. Reopen the site in the same browser and select **Continue lesson**. Activity 5 opens.
5. Choose an answer, open **View rule**, take or skip the quiz and return to the same question. The selected answer and feedback remain available.
6. Listen or read aloud, optionally record a short comparison, then assemble the order. Leaving during the sentence exercise preserves the selected tiles.
7. Finish, read the exchange and open **Review words**. Tea appears once in the review collection even if it was added before the lesson.

The [lesson walkthrough](curriculum.md#ordering-a-drink) gives the exact prompts and answers. The [verification guide](verification.md#learner-acceptance-checks) describes the expected results.

## Skip seen content

Progress belongs to one browser profile on one device. There is no account, cloud backup, automatic transfer or import/export. Someone who has already studied on a computer can still pick a starting point on a phone.

Open **Skip seen content** in Learn or the lesson. The first-visit dashboard also offers it. Choose an activity, review the names of the earlier activities that will be marked and confirm. Existing completions and drafts are preserved. Cancel leaves the record untouched.

| Action in a fresh browser | Previously studied | Completed here | Total |
| --- | ---: | ---: | ---: |
| Choose **Start at activity 5** | 4 | 0 | 4/7 |
| Complete activities 5–7 | 4 | 3 | 7/7 |
| Return to activity 2 and complete it | 3 | 4 | 7/7 |
| Undo the skip for activity 3 | 2 | 4 | 6/7 |

Both counts contribute to lesson completion. When earlier study is present, the progress bar labels both counts in words. Learn and Progress identify each activity individually. The recap includes the two counts and the number of words studied here.

Skipping creates no answers, scores, practice attempts, studied words or review entries. Completing a previously studied activity moves it into **Completed here**. Replaying an already completed activity preserves its single credit. **Undo skip** reopens the activity and restores the first unfinished step. The original device keeps its own history.

## Practice and review

| Tool | Available now |
| --- | --- |
| Pronunciation | Choose tea, water or coffee, read the tone explanation, play at normal or slow speed and compare a recording. |
| Characters | Watch the strokes for 茶, trace them, write from memory or recognize the character from choices. |
| Vocabulary | Reveal the reading and meaning of a drink flashcard and move to the next word. |
| Sentence builder | Assemble a tea order, remove misplaced tiles, undo or retry. |
| Listening | Identify a drink from audio. Switch to a reading prompt when needed. |
| Conversation | Hear or read the café question and choose a reply for tea, water or coffee. Practice saying it aloud. |

**Smart Review** combines lesson vocabulary, words encountered through supported practice actions and words added by hand. Saving a favorite and adding it to review are independent. Removing a favorite leaves its review entry intact.

Recall starts with a small set ordered by the stored review schedule. Reveal the answer, then choose **I remembered** or **Practice again**. A missed item returns in the same set. The learner can end the session at any point. The current model tracks vocabulary recall by word. The longer-term plan adds skill-specific evidence.

## Learning evidence and accessibility

Give immediate, explanatory feedback and let learners try again. Keep a reading alternative when a voice is unavailable, a way to continue without recording and a recognition alternative to drawing. Keep explanations and examples available even when the learner hides reading aids for practice.

Progress reflects learning activity. The first milestone is finishing the lesson. Later milestones can recognize a completed unit, 50 recognized characters or a vocabulary set. Future optional challenges can offer fewer hints and a recap, with free retries and uninterrupted access to other material.

If storage fails, keep the session usable and explain that progress is temporary. Clearing browser data removes the local record. Reset in Settings requires confirmation.
