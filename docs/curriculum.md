# Mandarin curriculum and content

[Project guide](README.md) · [Product](product.md) · [Implementation](implementation.md) · [Source policy](sources.md#language-content-and-permissions)

The course teaches spoken and written Mandarin together. A beginner should be able to hear a word, recognize it in writing, understand what it means and use it in a familiar situation. The [course map](course-map.md) lists all 97 positions. The [approved worked examples](lesson-examples.md) show when learners see the answer and how they retry. Editorial review remains open.

## Ordering a drink

**Beginner 5.1** · Food & drink · `ordering-a-drink` · Seven activities. Preserve the stable ID and original activity order.

The learner can ask for a cup of tea, substitute water or coffee and recognize a yes-or-no question. Introduce the words in English, model a request and give the learner a chance to use it. The [catalogue](../shared/data/mandarin.ts) supplies the same text and IDs to the lesson, Library, practice and review.

| Step | Activity and ID | Teaching and expected response |
| --- | --- | --- |
| 1 | Meet the drinks · `drinks` | Introduce tea, water and coffee with characters, pinyin, meaning and a tone cue. Let the learner listen, save a word or continue. |
| 2 | Recognize a drink · `recognize` | Play 水 (*shuǐ*, water) and ask which word they heard. The reading alternative asks which word means water. Accept 水 and offer a retry with the pronunciation hint. |
| 3 | Order one cup · `cup` | Show the four parts of a request. Teach the changed pronunciation of 一 in 一杯. Let the learner switch between the three model orders before continuing. |
| 4 | Try a café exchange · `exchange` | Explain the café question and ask for the coffee reply. Accept 我想要一杯咖啡。 and point out that the final word identifies the drink. |
| 5 | Recognize a question · `question` | Compare 你喝茶。 with 你喝茶吗？. Accept the question. Explain the final *ma* and offer **View rule** with a water example and quiz. |
| 6 | Listen and repeat · `repeat` | Present 你喝茶吗？ with its reading and meaning. Offer normal and slow playback and optional recording. Allow a learner to continue after reading or repeating aloud. |
| 7 | Build an order · `build` | Arrange 我, 想要, 一杯 and 茶 in that order. Show the first misplaced tile, let the learner remove it or undo, then display the full sentence with punctuation. |

Activities 2, 4, 5 and 7 require a correct response to advance in the player. The other steps use explicit **Continue**. Every activity remains independently accessible from Learn. The recap presents the café exchange, progress and links to Home, review and replay.

### Model dialogue

| English | Simplified Chinese | Pinyin |
| --- | --- | --- |
| What would you like to drink? | 你想喝什么？ | Nǐ xiǎng hē shénme? |
| I’d like a cup of tea. | 我想要一杯茶。 | Wǒ xiǎng yào yì bēi chá. |
| I’d like a glass of water. | 我想要一杯水。 | Wǒ xiǎng yào yì bēi shuǐ. |
| I’d like a cup of coffee. | 我想要一杯咖啡。 | Wǒ xiǎng yào yì bēi kāfēi. |

Break the question into *nǐ* (you), *xiǎng hē* (want to drink) and *shénme* (what). The reply starts with *wǒ* (I), followed by *xiǎng yào* (would like), *yì bēi* (one cup) and the drink. Explain that 要 (*yào*) expresses wanting something in this request.

### The first 13 study targets

The ID identifies a particular meaning. The same entry can appear in a lesson, a search result and a review card. The greeting 你好 (*nǐ hǎo*, hello) appears in the guide and brand outside this set.

| Category | ID | Written form | Pinyin | English |
| --- | --- | --- | --- | --- |
| Drinks | `tea` | 茶 | chá | tea |
| Drinks | `water` | 水 | shuǐ | water |
| Drinks | `coffee` | 咖啡 | kāfēi | coffee |
| Ordering | `i` | 我 | wǒ | I or me |
| Ordering | `would-like` | 想要 | xiǎng yào | would like |
| Ordering | `one` | 一 | yī | one |
| Ordering | `cup` | 杯 | bēi | cup or glass, used to count servings |
| Ordering | `one-cup` | 一杯 | yì bēi | one cup |
| Questions | `you` | 你 | nǐ | you |
| Questions | `want` | 想 | xiǎng | want to do something |
| Questions | `drink` | 喝 | hē | to drink |
| Questions | `what` | 什么 | shénme | what |
| Questions | `ma` | 吗 | ma | short ending that marks a yes-or-no question |

### Sounds and writing

Pinyin uses Latin letters to show pronunciation. Tone marks indicate how the pitch changes. Start with whole words. The high, steady sound in *kāfēi*, rising *chá* and low *shuǐ* give the learner three audible contrasts. In isolation, *shuǐ* can dip and rise. Show the falling sound in *yào* and the light, neutral ending in *ma*.

The character 一 is pronounced *yī* by itself. Before the high, steady *bēi*, it becomes *yì*. Keep both readings in the teaching material and explain why the spelling changes in context. The written character stays the same. In 一杯茶 (*yì bēi chá*), 杯 counts the serving and 茶 names the drink.

The first writing activity uses 茶. Introduce the meaning and reading, let learners watch the stroke order, then trace or write from memory. Offer recognition when drawing is difficult.

## Rules and quizzes

The first [rule](../app/pages/learn/rules/[rule].vue) teaches a yes-or-no question. Keep the order of the words, add the brief neutral sound 吗 (*ma*) and change the full stop 。 to the question mark ？.

| Statement | Question |
| --- | --- |
| 你喝茶。 · *Nǐ hē chá.* · You drink tea. | 你喝茶吗？ · *Nǐ hē chá ma?* · Do you drink tea? |
| 你喝水。 · *Nǐ hē shuǐ.* · You drink water. | 你喝水吗？ · *Nǐ hē shuǐ ma?* · Do you drink water? |

The optional quiz uses the second pair. Explain why the question is correct and help the learner find the missing ending after an incorrect response. Save quiz results separately from lesson answers. Returning from the rule restores the original exercise and its feedback.

The 88 rules connect a short explanation, two models, a quiz and linked lessons. The 吗 rule connects the greeting, the café, a shared interest and a guest interview. The time rule connects beginner plans, a changed meeting and an advanced schedule.

## Foundations and beginner course

**Implemented** · Six Foundations activities lead to eight practical units with three lessons each. A learner can choose another topic or start directly with Ordering a drink at 5.1.

Foundations covers syllable structure, initial and final sounds, the four tones, neutral tone, common sound contrasts, pinyin spelling, changes in connected speech, basic strokes and character components. Revisit these ideas during practical lessons. Introduce a change between two consecutive low tones with a familiar example such as 你好.

| Unit | Everyday goal | Language to teach |
| --- | --- | --- |
| 1 | Greet someone, give a name and introduce yourself | Pronouns, 是 (*shì*, to be), 吗 (*ma*, a question ending), 呢 (*ne*, a follow-up question ending) |
| 2 | Ask for a number, age or contact detail | 几 (*jǐ*, how many) and 多少 (*duōshao*, how much or how many) |
| 3 | Describe family, people and possessions | 有 (*yǒu*, have), 没有 (*méiyǒu*, do not have), 的 (*de*, linking a description or possession) and counting words |
| 4 | Arrange a date or time | Time expressions before the verb, dates and schedules |
| 5 | Order food and drinks and describe preferences | 想 (*xiǎng*, want to), 要 (*yào*, want), 喜欢 (*xǐhuan*, like), 这 (*zhè*, this) and 那 (*nà*, that) |
| 6 | Ask a price and choose a quantity | 多少钱 (*duōshao qián*, how much money) and 太…了 (*tài … le*, too …) |
| 7 | Find a place, ask for directions and use transport | 在 (*zài*, be at), 去哪儿 (*qù nǎr*, go where) and location words |
| 8 | Talk about routines, abilities and plans | 会 (*huì*, know how to), 能 (*néng*, be able to) and common verb combinations |

The capstone combines a self-introduction, an order and a request for directions. Include short reading and listening dialogues, character writing and optional spoken repetition.

### Approved production targets

| Material | Target | Authored |
| --- | --- | --- |
| Foundations | 6 brief activities | 6 |
| Practical course | 8 units and 24 lessons | 8 units and 24 lessons |
| Guided vocabulary | 190–240 words and expressions | 192 |
| Open Library | 300–350 reviewed entries | 350 awaiting review |
| Character recognition | 120–150 characters | 149 |
| Handwriting | 72 characters | 72 plus two components |
| Examples | 70–100 contextual sentences | 99 distinct practical utterances |
| Application | 8 short dialogues and a mixed-skills final task | 8 dialogues and one final task |

These targets describe the amount of reviewed content to produce. Any future exam cross-reference should identify the exact scheme and year.

Aim for five to ten minutes per practical lesson as a writing guide. A learner can finish a single activity or continue through several lessons. Introduce language, explain a useful pattern, practice, apply it in a realistic exchange and close with feedback.

Count each guided sense once across Foundations, the café, practical lessons and the beginner final. The recognition count covers the characters in those senses. Count the 88 distinct opening, contrast, response and retry lines from 22 scripted chapters, the five lines in Say hello and the six café models. This gives 99 core utterances across all 24 practical chapters. The count excludes Foundations, supplementary drills and the final task.

## Intermediate and Advanced

Each level has eight units of four lessons and a final task. The situations return with additional decisions. A café customer who learned to ask for tea now handles a sold-out drink and later negotiates a substitute for a group.

**Intermediate** · Each unit starts with a related Beginner exchange. The learner reads a message, caption, menu, receipt or notice and writes a short note on paper in the second chapter. Spoken replies and typed messages have different models. Two connected sentences lead to a short report for a reader in the fourth chapter. The meeting task asks for an apology and a new time and place. The final combines a transport change, a substitute order and a retelling.

**Advanced** · Each unit opens with a four-turn conversation and a question about the main point. Compare the conversation with written evidence, make a decision and ask a follow-up. The fourth chapter asks for three paragraphs for a named reader. The learner checks the draft, revises it and reviews the details. The final uses an original announcement, a later venue notice, a transport update and a café quote. It asks for a group update and a polite request to the organizer. Both levels offer pinyin and English on request.

## Library families

The 350 entries have one primary family each. The Words filter covers individual lexical items, including compounds such as 学校. Phrases includes greetings, quantities and combinations such as 明天见. A phrase can be a complete reply or part of a longer sentence. The forms 明天 and 见 stay available individually.

Numbers contains 零 through 十, 十一, 二十, 九十九, 幺 and 两. A learner looking for how to count cups can choose Counters for 杯 and Quantities for 一杯. Use Time for 三点 and Days & dates for 星期三.

## Authoring and review

1. Define the learner’s goal and prerequisite words. Reuse familiar language and explain each new term before asking the learner to recognize or produce it.
2. Assign stable IDs to senses, examples, rules and activities. Correct spelling in place. Give a new meaning a distinct ID when its use or pronunciation differs.
3. Record Simplified Chinese, a canonical reading, contextual display pinyin, English meaning, part of speech, useful classifiers, a primary family, an entry type and links. The expanded catalogue should also store numbered pinyin, source evidence, attribution, license and review status.
4. Write a prompt, accepted responses, useful distractors, a hint, explanatory feedback and an assessed skill. Provide alternative input where audio or drawing is unavailable.
5. Review tone marks, neutral tones, ü, syllable boundaries, alternative readings, punctuation and natural phrasing. Check the Chinese and English together. Use a Mandarin-fluent reviewer for contextual pronunciation and usage.
6. Validate the data and its references. Test the lesson, related word details, review entries and direct URLs. Review permissions before bundling any recording or character data.

The [content check](../scripts/check-content.mjs) checks the saved teaching order, source spellings, examples, handwriting targets and answer variants. It looks for required characters and matching catalogue words in teaching material up to the current task. It checks [target forms](../tests/fixtures/lesson-patterns.json) against each practical lesson. A Mandarin-fluent reviewer must check segmentation, usage, tone changes, contextual meanings and natural variants.
