import type { PracticeTool } from "#shared/types/learning";

export const navigation = [
    { name: "Home", path: "/", icon: "i-lucide-house", shortcut: "H" },
    { name: "Learn", path: "/learn", icon: "i-lucide-book-open", shortcut: "L" },
    { name: "Library", path: "/library", icon: "i-lucide-book", shortcut: "B" },
    { name: "Practice", path: "/practice", icon: "i-lucide-grid-2x2", shortcut: "P" },
    { name: "Progress", path: "/progress", icon: "i-lucide-chart-no-axes-column", shortcut: "R" },
];

export const settingsLink = { name: "Settings", path: "/settings", icon: "i-lucide-settings", shortcut: "S" };
export const destinations = [...navigation, settingsLink];

export const readingSettings = [
    { id: "pinyin", title: "Show pinyin", detail: "Pronunciation in examples" },
    { id: "translations", title: "Show English translations", detail: "Meanings in example sentences" },
    { id: "autoplay", title: "Play audio automatically", detail: "When a new exercise opens" },
] as const;

export const tools: PracticeTool[] = [
    { id: "meeting-time", name: "Listening & writing", description: "Confirm a meeting time", icon: "i-lucide-clock", color: "jade" },
    { id: "cafe-order", name: "Handwriting & typing", description: "Write a café order", icon: "i-lucide-coffee", color: "clay" },
    { id: "pronunciation", name: "Pronunciation", description: "Pinyin & tones", icon: "i-lucide-volume-2", color: "jade" },
    { id: "characters", name: "Characters", description: "Stroke order & writing", icon: "i-lucide-pen-tool", color: "clay" },
    { id: "vocabulary", name: "Vocabulary", description: "Recall & flashcards", icon: "i-lucide-book", color: "violet" },
    { id: "sentence-builder", name: "Sentence builder", description: "Build useful phrases", icon: "i-lucide-grid-2x2", color: "jade" },
    { id: "listening", name: "Listening", description: "Hear & understand", icon: "i-lucide-headphones", color: "violet" },
    { id: "conversation", name: "Conversation", description: "Speak & compare", icon: "i-lucide-message-circle", color: "clay" },
];

export const guide = [
    {
        id: "learn", title: "Choose a lesson", icon: "i-lucide-book-open",
        example: "Ordering a drink", caption: "7 short activities", color: "jade",
        description: "Open Learn to start a lesson. You can leave whenever you like. Hello saves your place in this browser.",
    },
    {
        id: "listen", title: "Listen and repeat", icon: "i-lucide-volume-2",
        example: "你好", caption: "nǐ hǎo · hello", color: "paper",
        description: "Tap a speaker to hear Mandarin. Try saying it aloud or record yourself to compare. You can also learn by reading.",
    },
    {
        id: "save", title: "Save a word", icon: "i-lucide-book",
        example: "茶", caption: "chá · tea", color: "violet",
        description: "Open a word in the Library and select Save. Find it in Saved or add it to Smart Review for practice.",
    },
    {
        id: "review", title: "Smart Review", icon: "i-lucide-refresh-cw",
        example: "Smart Review", caption: "Recall words you’ve studied", color: "jade",
        description: "Review words from lessons or words you add. Take a break at any time and pick up later.",
    },
] as const;
