import type { Chapter, Level, Unit } from "../types/learning.ts";

export const course = { id: "mandarin", version: "2026.1", title: "Mandarin" };
export const levels: Level[] = ["beginner", "intermediate", "advanced"];
export const scenarios = {
    classmate: "Meet a classmate",
    photo: "Share a photo",
    meetup: "Arrange a meetup",
    cafe: "Order at a café",
    gift: "Buy a gift",
    visit: "Visit a friend",
};

export const foundations: Chapter[] = [
    { id: "meet-mandarin", title: "Meet Mandarin", goal: "Recognize a greeting and answer aloud." },
    { id: "read-a-syllable", title: "Read a syllable", goal: "Match a spoken syllable to its pinyin." },
    { id: "hear-pitch", title: "Hear pitch", goal: "Distinguish the four tones and imitate a pitch shape." },
    { id: "link-tones", title: "Link tones", goal: "Hear the change between two third tones in a greeting." },
    { id: "first-strokes", title: "First strokes", goal: "Trace a character and reproduce it from a cue." },
    { id: "write-and-type-a-greeting", title: "Write and type a greeting", goal: "Write a greeting from memory and type it with a Chinese keyboard." },
];

export const units: Unit[] = [
    {
        id: "beginner-classmate", level: "beginner", scenario: "classmate",
        title: "First introductions", goal: "Meet a classmate and exchange names and origins.",
        chapters: [
            { id: "say-hello", title: "Say hello", goal: "Greet a classmate and ask how a friend is doing." },
            { id: "exchange-names", title: "Exchange names", goal: "Ask for a name and introduce yourself." },
            { id: "ask-about-origins", title: "Ask about origins", goal: "Ask where someone is from and answer with a place." },
        ],
    },
    {
        id: "beginner-classmate-contact", level: "beginner", scenario: "classmate",
        title: "Contact details", goal: "Stay in touch by exchanging phone numbers.",
        chapters: [
            { id: "count-and-say-digits", title: "Count and say digits", goal: "Count to 99 and say a phone number digit by digit." },
            { id: "ask-about-age", title: "Ask about age", goal: "Ask an adult or a child their age." },
            { id: "exchange-numbers", title: "Exchange numbers", goal: "Exchange numbers and confirm a changed digit." },
        ],
    },
    {
        id: "beginner-photo", level: "beginner", scenario: "photo",
        title: "Family and pets", goal: "Share a photo and ask about a favorite animal.",
        chapters: [
            { id: "introduce-family", title: "Introduce family", goal: "Introduce a relative and a friend in a photo." },
            { id: "describe-pets", title: "Describe pets", goal: "Say which pets you have and how many." },
            { id: "ask-about-likes", title: "Ask about likes", goal: "Ask about a favorite animal and follow up." },
        ],
    },
    {
        id: "beginner-meetup", level: "beginner", scenario: "meetup",
        title: "A time and place", goal: "Agree on a day, time and meeting place.",
        chapters: [
            { id: "choose-a-day", title: "Choose a day", goal: "Choose a day and distinguish a date from a weekday." },
            { id: "suggest-a-time", title: "Suggest a time", goal: "Suggest a time and recognize a half hour." },
            { id: "confirm-the-plan", title: "Confirm the plan", goal: "Confirm a meeting time and place in writing." },
        ],
    },
    {
        id: "beginner-cafe", level: "beginner", scenario: "cafe",
        title: "A café order", goal: "Order food and a drink and check the order.",
        chapters: [
            { id: "ordering-a-drink", title: "Ordering a drink", goal: "Order a drink and answer a café question." },
            { id: "add-food", title: "Add food", goal: "Add food and specify the number of servings." },
            { id: "check-an-order", title: "Check an order", goal: "Confirm a drink and correct a quantity." },
        ],
    },
    {
        id: "beginner-gift", level: "beginner", scenario: "gift",
        title: "A gift", goal: "Choose a gift and check how much it costs.",
        chapters: [
            { id: "point-to-an-item", title: "Point to an item", goal: "Point out a book or a cup using its counter." },
            { id: "ask-the-price", title: "Ask the price", goal: "Ask the price and match it to a label." },
            { id: "choose-a-quantity", title: "Choose a quantity", goal: "Choose two gifts and check the total." },
        ],
    },
    {
        id: "beginner-directions-route", level: "beginner", scenario: "visit",
        title: "The way to a friend", goal: "Find the station and choose how to travel.",
        chapters: [
            { id: "find-a-place", title: "Find a place", goal: "Ask where the station is and recognize a nearby place." },
            { id: "follow-directions", title: "Follow directions", goal: "Follow a sequence of turns." },
            { id: "choose-transport", title: "Choose transport", goal: "Choose transport and explain how to get there." },
        ],
    },
    {
        id: "beginner-visit", level: "beginner", scenario: "visit",
        title: "Plans for a visit", goal: "Plan a visit around classes and travel.",
        chapters: [
            { id: "describe-a-routine", title: "Describe a routine", goal: "Describe a daily routine in order." },
            { id: "say-what-you-can-do", title: "Say what you can do", goal: "Explain what you know how to do and when you can come." },
            { id: "agree-on-the-visit", title: "Agree on the visit", goal: "Agree on a visit with a time, route and destination." },
        ],
    },
    {
        id: "intermediate-classmate", level: "intermediate", scenario: "classmate",
        title: "A shared interest", goal: "Introduce a partner and explain a shared interest.",
        chapters: [
            { id: "intermediate-find-common-ground", title: "Find common ground", goal: "Find a common interest with a new classmate." },
            { id: "intermediate-ask-about-experience", title: "Ask about experience", goal: "Ask about a past trip and share an experience." },
            { id: "intermediate-explain-a-reason", title: "Explain a reason", goal: "Explain why you joined a language group." },
            { id: "intermediate-introduce-a-partner", title: "Introduce a partner", goal: "Ask permission and introduce a partner’s goal." },
        ],
    },
    {
        id: "intermediate-classmate-contact", level: "intermediate", scenario: "classmate",
        title: "A corrected contact", goal: "Clarify a name or number and send the correction.",
        chapters: [
            { id: "intermediate-check-what-you-heard", title: "Check what you heard", goal: "Ask someone to repeat a number more slowly." },
            { id: "intermediate-clarify-a-name", title: "Clarify a name", goal: "Check which character a name uses." },
            { id: "intermediate-confirm-a-correction", title: "Confirm a correction", goal: "Distinguish two details and correct a mistake." },
            { id: "intermediate-send-an-update", title: "Send an update", goal: "Send corrected details and check that they arrived." },
        ],
    },
    {
        id: "intermediate-photo", level: "intermediate", scenario: "photo",
        title: "A changing family photo", goal: "Describe how a pet has changed over time.",
        chapters: [
            { id: "intermediate-describe-what-is-happening", title: "Describe what is happening", goal: "Describe what a pet is doing in a photograph." },
            { id: "intermediate-compare-two-photos", title: "Compare two photos", goal: "Compare two pets in different photographs." },
            { id: "intermediate-describe-a-change", title: "Describe a change", goal: "Explain how a pet has grown or changed." },
            { id: "intermediate-tell-the-story", title: "Tell the story", goal: "Tell the story of a move and who cared for the pet." },
        ],
    },
    {
        id: "intermediate-meetup", level: "intermediate", scenario: "meetup",
        title: "A delayed class", goal: "Reschedule a meeting after class runs late.",
        chapters: [
            { id: "intermediate-identify-the-conflict", title: "Identify the conflict", goal: "Identify a conflict in a class schedule." },
            { id: "intermediate-explain-a-delay", title: "Explain a delay", goal: "Give a reason for arriving late." },
            { id: "intermediate-suggest-a-new-time", title: "Suggest a new time", goal: "Offer a choice of new meeting times." },
            { id: "intermediate-confirm-the-outcome", title: "Confirm the outcome", goal: "Confirm the revised plan in a message." },
        ],
    },
    {
        id: "intermediate-cafe", level: "intermediate", scenario: "cafe",
        title: "A sold-out drink", goal: "Find a substitute when the tea sells out.",
        chapters: [
            { id: "intermediate-understand-what-is-available", title: "Understand what is available", goal: "Check which drinks sold out and what remains." },
            { id: "intermediate-ask-about-alternatives", title: "Ask about alternatives", goal: "Ask about a substitute for an unavailable drink." },
            { id: "intermediate-specify-a-preference", title: "Specify a preference", goal: "Request a drink with less sugar or no ice." },
            { id: "intermediate-check-the-new-order", title: "Check the new order", goal: "Check the revised order and its price." },
        ],
    },
    {
        id: "intermediate-gift", level: "intermediate", scenario: "gift",
        title: "A gift exchange", goal: "Exchange a gift and settle the price difference.",
        chapters: [
            { id: "intermediate-explain-the-problem", title: "Explain the problem", goal: "Tell the seller why a gift does not fit." },
            { id: "intermediate-compare-choices", title: "Compare choices", goal: "Compare two replacements by color and cost." },
            { id: "intermediate-request-an-exchange", title: "Request an exchange", goal: "Ask to exchange a gift and show the receipt." },
            { id: "intermediate-confirm-the-terms", title: "Confirm the terms", goal: "Read the exchange terms and confirm the difference." },
        ],
    },
    {
        id: "intermediate-directions-route", level: "intermediate", scenario: "visit",
        title: "A detour", goal: "Find a new route and report the delay.",
        chapters: [
            { id: "intermediate-interpret-a-notice", title: "Interpret a notice", goal: "Identify a service change and its cause in a notice." },
            { id: "intermediate-ask-for-directions", title: "Ask for directions", goal: "Ask how to reach a landmark on foot." },
            { id: "intermediate-explain-a-transfer", title: "Explain a transfer", goal: "Explain a transfer and choose an exit." },
            { id: "intermediate-estimate-arrival", title: "Estimate arrival", goal: "Estimate arrival after a detour." },
        ],
    },
    {
        id: "intermediate-visit", level: "intermediate", scenario: "visit",
        title: "A revised visit", goal: "Agree on a visit and report what changed.",
        chapters: [
            { id: "intermediate-describe-a-routine", title: "Describe a routine", goal: "Describe what you do each week." },
            { id: "intermediate-talk-about-ability", title: "Talk about ability", goal: "Compare a learned skill with how well you do it." },
            { id: "intermediate-negotiate-a-plan", title: "Negotiate a plan", goal: "Balance two preferences and agree on a plan." },
            { id: "intermediate-report-what-happened", title: "Report what happened", goal: "Report the original plan and what happened instead." },
        ],
    },
    {
        id: "advanced-classmate", level: "advanced", scenario: "classmate",
        title: "A guest interview", goal: "Interview a guest and introduce them to a group.",
        chapters: [
            { id: "advanced-interview-a-guest", title: "Interview a guest", goal: "Ask a guest about their experience politely." },
            { id: "advanced-follow-up-on-a-story", title: "Follow up on a story", goal: "Follow up on a detail in a story." },
            { id: "advanced-report-a-viewpoint", title: "Report a viewpoint", goal: "Distinguish a reported opinion from a verified fact." },
            { id: "advanced-introduce-the-guest", title: "Introduce the guest", goal: "Adapt a spoken introduction for an event page." },
        ],
    },
    {
        id: "advanced-classmate-contact", level: "advanced", scenario: "classmate",
        title: "A conflicting announcement", goal: "Reconcile two notices and share the correction.",
        chapters: [
            { id: "advanced-reconcile-two-versions", title: "Reconcile two versions", goal: "Identify conflicting contact details in two notices." },
            { id: "advanced-ask-for-clarification", title: "Ask for clarification", goal: "Ask an organizer to verify a specific detail." },
            { id: "advanced-correct-a-misunderstanding", title: "Correct a misunderstanding", goal: "Record the correction and identify the official version." },
            { id: "advanced-adjust-the-tone", title: "Adjust the tone", goal: "Rewrite a formal notice for a group chat." },
        ],
    },
    {
        id: "advanced-photo", level: "advanced", scenario: "photo",
        title: "Pet adoption", goal: "Weigh the responsibilities of adopting a pet.",
        chapters: [
            { id: "advanced-identify-priorities", title: "Identify priorities", goal: "Identify the responsibilities of adopting a pet." },
            { id: "advanced-compare-viewpoints", title: "Compare viewpoints", goal: "Compare two accounts of pet ownership." },
            { id: "advanced-discuss-consequences", title: "Discuss consequences", goal: "Explain why a proposed solution might fail." },
            { id: "advanced-make-a-recommendation", title: "Make a recommendation", goal: "Recommend an option and respond to a concern." },
        ],
    },
    {
        id: "advanced-meetup", level: "advanced", scenario: "meetup",
        title: "A group schedule", goal: "Negotiate a meeting time that works for the group.",
        chapters: [
            { id: "advanced-read-conditions", title: "Read conditions", goal: "Identify a deadline and conditions for rescheduling." },
            { id: "advanced-compare-schedules", title: "Compare schedules", goal: "Compare schedules against a venue restriction." },
            { id: "advanced-negotiate-a-change", title: "Negotiate a change", goal: "Propose a compromise and acknowledge a concern." },
            { id: "advanced-confirm-responsibilities", title: "Confirm responsibilities", goal: "Confirm the decision and assign follow-up work." },
        ],
    },
    {
        id: "advanced-cafe", level: "advanced", scenario: "cafe",
        title: "A group order", goal: "Meet a budget and deadline for a group order.",
        chapters: [
            { id: "advanced-gather-requirements", title: "Gather requirements", goal: "Find the group’s priorities, budget and deadline." },
            { id: "advanced-clarify-a-substitution", title: "Clarify a substitution", goal: "Ask about the price and timing of a substitute." },
            { id: "advanced-weigh-tradeoffs", title: "Weigh tradeoffs", goal: "Justify a choice between two orders." },
            { id: "advanced-resolve-a-disagreement", title: "Resolve a disagreement", goal: "Resolve a disagreement and confirm the revised order." },
        ],
    },
    {
        id: "advanced-gift", level: "advanced", scenario: "gift",
        title: "A delivery error", goal: "Use a policy and an order record to resolve a delivery error.",
        chapters: [
            { id: "advanced-describe-the-problem", title: "Describe the problem", goal: "Compare a delivered item with the original order." },
            { id: "advanced-interpret-the-terms", title: "Interpret the terms", goal: "Identify a return deadline, exception and shipping cost." },
            { id: "advanced-ask-for-a-remedy", title: "Ask for a remedy", goal: "Request a remedy using evidence from the order." },
            { id: "advanced-respond-to-a-counteroffer", title: "Respond to a counteroffer", goal: "Address a counteroffer and negotiate a solution." },
        ],
    },
    {
        id: "advanced-directions-route", level: "advanced", scenario: "visit",
        title: "A disrupted route", goal: "Interpret a disruption and recommend a route.",
        chapters: [
            { id: "advanced-interpret-an-announcement", title: "Interpret an announcement", goal: "Identify a disruption and the expected restart." },
            { id: "advanced-assess-the-information", title: "Assess the information", goal: "Separate estimates from confirmed information." },
            { id: "advanced-recommend-a-route", title: "Recommend a route", goal: "Recommend a route using travel time and detours." },
            { id: "advanced-brief-the-visitor", title: "Brief the visitor", goal: "Give a visitor a backup plan." },
        ],
    },
    {
        id: "advanced-visit", level: "advanced", scenario: "visit",
        title: "Hosting a visit", goal: "Host visitors, adapt to a change and report back.",
        chapters: [
            { id: "advanced-build-a-plan", title: "Build a plan", goal: "Prioritize activities and accommodate the visitors." },
            { id: "advanced-handle-an-interruption", title: "Handle an interruption", goal: "Revise the plan after a last-minute interruption." },
            { id: "advanced-reflect-on-the-outcome", title: "Reflect on the outcome", goal: "Explain the outcome and suggest an improvement." },
            { id: "advanced-respond-to-feedback", title: "Respond to feedback", goal: "Respond to feedback and revise for an absent reader." },
        ],
    },
];

export const finalTasks: Record<Level, Chapter> = {
    beginner: { id: "beginner-final", title: "Meet at the café", goal: "Introduce yourself, order and confirm a meeting." },
    intermediate: { id: "intermediate-final", title: "Change the visit", goal: "Clarify a change and explain the revised plan." },
    advanced: { id: "advanced-final", title: "Coordinate a group visit", goal: "Resolve conflicting information and write for two audiences." },
};

export const chapters = levels.flatMap((level) => {
    const practical = units.filter(unit => unit.level === level).flatMap((unit, unitIndex) =>
        unit.chapters.map((chapter, index) => ({
            ...chapter, unitId: unit.id, position: `${unitIndex + 1}.${index + 1}`,
        })));
    const first = level === "beginner"
        ? foundations.map((chapter, index) => ({ ...chapter, unitId: "foundations", position: `F${index + 1}` }))
        : [];
    const final = { ...finalTasks[level], unitId: `${level}-final`, position: "Final" };
    return [...first, ...practical, final].map(chapter => ({ ...chapter, level }));
});

export const lessonMap = chapters.map((chapter, index) => ({
    ...chapter,
    prerequisiteId: chapters[index - 1]?.id,
    nextId: chapters[index + 1]?.id,
}));
export const chapterById = Object.fromEntries(lessonMap.map(chapter => [chapter.id, chapter]));

export const handwriting = {
    "foundations": "一人口日你好",
    "beginner-classmate": "我吗叫名字王是中国",
    "beginner-classmate-contact": "二三四五六七八九十岁",
    "beginner-photo": "家的有没猫狗喜欢",
    "beginner-meetup": "今明天月号星点半们见",
    "beginner-cafe": "想要杯茶吃米饭两喝水",
    "beginner-gift": "这那个多少钱买",
    "beginner-directions-route": "在哪里左右去车",
    "beginner-visit": "学校会能来",
};
