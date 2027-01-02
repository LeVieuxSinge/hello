import type { Phrase } from "../../types/learning.ts";
import { exampleById, wordById, words } from "../mandarin.ts";

export interface Gloss extends Phrase {
    detail?: string;
}

// The catalogue supplies the usual meaning. These combinations and components also occur in explanations.
const expressions: Record<string, [string, string]> = {
    "喝茶": ["hē chá", "drink tea"],
    "在学校": ["zài xuéxiào", "at school"],
    "很好": ["hěn hǎo", "very good or well"],
    "我妈妈": ["wǒ māma", "my mother"],
    "我的朋友": ["wǒ de péngyou", "my friend"],
    "一遍": ["yí biàn", "once, from start to finish"],
    "很长": ["hěn cháng", "very long"],
    "那我换": ["nà wǒ huàn", "then I’ll switch"],
    "跟": ["gēn", "with or and"],
    "补差价": ["bǔ chājià", "pay the difference"],
    "怎么走": ["zěnme zǒu", "how do I get there?"],
    "方便介绍一下": ["fāngbiàn jièshào yíxià", "would you mind introducing…?"],
    "您刚才提到": ["nín gāngcái tídào", "you just mentioned"],
    "麻烦您确认一下": ["máfan nín quèrèn yíxià", "could you please confirm?"],
    "以": ["yǐ", "take something as a basis"],
    "为准": ["wéi zhǔn", "use as the authority"],
    "请大家": ["qǐng dàjiā", "everyone, please"],
    "如有疑问": ["rú yǒu yíwèn", "if you have any questions"],
    "一方面": ["yì fāngmiàn", "on the one hand"],
    "另一方面": ["lìng yì fāngmiàn", "on the other hand"],
    "既": ["jì", "both, introducing the first point"],
    "又": ["yòu", "and also, adding the second point"],
    "即使": ["jíshǐ", "even if"],
    "未必": ["wèibì", "not necessarily"],
    "考虑到": ["kǎolǜ dào", "taking into account"],
    "更适合": ["gèng shìhé", "more suitable"],
    "除非": ["chúfēi", "unless"],
    "否则": ["fǒuzé", "otherwise"],
    "只有": ["zhǐyǒu", "only if"],
    "我理解": ["wǒ lǐjiě", "I understand"],
    "要是": ["yàoshi", "if"],
    "的话": ["de huà", "marks the end of an if-clause"],
    "不如": ["bùrú", "it would be better to"],
    "由": ["yóu", "by, naming the person responsible"],
    "具体要求": ["jùtǐ yāoqiú", "specific requirements"],
    "能否": ["néngfǒu", "could you?"],
    "改成": ["gǎi chéng", "change to"],
    "是否另外收费": ["shìfǒu lìngwài shōufèi", "whether there’s an extra charge"],
    "与其": ["yǔqí", "rather than"],
    "既然": ["jìrán", "since or given that"],
    "您的意思是": ["nín de yìsi shì", "do you mean…?"],
    "那就麻烦您": ["nà jiù máfan nín", "in that case, could you please…?"],
    "与": ["yǔ", "with or compared with"],
    "不符": ["bù fú", "doesn’t match"],
    "退换期限": ["tuìhuàn qīxiàn", "time limit for returns or exchanges"],
    "希望贵方": ["xīwàng guìfāng", "we hope your company will…"],
    "尽管": ["jǐnguǎn", "although or despite"],
    "仍然": ["réngrán", "still"],
    "受": ["shòu", "be subject to"],
    "影响": ["yǐngxiǎng", "influence or impact"],
    "据报道": ["jù bàodào", "according to reports"],
    "相比之下": ["xiāngbǐ zhī xià", "by comparison"],
    "万一": ["wànyī", "in case"],
    "以防": ["yǐfáng", "as a precaution against"],
    "原本": ["yuánběn", "originally"],
    "没想到": ["méi xiǎngdào", "didn’t expect"],
    "临时决定": ["línshí juédìng", "a last-minute decision"],
    "之所以": ["zhī suǒyǐ", "the reason why"],
    "是因为": ["shì yīnwèi", "is because"],
    "以便": ["yǐbiàn", "so that"],
    "关于": ["guānyú", "regarding"],
    "感谢": ["gǎnxiè", "thank someone"],
    "的建议": ["de jiànyì", "someone’s suggestion"],
    "尔": ["ěr", "sound component on the right of 你"],
    "女": ["nǚ", "woman or female"],
    "子": ["zǐ", "child"],
    "马": ["mǎ", "horse"],
    "丩": ["jiū", "the right-hand component of 叫"],
    "夕": ["xī", "evening"],
    "宀": ["mián", "roof component"],
    "玉": ["yù", "jade"],
    "豕": ["shǐ", "pig"],
    "犭": ["quǎn", "animal component"],
    "苗": ["miáo", "sprout"],
    "句": ["jù", "sentence"],
    "生": ["shēng", "grow or be born"],
    "相": ["xiāng", "the upper part of 想"],
    "心": ["xīn", "heart"],
    "木": ["mù", "wood or tree"],
    "艹": ["cǎo", "grass component"],
    "饣": ["shí", "food component"],
    "反": ["fǎn", "reverse or opposite"],
    "曷": ["hé", "the sound component of 喝"],
    "钅": ["jīn", "metal component"],
    "戋": ["jiān", "the right-hand component of 钱"],
    "交": ["jiāo", "the sound component of 校"],
    "。": ["jùhào", "full stop"],
    "？": ["wènhào", "question mark"],
    "，": ["dòuhào", "comma"],
    "！": ["gǎntànhào", "exclamation mark"],
    "、": ["dùnhào", "separator between items in a list"],
};
const usage: Record<string, string> = {
    "want": "Follow it with an action to express an intention.",
    "first": "先去学校 means “go to school first.”",
    "then": "再去车站 means “then go to the station.”",
    "together": "一起去 means “go together.”",
    "one": "The tone changes before a counter. In 一杯 it sounds like yì.",
    "ma": "A light ending that turns a statement into a yes-or-no question.",
    "hello": "The first syllable rises in connected speech.",
    "tomorrow-meeting": "A farewell when you expect to meet the next day.",
};

const hanzi = new Map<string, Gloss>();
const readings = new Map<string, Gloss>();
const add = (item: Gloss) => {
    hanzi.set(item.text, item);
    readings.set(item.pinyin.toLowerCase(), item);
};
for (const word of words) {
    const item = { text: word.text, pinyin: word.pinyin, meaning: word.meaning, detail: usage[word.id] };
    add(item);
    readings.set(word.canonical.toLowerCase(), item);
    readings.set(word.spoken.toLowerCase(), item);
}
for (const [text, [pinyin, meaning]] of Object.entries(expressions)) add({ text, pinyin, meaning });
for (const id of ["well", "andYou", "askDrink", "personPart", "mouth", "sun"]) {
    const phrase = exampleById[id]!;
    add({ ...phrase, text: phrase.text.replace(/[。？]/g, "") });
}
const aliases: Record<string, Gloss> = {
    "nihao": wordById.hello!,
    "ni": wordById.you!,
    "nǐ hē chá": { text: "你喝茶", pinyin: "nǐ hē chá", meaning: "you drink tea" },
    "xiǎng hē": wordById["want-to-drink"]!,
    "shénme": wordById.what!,
    "tā": { text: "他 / 她", pinyin: "tā", meaning: "he or she" },
    "lǐ": { text: "李 / 里", pinyin: "lǐ", meaning: "the surname Li or inside" },
    "de": wordById.degree!,
    "yì": { text: "一", pinyin: "yì", meaning: "one before a first, second or third tone" },
    "yí": { text: "一", pinyin: "yí", meaning: "one before a falling tone" },
    "bú": { text: "不", pinyin: "bú", meaning: "not before a falling tone" },
    "zhǎng": { text: "长", pinyin: "zhǎng", meaning: "grow, as in 长大" },
    "kā": { text: "咖", pinyin: "kā", meaning: "first syllable of coffee" },
    "fēi": { text: "啡", pinyin: "fēi", meaning: "second syllable of coffee" },
    "mā": { text: "妈", pinyin: "mā", meaning: "mother · high and steady" },
    "má": { text: "麻", pinyin: "má", meaning: "hemp · rising tone" },
    "mǎ": { text: "马", pinyin: "mǎ", meaning: "horse · low tone" },
    "mà": { text: "骂", pinyin: "mà", meaning: "scold · falling tone" },
    "á": { text: "茶", pinyin: "chá", meaning: "the rising tone mark in tea" },
    "ǐ": { text: "水", pinyin: "shuǐ", meaning: "the low tone mark in water" },
    "n": { text: "你", pinyin: "nǐ", meaning: "initial sound in you" },
    "i": { text: "你", pinyin: "nǐ", meaning: "final sound in you" },
    "h": { text: "好", pinyin: "hǎo", meaning: "initial sound in good" },
    "ao": { text: "好", pinyin: "hǎo", meaning: "final sound in good" },
    "a": { text: "好", pinyin: "hǎo", meaning: "vowel that takes the tone mark in ao" },
};
for (const [reading, item] of Object.entries(aliases)) readings.set(reading, item);

const digits = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
function numberGloss(value: string): Gloss {
    if (value === "99") return wordById["ninety-nine"]!;
    const sequence = [...value].map(digit => wordById[digit === "1" && value.length > 1 ? "digit-one" : digits[Number(digit)]!]!);
    return {
        text: sequence.map(word => word.text).join(""),
        pinyin: sequence.map(word => word.pinyin).join(" "),
        meaning: sequence.map(word => word.meaning).join(", "),
        detail: value.length > 1 ? "Read each digit separately." : undefined,
    };
}

export interface GlossPart {
    value: string;
    gloss?: Gloss;
}

// Keep the original spacing and punctuation. Match the longest known expression before its parts.
const tokens = /\p{Script=Han}+|[。？！，、]|\d+|[a-zA-Züāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]+/gu;
const pinyinMark = /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/iu;

export function glossText(text: string): GlossPart[] {
    const parts: GlossPart[] = [];
    const matches = [...text.matchAll(tokens)];
    let plainStart = 0;
    function addTerm(start: number, value: string, gloss: Gloss) {
        if (start > plainStart) parts.push({ value: text.slice(plainStart, start) });
        parts.push({ value, gloss });
        plainStart = start + value.length;
    }
    for (let i = 0; i < matches.length; i++) {
        const match = matches[i]!;
        const value = match[0];
        const start = match.index;
        let cursor = start + value.length;
        if (/^\d+$/.test(value)) {
            addTerm(start, value, numberGloss(value));
        }
        else if (/^[\p{Script=Han}。？！，、]/u.test(value)) {
            let rest = value;
            while (rest) {
                let key = rest;
                while (key.length > 1 && !hanzi.has(key)) key = key.slice(0, -1);
                const gloss = key === "得" && text.includes("děi")
                    ? wordById.must
                    : key === "了" && text.includes("completed")
                        ? wordById["completed-action"]
                        : hanzi.get(key);
                if (gloss) addTerm(cursor - rest.length, key, gloss);
                rest = rest.slice(key.length);
            }
        }
        else {
            const lower = value.toLowerCase();
            const special = ["ni", "nihao", "de", "ma", "ne"].includes(lower)
                || (["h", "i", "n", "ao"].includes(value) && /\b(?:blend|initial|starting sound)\b/i.test(text))
                || (value === "a" && /(?:over|mark the) a\b/.test(text.slice(0, cursor)));
            let gloss = special || pinyinMark.test(value) ? readings.get(lower) : undefined;
            if (pinyinMark.test(value)) {
                for (const candidate of matches.slice(i + 1, i + 3)) {
                    const end = candidate.index + candidate[0].length;
                    const phrase = readings.get(text.slice(start, end).toLowerCase());
                    if (phrase) {
                        gloss = phrase;
                        cursor = end;
                        i = matches.indexOf(candidate);
                    }
                }
            }
            if (gloss) addTerm(start, text.slice(start, cursor), gloss);
        }
    }
    if (plainStart < text.length) parts.push({ value: text.slice(plainStart) });
    return parts;
}
