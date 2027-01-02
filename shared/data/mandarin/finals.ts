import type { LessonContent, Phrase, Prompt, Task } from "../../types/learning.ts";

export const finalExamples: Record<string, Phrase> = {
    apologyFour: { text: "对不起，我迟到了。那就四点在学校见。", pinyin: "Duìbuqǐ, wǒ chídào le. Nà jiù sì diǎn zài xuéxiào jiàn.", meaning: "Sorry I’m late. Let’s meet at school at four, then." },
    apologyFive: { text: "对不起，我迟到了。那就五点在学校见。", pinyin: "Duìbuqǐ, wǒ chídào le. Nà jiù wǔ diǎn zài xuéxiào jiàn.", meaning: "Sorry I’m late. Let’s meet at school at five, then." },
    announcement: { text: "活动三点开始。", pinyin: "Huódòng sān diǎn kāishǐ.", meaning: "The event starts at three." },
    announcementAgain: { text: "活动四点开始。", pinyin: "Huódòng sì diǎn kāishǐ.", meaning: "The event starts at four." },
    nameOne: { text: "我叫王一。", pinyin: "Wǒ jiào Wáng Yī.", meaning: "My name is Wang Yi." },
    nameTwo: { text: "我叫李明。", pinyin: "Wǒ jiào Lǐ Míng.", meaning: "My name is Li Ming." },
    origin: { text: "我来自中国。", pinyin: "Wǒ láizì Zhōngguó.", meaning: "I’m from China." },
    unitedStates: { text: "我来自美国。", pinyin: "Wǒ láizì Měiguó.", meaning: "I’m from the United States." },
    preference: { text: "你喜欢茶吗？", pinyin: "Nǐ xǐhuan chá ma?", meaning: "Do you like tea?" },
    coffeePreference: { text: "你喜欢咖啡吗？", pinyin: "Nǐ xǐhuan kāfēi ma?", meaning: "Do you like coffee?" },
    menuOne: { text: "茶五元，水三元。", pinyin: "Chá wǔ yuán, shuǐ sān yuán.", meaning: "Tea is five yuan. Water is three." },
    menuTwo: { text: "咖啡十元，茶六元。", pinyin: "Kāfēi shí yuán, chá liù yuán.", meaning: "Coffee is ten yuan. Tea is six." },
    left: { text: "一直走，往左拐。", pinyin: "Yìzhí zǒu, wǎng zuǒ guǎi.", meaning: "Go straight, then turn left." },
    right: { text: "一直走，往右拐。", pinyin: "Yìzhí zǒu, wǎng yòu guǎi.", meaning: "Go straight, then turn right." },
    newTime: { text: "我得上课，能不能改到四点？", pinyin: "Wǒ děi shàngkè, néng bu néng gǎi dào sì diǎn?", meaning: "I have class. Can we move it to four?" },
    timeAgain: { text: "我可能迟到，改到五点吧。", pinyin: "Wǒ kěnéng chídào, gǎi dào wǔ diǎn ba.", meaning: "I might be late. Let’s change it to five." },
    route: { text: "地铁停运了，请坐公交车。", pinyin: "Dìtiě tíngyùn le, qǐng zuò gōngjiāochē.", meaning: "The subway is suspended. Take the bus." },
    routeAgain: { text: "公交车改道了，请坐地铁。", pinyin: "Gōngjiāochē gǎidào le, qǐng zuò dìtiě.", meaning: "The bus is diverted. Take the subway." },
    whereMeet: { text: "我们在哪里见？", pinyin: "Wǒmen zài nǎli jiàn?", meaning: "Where shall we meet?" },
    whichExit: { text: "在哪个出口见？", pinyin: "Zài nǎ ge chūkǒu jiàn?", meaning: "Which exit shall we meet at?" },
    sold: { text: "茶卖完了，还有水。", pinyin: "Chá mài wán le, hái yǒu shuǐ.", meaning: "Tea is sold out. We still have water." },
    soldAgain: { text: "咖啡卖完了，还有茶。", pinyin: "Kāfēi mài wán le, hái yǒu chá.", meaning: "Coffee is sold out. We still have tea." },
    revised: { text: "地铁停运了。请坐公交车，四点在学校见。", pinyin: "Dìtiě tíngyùn le. Qǐng zuò gōngjiāochē, sì diǎn zài xuéxiào jiàn.", meaning: "The subway is suspended. Take the bus and meet at school at four." },
    revisedAgain: { text: "公交车改道了。请坐地铁，五点在学校见。", pinyin: "Gōngjiāochē gǎidào le. Qǐng zuò dìtiě, wǔ diǎn zài xuéxiào jiàn.", meaning: "The bus is diverted. Take the subway and meet at school at five." },
    retell: { text: "本来想坐地铁，结果地铁停运了。最后我坐公交车去了学校。", pinyin: "Běnlái xiǎng zuò dìtiě, jiéguǒ dìtiě tíngyùn le. Zuìhòu wǒ zuò gōngjiāochē qù le xuéxiào.", meaning: "I planned to take the subway, but it stopped running. I took the bus to school." },
    retellAgain: { text: "本来想坐公交车，结果公交车改道了。最后我坐地铁去了学校。", pinyin: "Běnlái xiǎng zuò gōngjiāochē, jiéguǒ gōngjiāochē gǎidào le. Zuìhòu wǒ zuò dìtiě qù le xuéxiào.", meaning: "I planned to take the bus, but it was diverted. I took the subway to school." },
    venue: { text: "学校通知：原定三点，现改为四点。", pinyin: "Xuéxiào tōngzhī: yuándìng sān diǎn, xiàn gǎi wéi sì diǎn.", meaning: "School notice. Originally three, now four." },
    venueAgain: { text: "学校通知：原定四点，现改为五点。", pinyin: "Xuéxiào tōngzhī: yuándìng sì diǎn, xiàn gǎi wéi wǔ diǎn.", meaning: "School notice. Originally four, now five." },
    quote: { text: "五杯咖啡总共六十元，五杯水二十五元。", pinyin: "Wǔ bēi kāfēi zǒnggòng liùshí yuán, wǔ bēi shuǐ èrshíwǔ yuán.", meaning: "Five coffees cost sixty yuan. Five waters cost twenty-five." },
    quoteAgain: { text: "五杯茶总共五十五元，五杯水二十五元。", pinyin: "Wǔ bēi chá zǒnggòng wǔshíwǔ yuán, wǔ bēi shuǐ èrshíwǔ yuán.", meaning: "Five teas cost fifty-five yuan. Five waters cost twenty-five." },
    clarify: { text: "麻烦您确认一下，四点能进教室吗？", pinyin: "Máfan nín quèrèn yíxià, sì diǎn néng jìn jiàoshì ma?", meaning: "Could you confirm whether we can enter the room at four?" },
    clarifyAgain: { text: "麻烦您确认一下，五点能进教室吗？", pinyin: "Máfan nín quèrèn yíxià, wǔ diǎn néng jìn jiàoshì ma?", meaning: "Could you confirm whether we can enter the room at five?" },
    compare: { text: "咖啡超过预算，水更便宜。我建议订水。", pinyin: "Kāfēi chāoguò yùsuàn, shuǐ gèng piányi. Wǒ jiànyì dìng shuǐ.", meaning: "Coffee exceeds the budget. Water is cheaper. I suggest ordering water." },
    compareAgain: { text: "茶超过预算，水更便宜。我建议订水。", pinyin: "Chá chāoguò yùsuàn, shuǐ gèng piányi. Wǒ jiànyì dìng shuǐ.", meaning: "Tea exceeds the budget. Water is cheaper. I suggest ordering water." },
    concern: { text: "我担心大家会迟到。", pinyin: "Wǒ dānxīn dàjiā huì chídào.", meaning: "I’m worried everyone will be late." },
    concernAgain: { text: "有人不能坐地铁。", pinyin: "Yǒu rén bù néng zuò dìtiě.", meaning: "Someone can’t take the subway." },
    plan: { text: "我理解你的顾虑。我们提前出发，坐公交车。", pinyin: "Wǒ lǐjiě nǐ de gùlǜ. Wǒmen tíqián chūfā, zuò gōngjiāochē.", meaning: "I understand. Let’s leave early and take the bus." },
    planAgain: { text: "我理解你的顾虑。我们提前出发，坐公交车吧。", pinyin: "Wǒ lǐjiě nǐ de gùlǜ. Wǒmen tíqián chūfā, zuò gōngjiāochē ba.", meaning: "I understand. Let’s leave early and take the bus." },
    group: { text: "大家四点学校见！请提前出发。", pinyin: "Dàjiā sì diǎn xuéxiào jiàn! Qǐng tíqián chūfā.", meaning: "See you at school at four! Please leave early." },
    groupAgain: { text: "大家五点学校见！请提前出发，坐公交车。", pinyin: "Dàjiā wǔ diǎn xuéxiào jiàn! Qǐng tíqián chūfā, zuò gōngjiāochē.", meaning: "See you at school at five! Please leave early and take the bus." },
    formal: { text: "您好，麻烦您确认四点的安排。谢谢！", pinyin: "Nín hǎo, máfan nín quèrèn sì diǎn de ānpái. Xièxie!", meaning: "Hello. Please confirm the four o’clock arrangements. Thank you." },
    formalAgain: { text: "您好，麻烦您确认五点的安排。谢谢！", pinyin: "Nín hǎo, máfan nín quèrèn wǔ diǎn de ānpái. Xièxie!", meaning: "Hello. Please confirm the five o’clock arrangements. Thank you." },
    report: { text: "因为地铁停运，我们改坐公交车。下次要提前核实路线。", pinyin: "Yīnwèi dìtiě tíngyùn, wǒmen gǎi zuò gōngjiāochē. Xià cì yào tíqián héshí lùxiàn.", meaning: "We changed to the bus because the subway stopped. Next time we should verify the route early." },
    reportAgain: { text: "因为公交车改道，我们提前出发。下次要提前核实时间。", pinyin: "Yīnwèi gōngjiāochē gǎidào, wǒmen tíqián chūfā. Xià cì yào tíqián héshí shíjiān.", meaning: "The bus took a detour, so we left early. Next time we should verify the time in advance." },
};

function messageDetails(id: string, variant: number): Prompt["details"] {
    const hour = variant ? ["五点", "5点", "5:00", "17:00", "十七点"] : ["四点", "4点", "4:00", "16:00", "十六点"];
    const time = { label: variant ? "five o’clock" : "four o’clock", forms: hour };
    const school = { label: "the school", forms: ["学校", "校门", "校园"] };
    if (id === "group") return [
        time, school,
        { label: "the group", forms: ["大家", "各位", "你们", "同学", "朋友们", "我们", "全体", "一起"] },
        { label: "the next action", forms: variant ? ["公交车", "公交", "巴士"] : ["提前", "早点", "早一点", "早点儿", "早些"] },
    ];
    if (id === "formal") return [
        time, { label: "a polite request for confirmation", forms: ["确认", "核实", "告诉我", "可以吗", "能否"] },
        { label: "a respectful greeting or request", forms: ["您", "请", "麻烦", "您好"] },
    ];
    if (id === "update") return [
        time, school,
        { label: "the reason for the change", forms: variant ? ["改道", "绕行", "绕路"] : ["停运", "停了", "不开", "没有地铁"] },
        { label: "the new route", forms: variant ? ["地铁"] : ["公交", "巴士", "公共汽车"] },
    ];
    if (id === "report") return [
        { label: "the disruption", forms: variant ? ["改道", "绕行", "绕路"] : ["停运", "停了", "不开", "没有地铁"] },
        { label: "what the group did", forms: variant ? ["提前", "早出发", "早走"] : ["公交", "巴士", "公共汽车"] },
        { label: "the next action", forms: ["下次", "以后", "下一步", "今后", "将来"] },
    ];
}

function task(id: string, skill: Task["skill"], review: string, cues: [string, string], models: [string, string], audio?: [string, string]): Task {
    const checklist = skill === "speaking"
        ? ["I answered the speaker.", "I checked the tones.", "My phrasing was clear."]
        : skill === "handwriting"
            ? ["I wrote the right detail.", "I checked the order.", "I included punctuation."]
            : undefined;
    return {
        id, skill, review, checklist,
        prompts: models.map((model, i) => ({
            cue: cues[i]!, model, audio: audio?.[i], hint: "Check the person, time or place in the prompt.",
            details: skill === "typing" ? messageDetails(id, i) : undefined,
            checklist: skill === "typing" && id !== "message"
                ? [
                        ...messageDetails(id, i)!.map(item => "I checked " + item.label + "."),
                        id === "formal" ? "I addressed the organizer respectfully." : "My wording suits the reader.",
                    ]
                : undefined,
            alternatives: id === "message" ? [model + "Short"] : undefined,
            mistake: "Compare the detail you gave with the requested one. Try the changed version.",
            feedback: "Compare your response with the model and check that the key facts match.",
        })),
    };
}

function identify(id: string, review: string, models: [string, string], question: string, choices: [string, string], audio = true): Task {
    return {
        id, skill: audio ? "listening" : "recognition", review,
        prompts: models.map((model, i) => ({
            cue: question, model, audio: audio ? model : undefined, choices, expected: choices[i]!,
            feedback: finalExamples[model]!.meaning, hint: "Look for the changed detail.", mistake: "Check the relevant word again.",
        })),
    };
}

export const finals: Record<string, LessonContent> = {
    "beginner-final": {
        role: "Classmate", situation: "Meet a student at a café, then find your way to class.",
        introduced: [], recalled: ["hello", "name", "come-from", "like", "tea", "water", "meet"], models: [],
        explanation: "Use what you know. Ask for a refresher whenever you need one.",
        tasks: [
            identify("name", "name", ["nameOne", "nameTwo"], "Which surname do you hear?", ["Wang", "Li"]),
            task("origin", "speaking", "come-from", ["Say you’re from China.", "Say you’re from the US."], ["origin", "unitedStates"], ["ask-about-origins-first", "ask-about-origins-first"]),
            task("preference", "speaking", "like", ["Ask if they like tea.", "Ask if they like coffee."], ["preference", "coffeePreference"]),
            identify("menu", "price", ["menuOne", "menuTwo"], "How much does the tea cost?", ["Five yuan", "Six yuan"], false),
            task("order", "speaking", "one-cup", ["Order a cup of tea.", "Order a glass of water."], ["order", "water"], ["ask", "ask"]),
            identify("directions", "turn", ["left", "right"], "Which way do you turn after going straight?", ["Left", "Right"]),
            task("write-order", "handwriting", "tea", ["Write your order for tea.", "Write the order for water."], ["order", "water"]),
            task("write-time", "handwriting", "meet", ["Write a meeting time at four.", "Write a meeting time at five."], ["four", "five"]),
            task("message", "typing", "school", ["Confirm the meeting at school at four.", "Confirm the meeting at school at five."], ["schoolFour", "schoolFive"]),
        ],
        recap: "You can meet a classmate, order a drink, follow directions and confirm a plan.",
        application: "Use those skills when the class time changes.",
    },
    "intermediate-final": {
        role: "Visitor", situation: "Your classmate changes the time and the transport service changes.",
        introduced: [], recalled: ["reschedule", "detour", "sold-out", "result"], models: ["newTime"], alternateModels: ["timeAgain"],
        explanation: "Check the revised time, find a place to meet and tell your friend what to do next.",
        tasks: [
            identify("route", "detour", ["route", "routeAgain"], "What should you take now?", ["The bus", "The subway"]),
            task("clarify", "speaking", "where", ["Ask where to meet.", "Ask which exit to use."], ["whereMeet", "whichExit"]),
            task("meeting-point", "speaking", "meet", ["Suggest meeting at school at four.", "Suggest meeting at school at five."], ["schoolFour", "schoolFive"]),
            task("substitute", "speaking", "sold-out", ["Choose the available drink.", "Change your order to the available drink."], ["water", "order"], ["sold", "soldAgain"]),
            task("note", "handwriting", "meet", ["Write the new time at four.", "Change your note to five."], ["four", "five"]),
            task("update", "typing", "reschedule", ["Explain the route change and confirm four at school.", "Explain the detour and confirm five at school."], ["revised", "revisedAgain"]),
            task("retell", "speaking", "result", ["Explain why you took the bus.", "Explain why you took the subway."], ["retell", "retellAgain"]),
            task("follow-up", "speaking", "time", ["Answer with an arrival time of four.", "Respond with an estimate of five."], ["intermediate-estimate-arrival-response", "intermediate-estimate-arrival-retry"], ["suggest-a-time-first", "suggest-a-time-first"]),
        ],
        recap: "You can clarify a change, adapt an order and explain what happened.",
        application: "Coordinate a visit when several sources disagree.",
    },
    "advanced-final": {
        role: "Organizer", situation: "The group has fifty yuan for drinks. The venue, transport provider and café send updates.",
        introduced: [], recalled: ["scheduled", "budget", "negotiate", "plan", "reflect", "tea", "thanks"], models: ["announcement", "venue", "quote"],
        alternateModels: ["announcementAgain", "venueAgain", "quoteAgain"],
        explanation: "Compare the notices and the quote. Confirm the missing detail before writing for two audiences.",
        tasks: [
            { ...identify("transport", "detour", ["route", "routeAgain"], "Which transport can the group take?", ["Bus", "Subway"]), beforeModel: true },
            {
                id: "confirm-time", skill: "recognition", review: "scheduled",
                prompts: ["venue", "venueAgain"].map((passage, index) => ({
                    model: index ? "announcementAgain" : "announcement", passage,
                    cue: "The school sent the second notice later. Which time should the group use?",
                    choices: index ? ["Four", "Five"] : ["Three", "Four"],
                    expected: index ? "Five" : "Four",
                    hint: "Look for 现改为 in the latest notice.",
                    feedback: index ? "The school moved the start from four to five." : "The school moved the start from three to four.",
                    mistake: "原定 introduces the original time. Use the time after 现改为.",
                })),
            },
            task("ask", "speaking", "whether", ["Confirm access at four.", "Confirm access at five."], ["clarify", "clarifyAgain"]),
            task("compare", "speaking", "budget", ["Compare coffee with water and recommend one.", "Compare tea with water and recommend one."], ["compare", "compareAgain"], ["quote", "quoteAgain"]),
            task("negotiate", "speaking", "plan", ["Acknowledge the concern and revise the plan.", "Adapt the transport plan."], ["plan", "planAgain"], ["concern", "concernAgain"]),
            task("group", "typing", "meet", ["Tell the group to meet at school at four and leave early.", "Tell the group to meet at school at five and take the bus."], ["group", "groupAgain"]),
            task("formal", "typing", "polite-you", ["Ask the organizer to confirm four politely.", "Ask for confirmation of five."], ["formal", "formalAgain"]),
            task("report", "typing", "reflect", ["Explain the change, reason and next action.", "Report the bus detour and your next action."], ["report", "reportAgain"]),
        ],
        recap: "You can reconcile sources, negotiate a change and write for two audiences.",
        application: "Revisit the task with new times and a different transport disruption.",
    },
};
