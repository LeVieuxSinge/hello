import type { Activity, Phrase, Word } from "#shared/types/learning";

export const language = {
    id: "mandarin",
    name: "Mandarin",
    script: "Simplified Chinese",
    locale: "zh-CN",
    greeting: { text: "你好", pinyin: "nǐ hǎo", meaning: "Hello" },
};

export const phrases = {
    order: { text: "我想要一杯茶。", pinyin: "Wǒ xiǎng yào yì bēi chá.", meaning: "I’d like a cup of tea." },
    water: { text: "我想要一杯水。", pinyin: "Wǒ xiǎng yào yì bēi shuǐ.", meaning: "I’d like a glass of water." },
    coffee: { text: "我想要一杯咖啡。", pinyin: "Wǒ xiǎng yào yì bēi kāfēi.", meaning: "I’d like a cup of coffee." },
    ask: { text: "你想喝什么？", pinyin: "Nǐ xiǎng hē shénme?", meaning: "What would you like to drink?" },
    statement: { text: "你喝茶。", pinyin: "Nǐ hē chá.", meaning: "You drink tea." },
    question: { text: "你喝茶吗？", pinyin: "Nǐ hē chá ma?", meaning: "Do you drink tea?" },
    waterStatement: { text: "你喝水。", pinyin: "Nǐ hē shuǐ.", meaning: "You drink water." },
    waterQuestion: { text: "你喝水吗？", pinyin: "Nǐ hē shuǐ ma?", meaning: "Do you drink water?" },
    cup: { text: "一杯茶", pinyin: "yì bēi chá", meaning: "a cup of tea" },
} satisfies Record<string, Phrase>;

// Source spellings are checked against assets/data.ts by check:content.
// The two compound expressions use the corresponding source entries in order.
export const sourceParts: Record<string, string[]> = {
    "would-like": ["想", "要"],
    "one-cup": ["一", "杯"],
};

export const words: Word[] = [
    {
        id: "tea", text: "茶", pinyin: "chá", meaning: "tea", category: "Drinks",
        note: "The rising mark on á tells you to let your voice rise. Say it like the end of a surprised “Really?”",
        examples: ["order", "question"],
    },
    {
        id: "water", text: "水", pinyin: "shuǐ", meaning: "water", category: "Drinks",
        note: "The mark on ǐ shows a low tone. On its own, the sound dips and then rises.",
        examples: ["water", "waterQuestion"],
    },
    {
        id: "coffee", text: "咖啡", pinyin: "kāfēi", meaning: "coffee", category: "Drinks",
        note: "Both syllables have a level tone. Keep your pitch high and steady for kā and fēi.",
        examples: ["coffee"],
    },
    {
        id: "i", text: "我", pinyin: "wǒ", meaning: "I / me", category: "Ordering",
        note: "Start your order with this word when you’re asking for something for yourself.",
        examples: ["order", "water"],
    },
    {
        id: "would-like", text: "想要", pinyin: "xiǎng yào", meaning: "would like", category: "Ordering",
        note: "Use these two syllables together to say what you’d like. Put the item after them.",
        examples: ["order", "coffee"],
    },
    {
        id: "one", text: "一", pinyin: "yī", meaning: "one", category: "Ordering",
        note: "On its own, one sounds like yī. Before bēi, it sounds like yì. The written character stays the same.",
        examples: ["cup", "water"],
    },
    {
        id: "cup", text: "杯", pinyin: "bēi", meaning: "cup / glass", category: "Ordering",
        note: "Use this word after a number to count cups or glasses. Then name the drink.",
        examples: ["cup", "coffee"],
    },
    {
        id: "one-cup", text: "一杯", pinyin: "yì bēi", meaning: "one cup", category: "Ordering",
        note: "One (一) comes before cup (杯). Add the drink at the end, as in 一杯茶, a cup of tea.",
        examples: ["order", "water"],
    },
    {
        id: "you", text: "你", pinyin: "nǐ", meaning: "you", category: "Questions",
        note: "Use this word when talking to one person. Here it starts a question about what they’d like to drink.",
        examples: ["ask", "question"],
    },
    {
        id: "want", text: "想", pinyin: "xiǎng", meaning: "want to", category: "Questions",
        note: "Put this before an action to say you’d like to do it. Here the action is drinking.",
        examples: ["ask", "order"],
    },
    {
        id: "drink", text: "喝", pinyin: "hē", meaning: "to drink", category: "Questions",
        note: "Put the drink after this word. For example, 喝茶 means “drink tea.”",
        examples: ["ask", "statement"],
    },
    {
        id: "what", text: "什么", pinyin: "shénme", meaning: "what", category: "Questions",
        note: "In this question, “what” goes where the name of the drink would go. Say the second syllable lightly.",
        examples: ["ask"],
    },
    {
        id: "ma", text: "吗", pinyin: "ma", meaning: "yes-or-no question marker", category: "Questions",
        note: "Add this short sound to the end of a statement to ask a question. It has a light, neutral tone.",
        examples: ["question", "waterQuestion"],
    },
];

export const activities: Activity[] = [
    {
        id: "drinks", title: "Meet the drinks", words: ["tea", "water", "coffee"], skill: "Vocabulary",
        hint: "Tap the speaker to hear a word. Choose Save to keep it on your dashboard.",
    },
    {
        id: "recognize", title: "Recognize a drink", words: ["tea", "water", "coffee"], skill: "Listening",
        check: "choice", hint: "Look for the character for water. Its pronunciation is shuǐ.",
    },
    {
        id: "cup", title: "Order one cup", words: ["i", "would-like", "one", "cup", "one-cup"], skill: "Reading",
        hint: "In Mandarin, the number goes before the word for cup. Then you name the drink.",
    },
    {
        id: "exchange", title: "Try a café exchange", words: ["you", "want", "drink", "what"], skill: "Conversation",
        check: "choice", hint: "The drink comes at the end of the order. Coffee sounds like kāfēi.",
    },
    {
        id: "question", title: "Recognize a question", words: ["ma", "tea", "drink"], skill: "Grammar",
        check: "choice", hint: "Look for the question mark ？. The full stop 。 ends a statement.",
    },
    {
        id: "repeat", title: "Listen and repeat", words: ["you", "drink", "tea", "ma"], skill: "Speaking",
        hint: "Say the final ma lightly. Try the whole question at a comfortable speed.",
    },
    {
        id: "build", title: "Build an order", words: ["i", "would-like", "one-cup", "tea"], skill: "Sentence building",
        check: "order", hint: "Start with 我 (I), then 想要 (would like), 一杯 (one cup) and 茶 (tea).",
    },
];

export const lesson = {
    id: "ordering-a-drink",
    title: "Ordering a drink",
    topic: "Food & drink",
    activities,
};

export const wordById = Object.fromEntries(words.map(word => [word.id, word]));
export const exampleById: Record<string, Phrase> = phrases;
export const drinkIds = ["tea", "water", "coffee"];
export const orderTiles = ["i", "would-like", "one-cup", "tea"];
