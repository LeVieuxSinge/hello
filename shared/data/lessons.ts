import type { LessonContent, Rule, Task } from "../types/learning.ts";
import { chapterById, handwriting, lessonMap, units } from "./course.ts";
import { scripts, exampleById, wordById } from "./mandarin.ts";
import { foundationsContent } from "./mandarin/foundations.ts";
import { finals } from "./mandarin/finals.ts";
import { prepareReply } from "./mandarin/support.ts";
import { extendUnit } from "./mandarin/units.ts";
import { compareSources } from "./mandarin/decisions.ts";

export const rules: Rule[] = [
    {
        id: "questions-with-ma",
        title: "Questions with 吗 (ma)",
        goal: "Turn a statement into a yes-or-no question.",
        explanation: "Keep the words in order. Add a light ma at the end and replace the full stop with a question mark. To ask for missing information, put 什么 where the answer goes, as in 你喝什么？",
        examples: ["statement", "question"],
        quiz: ["waterStatement", "waterQuestion"],
        feedback: "The light final ma asks for a yes or no.",
        lessons: ["say-hello", "ordering-a-drink", "intermediate-find-common-ground", "advanced-interview-a-guest"],
    },
    {
        id: "time-before-action",
        title: "Time before the action",
        goal: "Place the time before the verb.",
        explanation: "Say who is meeting, then when, then the action. If you add a place, put 在 and the place before the action too.",
        examples: ["three", "school"],
        quiz: ["four", "schoolFour"],
        feedback: "四点 gives the time. 在学校 adds the place before 见.",
        lessons: ["confirm-the-plan", "intermediate-confirm-the-outcome", "advanced-compare-schedules"],
    },
];
const speechChecklist = ["I answered the speaker.", "I heard the pitch change.", "I said the phrase smoothly."];
const greeting: Task = {
    id: "reply-aloud",
    skill: "speaking",
    review: "hello",
    checklist: speechChecklist,
    prompts: [
        {
            cue: "The student beside you says hello. Greet them back aloud.",
            model: "greeting",
            hint: "Use the same two syllables. Let the first one rise.",
            feedback: "A simple greeting works on both sides of this exchange.",
            mistake: "If both syllables sounded low, try a rising first syllable and a low second one.",
        },
        {
            cue: "You walk into class the next day. Greet your teacher first.",
            model: "greeting",
            hint: "Use the greeting you heard yesterday.",
            feedback: "You can start the exchange with the same greeting.",
            mistake: "Try saying the two syllables together, with a small rise at the start.",
        },
    ],
};
export const lessons: Record<string, LessonContent> = {
    ...foundationsContent,
    ...finals,
    "meet-mandarin": {
        situation: "A classmate sits beside you and says hello.",
        role: "New student",
        introduced: ["hello", "you", "good"],
        recalled: [],
        models: ["greeting"],
        explanation: "These two characters together mean hello. Pinyin spells the sounds with Latin letters. The marks tell you about pitch. Write nǐ hǎo and listen for ní hǎo. The first of two low tones rises in speech.",
        tasks: [
            {
                id: "recognize-greeting",
                skill: "listening",
                review: "hello",
                prompts: [
                    {
                        cue: "What did your classmate say?",
                        model: "greeting",
                        audio: "greeting",
                        choices: ["Hello", "Thank you", "Goodbye"],
                        expected: "Hello",
                        hint: "Listen for two syllables. The first rises.",
                        feedback: "That’s a greeting. You can say it back.",
                        mistake: "Listen again for the familiar greeting. The speaker is meeting you for the first time.",
                    },
                    {
                        cue: "You arrive at the classroom door. What does the teacher say?",
                        model: "greeting",
                        audio: "greeting",
                        choices: ["Goodbye", "Hello", "Thank you"],
                        expected: "Hello",
                        hint: "Listen for the same two sounds as before.",
                        feedback: "You recognized the greeting from a different speaker.",
                        mistake: "Replay the greeting slowly. Listen for the rise at the beginning.",
                    },
                ],
            },
            greeting,
        ],
        recap: "You can recognize a greeting and answer aloud.",
        application: "In Say hello, use the greeting to start a conversation with a classmate.",
    },
    "say-hello": {
        situation: "You’re back in class. A classmate you met yesterday asks how you are.",
        role: "Classmate",
        recall: "Imagine you’re meeting your classmate for the first time. Say hello in Mandarin.",
        introduced: ["i", "very", "ma", "ne"],
        recalled: ["hello", "you", "good"],
        models: ["greeting", "howAreYou", "well", "andYou", "reply"],
        explanation: "Greet someone new with 你好. With someone you know, add 吗 to ask how they are. 我 means I. 很好 means well here. After you answer, 你呢？ passes the question back.",
        rule: "questions-with-ma",
        tasks: [
            {
                id: "choose-a-greeting",
                skill: "recognition",
                review: "ma",
                prompts: [
                    {
                        cue: "Which line asks how your friend is?",
                        model: "howAreYou",
                        choices: ["greeting", "howAreYou"],
                        hint: "Look for a short question ending.",
                        feedback: "The final ma asks a question. The question mark shows it in writing.",
                        mistake: "That line simply greets someone. Find the extra character before the question mark.",
                    },
                    {
                        cue: "A new student arrives. Which line is a simple first greeting?",
                        model: "greeting",
                        choices: ["howAreYou", "greeting"],
                        hint: "Choose the shorter line.",
                        feedback: "The two-character greeting works when you first meet.",
                        mistake: "The last syllable asks how someone is. Start with a greeting.",
                    },
                ],
            },
            {
                id: "answer-a-friend",
                skill: "speaking",
                review: "ne",
                checklist: speechChecklist,
                prompts: [
                    {
                        cue: "Your friend asks how you are. Say you’re well and ask them back.",
                        audio: "howAreYou",
                        model: "reply",
                        alternatives: ["briefReply"],
                        hint: "Give your answer first, then return the question.",
                        feedback: "Your answer says how you feel and invites your friend to reply.",
                        mistake: "If you only gave your answer, add a short follow-up question.",
                    },
                    {
                        cue: "A friend has already told you they’re well. Answer their question briefly.",
                        audio: "andYou",
                        model: "well",
                        hint: "Start with the word for I.",
                        feedback: "You can answer with one short sentence.",
                        mistake: "Your friend has already answered. This time, give your own news.",
                    },
                ],
            },
            {
                id: "type-a-reply",
                skill: "typing",
                review: "good",
                prompts: [
                    {
                        cue: "Send a short greeting to your classmate.",
                        model: "greeting",
                        hint: "Type nihao with a Chinese keyboard and choose the two-character greeting.",
                        feedback: "Your message opens the conversation.",
                        mistake: "Check the suggestions. Choose the greeting with the characters for you and good.",
                    },
                    {
                        cue: "Now ask your classmate how they are.",
                        model: "howAreYou",
                        hint: "Add the light question ending after the greeting.",
                        feedback: "Your message asks a yes-or-no question.",
                        mistake: "Check the last character. Your classmate needs a question.",
                    },
                ],
            },
        ],
        recap: "You can greet a new classmate, ask how a friend is and answer them.",
        application: "In the café, the same question ending lets you ask whether someone drinks tea.",
    },
};
const handwritingChecklist = ["I wrote every character.", "The words are in order.", "I included the full stop."];
export const meeting: LessonContent = {
    situation: "You agreed to meet a classmate at three. They propose a new time.",
    role: "Classmate",
    introduced: ["we", "oclock", "meet", "at", "school", "can"],
    recalled: ["three", "four", "five"],
    models: ["three", "school", "confirm-the-plan-second"],
    rule: "time-before-action",
    explanation: "The original plan is three. Say who, then when, then the action. 三, 四 and 五 mean three, four and five. Add 点 for the hour. 在学校 means at school. Put it before 见, to meet. Use 可以吗 to ask whether a time works.",
    tasks: [
        {
            id: "hear-the-time",
            skill: "listening",
            review: "oclock",
            prompts: [
                {
                    cue: "You agreed on three. What new time does your classmate suggest?",
                    model: "four",
                    audio: "four",
                    choices: ["Three", "Four", "Five"],
                    expected: "Four",
                    hint: "Listen for a falling syllable before diǎn.",
                    feedback: "Sì diǎn means four o’clock.",
                    mistake: "The time has changed. Sān is level and sì falls. Listen again.",
                },
                {
                    cue: "The class runs late. When will you meet now?",
                    model: "five",
                    audio: "five",
                    choices: ["Four", "Three", "Five"],
                    expected: "Five",
                    hint: "Listen for the syllable before diǎn.",
                    feedback: "Wǔ diǎn means five o’clock.",
                    mistake: "The hour has changed. Listen for wǔ before diǎn.",
                },
            ],
        },
        {
            id: "write-the-time",
            skill: "handwriting",
            review: "meet",
            checklist: handwritingChecklist,
            prompts: [
                {
                    cue: "The time changed from three to four. On paper, write “Let’s meet at four.”",
                    model: "four",
                    hint: "Write who, when and then the action.",
                    feedback: "Check 我们 + 四点 + 见. The time belongs before the action.",
                    mistake: "If you wrote 三点, replay the hour. 三 means three and 四 means four.",
                },
                {
                    cue: "The time changes again. Write “Let’s meet at five.”",
                    model: "five",
                    hint: "Keep the order. Change only the hour.",
                    feedback: "Check 我们 + 五点 + 见. Five replaces four.",
                    mistake: "Check the hour and its position before the action.",
                },
            ],
        },
        {
            id: "send-the-plan",
            skill: "typing",
            review: "school",
            prompts: [
                {
                    cue: "Message your classmate. Confirm four o’clock at school.",
                    model: "schoolFour",
                    alternatives: ["schoolFourShort"],
                    hint: "Put the time and the place before the action.",
                    feedback: "The time and place are clear. You can leave out 我们 when the reader already knows who is meeting.",
                    mistake: "Check the hour and the place. The time comes before 在学校.",
                },
                {
                    cue: "Your classmate asks for five instead. Confirm the new time and place.",
                    model: "schoolFive",
                    alternatives: ["schoolFiveShort"],
                    hint: "Change the hour and keep the place.",
                    feedback: "The message now confirms five at school.",
                    mistake: "Look for the original hour and replace it with the new one.",
                },
            ],
        },
    ],
    recap: "You can hear an hour, write a meeting time and confirm a place in a message.",
    application: "Use the same order when you need to suggest a new time after a delay.",
};
export const cafePractice: LessonContent = {
    situation: "The server asks what you’d like to drink.",
    role: "Customer",
    introduced: [],
    recalled: ["i", "would-like", "one-cup", "tea", "water"],
    models: ["ask", "order", "water"],
    explanation: "Put the item after 想要. Use 一杯 before the drink. In speech, the first syllable here sounds like yì.",
    tasks: [
        {
            id: "write-an-order",
            skill: "handwriting",
            review: "one-cup",
            checklist: handwritingChecklist,
            prompts: [
                {
                    cue: "Write a request for a cup of tea on paper.",
                    model: "order",
                    hint: "Start with I, then the request, the quantity and the drink.",
                    feedback: "Your order ends with tea. Check the two characters for one cup.",
                    mistake: "Check that the number comes before the counter and the drink comes last.",
                },
                {
                    cue: "The tea is sold out. Write a request for a glass of water.",
                    model: "water",
                    hint: "Keep the quantity and change the drink.",
                    feedback: "The last character now means water.",
                    mistake: "Check the final character. The server needs to know which drink you want.",
                },
            ],
        },
        {
            id: "type-an-order",
            skill: "typing",
            review: "tea",
            prompts: [
                {
                    cue: "Type your order for a cup of tea.",
                    model: "order",
                    alternatives: ["teaShort"],
                    hint: "Type the request, the quantity and then the drink.",
                    feedback: "Your request is clear. You can omit I when the server is speaking to you.",
                    mistake: "Check the final word and the position of the quantity.",
                },
                {
                    cue: "Change your message to ask for a glass of water.",
                    model: "water",
                    alternatives: ["waterRequest"],
                    hint: "Keep the request and replace the last character.",
                    feedback: "You kept the quantity and changed the drink.",
                    mistake: "Look at the last character. Make sure it means water.",
                },
            ],
        },
    ],
    recap: "You can write and type a short order.",
    application: "Next time, try a different drink and check the server’s reply.",
};
export const practiceSets: Record<string, LessonContent> = { "meeting-time": meeting, "cafe-order": cafePractice };
export const recommended = lessonMap.map(chapter => chapter.id);
export const practiceCharacters: Record<string, string> = {
    "first-strokes": "一人口日",
    "write-and-type-a-greeting": "亻女你好",
    "beginner-final": "我想要一杯茶水们四五点见",
    "intermediate-final": "我们四五点见",
    "meeting-time": "我们三四五点见",
    "cafe-order": "我想要一杯茶水",
};
const roleByScenario = {
    classmate: "Classmate",
    photo: "Friend",
    meetup: "Meeting partner",
    cafe: "Customer",
    gift: "Shopper",
    visit: "Visitor",
};
const writingTargets: Record<string, string> = {
    "ask-about-origins": "chinese",
    "exchange-numbers": "age",
    "ask-about-likes": "family",
    "confirm-the-plan": "three",
    "check-an-order": "order",
    "choose-a-quantity": "giftPrice",
    "choose-transport": "location",
    "agree-on-the-visit": "schoolTomorrow",
};
const introductions = new Set(["hello", "you", "good", "i", "very", "ma", "ne", "one", "person"]);
for (const chapter of lessonMap) {
    const { id, level, unitId } = chapter;
    if (id === "ordering-a-drink") {
        for (const word of ["tea", "water", "coffee", "drink", "one-cup", "cup", "want", "would-like", "what"]) introductions.add(word);
    }
    const script = scripts[id];
    if (!script) continue;
    const unit = units.find(item => item.id === unitId)!;
    const first = id + "-first";
    const second = id + "-second";
    const response = id + "-response";
    const retry = id + "-retry";
    const rule = id === "confirm-the-plan" ? "time-before-action" : id + "-pattern";
    const previous = chapter.prerequisiteId ? lessons[chapter.prerequisiteId] : undefined;
    const introduced = script.words.filter(word => !introductions.has(word));
    const recalled = script.words.filter(word => introductions.has(word));
    const review = script.words.find(word => script.response.text.includes(wordById[word]!.text)) ?? script.words[0]!;
    for (const word of script.words) introductions.add(word);
    const listen: Task = {
        id: "understand",
        skill: "listening",
        review,
        beforeModel: level === "advanced",
        prompts: [first, second].map((model, index) => ({
            cue: level === "advanced" ? "What is the speaker’s main point?" : "What did you hear?",
            audio: model,
            model,
            expected: exampleById[model]!.meaning,
            choices: [script.first.meaning, script.second.meaning],
            hint: index ? "Listen to the last part of the line." : "Listen for the first key word.",
            feedback: exampleById[model]!.meaning,
            mistake: "Replay the line slowly. Compare the two meanings with the words you heard.",
        })),
    };
    const replies = [response, retry].map((model, index) => ({
        cue: exampleById[model]!.meaning,
        model,
        alternatives: exampleById[model + "-alternate"] ? [model + "-alternate"] : undefined,
        hint: index ? "Use the new detail from the second line." : script.explanation,
        feedback: script.explanation,
        mistake: `Check the detail in your reply. You need to convey “${exampleById[model]!.meaning}”`,
    }));
    const speak: Task = {
        id: "respond",
        skill: "speaking",
        review,
        checklist: speechChecklist,
        prompts: replies.map((item, index) => ({ ...item, cue: "Say this aloud. " + item.cue, audio: index ? second : first })),
    };
    const type: Task = {
        id: "message",
        skill: "typing",
        review,
        checklist: level === "beginner"
            ? undefined
            : [
                    "I included the requested detail.",
                    "My wording fits the reader.",
                    "I checked the word order and punctuation.",
                ],
        prompts: replies.map(item => ({ ...item, cue: "Write a message. " + item.cue })),
    };
    if (level === "intermediate") {
        for (const [index, prompt] of type.prompts.entries()) {
            const model = id + "-message-" + index;
            if (!exampleById[model]) continue;
            prompt.model = model;
            prompt.cue = "Write two connected sentences. " + exampleById[model]!.meaning;
            prompt.hint = "Give the situation first. Then add your question, decision or next action.";
            prompt.mistake = "Check the second sentence. Does it follow naturally from the first?";
        }
        type.checklist = ["I connected both ideas.", "I included the requested detail.", "I checked the punctuation."];
    }
    const tasks: Task[] = [listen, speak, type];
    if (id === "ask-the-price") {
        tasks[0]!.prompts = ["ask-the-price-second", "ask-the-price-retry"].map((model, index) => ({
            cue: "Listen to the price and choose the matching label.",
            model, audio: model, choices: ["¥20", "¥99"], expected: index ? "¥99" : "¥20",
            hint: "Listen for the number before 块 or 元.",
            feedback: index ? "九十九元 is ninety-nine yuan." : "二十块 is twenty yuan.",
            mistake: "Listen for the tens first. 二十 is twenty and 九十九 is ninety-nine.",
        }));
    }
    if (level === "advanced") {
        const comparison = compareSources(id, review);
        if (comparison) tasks.splice(1, 0, comparison);
    }
    const writing = writingTargets[id];
    if (writing) {
        const written = exampleById[writing]!;
        const nextWriting = {
            "ask-about-origins": "greeting",
            "exchange-numbers": "chinese",
            "ask-about-likes": "age",
            "confirm-the-plan": "four",
            "check-an-order": "water",
            "choose-a-quantity": "order",
            "choose-transport": "giftPrice",
            "agree-on-the-visit": "location",
        }[id as keyof typeof writingTargets]!;
        const chars = written.text + exampleById[nextWriting]!.text;
        practiceCharacters[id] = [...new Set(chars.replace(/[。？]/g, ""))].join("");
        tasks.push({
            id: "handwrite",
            skill: "handwriting",
            review,
            checklist: handwritingChecklist,
            prompts: [writing, nextWriting].map(model => ({
                model,
                cue: `Write on paper. ${exampleById[model]!.meaning}`,
                hint: "Think about the subject and the action.",
                feedback: "Check the characters and the order of the words.",
                mistake: "Compare your sentence with the model. Check each character and the final punctuation.",
            })),
        });
    }
    lessons[id] = {
        role: roleByScenario[unit.scenario],
        situation: script.situation,
        explanation: script.explanation,
        introduced,
        recalled,
        models: [first, second],
        tasks,
        rule,
        source: script.otherSource ? id + "-source" : undefined,
        recall: previous ? "How would you say this? " + exampleById[previous.tasks.at(-1)!.prompts[0]!.model]!.meaning : "What would you say to order a cup of tea?",
        refresher: previous?.tasks.at(-1)!.prompts[0]!.model ?? "order",
        recap: chapter.goal,
        application: chapterById[chapter.nextId ?? ""]?.goal ?? unit.goal,
    };
    if (id !== "confirm-the-plan") rules.push({
        id: rule,
        title: chapter.title,
        goal: chapter.goal,
        explanation: script.explanation,
        examples: [first, second],
        quiz: [response, retry],
        feedback: script.explanation,
        question: `Which line means “${script.retry.meaning}”`,
        retry: "Compare the change in the second line with the meaning you need.",
        lessons: [id],
    });
}
lessons["confirm-the-plan"] = {
    ...meeting,
    recall: "Your friend suggests a time. How would you ask what time to meet?",
    refresher: "suggest-a-time-first",
    tasks: [
        meeting.tasks[0]!,
        {
            id: "reply-to-change", skill: "speaking", review: "meet", checklist: speechChecklist,
            prompts: ["four", "five"].map((model, index) => ({
                model, audio: "confirm-the-plan-second",
                cue: index ? "Three still won’t work. Suggest five instead." : "Your friend asks if three works. Suggest four instead.",
                hint: "Keep the meeting verb. Replace the original hour.",
                feedback: index ? "五点 gives your friend the new time." : "四点 replaces 三点 in the original plan.",
                mistake: "Check the hour before 点. The original time was three.",
            })),
        },
        ...meeting.tasks.slice(1), lessons["confirm-the-plan"]!.tasks.at(-1)!,
    ],
};
practiceCharacters["confirm-the-plan"] = practiceCharacters["meeting-time"]!;
for (const [id, content] of Object.entries(lessons)) {
    const chapter = chapterById[id]!;
    content.preparation = prepareReply(id);
    if (chapter.position === "Final") continue;
    const unit = units.find(item => item.id === chapter.unitId);
    if (unit && chapter.level === "beginner") {
        const index = unit.chapters.findIndex(item => item.id === id);
        if (index < 0) continue;
        if (index === unit.chapters.length - 1) {
            content.dialogue = id === "confirm-the-plan" ? ["confirm-the-plan-second", "five"] : [id + "-first", id + "-response"];
        }
        const target = handwriting[unit.id as keyof typeof handwriting];
        const start = Math.floor(index * target.length / unit.chapters.length);
        const end = Math.floor((index + 1) * target.length / unit.chapters.length);
        practiceCharacters[id] = [...new Set(target.slice(start, end) + (practiceCharacters[id] ?? ""))].join("");
    }
    if (content.rule) continue;
    if (id === "meet-mandarin" || id === "link-tones") content.rule = "linked-tones";
}
rules.push({
    id: "linked-tones",
    title: "Two low tones together",
    goal: "Hear the first sound rise in a greeting.",
    explanation: "When two third tones meet, the first sounds rising. Keep the written tones in nǐ hǎo and hear ní hǎo.",
    examples: ["separate", "linked"],
    quiz: ["separate", "linked"],
    feedback: "The connected greeting has a rising first syllable.",
    question: "Which line is one greeting?",
    retry: "Look for the two characters together.",
    lessons: ["meet-mandarin", "link-tones"],
});
for (const unit of units) extendUnit(unit, lessons, practiceCharacters);
