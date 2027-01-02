import type { LessonContent, Phrase, Task } from "../../types/learning.ts";

export const foundationExamples: Record<string, Phrase> = {
    ni: { text: "你", pinyin: "nǐ", meaning: "you" },
    hao: { text: "好", pinyin: "hǎo", meaning: "good" },
    high: { text: "妈", pinyin: "mā", meaning: "high and steady" },
    rising: { text: "麻", pinyin: "má", meaning: "rising" },
    low: { text: "马", pinyin: "mǎ", meaning: "low, then rising in isolation" },
    falling: { text: "骂", pinyin: "mà", meaning: "falling" },
    neutral: { text: "吗", pinyin: "ma", meaning: "light question ending" },
    separate: { text: "你。好。", pinyin: "nǐ · hǎo", meaning: "two separate syllables" },
    linked: { text: "你好", pinyin: "nǐ hǎo", meaning: "a connected greeting · sounds like ní hǎo" },
    one: { text: "一", pinyin: "yī", meaning: "one" },
    person: { text: "人", pinyin: "rén", meaning: "person" },
    mouth: { text: "口", pinyin: "kǒu", meaning: "mouth" },
    sun: { text: "日", pinyin: "rì", meaning: "sun or day" },
    personPart: { text: "亻", pinyin: "rén", meaning: "person component" },
    womanPart: { text: "女", pinyin: "nǚ", meaning: "woman component" },
};

function listening(id: string, review: string, models: string[], choices: string[], hint: string): Task {
    return {
        id, skill: "listening", review,
        prompts: models.map((model, index) => ({
            model, audio: model, cue: "Which sound did you hear?", choices,
            expected: choices[index]!, hint, feedback: foundationExamples[model]!.meaning,
            mistake: "Listen once more at a slower pace. " + hint,
        })),
    };
}

const check = ["I wrote every part.", "I checked the order.", "I checked the shape."];
function write(id: string, review: string, models: string[]): Task {
    return {
        id, skill: "handwriting", review, checklist: check,
        prompts: models.map(model => ({
            model,
            cue: model === "greeting" ? "Write hello from memory." : "Write the character for “" + foundationExamples[model]!.meaning + "”.",
            hint: "Recall the first stroke and build the rest around it.", feedback: "Compare your writing with the example.",
            mistake: "Check the direction of the first stroke and the spacing of the parts.",
        })),
    };
}

export const foundationsContent: Record<string, LessonContent> = {
    "read-a-syllable": {
        role: "New student", situation: "Your classmate repeats the two parts of the greeting.",
        recall: "Say the greeting you heard in Meet Mandarin.", refresher: "greeting",
        introduced: [], recalled: ["hello", "you", "good"], models: ["ni", "hao"],
        explanation: "The initial is the first sound. Blend n with i to make nǐ. Blend h with ao to make hǎo. The mark sits over i in nǐ and over a in hǎo. In ao, mark the a.",
        tasks: [listening("match-syllable", "hello", ["ni", "hao"], ["nǐ", "hǎo"], "Listen for the starting sound, n or h.")],
        recap: "You can match two familiar sounds to pinyin.", application: "Next, listen for the pitch of a syllable.",
    },
    "hear-pitch": {
        role: "New student", situation: "Your teacher repeats one syllable with four different pitches.",
        recall: "Blend n and i. Where does the mark go?", refresher: "ni",
        introduced: ["ma"], recalled: ["you"], models: ["high", "rising", "low", "falling", "neutral"],
        explanation: "Follow the pitch with your hand. Hold mā level, rise on má, dip on mǎ and fall on mà. In a question, ma is light and has no mark. These examples illustrate sound.",
        tasks: [
            listening("choose-pitch", "ma", ["high", "rising", "low", "falling", "neutral"], ["High and steady", "Rising", "Low", "Falling", "Light"], "Compare the direction of the pitch with the mark."),
            {
                id: "imitate", skill: "speaking", review: "ma", checklist: ["I matched the pitch direction.", "I kept the syllable short."],
                prompts: ["rising", "falling"].map(model => ({
                    model, cue: "Imitate the " + foundationExamples[model]!.meaning + " pitch on ma.",
                    hint: "Move your hand with your voice.", feedback: "Compare the direction of the two sounds.",
                    mistake: "Listen to the beginning and end of the syllable, then try it again.",
                })),
            },
        ],
        recap: "You can distinguish the four tones and a light syllable.", application: "Listen for the change when two low tones meet.",
    },
    "link-tones": {
        role: "New student", situation: "Compare the isolated syllables with the greeting you hear in class.",
        recall: "Which mark shows a low pitch?", refresher: "low",
        introduced: [], recalled: ["hello", "you", "good"], models: ["separate", "linked"],
        explanation: "The third tone can dip and rise on its own. In a phrase it often stays low. Before another third tone the first one rises. Keep the spelling nǐ hǎo and listen for ní hǎo.",
        tasks: [listening("compare-tones", "hello", ["linked", "separate"], ["One connected greeting", "Two separate sounds"], "Check whether the first syllable rises into the second.")],
        recap: "You can hear a greeting as a connected phrase.", application: "Use the greeting as you start writing.",
    },
    "first-strokes": {
        role: "New student", situation: "Make a small practice sheet with four characters.",
        recall: "Recall the greeting before you look at your notes.", refresher: "greeting",
        introduced: ["one", "person"], recalled: [], models: ["one", "person", "mouth", "sun"],
        explanation: "一 uses a horizontal stroke. 人 has a left-falling stroke and a right-falling stroke. In 口, draw the left vertical, turn the top stroke down and close the bottom last. In 日, add the inner horizontal before closing the frame.",
        tasks: [write("first-character", "one", ["one", "person", "mouth", "sun"])],
        recap: "You can reproduce a simple character from a meaning cue.", application: "Look for small parts in a greeting.",
    },
    "write-and-type-a-greeting": {
        role: "New student", situation: "Leave a greeting on paper and send it to your classmate.",
        recall: "Recall the shape of 人. What happens when it moves to the left?", refresher: "person",
        introduced: [], recalled: ["hello", "you", "good"], models: ["personPart", "womanPart", "ni", "hao", "greeting"],
        explanation: "In 你, 亻 is the person component on the left. In 好, 女 is the left component. Start on the left. On a Chinese pinyin keyboard type nihao, then choose 你好 from the suggestions.",
        tasks: [
            write("handwrite-greeting", "hello", ["greeting", "ni"]),
            {
                id: "send-greeting", skill: "typing", review: "hello",
                prompts: ["greeting", "ni"].map((model, index) => ({
                    model, cue: index ? "Type the character for you." : "Send hello to your classmate.",
                    hint: index ? "Type ni and choose the character for you." : "Type nihao and choose the greeting.",
                    feedback: "The selected characters match your meaning.", mistake: "Check the candidates before submitting.",
                })),
            },
        ],
        recap: "You can handwrite a greeting and type it in Simplified Chinese.", application: "Use it with a new classmate in Say hello.",
    },
};
