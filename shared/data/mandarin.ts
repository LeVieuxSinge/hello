import type { Activity, Phrase, Sense, Word } from "#shared/types/learning";
import { beginner, shortReplies } from "./mandarin/beginner.ts";
import { intermediate } from "./mandarin/intermediate.ts";
import { advanced } from "./mandarin/advanced.ts";
import { buildLexicon, lexiconCategories } from "./mandarin/lexicon.ts";
import { foundationExamples } from "./mandarin/foundations.ts";
import { finalExamples } from "./mandarin/finals.ts";
import { unitExamples } from "./mandarin/units.ts";
import { reviewExamples } from "./mandarin/review.ts";
import { connectedMessages } from "./mandarin/messages.ts";

export const language = {
    id: "mandarin",
    name: "Mandarin",
    script: "Simplified Chinese",
    locale: "zh-CN",
    greeting: { text: "你好", pinyin: "nǐ hǎo", meaning: "Hello" },
};

export const courseEdition = {
    id: "mandarin",
    version: "2026.12.1",
    sources: {
        "supplied-vocabulary": {
            reference: "assets/data.ts", version: "project copy",
            permission: "Candidate spellings supplied for project use. Confirm redistribution rights before release.",
            review: "pending",
        },
        "original": {
            reference: "Hello · Mandarin course", version: "2026.12.1",
            permission: "Original course material written for Hello.",
            review: "pending",
        },
        "stroke-data": {
            reference: "hanzi-writer-data", version: "2.0.1",
            permission: "Arphic Public License · licenses/ARPHICPL.TXT",
            review: "pending",
        },
    },
} as const;

export const phrases = {
    countEleven: { text: "十一", pinyin: "shí yī", meaning: "eleven" },
    weekdays: { text: "星期一、星期二、星期六、星期天", pinyin: "xīngqī yī, xīngqī èr, xīngqī liù, xīngqī tiān", meaning: "Monday, Tuesday, Saturday and Sunday" },
    menu: { text: "菜单上有茶和咖啡。", pinyin: "Càidān shang yǒu chá hé kāfēi.", meaning: "The menu lists tea and coffee." },
    gift: { text: "这是给你的礼物。", pinyin: "Zhè shì gěi nǐ de lǐwù.", meaning: "This is a gift for you." },
    there: { text: "车站在那儿。", pinyin: "Chēzhàn zài nàr.", meaning: "The station is over there." },
    thanks: { text: "谢谢，明天见！", pinyin: "Xièxie, míngtiān jiàn!", meaning: "Thanks. See you tomorrow!" },
    askDrink: { text: "你喝什么？", pinyin: "Nǐ hē shénme?", meaning: "What are you drinking?" },
    family: { text: "我家有猫。", pinyin: "Wǒ jiā yǒu māo.", meaning: "My family has a cat." },
    location: { text: "你在哪里？", pinyin: "Nǐ zài nǎli?", meaning: "Where are you?" },
    schoolTomorrow: { text: "我明天去学校。", pinyin: "Wǒ míngtiān qù xuéxiào.", meaning: "I’m going to school tomorrow." },
    giftPrice: { text: "这个多少钱？", pinyin: "Zhè ge duōshao qián?", meaning: "How much is this?" },
    chinese: { text: "我是中国人。", pinyin: "Wǒ shì Zhōngguórén.", meaning: "I’m Chinese." },
    age: { text: "我二十岁。", pinyin: "Wǒ èrshí suì.", meaning: "I’m twenty." },
    greeting: language.greeting,
    howAreYou: { text: "你好吗？", pinyin: "Nǐ hǎo ma?", meaning: "How are you?" },
    well: { text: "我很好。", pinyin: "Wǒ hěn hǎo.", meaning: "I’m well." },
    andYou: { text: "你呢？", pinyin: "Nǐ ne?", meaning: "And you?" },
    reply: { text: "我很好，你呢？", pinyin: "Wǒ hěn hǎo, nǐ ne?", meaning: "I’m well. How about you?" },
    briefReply: { text: "很好，你呢？", pinyin: "Hěn hǎo, nǐ ne?", meaning: "Fine. And you?" },
    three: { text: "我们三点见。", pinyin: "Wǒmen sān diǎn jiàn.", meaning: "Let’s meet at three." },
    four: { text: "我们四点见。", pinyin: "Wǒmen sì diǎn jiàn.", meaning: "Let’s meet at four." },
    five: { text: "我们五点见。", pinyin: "Wǒmen wǔ diǎn jiàn.", meaning: "Let’s meet at five." },
    school: { text: "我们三点在学校见。", pinyin: "Wǒmen sān diǎn zài xuéxiào jiàn.", meaning: "Let’s meet at school at three." },
    schoolFour: { text: "我们四点在学校见。", pinyin: "Wǒmen sì diǎn zài xuéxiào jiàn.", meaning: "Let’s meet at school at four." },
    schoolFive: { text: "我们五点在学校见。", pinyin: "Wǒmen wǔ diǎn zài xuéxiào jiàn.", meaning: "Let’s meet at school at five." },
    schoolFourShort: { text: "四点在学校见。", pinyin: "Sì diǎn zài xuéxiào jiàn.", meaning: "See you at school at four." },
    schoolFiveShort: { text: "五点在学校见。", pinyin: "Wǔ diǎn zài xuéxiào jiàn.", meaning: "See you at school at five." },
    teaShort: { text: "想要一杯茶。", pinyin: "Xiǎng yào yì bēi chá.", meaning: "I’d like a cup of tea." },
    waterRequest: { text: "想要一杯水。", pinyin: "Xiǎng yào yì bēi shuǐ.", meaning: "I’d like a glass of water." },
    order: { text: "我想要一杯茶。", pinyin: "Wǒ xiǎng yào yì bēi chá.", meaning: "I’d like a cup of tea." },
    water: { text: "我想要一杯水。", pinyin: "Wǒ xiǎng yào yì bēi shuǐ.", meaning: "I’d like a glass of water." },
    coffee: { text: "我想要一杯咖啡。", pinyin: "Wǒ xiǎng yào yì bēi kāfēi.", meaning: "I’d like a cup of coffee." },
    ask: { text: "你想喝什么？", pinyin: "Nǐ xiǎng hē shénme?", meaning: "What would you like to drink?" },
    statement: { text: "你喝茶。", pinyin: "Nǐ hē chá.", meaning: "You drink tea." },
    question: { text: "你喝茶吗？", pinyin: "Nǐ hē chá ma?", meaning: "Do you drink tea?" },
    waterStatement: { text: "你喝水。", pinyin: "Nǐ hē shuǐ.", meaning: "You drink water." },
    waterQuestion: { text: "你喝水吗？", pinyin: "Nǐ hē shuǐ ma?", meaning: "Do you drink water?" },
    coffeeStatement: { text: "你喝咖啡。", pinyin: "Nǐ hē kāfēi.", meaning: "You drink coffee." },
    coffeeQuestion: { text: "你喝咖啡吗？", pinyin: "Nǐ hē kāfēi ma?", meaning: "Do you drink coffee?" },
    cup: { text: "一杯茶", pinyin: "yì bēi chá", meaning: "a cup of tea" },
} satisfies Record<string, Phrase>;

// Source spellings are checked against assets/data.ts by check:content.
// The two compound expressions use the corresponding source entries in order.
export const sourceParts: Record<string, string[]> = {
    "would-like": ["想", "要"],
    "one-cup": ["一", "杯"],
    "hello": ["你", "好"],
};

export const cafeWords: Word[] = [
    {
        id: "tea", text: "茶", pinyin: "chá", meaning: "tea", category: "Food & drinks",
        note: "The rising mark on á tells you to let your voice rise. Say it like the end of a surprised “Really?”",
        examples: ["order", "question"],
    },
    {
        id: "water", text: "水", pinyin: "shuǐ", meaning: "water", category: "Food & drinks",
        note: "The mark on ǐ shows a low tone. On its own, the sound dips and then rises.",
        examples: ["water", "waterQuestion"],
    },
    {
        id: "coffee", text: "咖啡", pinyin: "kāfēi", meaning: "coffee", category: "Food & drinks",
        note: "Both syllables have a level tone. Keep your pitch high and steady for kā and fēi.",
        examples: ["coffee", "review-coffee"],
    },
    {
        id: "i", text: "我", pinyin: "wǒ", meaning: "I / me", category: "Pronouns",
        note: "Start your order with this word when you’re asking for something for yourself.",
        examples: ["order", "water", "well"],
    },
    {
        id: "would-like", text: "想要", pinyin: "xiǎng yào", meaning: "would like", category: "Requests & preferences",
        note: "Use these two syllables together to say what you’d like. Put the item after them.",
        examples: ["order", "coffee"],
    },
    {
        id: "one", text: "一", pinyin: "yī", meaning: "one", category: "Numbers",
        note: "On its own, one sounds like yī. Before bēi, it sounds like yì. The written character stays the same.",
        examples: ["one", "countEleven", "cup"],
    },
    {
        id: "cup", text: "杯", pinyin: "bēi", meaning: "cup / glass", category: "Counters",
        note: "Use this word after a number to count cups or glasses. Then name the drink.",
        examples: ["cup", "coffee"],
    },
    {
        id: "one-cup", text: "一杯", pinyin: "yì bēi", meaning: "one cup", category: "Quantities",
        note: "One (一) comes before cup (杯). Add the drink at the end, as in 一杯茶, a cup of tea.",
        examples: ["order", "water"],
    },
    {
        id: "you", text: "你", pinyin: "nǐ", meaning: "you", category: "Pronouns",
        note: "Use this word when talking to one person. Here it starts a question about what they’d like to drink.",
        examples: ["ask", "question", "greeting", "andYou"],
    },
    {
        id: "want", text: "想", pinyin: "xiǎng", meaning: "want to", category: "Requests & preferences",
        note: "Put this before an action to say you’d like to do it. Here the action is drinking.",
        examples: ["ask", "order"],
    },
    {
        id: "drink", text: "喝", pinyin: "hē", meaning: "to drink", category: "Food & drinks",
        note: "Put the drink after this word. For example, 喝茶 means “drink tea.”",
        examples: ["ask", "statement"],
    },
    {
        id: "what", text: "什么", pinyin: "shénme", meaning: "what", category: "Questions",
        note: "In this question, “what” goes where the name of the drink would go. Say the second syllable lightly.",
        examples: ["ask", "review-what"],
    },
    {
        id: "ma", text: "吗", pinyin: "ma", meaning: "yes-or-no question marker", category: "Questions",
        note: "Add this short sound to the end of a statement to ask a question. It has a light, neutral tone.",
        examples: ["question", "waterQuestion", "howAreYou"],
    },
];

const newWords: Word[] = [
    { id: "hello", text: "你好", pinyin: "nǐ hǎo", meaning: "hello", category: "Greetings & courtesy", examples: ["greeting", "review-hello"],
        note: "The written tones are both low. In a greeting, let the first syllable rise. Listen for ní hǎo." },
    { id: "good", text: "好", pinyin: "hǎo", meaning: "good / well", category: "Descriptions & comparisons", examples: ["greeting", "well"],
        note: "Here it describes how you feel. In 你好, the two syllables together are a greeting." },
    { id: "very", text: "很", pinyin: "hěn", meaning: "very", category: "Sequence & emphasis", examples: ["well", "reply"],
        note: "In 我很好, 很 links you to the description. The everyday meaning is “I’m well.”" },
    { id: "ne", text: "呢", pinyin: "ne", meaning: "and you?", category: "Questions", examples: ["andYou", "reply"],
        note: "A light ending that asks the same question back. Put it after 你 when speaking to one person." },
    { id: "we", text: "我们", pinyin: "wǒmen", meaning: "we / us", category: "Pronouns", examples: ["three", "school"],
        note: "The second syllable is light. Use 我们 to include yourself in the plan." },
    { id: "three", text: "三", pinyin: "sān", meaning: "three", category: "Numbers", examples: ["three", "school"],
        note: "Keep your voice high and steady. 三点 means three o’clock." },
    { id: "four", text: "四", pinyin: "sì", meaning: "four", category: "Numbers", examples: ["four", "schoolFour"],
        note: "Start high and fall sharply. Listen for the short falling sound in 四点." },
    { id: "five", text: "五", pinyin: "wǔ", meaning: "five", category: "Numbers", examples: ["five", "schoolFive"],
        note: "五 has a low tone in isolation. In 五点, let the first of these two low tones rise." },
    { id: "oclock", text: "点", pinyin: "diǎn", meaning: "o’clock", category: "Time", examples: ["three", "four"],
        note: "Place 点 immediately after the hour. 三点 is three o’clock." },
    { id: "meet", text: "见", pinyin: "jiàn", meaning: "meet / see", category: "Conversation", examples: ["three", "school"],
        note: "Put the meeting time before 见. Say the last syllable with a falling tone." },
    { id: "at", text: "在", pinyin: "zài", meaning: "at", category: "Directions & location", examples: ["school", "schoolFour"],
        note: "Use 在 before a place. The place comes before the action." },
    { id: "school", text: "学校", pinyin: "xuéxiào", meaning: "school", category: "Places & origins", examples: ["school", "schoolFive"],
        note: "The first syllable rises and the second falls. 在学校 means at school." },
];

const readings: Record<string, [string, string, string?]> = {
    "tea": ["cha2", "noun"], "water": ["shui3", "noun"], "coffee": ["ka1 fei1", "noun"],
    "i": ["wo3", "pronoun"], "would-like": ["xiang3 yao4", "verb"], "one": ["yi1", "number"],
    "cup": ["bei1", "counter"], "one-cup": ["yi4 bei1", "quantity", "yī bēi"],
    "you": ["ni3", "pronoun"], "want": ["xiang3", "verb"], "drink": ["he1", "verb"],
    "what": ["shen2 me5", "question word"], "ma": ["ma5", "particle"],
    "hello": ["ni3 hao3", "greeting"], "good": ["hao3", "adjective"], "very": ["hen3", "adverb"],
    "ne": ["ne5", "particle"], "we": ["wo3 men5", "pronoun"], "three": ["san1", "number"],
    "four": ["si4", "number"], "five": ["wu3", "number"], "oclock": ["dian3", "time marker"],
    "meet": ["jian4", "verb"], "at": ["zai4", "preposition"], "school": ["xue2 xiao4", "noun"],
};

const related: Record<string, string[]> = {
    "one": ["one-cup"], "one-cup": ["one", "cup"], "cup": ["one-cup"],
    "hello": ["you", "good"], "good": ["hello"], "you": ["hello", "ne"],
};
export const scripts = { ...beginner, ...intermediate, ...advanced };
export const exampleById: Record<string, Phrase> = { ...phrases, ...foundationExamples, ...finalExamples, ...unitExamples, ...reviewExamples, ...connectedMessages };
for (const [id, phrase] of Object.entries(shortReplies)) exampleById[id + "-alternate"] = phrase;
for (const [id, script] of Object.entries(scripts)) {
    exampleById[id + "-first"] = script.first;
    exampleById[id + "-second"] = script.second;
    exampleById[id + "-response"] = script.response;
    exampleById[id + "-retry"] = script.retry;
    if (script.otherSource) exampleById[id + "-source"] = script.otherSource;
}
export const drinkIds = ["tea", "water", "coffee"];
const originalWords: Omit<Sense, "kind">[] = [...cafeWords, ...newWords].map((word) => {
    const [numbered, partOfSpeech, canonical] = readings[word.id]!;
    return {
        ...word, numbered, partOfSpeech, canonical: canonical ?? word.pinyin,
        spoken: word.id === "hello" ? "ní hǎo" : word.pinyin,
        related: related[word.id] ?? [], characters: [...word.text],
        counters: drinkIds.includes(word.id) ? ["cup"] : [],
        source: "supplied-vocabulary",
    };
});
// Group by meaning. A compound can be one word, while a short expression can form a complete reply.
const phrasesById = new Set([
    "speak-chinese", "get-to-station", "turn-left", "turn-right", "take-subway", "straight", "go-school",
    "ask-when", "may-third", "three-oclock", "half-past-three", "four-oclock", "five-oclock", "right",
    "how-many-years", "mine", "my-family", "want-to-drink", "too-expensive", "have-been", "never-been",
    "larger", "could", "sold-out", "put-less", "omit", "cross-road", "changed-to", "confirmed",
]);

export const words: Sense[] = [...originalWords, ...buildLexicon(exampleById)].map(word => ({
    ...word,
    kind: ["expression", "quantity", "greeting"].includes(word.partOfSpeech) || phrasesById.has(word.id) ? "phrase" : "word",
}));
export const categories = lexiconCategories;
export const numberOrder = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twenty", "ninety-nine", "digit-one", "two-items"];
export const categoryIds = Object.fromEntries(categories.map(name => [name, name.toLowerCase().replaceAll(" ", "-")]));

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
        check: "choice", hint: "A question ends with ？ while a statement ends with 。",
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
} as const;

export const wordById = Object.fromEntries(words.map(word => [word.id, word]));
export const orderTiles = ["i", "would-like", "one-cup", "tea"];
