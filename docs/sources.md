# Source documents and design references

[Project guide](README.md) · [Curriculum](curriculum.md) · [Design](design.md)

The repository documentation incorporates the seven planning pages below. The linked originals preserve the design discussions and proposed approaches. Use the current project documents for day-to-day work.

| Original planning page | Repository coverage |
| --- | --- |
| [Mandarin learning app](https://chatgpt.com/space/page_3969ab63c5dc8191a3ea6d3f8fb66b94) | [Product](product.md), [curriculum](curriculum.md) and [roadmap](roadmap.md) |
| [Dashboard design direction](https://chatgpt.com/space/page_38033dcc8c0c81918ffdc1dcd2bc5641) | [Visual design and interactions](design.md) |
| [Mandarin curriculum and content sources](https://chatgpt.com/space/page_8be3fe6dfb788191b7af9fc0ba6b3bc8) | [Curriculum](curriculum.md) and [content permissions](#language-content-and-permissions) |
| [Technical architecture](https://chatgpt.com/space/page_c12ce34d0ce0819192d3d20fc93e95c9) | [Implementation](implementation.md) and [roadmap](roadmap.md) |
| [Development roadmap](https://chatgpt.com/space/page_dc977d404e24819186642fb6b855301f) | [Milestones and completion criteria](roadmap.md) |
| [Hello dashboard and first Mandarin lesson](https://chatgpt.com/space/page_bf2dd2f4e650819198bb81ef9c196a45) | [Learner journeys](product.md), [lesson](curriculum.md#ordering-a-drink) and [design](design.md) |
| [Hello first build implementation and acceptance checks](https://chatgpt.com/space/page_1703d3cf4ea8819192f2bb7055a8df8f) | [Implementation](implementation.md) and [verification](verification.md) |

## Design files

**Current editable reference.** The native FigCraft document is `Hello Learning App - Design.figcraft`, page **Hello · Learning studio**. The agent-saved copy is under `Documents/ArtCraft/Agents/FigCraft/` in the project owner’s user folder. The [frame index](design.md#figcraft-frame-index) identifies the screen groups. If the file moves, update its location here.

The original interactive dashboard preview was `hello-dashboard.html` with desktop light, desktop dark and phone screenshots. It explored a returning learner with sample progress. The [repository screenshots](design.md#current-screens) show the implemented course and its actual local data.

**Original Figma concept.** The first design used the provisional Studio name. Its reference frames are useful for the evolution of the card layout and typography. The approved brand, motion and sidebar behavior are in FigCraft. [Figma file](https://www.figma.com/design/dnMziNNIyqvi8oqJhXsWxp)

- [Desktop light](https://www.figma.com/design/dnMziNNIyqvi8oqJhXsWxp?node-id=6-187) · [Desktop dark](https://www.figma.com/design/dnMziNNIyqvi8oqJhXsWxp?node-id=7-107)
- [Mobile viewport](https://www.figma.com/design/dnMziNNIyqvi8oqJhXsWxp?node-id=9-207) · [Mobile full scroll](https://www.figma.com/design/dnMziNNIyqvi8oqJhXsWxp?node-id=9-410)
- [Starter components](https://www.figma.com/design/dnMziNNIyqvi8oqJhXsWxp?node-id=5-219)

**Decisions carried forward.** The English name is Hello. The greeting swaps vertically with the wordmark. The sidebar contracts to an icon rail that stays available. Its background is the canvas. The content panel is raised. Get Started becomes a single completed row. The course opens with Meet Mandarin. The café lesson stays available directly. French remains a design preview.

The **Portfolio** repository and site informed project organization, coding style, motion and the original `.github/workflows/nuxt-deploy.yml`. The older Hello app on `master` is historical context. Use the revamp implementation and FigCraft for current decisions.

## Language content and permissions

The [China flag](../public/flags/cn.svg) used in the Mandarin picker is the public-domain geometric design from [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Flag_of_the_People%27s_Republic_of_China.svg). Nuxt Image generates the local browser assets.

The [supplied vocabulary](../assets/data.ts) contains 330 translation records and 311 distinct written forms. It includes numbers, destinations, professions and weekly lessons. Treat it as candidate material. The checker compares 25 selected spellings with the source. The other 325 senses and the lesson examples use original course material. The [catalogue](../shared/data/mandarin.ts) records compound source parts for 想要 and 一杯.

**Course edition.** The [source registry](../shared/data/mandarin.ts) tracks the source, version, rights basis and review status for each group. Each word points to its source. Lesson scripts, rules, dialogues, examples, final tasks and instructions inherit the original course entry. Each character uses its own local stroke file from the stroke-data entry. The approved [course guides](lesson-examples.md) determine the teaching order.

The following register applies to edition `2026.12.1`. Each item inherits the source, version, permission and pending status of its group. Use the IDs in the linked data when recording decisions. A change to a reading, translation or example needs its own review.

| Items | Source and rights basis | Review status |
| --- | --- | --- |
| 25 supplied spellings listed below | Project copy of [assets/data.ts](../assets/data.ts). Supplied as candidates for project use. | Pending permission and language review |
| 325 other senses and all 705 examples | Original Hello material. See the [catalogue](../shared/data/mandarin.ts) and [review examples](../shared/data/mandarin/review.ts). | Pending language review |
| 97 course positions, their prompts and 88 rules | Original Hello material. Use the [course map](course-map.md) and [lesson records](../shared/data/lessons.ts) for lesson, task and rule IDs. | Pending language and teaching review |
| 72 handwriting targets and two components | [Local stroke files](../app/utils/strokes.ts) from hanzi-writer-data 2.0.1 under the Arphic Public License. Each character is its own ID. | Pending visual and stroke review |

**Supplied IDs** · `tea`, `water`, `coffee`, `i`, `would-like`, `one`, `cup`, `one-cup`, `you`, `want`, `drink`, `what`, `ma`, `hello`, `good`, `very`, `ne`, `we`, `three`, `four`, `five`, `oclock`, `meet`, `at`, `school`.

**Review decisions** · Record the edition, item ID, reviewer, date, status, corrections and permission evidence here. For an exercise use its lesson ID, task ID and version within the task. Check meanings, tones, contextual readings, sense boundaries, natural variants, punctuation, feedback and example links. All decisions are pending.

**Excluded audio.** The supplied `assets/pinyin-syllables/` collection contains more than 3,300 files. Its downloader identifies Arch Chinese as the source. Keep the recordings, the downloader and related syllable data outside the app, playback and public artifacts. The course uses browser speech synthesis. [Arch Chinese terms](https://www.archchinese.com/terms.html)

**Character writing.** The application loads stroke data for the 72 handwriting targets and the components 亻 and 女 from `hanzi-writer-data`. Hanzi Writer software and the character data have separate notices. The [asset preparation script](../scripts/prepare-assets.mjs) copies both notices and the font licenses. Include the required notices with any new data. [Hanzi Writer documentation](https://hanziwriter.org/docs.html) · [License information](https://hanziwriter.org/license.html)

**Candidate sources for future content.** The planning research identified the following options. Review a specific item, its terms and the required attribution before incorporating it.

- **CC-CEDICT** can help check forms, readings and common senses. The planning notes identify CC BY-SA 4.0 for the dictionary text. Keep a derived glossary identifiable and preserve the separately authored course. [Dictionary and license](https://www.mdbg.net/chinese/dictionary?page=cedict) · [Entry syntax](https://cc-cedict.org/wiki/syntax_v2)
- **Tatoeba** provides example sentence pairs. Check the original and translation separately. Audio rights vary by recording. Prefer original examples for the core course. [Downloads](https://tatoeba.org/en/downloads) · [Reuse guide](https://en.wiki.tatoeba.org/articles/show/using-the-tatoeba-corpus)
- **Wikimedia Commons** offers individually licensed pronunciation files. Check the speaker, spoken form, context, recording quality, license and attribution for each file. [Mandarin pronunciation files](https://commons.wikimedia.org/wiki/Category:Mandarin_pronunciation)
- **Pinyin validation** can support editorial checks. A fluent reviewer should confirm connected speech, word boundaries and alternative readings. [pinyin-pro](https://github.com/zh-lx/pinyin-pro)

For each published source, record an item ID, author or provider, original URL, version or date, applicable terms, attribution, modifications and review status. Keep sentence text, translation, pronunciation and stroke-data evidence distinct. The current registry assigns provenance by source group. Record individual editorial decisions and permission evidence before release.

## Curriculum and interaction research

- The unit sequence draws on introductory Mandarin teaching and everyday language functions. Use exam references only with a stated scheme and year. [MIT Chinese I](https://www.ocw.mit.edu/courses/21g-101-chinese-i-regular-fall-2014/) · [HSK topics](https://www.chinesetest.cn/HSK/1?type=2) · [2021 proficiency standard](https://www.moe.gov.cn/jyb_xwfb/gzdt_gzdt/s5987/202103/W020210329527301787356.pdf)
- The review plan uses spaced recall and feedback. Tone exercises combine listening and production. [Spaced practice research](https://onlinelibrary.wiley.com/doi/abs/10.1111/lang.12479) · [Mandarin tone research](https://onlinelibrary.wiley.com/doi/abs/10.1111/modl.12619)
- The proposed adaptive scheduler is a future option. [FSRS TypeScript guide](https://open-spaced-repetition.github.io/ts-fsrs/guide/)
- Playback depends on browser voice availability. Record-and-compare supports personal reflection. [Voice discovery](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis/getVoices) · [Microphone access](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia) · [MediaRecorder](https://developer.mozilla.org/en-US/docs/Web/API/MediaRecorder)
- Use the accessibility references when changing typography, hover interactions or theme contrast. [Language declarations](https://www.w3.org/International/questions/qa-html-language-declarations) · [Contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [Hover and focus](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html)
- The original design research checked character coverage for Latin scripts, pinyin and future Japanese support. [Instrument Sans](https://raw.githubusercontent.com/google/fonts/main/ofl/instrumentsans/METADATA.pb) · [Lora](https://raw.githubusercontent.com/google/fonts/main/ofl/lora/METADATA.pb) · [Noto Sans JP](https://raw.githubusercontent.com/google/fonts/main/ofl/notosansjp/METADATA.pb) · [Noto Serif JP](https://raw.githubusercontent.com/google/fonts/main/ofl/notoserifjp/METADATA.pb)
