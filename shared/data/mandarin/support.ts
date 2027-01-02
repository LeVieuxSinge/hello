import type { Phrase } from "../../types/learning.ts";

// Short expressions the speaker needs in the reply but which the opening turns do not model.
const expressions: Record<string, [string, string, string]> = {
    "follow-directions": ["左边、右边", "zuǒbian, yòubian", "the left side, the right side"],
    "agree-on-the-visit": ["谢谢", "xièxie", "thank you"],
    "intermediate-find-common-ground": ["练习中文", "liànxí Zhōngwén", "practice Chinese"],
    "intermediate-check-what-you-heard": ["请再说", "qǐng zài shuō", "please say it again"],
    "intermediate-clarify-a-name": ["请问", "qǐngwèn", "excuse me, may I ask"],
    "intermediate-describe-a-change": ["尾巴", "wěiba", "tail"],
    "intermediate-tell-the-story": ["跟哥哥住", "gēn gēge zhù", "live with an older brother"],
    "intermediate-ask-about-alternatives": ["换成", "huàn chéng", "change to"],
    "intermediate-explain-the-problem": ["这件衣服", "zhè jiàn yīfu", "this item of clothing"],
    "advanced-interview-a-guest": ["自己的经历、刚才提到、当时", "zìjǐ de jīnglì, gāngcái tídào, dāngshí", "one’s own experience, just mentioned, at the time"],
    "advanced-reconcile-two-versions": ["麻烦您确认", "máfan nín quèrèn", "please confirm"],
    "advanced-introduce-the-guest": ["教中文、参加活动", "jiāo Zhōngwén, cānjiā huódòng", "teach Chinese, join an activity"],
    "advanced-ask-for-clarification": ["麻烦您确认一下", "máfan nín quèrèn yíxià", "could you please confirm"],
    "advanced-correct-a-misunderstanding": ["以通知为准", "yǐ tōngzhī wéi zhǔn", "use the notice as the authority"],
    "advanced-adjust-the-tone": ["疑问、问题", "yíwèn, wèntí", "doubts, questions"],
    "advanced-identify-priorities": ["谁", "shéi", "who"],
    "advanced-compare-viewpoints": ["既需要时间，又需要耐心", "jì xūyào shíjiān, yòu xūyào nàixīn", "requires both time and patience"],
    "advanced-discuss-consequences": ["即使有空，也未必能来", "jíshǐ yǒu kòng, yě wèibì néng lái", "even with time free, they may still be unable to come"],
    "advanced-make-a-recommendation": ["考虑到、愿意帮忙、商量", "kǎolǜ dào, yuànyì bāngmáng, shāngliang", "considering, willing to help, discuss"],
    "advanced-compare-schedules": ["除非……否则……", "chúfēi … fǒuzé …", "unless … otherwise …"],
    "advanced-negotiate-a-change": ["我理解", "wǒ lǐjiě", "I understand"],
    "advanced-gather-requirements": ["具体要求、半小时内、包括运费", "jùtǐ yāoqiú, bàn xiǎoshí nèi, bāokuò yùnfèi", "specific requirements, within half an hour, include delivery"],
    "advanced-clarify-a-substitution": ["另外收费", "lìngwài shōufèi", "charge an extra fee"],
    "advanced-weigh-tradeoffs": ["与其等、时间不够", "yǔqí děng, shíjiān bú gòu", "rather than waiting, there is insufficient time"],
    "advanced-resolve-a-disagreement": ["您的意思是、可以接受、总价和时间", "nín de yìsi shì, kěyǐ jiēshòu, zǒngjià hé shíjiān", "do you mean, acceptable, total price and time"],
    "advanced-describe-the-problem": ["与订单不符、按订单", "yǔ dìngdān bù fú, àn dìngdān", "differs from the order, according to the order"],
    "advanced-interpret-the-terms": ["七天内", "qī tiān nèi", "within seven days"],
    "advanced-ask-for-a-remedy": ["按订单", "àn dìngdān", "according to the order"],
    "advanced-respond-to-a-counteroffer": ["尽管有退款，仍然需要、可以看到", "jǐnguǎn yǒu tuìkuǎn, réngrán xūyào, kěyǐ kàn dào", "still need it despite the refund, you can see"],
    "advanced-interpret-an-announcement": ["临时关闭", "línshí guānbì", "temporarily closed"],
    "advanced-recommend-a-route": ["相比之下更快", "xiāngbǐ zhī xià gèng kuài", "faster by comparison"],
    "advanced-brief-the-visitor": ["万一、以防", "wànyī, yǐfáng", "in case, as a precaution"],
    "advanced-reflect-on-the-outcome": ["及时调整", "jíshí tiáozhěng", "adjust in time"],
    "advanced-respond-to-feedback": ["感谢你的建议", "gǎnxiè nǐ de jiànyì", "thank you for your suggestion"],
    "advanced-final": ["进教室、超过预算", "jìn jiàoshì, chāoguò yùsuàn", "enter the classroom, exceed the budget"],
};

export function prepareReply(id: string): Phrase[] {
    const item = expressions[id];
    if (!item) return [];
    const [text, pinyin, meaning] = item;
    return [{ text, pinyin, meaning }];
}

export const characterParts: Record<string, string> = {
    你: "The person component 亻 sits to the left of 尔.",
    好: "Place 女 on the left and 子 on the right.",
    吗: "A small 口 sits beside 马, which supplies the sound.",
    叫: "Start with the small 口 on the left, then write 丩.",
    名: "Write 夕 above 口.",
    字: "Write the roof 宀 above 子.",
    国: "Start the outer frame, write 玉 inside, then close the bottom.",
    家: "Start with the roof 宀, then add 豕 underneath.",
    猫: "Start with 犭 on the left. Write 苗 on the right.",
    狗: "Start with 犭 on the left. Write 句 on the right.",
    明: "Put 日 beside 月.",
    星: "Put 日 above 生.",
    想: "Write 相 above 心.",
    杯: "The wood component 木 sits to the left of 不.",
    茶: "Start with 艹, then write 人 and the lower strokes.",
    饭: "Write the food component 饣 before 反.",
    喝: "Start with 口, then write 曷.",
    钱: "Write the metal component 钅 before 戋.",
    哪: "Add a small 口 on the left of 那.",
    校: "Write 木 on the left and 交 on the right.",
};
