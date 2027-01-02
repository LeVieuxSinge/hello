import type { LessonContent, Phrase, Task, Unit } from "../../types/learning.ts";

type Line = [text: string, pinyin: string, meaning: string];
type Pair = [Line, Line];

interface UnitWork {
    beginner: string;
    recall: string;
    source: Pair;
    question: string;
    note: Pair;
    report: Pair;
    audience: string;
    conversation: Pair;
    evidence: Line;
    decision: string;
    checks: [string, string, string, string][];
    options: [string, string];
    reason: string;
    followUp: Pair;
    revision: Pair;
    reader: string;
    focus: string;
}

export const unitWork: Record<string, UnitWork> = {
    "classmate": {
        beginner: "exchange-names", recall: "Introduce yourself to a new classmate. What would you say to give your name?",
        source: [
            ["我叫王一。我来自北京，喜欢音乐。", "Wǒ jiào Wáng Yī. Wǒ láizì Běijīng, xǐhuan yīnyuè.", "Wang Yi is from Beijing and likes music."],
            ["我姓李。我来自美国，喜欢学习中文。", "Wǒ xìng Lǐ. Wǒ láizì Měiguó, xǐhuan xuéxí Zhōngwén.", "Li is from the US and enjoys learning Chinese."],
        ],
        question: "Which introduction matches the student’s profile?",
        note: [
            ["我叫王一。", "Wǒ jiào Wáng Yī.", "My name is Wang Yi."],
            ["我叫王二。", "Wǒ jiào Wáng Èr.", "My name is Wang Er."],
        ],
        report: [
            ["他叫王一，来自北京。他对音乐感兴趣，也想练习中文。", "Tā jiào Wáng Yī, láizì Běijīng. Tā duì yīnyuè gǎn xìngqù, yě xiǎng liànxí Zhōngwén.", "His name is Wang Yi. He’s from Beijing. He likes music and wants to practice Chinese."],
            ["她姓李，来自美国。她想去中国，所以每天练习中文。", "Tā xìng Lǐ, láizì Měiguó. Tā xiǎng qù Zhōngguó, suǒyǐ měitiān liànxí Zhōngwén.", "Her surname is Li. She’s from the US. She wants to visit China, so she practices Chinese daily."],
        ],
        audience: "Introduce your partner to the class. Connect their background with a goal.",
        conversation: [
            ["主持人：您为什么学中文？\n嘉宾：我想跟同学交流。\n主持人：您在哪儿学过中文？\n嘉宾：我在北京学过，也在家练习过。", "Zhǔchírén: Nín wèishénme xué Zhōngwén? Jiābīn: Wǒ xiǎng gēn tóngxué jiāoliú. Zhǔchírén: Nín zài nǎr xué guo Zhōngwén? Jiābīn: Wǒ zài Běijīng xué guo, yě zài jiā liànxí guo.", "The guest learned Chinese in Beijing and at home to talk with classmates."],
            ["主持人：您去过北京吗？\n嘉宾：去过，但我在那里工作，没上过课。\n主持人：那您在哪儿学的中文？\n嘉宾：我在家跟朋友学的。", "Zhǔchírén: Nín qù guo Běijīng ma? Jiābīn: Qù guo, dàn wǒ zài nàli gōngzuò, méi shàng guo kè. Zhǔchírén: Nà nín zài nǎr xué de Zhōngwén? Jiābīn: Wǒ zài jiā gēn péngyou xué de.", "The guest worked in Beijing and studied Chinese with a friend at home."],
        ],
        evidence: ["嘉宾曾在北京学过中文。", "Jiābīn céng zài Běijīng xué guo Zhōngwén.", "The guest studied Chinese in Beijing."],
        checks: [["the past experience", "北京", "学|学习", "工作|上班"], ["current work", "学校", "教|老师", "教|老师"], ["the future goal", "希望|想|打算", "交流|活动", "同学|学生"]],
        decision: "The event page says the guest studied in Beijing. What would you publish?",
        options: ["Keep the reference to studying in Beijing.", "Correct the study location to home."],
        reason: "A visit or a job in a city tells you little about where the guest studied. Use the guest’s account.",
        followUp: [
            ["您刚才提到在家练习，当时怎么练习？", "Nín gāngcái tídào zài jiā liànxí, dāngshí zěnme liànxí?", "You mentioned practicing at home. How did you practice then?"],
            ["您跟朋友学中文，后来去过中国吗？", "Nín gēn péngyou xué Zhōngwén, hòulái qù guo Zhōngguó ma?", "You studied with a friend. Did you later visit China?"],
        ],
        revision: [
            ["李老师曾经在北京学习中文。\n目前她在学校教中文。\n今后她希望参加更多交流活动。", "Lǐ lǎoshī céngjīng zài Běijīng xuéxí Zhōngwén. Mùqián tā zài xuéxiào jiāo Zhōngwén. Jīnhòu tā xīwàng cānjiā gèng duō jiāoliú huódòng.", "Ms Li studied Chinese in Beijing. She now teaches Chinese at school. She hopes to take part in more exchanges."],
            ["李老师曾经在北京工作。\n目前她在学校教中文。\n今后她希望认识更多同学。", "Lǐ lǎoshī céngjīng zài Běijīng gōngzuò. Mùqián tā zài xuéxiào jiāo Zhōngwén. Jīnhòu tā xīwàng rènshi gèng duō tóngxué.", "Ms Li worked in Beijing. She now teaches Chinese at school. She hopes to meet more students."],
        ],
        reader: "Write an introduction for the event page. Give the guest’s past, present work and future goal.",
        focus: "Use a respectful title and make the change from past to present clear.",
    },
    "classmate-contact": {
        beginner: "exchange-numbers", recall: "Your classmate gives a number. How do you check that you heard 2345 correctly?",
        source: [
            ["请发给我。我的号码是三九六。", "Qǐng fā gěi wǒ. Wǒ de hàomǎ shì sān jiǔ liù.", "Send it to 396."],
            ["我没收到。我的号码是三九七。", "Wǒ méi shōudào. Wǒ de hàomǎ shì sān jiǔ qī.", "The message didn’t arrive. Use 397."],
        ],
        question: "What does the text message say about the number?",
        note: [
            ["三九六", "sān jiǔ liù", "396"],
            ["三九七", "sān jiǔ qī", "397"],
        ],
        report: [
            ["刚才的号码是三九六。我发给你了，请问你收到了吗？", "Gāngcái de hàomǎ shì sān jiǔ liù. Wǒ fā gěi nǐ le, qǐngwèn nǐ shōudào le ma?", "The number was 396. I sent it to you. Did you get it?"],
            ["不是三九六，是三九七。我再发一遍，你收到了吗？", "Bú shì sān jiǔ liù, shì sān jiǔ qī. Wǒ zài fā yí biàn, nǐ shōudào le ma?", "It’s 397 rather than 396. I’ll send it again. Did you get it?"],
        ],
        audience: "Text your classmate. Give the number and check delivery.",
        conversation: [
            ["甲：通知上写着三六七。\n乙：短信说是三六九。\n甲：哪个号码对？\n乙：李老师刚确认是三六九。", "Jiǎ: Tōngzhī shang xiězhe sān liù qī. Yǐ: Duǎnxìn shuō shì sān liù jiǔ. Jiǎ: Nǎ ge hàomǎ duì? Yǐ: Lǐ lǎoshī gāng quèrèn shì sān liù jiǔ.", "The teacher confirmed 369 after two sources gave different numbers."],
            ["甲：通知上写着三六七。\n乙：短信说是三六九。\n甲：李老师确认了吗？\n乙：还没有，先别发。", "Jiǎ: Tōngzhī shang xiězhe sān liù qī. Yǐ: Duǎnxìn shuō shì sān liù jiǔ. Jiǎ: Lǐ lǎoshī quèrèn le ma? Yǐ: Hái méiyǒu, xiān bié fā.", "Neither number has been confirmed. Wait before sending."],
        ],
        evidence: ["联系电话：三六七。", "Liánxì diànhuà: sān liù qī.", "Contact number 367."],
        checks: [["the revised time", "学校", "四点|4点", "五点|5点"], ["the correction", "改|变|调整", "三点|3点", "四点|4点"], ["the contact", "李老师", "联系|问|找", "联系|问|找"]],
        decision: "The printed notice gives 367. How should the group proceed?",
        options: ["Use the confirmed number 369.", "Ask the teacher before sending anything."],
        reason: "The teacher’s confirmation determines whether the new number is ready to use.",
        followUp: [
            ["请问，三六九是李老师的号码吗？", "Qǐngwèn, sān liù jiǔ shì Lǐ lǎoshī de hàomǎ ma?", "Is 369 Ms Li’s number?"],
            ["麻烦您确认一下，哪个号码对？", "Máfan nín quèrèn yíxià, nǎ ge hàomǎ duì?", "Could you confirm which number is correct?"],
        ],
        revision: [
            ["请大家四点到学校。\n原定三点开始，现改为四点。\n如有疑问，请联系李老师。", "Qǐng dàjiā sì diǎn dào xuéxiào. Yuándìng sān diǎn kāishǐ, xiàn gǎi wéi sì diǎn. Rú yǒu yíwèn, qǐng liánxì Lǐ lǎoshī.", "Please arrive at school at four. The start moved from three to four. Contact Ms Li with questions."],
            ["大家五点学校见！\n时间从四点改到五点了。\n有问题就问李老师吧。", "Dàjiā wǔ diǎn xuéxiào jiàn! Shíjiān cóng sì diǎn gǎi dào wǔ diǎn le. Yǒu wèntí jiù wèn Lǐ lǎoshī ba.", "See you at school at five! The time moved from four to five. Ask Ms Li if you have questions."],
        ],
        reader: "Announce the change. State the new time, explain the correction and give a contact.",
        focus: "Make the opening and closing suit the reader. Use a formal notice first and a group chat on retry.",
    },
    "photo": {
        beginner: "describe-pets", recall: "You’re showing a photograph. How do you say that your family has a cat?",
        source: [
            ["这只猫以前很小，现在长大了。", "Zhè zhī māo yǐqián hěn xiǎo, xiànzài zhǎng dà le.", "The cat has grown."],
            ["这只狗正在玩，尾巴很长。", "Zhè zhī gǒu zhèngzài wán, wěiba hěn cháng.", "The dog is playing and has a long tail."],
        ],
        question: "What does the photo caption describe?",
        note: [
            ["我家有猫。", "Wǒ jiā yǒu māo.", "My family has a cat."],
            ["我家有狗。", "Wǒ jiā yǒu gǒu.", "My family has a dog."],
        ],
        report: [
            ["以前这只猫很小，现在长大了。我们搬家以后，朋友来照顾它。", "Yǐqián zhè zhī māo hěn xiǎo, xiànzài zhǎng dà le. Wǒmen bān jiā yǐhòu, péngyou lái zhàogù tā.", "The cat used to be small. It’s grown now. A friend looked after it when we moved."],
            ["这只狗以前跟哥哥住。后来我们搬家了，现在我照顾它。", "Zhè zhī gǒu yǐqián gēn gēge zhù. Hòulái wǒmen bān jiā le, xiànzài wǒ zhàogù tā.", "The dog used to live with my brother. We moved and now I care for it."],
        ],
        audience: "Write a caption for a friend. Connect the old photo with the change in care.",
        conversation: [
            ["甲：我想领养这只猫。\n乙：你每天工作到几点？\n甲：到晚上。\n乙：白天谁能照顾它？", "Jiǎ: Wǒ xiǎng lǐngyǎng zhè zhī māo. Yǐ: Nǐ měitiān gōngzuò dào jǐ diǎn? Jiǎ: Dào wǎnshang. Yǐ: Báitiān shéi néng zhàogù tā?", "A friend wants a cat but works until evening. Daytime care is uncertain."],
            ["甲：我想领养这只猫。\n乙：你白天有空吗？\n甲：我没空，妈妈答应帮忙。\n乙：那我们先问问她吧。", "Jiǎ: Wǒ xiǎng lǐngyǎng zhè zhī māo. Yǐ: Nǐ báitiān yǒu kòng ma? Jiǎ: Wǒ méi kòng, māma dāying bāngmáng. Yǐ: Nà wǒmen xiān wènwen tā ba.", "A friend’s mother has offered to help with daytime care."],
        ],
        evidence: ["家里可能有人有空。", "Jiāli kěnéng yǒu rén yǒu kòng.", "Someone in the family may be free."],
        checks: [["the friend’s situation", "你", "喜欢|想|领养", "妈妈|母亲"], ["the care issue", "白天|每天|照顾|时间", "工作|上班|没人", "商量|安排|确认"], ["the advice", "建议|最好|应该|先", "等|考虑|商量", "确认|商量|问"]],
        decision: "A family message says someone may be free. What is your next step?",
        options: ["Find out who is available during the day.", "Confirm the arrangement with the mother."],
        reason: "The first conversation leaves responsibility open. The second names someone who offered help.",
        followUp: [
            ["谁能每天照顾这只猫？", "Shéi néng měitiān zhàogù zhè zhī māo?", "Who can care for this cat every day?"],
            ["你妈妈每天都有空吗？", "Nǐ māma měitiān dōu yǒu kòng ma?", "Is your mother free every day?"],
        ],
        revision: [
            ["你很喜欢这只猫。\n可是你每天工作到晚上，白天没人照顾它。\n考虑到你的时间，我建议先等等。", "Nǐ hěn xǐhuan zhè zhī māo. Kěshì nǐ měitiān gōngzuò dào wǎnshang, báitiān méi rén zhàogù tā. Kǎolǜ dào nǐ de shíjiān, wǒ jiànyì xiān děngdeng.", "You love this cat. You work until evening and there’s no one to care for it by day. I’d wait for now."],
            ["你妈妈愿意帮忙。\n即使她有空，也需要商量每天的安排。\n我建议你先跟她确认时间。", "Nǐ māma yuànyì bāngmáng. Jíshǐ tā yǒu kòng, yě xūyào shāngliang měitiān de ānpái. Wǒ jiànyì nǐ xiān gēn tā quèrèn shíjiān.", "Your mother is willing to help. Even if she’s free, discuss the daily arrangements. Confirm the times with her first."],
        ],
        reader: "Advise your friend about adoption. Acknowledge their wish, explain the care issue and recommend a next step.",
        focus: "Make the suggestion considerate and give a concrete reason.",
    },
    "meetup": {
        beginner: "confirm-the-plan", recall: "Your friend suggests three. How would you confirm the time and place at school?",
        source: [
            ["我三点有课，四点下课。能不能改到四点？", "Wǒ sān diǎn yǒu kè, sì diǎn xiàkè. Néng bu néng gǎi dào sì diǎn?", "Class ends at four. Can we meet at four?"],
            ["我可能迟到。要不五点见？", "Wǒ kěnéng chídào. Yào bu wǔ diǎn jiàn?", "I might be late. How about five?"],
        ],
        question: "What time does your friend propose in the message?",
        note: [
            ["四点见。", "Sì diǎn jiàn.", "See you at four."],
            ["五点见。", "Wǔ diǎn jiàn.", "See you at five."],
        ],
        report: [
            ["对不起，我三点有课。那就四点在学校见。", "Duìbuqǐ, wǒ sān diǎn yǒu kè. Nà jiù sì diǎn zài xuéxiào jiàn.", "Sorry, I have class at three. Let’s meet at school at four."],
            ["对不起，我可能迟到。那就五点在学校见。", "Duìbuqǐ, wǒ kěnéng chídào. Nà jiù wǔ diǎn zài xuéxiào jiàn.", "Sorry, I might be late. Let’s meet at school at five."],
        ],
        audience: "Write to your friend. Explain the delay and confirm the new plan.",
        conversation: [
            ["甲：大家三点都有空。\n乙：老师几点到？\n甲：四点才到。\n乙：那我们三点在图书馆见吧。", "Jiǎ: Dàjiā sān diǎn dōu yǒu kòng. Yǐ: Lǎoshī jǐ diǎn dào? Jiǎ: Sì diǎn cái dào. Yǐ: Nà wǒmen sān diǎn zài túshūguǎn jiàn ba.", "Everyone is free at three, but the teacher arrives at four. The library is an option."],
            ["甲：大家三点都有空。\n乙：老师几点到？\n甲：三点就到。\n乙：那我们在教室见吧。", "Jiǎ: Dàjiā sān diǎn dōu yǒu kòng. Yǐ: Lǎoshī jǐ diǎn dào? Jiǎ: Sān diǎn jiù dào. Yǐ: Nà wǒmen zài jiàoshì jiàn ba.", "Everyone is free at three and the teacher arrives then. The classroom is an option."],
        ],
        evidence: ["老师在的时候才能用教室。", "Lǎoshī zài de shíhou cái néng yòng jiàoshì.", "The classroom is available only when a teacher is present."],
        checks: [["the time", "三点|3点", "老师", "老师"], ["the venue", "见|去|用", "图书馆", "教室"], ["the next step", "通知|告诉|联系", "我", "李老师"]],
        decision: "The notice requires a teacher in the classroom. Which plan works at three?",
        options: ["Meet in the library.", "Use the classroom."],
        reason: "The classroom is available only when the teacher is there.",
        followUp: [
            ["图书馆三点开门吗？", "Túshūguǎn sān diǎn kāi mén ma?", "Is the library open at three?"],
            ["老师三点能来吗？", "Lǎoshī sān diǎn néng lái ma?", "Can the teacher come at three?"],
        ],
        revision: [
            ["时间暂定为三点。\n老师四点才到，所以我们在图书馆见。\n由我负责通知大家。", "Shíjiān zàndìng wéi sān diǎn. Lǎoshī sì diǎn cái dào, suǒyǐ wǒmen zài túshūguǎn jiàn. Yóu wǒ fùzé tōngzhī dàjiā.", "Three is tentative. The teacher arrives at four, so we’ll meet in the library. I’ll notify everyone."],
            ["时间已确认，三点开始。\n老师三点能到，我们在教室见。\n由李老师负责通知大家。", "Shíjiān yǐ quèrèn, sān diǎn kāishǐ. Lǎoshī sān diǎn néng dào, wǒmen zài jiàoshì jiàn. Yóu Lǐ lǎoshī fùzé tōngzhī dàjiā.", "Three is confirmed. The teacher can be there, so we’ll meet in the classroom. Ms Li will notify everyone."],
        ],
        reader: "Send the organizers a plan. State the time, explain the venue and assign the next action.",
        focus: "Make the status of the time clear and name the person responsible.",
    },
    "cafe": {
        beginner: "ordering-a-drink", recall: "The server asks what you’d like. How would you order one cup of tea?",
        source: [
            ["茶卖完了。咖啡二十块，水五块。", "Chá mài wán le. Kāfēi èrshí kuài, shuǐ wǔ kuài.", "Tea is sold out. Coffee is twenty yuan and water is five."],
            ["咖啡卖完了。还剩下茶和水。", "Kāfēi mài wán le. Hái shèngxià chá hé shuǐ.", "Coffee is sold out. Tea and water remain."],
        ],
        question: "What does the café’s menu update say?",
        note: [
            ["一杯水。", "Yì bēi shuǐ.", "One glass of water."],
            ["一杯茶。", "Yì bēi chá.", "One cup of tea."],
        ],
        report: [
            ["茶卖完了，那我换咖啡吧。请少放糖，一共二十块，对吗？", "Chá mài wán le, nà wǒ huàn kāfēi ba. Qǐng shǎo fàng táng, yígòng èrshí kuài, duì ma?", "Tea is sold out, so I’ll switch to coffee. Less sugar, please. Twenty yuan in total, right?"],
            ["咖啡卖完了，那我换水吧。请不要加冰，一共五块，对吗？", "Kāfēi mài wán le, nà wǒ huàn shuǐ ba. Qǐng bú yào jiā bīng, yígòng wǔ kuài, duì ma?", "Coffee is sold out, so I’ll switch to water. No ice, please. Five yuan in total, right?"],
        ],
        audience: "Send the server your revised order. Explain the change and check the total.",
        conversation: [
            ["甲：五杯咖啡要等半小时。\n乙：我们还有多少时间？\n甲：二十分钟。\n乙：水现在能送到吗？", "Jiǎ: Wǔ bēi kāfēi yào děng bàn xiǎoshí. Yǐ: Wǒmen hái yǒu duōshao shíjiān? Jiǎ: Èrshí fēnzhōng. Yǐ: Shuǐ xiànzài néng sòng dào ma?", "Coffee takes half an hour. The group has twenty minutes and asks about water."],
            ["甲：咖啡要等半小时。\n乙：我们还有一个小时。\n甲：五杯一共四十元。\n乙：那就订咖啡吧。", "Jiǎ: Kāfēi yào děng bàn xiǎoshí. Yǐ: Wǒmen hái yǒu yí ge xiǎoshí. Jiǎ: Wǔ bēi yígòng sìshí yuán. Yǐ: Nà jiù dìng kāfēi ba.", "The group has an hour. Five coffees cost forty yuan and take half an hour."],
        ],
        evidence: ["五杯水二十五元，可以马上送到。", "Wǔ bēi shuǐ èrshíwǔ yuán, kěyǐ mǎshàng sòng dào.", "Five glasses of water cost twenty-five yuan and can arrive immediately."],
        checks: [["the order", "五杯|5杯", "水", "咖啡"], ["the constraint", "半小时|时间|分钟|预算|元", "等|不够|来不及", "预算|四十|40"], ["the request", "请|麻烦|能否|可以", "确认|时间|送", "确认|送|到"]],
        decision: "The group prefers coffee. What fits the deadline and fifty-yuan budget?",
        options: ["Choose water and confirm delivery.", "Order the five coffees as requested."],
        reason: "Compare the waiting time with the time available and check the total against the budget.",
        followUp: [
            ["五杯水能在二十分钟内送到吗？", "Wǔ bēi shuǐ néng zài èrshí fēnzhōng nèi sòng dào ma?", "Can you deliver five waters within twenty minutes?"],
            ["四十元包括运费吗？", "Sìshí yuán bāokuò yùnfèi ma?", "Does forty yuan include delivery?"],
        ],
        revision: [
            ["我们需要五杯水。\n咖啡要等半小时，时间不够。\n麻烦您确认总价和送到的时间。", "Wǒmen xūyào wǔ bēi shuǐ. Kāfēi yào děng bàn xiǎoshí, shíjiān bú gòu. Máfan nín quèrèn zǒngjià hé sòng dào de shíjiān.", "We need five waters. Coffee takes half an hour and we’re short of time. Please confirm the total and delivery time."],
            ["我们想订五杯咖啡。\n预算是五十元，四十元可以接受。\n请问，半小时内能送到吗？", "Wǒmen xiǎng dìng wǔ bēi kāfēi. Yùsuàn shì wǔshí yuán, sìshí yuán kěyǐ jiēshòu. Qǐngwèn, bàn xiǎoshí nèi néng sòng dào ma?", "We’d like five coffees. Our budget is fifty yuan, so forty works. Can you deliver within half an hour?"],
        ],
        reader: "Write to the café. Specify the order, explain your constraint and request confirmation.",
        focus: "Give the server a precise quantity and a clear delivery question.",
    },
    "gift": {
        beginner: "ask-the-price", recall: "You point to a book. How do you ask its price?",
        source: [
            ["小票：两本书，四十元。换货要补十元。", "Xiǎopiào: Liǎng běn shū, sìshí yuán. Huàn huò yào bǔ shí yuán.", "Two books cost forty yuan. An exchange costs ten more."],
            ["小票：两个杯子，二十元。换货不用补差价。", "Xiǎopiào: Liǎng ge bēizi, èrshí yuán. Huàn huò bú yòng bǔ chājià.", "Two cups cost twenty yuan. There is no extra charge for an exchange."],
        ],
        question: "Which total and exchange terms are on the receipt?",
        note: [
            ["两杯水。", "Liǎng bēi shuǐ.", "Two glasses of water."],
            ["两个茶杯。", "Liǎng ge chábēi.", "Two teacups."],
        ],
        report: [
            ["我昨天买了两本书，有小票。请问，换货要补十元吗？", "Wǒ zuótiān mǎi le liǎng běn shū, yǒu xiǎopiào. Qǐngwèn, huàn huò yào bǔ shí yuán ma?", "I bought two books yesterday and have the receipt. Does the exchange cost ten more?"],
            ["我昨天买了两个杯子。小票上说不用补差价，可以换吗？", "Wǒ zuótiān mǎi le liǎng ge bēizi. Xiǎopiào shang shuō bú yòng bǔ chājià, kěyǐ huàn ma?", "I bought two cups yesterday. The receipt says there’s no extra charge. Can I exchange them?"],
        ],
        audience: "Write to the shop. Describe the purchase and ask about the exchange.",
        conversation: [
            ["甲：我买了两本书。\n乙：您收到了什么？\n甲：两个杯子。\n乙：请把订单照片发给我。", "Jiǎ: Wǒ mǎi le liǎng běn shū. Yǐ: Nín shōudào le shénme? Jiǎ: Liǎng ge bēizi. Yǐ: Qǐng bǎ dìngdān zhàopiàn fā gěi wǒ.", "The customer received cups instead of books. The seller asks for the order photo."],
            ["甲：我买了两个杯子。\n乙：您收到了什么？\n甲：一个杯子。\n乙：我们可以补发一个。", "Jiǎ: Wǒ mǎi le liǎng ge bēizi. Yǐ: Nín shōudào le shénme? Jiǎ: Yí ge bēizi. Yǐ: Wǒmen kěyǐ bǔfā yí ge.", "One cup is missing. The seller offers to send it."],
        ],
        evidence: ["小票：两本书，两个杯子。", "Xiǎopiào: liǎng běn shū, liǎng ge bēizi.", "Receipt for two books and two cups."],
        checks: [["the order", "订单|小票|买|订", "两本书|2本书", "两个杯子|2个杯子"], ["the delivery", "收到|送来|送到", "杯子|杯", "一个|1个"], ["the remedy", "补发|再发|再寄|重发", "书", "杯"]],
        decision: "Compare the receipt with the delivery. Which item should the seller send?",
        options: ["Ask for the two books in the order.", "Ask for the missing cup."],
        reason: "Compare the original order with the items received. Specify the exact shortfall.",
        followUp: [
            ["能否按订单补发两本书？", "Néngfǒu àn dìngdān bǔfā liǎng běn shū?", "Can you send the two books on the order?"],
            ["能否在星期五前送到？", "Néngfǒu zài xīngqīwǔ qián sòng dào?", "Can you deliver before Friday?"],
        ],
        revision: [
            ["订单上写着两本书。\n我收到两个杯子，实物与订单不符。\n希望贵方按订单补发两本书。", "Dìngdān shang xiězhe liǎng běn shū. Wǒ shōudào liǎng ge bēizi, shíwù yǔ dìngdān bù fú. Xīwàng guìfāng àn dìngdān bǔfā liǎng běn shū.", "The order lists two books. I received two cups, which differ from the order. Please send the books."],
            ["订单上写着两个杯子。\n我只收到一个，照片里可以看到。\n希望贵方补发一个杯子。", "Dìngdān shang xiězhe liǎng ge bēizi. Wǒ zhǐ shōudào yí ge, zhàopiàn li kěyǐ kàn dào. Xīwàng guìfāng bǔfā yí ge bēizi.", "The order lists two cups. The photo shows I received only one. Please send the other cup."],
        ],
        reader: "Write to customer service. State the order, give evidence of the discrepancy and request a remedy.",
        focus: "Give the exact quantities and use a polite request for a company.",
    },
    "directions-route": {
        beginner: "choose-transport", recall: "Your friend asks how you get to school. How do you say you take the bus?",
        source: [
            ["地铁停运。请坐公交车，四点到学校。", "Dìtiě tíngyùn. Qǐng zuò gōngjiāochē, sì diǎn dào xuéxiào.", "The subway is suspended. Take the bus to school for four."],
            ["公交车改道。请坐地铁，五点到车站。", "Gōngjiāochē gǎidào. Qǐng zuò dìtiě, wǔ diǎn dào chēzhàn.", "The bus is diverted. Take the subway to the station for five."],
        ],
        question: "Which route and arrival time does the notice give?",
        note: [
            ["四点去学校。", "Sì diǎn qù xuéxiào.", "Go to school at four."],
            ["五点去我家。", "Wǔ diǎn qù wǒ jiā.", "Go to my home at five."],
        ],
        report: [
            ["地铁停运了，我得坐公交车。大概需要半小时，四点才到。", "Dìtiě tíngyùn le, wǒ děi zuò gōngjiāochē. Dàgài xūyào bàn xiǎoshí, sì diǎn cái dào.", "The subway has stopped, so I have to take the bus. It’ll take about half an hour and I’ll arrive at four."],
            ["公交车改道了，我坐地铁去车站。可能要一个小时，五点才到。", "Gōngjiāochē gǎidào le, wǒ zuò dìtiě qù chēzhàn. Kěnéng yào yí ge xiǎoshí, wǔ diǎn cái dào.", "The bus is diverted. I’ll take the subway to the station. It may take an hour and I’ll arrive at five."],
        ],
        audience: "Tell a friend why you changed routes. Estimate the journey and arrival time.",
        conversation: [
            ["甲：公交车绕行要四十分钟。\n乙：地铁呢？\n甲：二十分钟。\n乙：那我坐地铁吧。", "Jiǎ: Gōngjiāochē ràoxíng yào sìshí fēnzhōng. Yǐ: Dìtiě ne? Jiǎ: Èrshí fēnzhōng. Yǐ: Nà wǒ zuò dìtiě ba.", "The bus takes forty minutes and the subway takes twenty."],
            ["甲：公交车要二十分钟。\n乙：地铁呢？\n甲：今天地铁停运。\n乙：那我坐公交车吧。", "Jiǎ: Gōngjiāochē yào èrshí fēnzhōng. Yǐ: Dìtiě ne? Jiǎ: Jīntiān dìtiě tíngyùn. Yǐ: Nà wǒ zuò gōngjiāochē ba.", "The bus takes twenty minutes. The subway is suspended."],
        ],
        evidence: ["公交车和地铁每天都有。", "Gōngjiāochē hé dìtiě měitiān dōu yǒu.", "The timetable lists daily bus and subway service."],
        checks: [["the disruption", "公交|地铁", "绕行|改道|绕路", "停运|停了|不开"], ["the route", "二十分钟|20分钟", "地铁", "公交|巴士"], ["the precaution", "出发|备用|万一|如果|提前", "公交|巴士", "提前|早点|早些"]],
        decision: "The old timetable lists both routes. Which route would you recommend today?",
        options: ["Take the subway to save time.", "Take the available bus."],
        reason: "Today’s travel information takes priority over the timetable.",
        followUp: [
            ["地铁站离学校远吗？", "Dìtiězhàn lí xuéxiào yuǎn ma?", "Is the subway station far from school?"],
            ["公交车在哪儿停？", "Gōngjiāochē zài nǎr tíng?", "Where does the bus stop?"],
        ],
        revision: [
            ["公交车绕行，耗时四十分钟。\n相比之下，坐地铁只要二十分钟。\n万一地铁停运，就坐公交车。", "Gōngjiāochē ràoxíng, hàoshí sìshí fēnzhōng. Xiāngbǐ zhī xià, zuò dìtiě zhǐ yào èrshí fēnzhōng. Wànyī dìtiě tíngyùn, jiù zuò gōngjiāochē.", "The bus detour takes forty minutes. The subway takes twenty. Take the bus if the subway stops."],
            ["地铁今天停运了。\n建议坐公交车，大概需要二十分钟。\n请提前出发，以防迟到。", "Dìtiě jīntiān tíngyùn le. Jiànyì zuò gōngjiāochē, dàgài xūyào èrshí fēnzhōng. Qǐng tíqián chūfā, yǐfáng chídào.", "The subway is suspended. Take the bus, which takes about twenty minutes. Leave early to avoid being late."],
        ],
        reader: "Brief a visitor. Explain the disruption, recommend a route and give a backup or precaution.",
        focus: "Make the first action clear to someone who has never visited the area.",
    },
    "visit": {
        beginner: "agree-on-the-visit", recall: "How would you invite a classmate to go to school together tomorrow?",
        source: [
            ["明天上午上课，下午去图书馆。", "Míngtiān shàngwǔ shàngkè, xiàwǔ qù túshūguǎn.", "Class tomorrow morning, then the library in the afternoon."],
            ["明天下午下课，先回家，再去学校。", "Míngtiān xiàwǔ xiàkè, xiān huí jiā, zài qù xuéxiào.", "After afternoon class, go home first, then to school."],
        ],
        question: "Which plan matches your classmate’s message?",
        note: [
            ["明天去学校。", "Míngtiān qù xuéxiào.", "Go to school tomorrow."],
            ["明天来我家。", "Míngtiān lái wǒ jiā.", "Come to my home tomorrow."],
        ],
        report: [
            ["我们本来想坐地铁去学校，结果地铁停运了。最后我们坐公交车去了学校。", "Wǒmen běnlái xiǎng zuò dìtiě qù xuéxiào, jiéguǒ dìtiě tíngyùn le. Zuìhòu wǒmen zuò gōngjiāochē qù le xuéxiào.", "We planned to take the subway to school, but it stopped running. We took the bus instead."],
            ["我们本来想坐公交车，结果公交车改道了。最后我们走到了车站。", "Wǒmen běnlái xiǎng zuò gōngjiāochē, jiéguǒ gōngjiāochē gǎidào le. Zuìhòu wǒmen zǒu dào le chēzhàn.", "We planned to take the bus, but it was diverted. We walked to the station."],
        ],
        audience: "Tell an absent friend what you planned, what changed and how the visit ended.",
        conversation: [
            ["甲：咖啡馆关门了。\n乙：图书馆还有座位吗？\n甲：有，四点以前都可以。\n乙：那就去图书馆吧。", "Jiǎ: Kāfēiguǎn guān mén le. Yǐ: Túshūguǎn hái yǒu zuòwèi ma? Jiǎ: Yǒu, sì diǎn yǐqián dōu kěyǐ. Yǐ: Nà jiù qù túshūguǎn ba.", "The café closed. The library has seats until four."],
            ["甲：咖啡馆关门了。\n乙：图书馆还有座位吗？\n甲：没有，学校教室有空。\n乙：那就去学校吧。", "Jiǎ: Kāfēiguǎn guān mén le. Yǐ: Túshūguǎn hái yǒu zuòwèi ma? Jiǎ: Méiyǒu, xuéxiào jiàoshì yǒu kòng. Yǐ: Nà jiù qù xuéxiào ba.", "The café is closed and the library is full. A classroom is free."],
        ],
        evidence: ["请大家在咖啡馆见面。", "Qǐng dàjiā zài kāfēiguǎn jiàn miàn.", "Please meet at the café."],
        checks: [["the problem", "咖啡馆|图书馆", "关门|闭店", "没|满"], ["the outcome", "去|见|到|改", "图书馆", "学校|教室"], ["the next step", "下次|下一步|以后|今后", "确认|核实|通知", "通知|告诉|联系"]],
        decision: "The invitation still names the café. Where should you send the group now?",
        options: ["The library before four.", "The available classroom."],
        reason: "Use the latest availability information to replace the original venue.",
        followUp: [
            ["图书馆四点关门吗？", "Túshūguǎn sì diǎn guān mén ma?", "Does the library close at four?"],
            ["哪个教室有空？", "Nǎ ge jiàoshì yǒu kòng?", "Which classroom is free?"],
        ],
        revision: [
            ["关于地点，咖啡馆关门了。\n我们临时决定去图书馆，大家都到了。\n感谢你的建议，下一步我们会提前确认地点。", "Guānyú dìdiǎn, kāfēiguǎn guān mén le. Wǒmen línshí juédìng qù túshūguǎn, dàjiā dōu dào le. Gǎnxiè nǐ de jiànyì, xià yí bù wǒmen huì tíqián quèrèn dìdiǎn.", "The café closed. We switched to the library and everyone arrived. Thanks for your suggestion. We’ll confirm the location ahead of time."],
            ["关于地点，图书馆没有座位。\n我们临时决定去学校，在教室见了面。\n感谢你的建议，下次我们会提前通知大家。", "Guānyú dìdiǎn, túshūguǎn méiyǒu zuòwèi. Wǒmen línshí juédìng qù xuéxiào, zài jiàoshì jiàn le miàn. Gǎnxiè nǐ de jiànyì, xià cì wǒmen huì tíqián tōngzhī dàjiā.", "The library was full. We switched to school and met in a classroom. Thanks for your suggestion. We’ll let everyone know earlier next time."],
        ],
        reader: "Respond to the absent visitor. Explain the venue problem, the outcome and the next step.",
        focus: "Give the missing context and acknowledge the visitor’s suggestion.",
    },
};

type Material = "source" | "note" | "report" | "conversation" | "followUp" | "revision";
const materials: Material[] = ["source", "note", "report", "conversation", "followUp", "revision"];
function key(unit: string, material: Material, index: number) {
    return unit + "-" + material + (index ? "-retry" : "");
}

export const unitExamples: Record<string, Phrase> = {};
for (const [unit, work] of Object.entries(unitWork)) {
    const [text, pinyin, meaning] = work.evidence;
    unitExamples[unit + "-evidence"] = { text, pinyin, meaning };
    for (const name of materials) {
        work[name].forEach(([text, pinyin, meaning], index) => {
            unitExamples[key(unit, name, index)] = { text, pinyin, meaning };
        });
    }
}

export function extendUnit(unit: Unit, content: Record<string, LessonContent>, characters: Record<string, string>) {
    if (unit.level === "beginner") return;
    const name = unit.id.slice(unit.level.length + 1);
    const work = unitWork[name]!;
    const first = content[unit.chapters[0]!.id]!;
    const last = content[unit.chapters.at(-1)!.id]!;
    const review = first.tasks[0]!.review;
    const variants = (material: Material) => [key(name, material, 0), key(name, material, 1)];
    const source = variants("source");
    const refreshers: Record<string, string> = {
        "exchange-names": "exchange-names-response",
        "exchange-numbers": "exchange-numbers-second",
        "confirm-the-plan": "school",
        "agree-on-the-visit": "agree-on-the-visit-second",
        "describe-pets": "family",
        "ask-the-price": "ask-the-price-first",
        "choose-transport": "choose-transport-response",
        "ordering-a-drink": "order",
    };
    first.recallLesson = work.beginner;
    first.recall = work.recall;
    first.refresher = refreshers[work.beginner]!;
    if (unit.level === "intermediate") {
        first.tasks.splice(1, 0, {
            id: "read-update", skill: "recognition", review,
            prompts: source.map((model, index) => ({
                cue: work.question, model, passage: model,
                choices: work.source.map(line => line[2]), expected: work.source[index]![2],
                hint: "Look for the detail that changed in the written message.",
                feedback: work.source[index]![2],
                mistake: "Read the message again. Compare the named person, item or time with both choices.",
            })),
        });
        const noteId = unit.chapters[1]!.id;
        const note = content[noteId]!;
        characters[noteId] = [...new Set(work.note.flatMap(line => [...line[0]]).filter(char => /\p{Script=Han}/u.test(char)))].join("");
        note.tasks.push({
            id: "write-note", skill: "handwriting", review: note.tasks[0]!.review,
            checklist: ["I wrote the right detail.", "I checked the character order.", "I checked the strokes."],
            prompts: variants("note").map((model, index) => ({
                cue: "Leave a short note on paper. " + work.note[index]![2], model,
                hint: "Recall the characters from the earlier exchange.",
                feedback: "Compare each character with the model. Check the changed detail.",
                mistake: "If you wrote the earlier version, replace the detail and write the note again.",
            })),
        });
        const report = last.tasks.find(task => task.id === "message")!;
        report.prompts = variants("report").map((model, index) => ({
            model, cue: work.audience + " " + work.report[index]![2],
            details: name === "meetup"
                ? [
                        { label: "the apology", forms: ["对不起", "抱歉", "不好意思"] },
                        { label: "the time", forms: index ? ["五点", "5点"] : ["四点", "4点"] },
                        { label: "the meeting place", forms: ["学校", "校门", "校园"] },
                    ]
                : undefined,
            hint: "Give the background first. Then write the result or the question.",
            feedback: "Check that your reader can follow what happened and what comes next.",
            mistake: "Compare the two parts of the message. Add a reason or a follow-up if needed.",
            checklist: name === "meetup"
                ? ["I apologized.", "I gave the new time.", "I named the meeting place."]
                : ["I connected the two ideas.", "I included the requested details.", "My message suits the reader."],
        }));
        return;
    }
    const earlier = (index: number) => {
        const lines = [source[index]!, key(name, "report", index)];
        if (name === "classmate") lines.push("intermediate-ask-about-experience-response", "intermediate-explain-a-reason-response");
        if (name === "gift") lines.push("intermediate-request-an-exchange-response");
        return lines;
    };
    first.context = [earlier(0), earlier(1)];
    const evidence = name + "-evidence";
    const conversation = variants("conversation");
    const listen = first.tasks.find(task => task.id === "understand")!;
    listen.prompts = conversation.map((model, index) => ({
        model, audio: model, cue: "What is the main point of the conversation?",
        choices: work.conversation.map(line => line[2]), expected: work.conversation[index]![2],
        hint: "Listen for the problem and the speaker’s last reply.",
        feedback: work.conversation[index]![2], mistake: "Replay the exchange. Listen for the change in the last turn.",
    }));
    const decision: Task = {
        id: "compare", skill: "recognition", review,
        prompts: conversation.map((model, index) => ({
            model, passage: evidence, cue: work.decision,
            choices: work.options, expected: work.options[index]!,
            hint: "Compare the conversation with the written evidence.",
            feedback: work.reason, mistake: "Check whether the second source changes the decision. " + work.reason,
        })),
    };
    first.tasks.splice(1, 0, decision);
    first.tasks.push({
        id: "follow-up", skill: "speaking", review,
        checklist: ["My question clarified the missing detail.", "I checked my tones.", "My phrasing was clear."],
        prompts: variants("followUp").map((model, index) => ({
            model, cue: "Ask a follow-up aloud. " + work.followUp[index]![2],
            hint: "Ask about the detail that could change your decision.",
            feedback: "Compare your question with the model. " + work.reason,
            mistake: "Check your question against what the speaker already confirmed.",
        })),
    });
    const revise: Task = {
        id: "revise", skill: "typing", review: last.tasks[0]!.review,
        prompts: variants("revision").map((model, index) => ({
            model, cue: work.reader + " " + work.revision[index]![2],
            paragraphs: 3, revision: work.focus,
            details: work.checks.flatMap(([label, common, first, second]) => [
                { label, forms: common.split("|") },
                { label, forms: (index ? second : first).split("|") },
            ]),
            hint: "Use three short paragraphs. Give the context, the change and the next action.",
            feedback: "Read your draft from the reader’s point of view.",
            mistake: "Check whether the reader can act on the information.",
            checklist: [
                ...work.checks.map(([label]) => "I checked " + label + "."),
                "My wording suits the reader.",
                "I revised the draft for clarity.",
            ],
        })),
    };
    last.tasks.push(revise);
}
