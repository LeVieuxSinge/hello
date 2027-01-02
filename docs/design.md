# Visual design and interactions

[Project guide](README.md) · [Product](product.md) · [Implementation](implementation.md)

## The learning studio

Hello opens into a quiet workspace. Warm ivory, paper and jade give the light theme a book-like quality. Near-black charcoal and neutral gray form the dark theme. The lesson is the strongest visual element. Reading and pronunciation stay close to the language being studied.

**“I like when things breath.”** Give every screen room to breathe. Leave clear space around text, icons and borders. Keep related controls close and use wider gaps between groups. When a layout feels crowded, remove repeated labels or actions before reducing padding.

The editable reference is **Hello Learning App - Design.figcraft**, page **Hello · Learning studio**. The [source index](sources.md#design-files) identifies the file and original concepts. The [theme stylesheet](../app/assets/css/main.css) and [app shell](../app/app.vue) define the current implementation.

## Current screens

These captures use the generated site and fresh browser profiles. The dark example shows a learner who chose to begin at activity 5. Its four previously studied activities produce no local word or review counts.

### First visit · desktop light

![Light dashboard with the first lesson, expanded navigation and four-step guide](images/home-light.png)

### Returning learner · desktop dark

![Dark dashboard with the icon rail, four previously studied activities and Continue lesson](images/home-dark.png)

[View the corresponding question exercise](images/question-dark.png)

### First visit · phone

| Opening view | Scrolled to practice and saved words |
| --- | --- |
| ![Mobile header, lesson and fixed tab bar](images/home-mobile.png) | ![Two-column practice grid, saved words and skip action above the fixed navigation](images/home-mobile-scrolled.png) |

Desktop captures use 1440 × 1024. Phone captures use a 390 × 844 viewport. Use two scroll positions to show the fixed navigation at the bottom of the viewport.

## Layout

- **Desktop.** The sidebar sits directly on the canvas. The raised workspace has a 12 px inset on the top, right and bottom, a fine border, soft shadow and 24 px corners. The content column centers within a 1204 px maximum width. The workspace scrolls independently.
- **Scrolling.** Use a transparent overlay track with a 4 px rounded thumb that widens to 6 px on hover. Leave space between the thumb and the content. The workspace, sidebar and guide briefly show the thumb on entry or scrolling. The palette keeps its thumb visible for long result lists, below the search field. Keep the key controls and the mobile navigation in view.
- **Navigation.** The sidebar opens at 272 px and narrows to an 80 px icon rail. Place **Search** between the language picker and **Main menu**. The five primary destinations come first. Anchor the Get Started checklist above Settings. The active link uses a jade icon and label, a fine outline and a slight shadow on the card surface.
- **Search.** Leave 16 px below the language picker, then align the magnifier and label with the navigation rows. Use a transparent background and the same hover treatment as the links. Show the Search shortcut in the expanded sidebar. Show destination shortcuts inside the command palette and in compact rail tooltips. Keep the search field and close button visible as results scroll. Show the Chinese spelling, pinyin and meaning together for word results.
- **Home.** Place the jade lesson card beside Smart Review, followed by three progress metrics. Pair the practice grid with Saved words. Finish with a milestone or a way to resume. Keep the paper vocabulary card clickable. Reserve a separate column for it at phone widths so the two-character greeting and the lesson goal have room to breathe.
- **Lesson.** Keep the activity number, progress, skip and exit controls visible at the start of the page. Place the exercise beside a hint or the recording panel. Show immediate feedback near the answer and keep Back and Continue in predictable positions.
- **Inline meanings.** Use a dotted jade underline for Mandarin terms in explanatory prose. Hover, tap or focus a term to show the Chinese form, pinyin and English meaning. Keep a single lookup open and let Escape dismiss it.
- **Library cards.** Place one or two characters beside the pronunciation and definition. For longer forms, give the characters a full row above the text. Keep the audio control separate. Use the same layout in Saved and the dashboard.
- **Lesson space.** Give the situation and model their own space. Put the prompt and the primary action together. Show feedback below the attempt. Keep the model hidden until the attempt or a help request. On small screens, stack the exercise above the reference panel.
- **Mobile.** At 760 px and below, use the header for the brand, language, search and Settings. Use a single scrolling column with an 8 px outer gutter and a 22 px panel radius. Reserve space for the fixed five-item bottom bar and the device’s bottom safe area. The practice grid stays two columns.

| Width | Layout change |
| --- | --- |
| 1120 px and below | Practice grid changes from three columns to two. |
| 1060 px and below | Desktop content gutters narrow from 30 to 22 px. |
| 1024 px and below | Home card pairs stack. |
| 900 px and below | Split exercise and detail layouts can stack. Check each view’s own breakpoint. |
| 760 px and below | Mobile shell replaces desktop navigation. |
| 385 px and below | The lesson card reduces the vocabulary inset and title size. |
| 375 px and below | Get Started uses its own row below the welcome heading. |

Use the 8, 12, 16, 20, 24, 32 and 36 px spacing rhythm. Cards generally use 16–24 px corners and controls use 10–14 px. A section should have a clear primary action. Secondary actions such as **View progress** use transparent text buttons with a tinted hover or focus background.

## Theme values

The workspace and canvas are distinct surfaces. The sidebar shares the canvas color in both themes. Use the semantic utilities in [main.css](../app/assets/css/main.css) and the Nuxt UI component theme in [app.config.ts](../app/app.config.ts).

| Role | Tailwind utility | Light | Dark |
| --- | --- | --- | --- |
| Canvas and sidebar | `bg-canvas` | #F7F6F2 | #0E0F11 |
| Raised workspace | `bg-panel` | #FDFDFB | #151619 |
| Card surface | `bg-default` | #FFFFFF | #191A1D |
| Border | `border-default` | #E3E4DD | #303235 |
| Primary text | `text-default` | #182E27 | #F3F3F1 |
| Secondary text | `text-muted` | #586861 | #B6B8BF |
| Action | `bg-primary` | #24604E | #A5D1B5 |
| Action text | `text-jade-text` | #245B49 | #B2DEC0 |
| Selected surface | `bg-jade-soft` | #E4F0E8 | #25352E |
| Lesson background | `bg-hero` | #1C4B3D | #1B3931 |
| Vocabulary paper | `bg-secondary` | #F8EFDE | #D9C9A9 |
| Terracotta | `text-error` | #B14F3A | #F1A68D |
| Violet | `text-violet-ink` | #715B88 | #C5AEDF |

Jade identifies primary actions, progress and selection. Violet can show prior study. Terracotta supports retry feedback. Pair color with text, checkmarks or explicit state labels. Use **Light** as the initial theme and remember the learner’s selection. Keep the **Light** and **Dark** controls in **Settings → Appearance** only. Give them equal-width columns and 44 px buttons. Theme changes crossfade over 240 ms with a CSS color transition fallback. Reduced motion switches the theme immediately.

## Typography

| Type | Family and usage |
| --- | --- |
| Interface | Instrument Sans Variable for navigation, headings, buttons, pinyin and translations. Body text is 15 px with about 22 px line height. |
| Brand | Lora Variable, 26 px, weight 600. The design also allows Lora for featured Latin phrases. |
| Simplified Chinese reading | Noto Sans SC, weight 500, for phrases, labels and character tiles. Mark Chinese text with `lang="zh-Hans"`. |
| Display characters | Noto Serif SC, weight 600, for the paper vocabulary card and prominent characters. The lesson card uses 76 px on desktop and 54 px on mobile. |

Desktop page headings use 38 px, section headings 22 px and card headings 18 px. Mobile page headings use 30 px. Keep tone marks readable and avoid clipping the second line of a greeting.

For additional courses, select fonts by script and load the needed families. Test accents, punctuation and line wrapping with *Ça va ?*, *¿Cómo estás?*, *nǐ hǎo* and *こんにちは*. Noto Sans JP and Noto Serif JP are candidates for Japanese.

## Brand, navigation and motion

- **Hello.** The English wordmark sits beside a waving hand emoji. Hover or keyboard focus triggers a short wave. The title slides upward and the greeting rises into view. Mandarin stacks 你好 over *nǐ hǎo*. On touch, tap to reveal the greeting briefly. Keep the accessible name stable. [Brand component](../app/components/studio/Brand.vue)
- **Collapse.** The button moves from the end of the brand row to a dedicated spot below the hand, with a short divider beneath it. The labels fade and the checklist folds away. The controls keep their heights. The compact rail centers the icons. Hover or keyboard focus reveals the label and any shortcut in a tooltip. [Navigation component](../app/components/studio/Navigation.vue)
- **Language.** The picker shows the China flag, Mandarin and Simplified Chinese. Use a 64 px row with a 60 px flag column, 16 px trailing padding and space between the two labels. The chevron turns upward when the picker opens. The rail and phone header use the flag alone in a 48 px frame. Selecting the current language closes the picker. Mandarin is the only released choice. FigCraft previews switching to a separate French course, with its own greeting and progress. [Language component](../app/components/studio/Language.vue)
- **Timing.** Use 150 ms for quick feedback, 240 ms for normal transitions and 320 ms for the rail. The wave lasts 650 ms. The shared easing is `cubic-bezier(.22, .7, .24, 1)`. Page transitions finish leaving before the next view enters. Respect reduced-motion preferences and keep all actions accessible without animation.

The motion references are [text states swap](https://transitions.dev/detail.html?t=text-states-swap), [sidebar collapse](https://transitions.dev/detail.html?t=sidebar-collapse) and the [Transitions library](https://transitions.dev/library.html).

## Get Started

The optional desktop checklist shows a progress ring, a count and four independently accessible steps. Select the header to fold or unfold the steps. Below 756 px in height, start folded to leave room for Settings. The compact rail opens the tour from one icon. On mobile, the entry point is in the dashboard header.

1. **Choose a lesson** explains where to start and how to resume.
2. **Listen and repeat** demonstrates the speaker and optional recording.
3. **Save a word** shows how to find a favorite and add it to review.
4. **Smart Review** explains recall at the learner’s own pace.

Each step has an example and short instructions. Provide Back, Next, Done and dismissal. After all four are complete, collapse the checklist to a single **Get Started ✓** row. Reopening the row or replaying from Settings preserves completion. [Guide component](../app/components/studio/Guide.vue)

## FigCraft frame index

Use these names to locate the relevant designs. The large course and progress values in prototype frames are sample data.

| Work | Frames and components |
| --- | --- |
| Dashboard | Dashboard / Desktop / Light, Dashboard / Desktop / Dark, Dashboard / Mobile / Light, Dashboard / Mobile / Full scroll, Welcome to Hello / Desktop / First visit |
| Shell | Navigation / Desktop, Navigation / Mobile, Mobile / Header, Brand / Hello, Brand / Greetings by language, Language / Expanded, Language / Compact |
| Onboarding | Get Started / Guide, Checklist, Compact and the four step frames |
| Learning | Learn, Learn / Rules, Questions with 吗, Quick quiz, Ordering a drink activities 5–7, answer feedback and sentence builder states |
| Vocabulary | Library, Numbers, Words and Phrases, Saved, Tea, Search, Save word and Smart Review actions |
| Practice and settings | Practice, Smart Review, Characters, Handwriting, Progress and Settings in desktop and mobile variants |
| Future course previews | Foundations / Activities, Meet Mandarin, Food & drink / Unit 5, French / First visit and French / A first greeting |

The first visit starts with **Meet Mandarin**. The café remains available from Learn. FigCraft’s greeting examples include *Bonjour*, *Hola*, *Hello* and *こんにちは* with *konnichiwa* below it.
