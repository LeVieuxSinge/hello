import type { Phrase } from "../../types/learning.ts";

type Line = [text: string, pinyin: string, meaning: string];
type Message = [Line, Line];

// A written reply adds a detail to the spoken turn. Each pair changes the situation on retry.
const messages: Record<string, Message> = {
    "find-common-ground": [
        ["我也对音乐感兴趣。你喜欢听什么？", "Wǒ yě duì yīnyuè gǎn xìngqù. Nǐ xǐhuan tīng shénme?", "I like music too. What do you like listening to?"],
        ["我也想练习中文。我们一起练习好吗？", "Wǒ yě xiǎng liànxí Zhōngwén. Wǒmen yìqǐ liànxí hǎo ma?", "I’d like to practice Chinese too. Shall we practice together?"],
    ],
    "ask-about-experience": [
        ["我去过北京。你去过吗？", "Wǒ qù guo Běijīng. Nǐ qù guo ma?", "I’ve visited Beijing. Have you?"],
        ["我没去过美国。你去过吗？", "Wǒ méi qù guo Měiguó. Nǐ qù guo ma?", "I haven’t visited the US. Have you?"],
    ],
    "explain-a-reason": [
        ["我喜欢中文。因为我想练习中文，所以我来上课。", "Wǒ xǐhuan Zhōngwén. Yīnwèi wǒ xiǎng liànxí Zhōngwén, suǒyǐ wǒ lái shàngkè.", "I like Chinese. I’m taking this class because I want to practice."],
        ["我有中国朋友。因为我想跟朋友交流，所以我学中文。", "Wǒ yǒu Zhōngguó péngyou. Yīnwèi wǒ xiǎng gēn péngyou jiāoliú, suǒyǐ wǒ xué Zhōngwén.", "I have Chinese friends. I’m studying Chinese so I can talk with them."],
    ],
    "check-what-you-heard": [
        ["刚才的号码是三九六吗？请再说一遍。", "Gāngcái de hàomǎ shì sān jiǔ liù ma? Qǐng zài shuō yí biàn.", "Was the number 396? Please repeat it."],
        ["号码是三九七吗？请说慢一点。", "Hàomǎ shì sān jiǔ qī ma? Qǐng shuō màn yìdiǎn.", "Is the number 397? Please speak more slowly."],
    ],
    "clarify-a-name": [
        ["你姓李吗？请问，是哪个字？", "Nǐ xìng Lǐ ma? Qǐngwèn, shì nǎ ge zì?", "Is your surname Li? Which character is it?"],
        ["你在学校里吗？里怎么写？", "Nǐ zài xuéxiào li ma? Lǐ zěnme xiě?", "Are you inside the school? How do you write lǐ?"],
    ],
    "confirm-a-correction": [
        ["号码不是三，是四。四，对吗？", "Hàomǎ bú shì sān, shì sì. Sì, duì ma?", "The digit is four instead of three. Four, right?"],
        ["不是七，是六。请再说一遍。", "Bú shì qī, shì liù. Qǐng zài shuō yí biàn.", "It’s six instead of seven. Please repeat it."],
    ],
    "describe-what-is-happening": [
        ["狗正在睡觉。猫正在玩。", "Gǒu zhèngzài shuìjiào. Māo zhèngzài wán.", "The dog is sleeping. The cat is playing."],
        ["猫正在睡觉。狗正在玩。", "Māo zhèngzài shuìjiào. Gǒu zhèngzài wán.", "The cat is sleeping. The dog is playing."],
    ],
    "compare-two-photos": [
        ["这只狗比那只大一点。那只狗正在睡觉。", "Zhè zhī gǒu bǐ nà zhī dà yìdiǎn. Nà zhī gǒu zhèngzài shuìjiào.", "This dog is a little bigger. The other dog is asleep."],
        ["那只猫更大。这只猫正在玩。", "Nà zhī māo gèng dà. Zhè zhī māo zhèngzài wán.", "That cat is bigger. This cat is playing."],
    ],
    "describe-a-change": [
        ["以前猫很小。现在它长大了。", "Yǐqián māo hěn xiǎo. Xiànzài tā zhǎng dà le.", "The cat used to be small. Now it’s grown."],
        ["以前狗很小。现在它的尾巴很长。", "Yǐqián gǒu hěn xiǎo. Xiànzài tā de wěiba hěn cháng.", "The dog used to be small. Now it has a long tail."],
    ],
    "identify-the-conflict": [
        ["我三点有课。四点下课，我们四点见吧。", "Wǒ sān diǎn yǒu kè. Sì diǎn xiàkè, wǒmen sì diǎn jiàn ba.", "I have class at three. It ends at four, so let’s meet then."],
        ["我从四点到五点上课。我们五点见好吗？", "Wǒ cóng sì diǎn dào wǔ diǎn shàngkè. Wǒmen wǔ diǎn jiàn hǎo ma?", "I have class from four to five. Shall we meet at five?"],
    ],
    "explain-a-delay": [
        ["对不起，我得上课。我可能会迟到。", "Duìbuqǐ, wǒ děi shàngkè. Wǒ kěnéng huì chídào.", "Sorry, I have class. I may be late."],
        ["我得先回家。对不起，我可能会迟到。", "Wǒ děi xiān huí jiā. Duìbuqǐ, wǒ kěnéng huì chídào.", "I need to go home first. Sorry, I may be late."],
    ],
    "suggest-a-new-time": [
        ["三点不方便。能不能改到四点？", "Sān diǎn bù fāngbiàn. Néng bu néng gǎi dào sì diǎn?", "Three is inconvenient. Can we move it to four?"],
        ["四点也不行。要不五点见？", "Sì diǎn yě bù xíng. Yào bu wǔ diǎn jiàn?", "Four won’t work either. How about five?"],
    ],
    "understand-what-is-available": [
        ["茶卖完了。那我买一杯咖啡。", "Chá mài wán le. Nà wǒ mǎi yì bēi kāfēi.", "Tea is sold out. I’ll buy a cup of coffee."],
        ["只剩下水了。那我要一杯水。", "Zhǐ shèngxià shuǐ le. Nà wǒ yào yì bēi shuǐ.", "Only water is left. I’ll have a glass of water."],
    ],
    "ask-about-alternatives": [
        ["除了茶以外，还有什么？可以换成咖啡吗？", "Chúle chá yǐwài, hái yǒu shénme? Kěyǐ huàn chéng kāfēi ma?", "What else is available besides tea? Can I switch to coffee?"],
        ["咖啡卖完了。可以换成水吗？", "Kāfēi mài wán le. Kěyǐ huàn chéng shuǐ ma?", "Coffee is sold out. Can I switch to water?"],
    ],
    "specify-a-preference": [
        ["我想要一杯咖啡。请少放糖。", "Wǒ xiǎng yào yì bēi kāfēi. Qǐng shǎo fàng táng.", "I’d like a coffee. Please use less sugar."],
        ["我想要一杯水。请不要加冰。", "Wǒ xiǎng yào yì bēi shuǐ. Qǐng bú yào jiā bīng.", "I’d like a glass of water. No ice, please."],
    ],
    "explain-the-problem": [
        ["我昨天买了这件衣服。尺码不合适。", "Wǒ zuótiān mǎi le zhè jiàn yīfu. Chǐmǎ bù héshì.", "I bought this item yesterday. The size is wrong."],
        ["我昨天买了这件衣服。请问，可以换吗？", "Wǒ zuótiān mǎi le zhè jiàn yīfu. Qǐngwèn, kěyǐ huàn ma?", "I bought this item yesterday. Can I exchange it?"],
    ],
    "compare-choices": [
        ["这件跟那件颜色一样。我想要这件。", "Zhè jiàn gēn nà jiàn yánsè yíyàng. Wǒ xiǎng yào zhè jiàn.", "These are the same color. I’d like this one."],
        ["那件更便宜。我要那件。", "Nà jiàn gèng piányi. Wǒ yào nà jiàn.", "That one is cheaper. I’ll take it."],
    ],
    "request-an-exchange": [
        ["尺码不合适。我想把这件换成那件。", "Chǐmǎ bù héshì. Wǒ xiǎng bǎ zhè jiàn huàn chéng nà jiàn.", "The size is wrong. I’d like to exchange this one for that one."],
        ["我有小票。请问，可以退货吗？", "Wǒ yǒu xiǎopiào. Qǐngwèn, kěyǐ tuìhuò ma?", "I have the receipt. Can I return this?"],
    ],
    "interpret-a-notice": [
        ["公交车暂停运营了。我坐地铁去学校。", "Gōngjiāochē zàntíng yùnyíng le. Wǒ zuò dìtiě qù xuéxiào.", "The bus service has stopped. I’ll take the subway to school."],
        ["地铁停运了。我得坐改道的公交车。", "Dìtiě tíngyùn le. Wǒ děi zuò gǎidào de gōngjiāochē.", "The subway has stopped. I’ll have to take the diverted bus."],
    ],
    "ask-for-directions": [
        ["图书馆离这儿远吗？到图书馆怎么走？", "Túshūguǎn lí zhèr yuǎn ma? Dào túshūguǎn zěnme zǒu?", "Is the library far from here? How do I get there?"],
        ["车站在哪里？我要过马路吗？", "Chēzhàn zài nǎli? Wǒ yào guò mǎlù ma?", "Where’s the station? Do I need to cross the road?"],
    ],
    "explain-a-transfer": [
        ["先坐公交车，再换乘地铁。下车后找二号出口。", "Xiān zuò gōngjiāochē, zài huànchéng dìtiě. Xià chē hòu zhǎo èr hào chūkǒu.", "Take the bus and transfer to the subway. Look for exit two after getting off."],
        ["先坐地铁，再换乘公交车。下车后找三号出口。", "Xiān zuò dìtiě, zài huànchéng gōngjiāochē. Xià chē hòu zhǎo sān hào chūkǒu.", "Take the subway and transfer to the bus. Look for exit three after getting off."],
    ],
    "describe-a-routine": [
        ["我通常上午上课。每个星期都去图书馆。", "Wǒ tōngcháng shàngwǔ shàngkè. Měi ge xīngqī dōu qù túshūguǎn.", "I usually have morning classes. I visit the library every week."],
        ["我有时候下午上课。每个星期都练习中文。", "Wǒ yǒushíhou xiàwǔ shàngkè. Měi ge xīngqī dōu liànxí Zhōngwén.", "I sometimes have afternoon classes. I practice Chinese every week."],
    ],
    "talk-about-ability": [
        ["我会说中文。可是我写得很慢。", "Wǒ huì shuō Zhōngwén. Kěshì wǒ xiě de hěn màn.", "I can speak Chinese. I write slowly, though."],
        ["我会说中文。我说得很好。", "Wǒ huì shuō Zhōngwén. Wǒ shuō de hěn hǎo.", "I can speak Chinese. I speak it well."],
    ],
    "negotiate-a-plan": [
        ["虽然地铁方便，但是公交车更适合我。我们坐公交车吧。", "Suīrán dìtiě fāngbiàn, dànshì gōngjiāochē gèng shìhé wǒ. Wǒmen zuò gōngjiāochē ba.", "The subway is convenient, but the bus suits me better. Let’s take the bus."],
        ["虽然公交车便宜，但是地铁更方便。我们坐地铁吧。", "Suīrán gōngjiāochē piányi, dànshì dìtiě gèng fāngbiàn. Wǒmen zuò dìtiě ba.", "The bus is cheaper, but the subway is more convenient. Let’s take the subway."],
    ],
};

export const connectedMessages: Record<string, Phrase> = {};
for (const [id, lines] of Object.entries(messages)) {
    lines.forEach(([text, pinyin, meaning], index) => {
        connectedMessages["intermediate-" + id + "-message-" + index] = { text, pinyin, meaning };
    });
}
