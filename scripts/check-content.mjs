import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { activities, cafeWords, categories, categoryIds, courseEdition, drinkIds, exampleById, numberOrder, orderTiles, phrases, sourceParts, wordById, words } from "../shared/data/mandarin.ts";
import { chapterById, foundations, handwriting, lessonMap, levels, units } from "../shared/data/course.ts";
import { lessons, practiceSets, practiceCharacters, recommended, rules } from "../shared/data/lessons.ts";
import { contentRoutes } from "../shared/data/routes.ts";
import { missingDetails } from "../shared/utils/learning.ts";
import { unitWork } from "../shared/data/mandarin/units.ts";

const source = await readFile("assets/data.ts", "utf8");
const spellings = [...source.matchAll(/pinyin: "([^"]+)",\s*symbol: "([^"]+)"/g)];
const normalize = value => value.replaceAll("ŏ", "ǒ").replaceAll("ă", "ǎ").replaceAll("ĭ", "ǐ").replaceAll("ŭ", "ǔ");
const hasEntry = (text, pinyin) => spellings.some(entry => entry[2] === text && normalize(entry[1]) === pinyin);
const unique = ids => assert.equal(new Set(ids).size, ids.length, "Duplicate IDs");
unique(contentRoutes);
unique(Object.values(categoryIds));
assert.ok(courseEdition.version);
for (const item of Object.values(courseEdition.sources)) {
    assert.ok(item.reference && item.version && item.permission && item.review);
}
unique(words.map(word => word.id));
unique(activities.map(activity => activity.id));
unique(lessonMap.map(chapter => chapter.id));
unique(units.map(unit => unit.id));
unique(rules.map(rule => rule.id));
assert.equal(foundations.length, 6);
assert.equal(cafeWords.length, 13);
assert.equal(chapterById["ordering-a-drink"].position, "5.1");
for (const [index, level] of levels.entries()) {
    const group = units.filter(unit => unit.level === level);
    assert.equal(group.length, 8);
    assert.ok(group.every(unit => unit.chapters.length === (index ? 4 : 3)));
}
const practical = units.flatMap(unit => unit.chapters);
const order = JSON.parse(await readFile("tests/fixtures/course-order.json", "utf8"));
assert.deepEqual(lessonMap.map(chapter => chapter.id), order);
assert.deepEqual(recommended, order);
assert.equal(practical.length, 88);
assert.equal(lessonMap.length, 97);
assert.equal(Object.keys(lessons).length, 96);
assert.equal(recommended.length, 97);
const guided = new Set(cafeWords.map(word => word.id));
for (const chapter of lessonMap.filter(item => item.level === "beginner")) {
    const content = lessons[chapter.id];
    if (!content) continue;
    for (const id of [...content.introduced, ...content.recalled]) guided.add(id);
}
const recognition = new Set([...guided].flatMap(id => wordById[id].characters));
assert.ok(guided.size >= 190 && guided.size <= 240, "Beginner vocabulary");
assert.ok(recognition.size >= 120 && recognition.size <= 150, "Beginner recognition");
assert.ok(words.length >= 300 && words.length <= 350, "Library size");
const dialogues = Object.values(lessons).filter(content => content.dialogue);
assert.equal(dialogues.length, 8);
for (const item of dialogues) {
    assert.equal(item.dialogue.length, 2);
    for (const key of item.dialogue) assert.ok(exampleById[key], key);
}
// Count the core practical exchanges once. Extra drills, Foundations and the final are separate.
const beginnerLines = practical.filter(chapter => chapterById[chapter.id].level === "beginner").flatMap(({ id }) => {
    if (id === "ordering-a-drink") return ["order", "water", "coffee", "ask", "statement", "question"];
    if (id === "say-hello") return lessons[id].models;
    return ["first", "second", "response", "retry"].map(key => id + "-" + key);
});
const sentences = new Set(beginnerLines.map(id => exampleById[id].text));
assert.ok(sentences.size >= 70 && sentences.size <= 100, "Beginner contextual sentences");
const patterns = JSON.parse(await readFile("tests/fixtures/lesson-patterns.json", "utf8"));
assert.deepEqual(patterns.map(([id]) => id), practical.map(chapter => chapter.id));
const requiredForms = new Map(patterns.map(([id, ...forms]) => [id, forms]));
for (const unit of units.filter(unit => unit.level !== "beginner")) {
    const work = unitWork[unit.id.slice(unit.level.length + 1)];
    const first = lessons[unit.chapters[0].id];
    const last = lessons[unit.chapters.at(-1).id];
    assert.equal(first.recallLesson, work.beginner);
    assert.equal(first.recall, work.recall);
    assert.equal(chapterById[first.recallLesson].unitId, unit.id.replace(unit.level, "beginner"));
    if (unit.level === "intermediate") {
        assert.ok(first.tasks.some(task => task.id === "read-update" && task.prompts.every(p => p.passage)));
        assert.ok(lessons[unit.chapters[1].id].tasks.some(task => task.id === "write-note"));
        for (const chapter of unit.chapters) {
            const tasks = lessons[chapter.id].tasks;
            const spoken = tasks.find(t => t.id === "respond");
            const typed = tasks.find(t => t.id === "message");
            assert.ok(typed.prompts.every((p, i) => p.model !== spoken.prompts[i].model && /[。？！].+[。？！]/u.test(exampleById[p.model].text)), chapter.id);
        }
    }
    else {
        assert.ok(first.tasks[0].prompts.every(p => exampleById[p.audio].text.split("\n").length >= 4));
        assert.ok(first.tasks.some(task => task.id === "follow-up"));
        assert.ok(last.tasks.some(task => task.id === "revise" && task.prompts.every(p => p.revision && p.paragraphs === 3)));
        for (const chapter of unit.chapters) {
            const compare = lessons[chapter.id].tasks.find(t => t.id === "compare");
            assert.ok(compare.prompts.every(p => p.passage && p.expected && p.feedback), chapter.id);
        }
    }
}
const characters = [...Object.values(handwriting).join("")];
assert.equal(characters.length, 72);
unique(characters);
const strokes = await readFile("app/utils/strokes.ts", "utf8");
for (const char of characters) {
    const data = JSON.parse(await readFile("node_modules/hanzi-writer-data/" + char + ".json", "utf8"));
    assert.ok(data.strokes.length && data.strokes.length === data.medians.length, char);
    assert.ok(strokes.includes("hanzi-writer-data/" + char + ".json"), char);
    assert.ok(Object.values(practiceCharacters).some(group => group.includes(char)), char);
}
for (const chapter of lessonMap) {
    assert.ok(chapter.id === "ordering-a-drink" || lessons[chapter.id]?.tasks.length, chapter.id);
    assert.ok(contentRoutes.includes("/learn/" + chapter.id), chapter.id);
    if (chapter.nextId) assert.equal(chapterById[chapter.nextId].prerequisiteId, chapter.id);
}
// Check required production against teaching material, never against earlier answers.
const taught = new Set();
const taughtWords = new Set();
const teach = (item) => {
    for (const char of item.text) taught.add(char);
    for (const word of words) {
        if (item.text.includes(word.text)) taughtWords.add(word.id);
    }
};
for (const { id } of lessonMap) {
    const content = lessons[id];
    if (!content) {
        for (const item of cafeWords) teach(item);
        for (const key of ["order", "ask", "question"]) teach(exampleById[key]);
        for (const form of requiredForms.get(id)) assert.ok([phrases.order, phrases.ask, phrases.question].some(p => p.text.includes(form)), form);
        continue;
    }
    const teaching = [
        ...[...content.models, ...content.alternateModels ?? [], content.refresher, content.source, ...content.context?.flat() ?? []].filter(Boolean).map(key => exampleById[key]),
        ...[...content.introduced, ...content.recalled].map(word => wordById[word]),
        ...content.preparation ?? [],
    ];
    for (const item of teaching) teach(item);
    const material = [...teaching.map(item => item.text), content.explanation].join("\n");
    for (const form of requiredForms.get(id) ?? []) assert.ok(material.includes(form), id + " needs to teach " + form);
    for (const task of content.tasks) {
        for (const prompt of task.prompts) {
            // Listening and reading supply their own input. A response must use forms already available.
            if (task.skill === "listening" || task.skill === "recognition") {
                for (const key of [prompt.opening, prompt.passage, prompt.audio, prompt.model].filter(Boolean)) teach(exampleById[key]);
                continue;
            }
            for (const key of [prompt.model, ...prompt.alternatives ?? []]) {
                const text = exampleById[key].text;
                for (const char of text) {
                    if (/\p{Script=Han}/u.test(char)) assert.ok(taught.has(char), id + " needs a model for " + char);
                }
                for (const word of words) {
                    if (word.text.length > 1 && text.includes(word.text)) assert.ok(taughtWords.has(word.id), id + " needs a model for " + word.text);
                }
            }
        }
    }
}
const published = { ...lessons, ...practiceSets };
for (const [id, content] of Object.entries(published)) {
    assert.ok(chapterById[id] || practiceSets[id], id);
    assert.ok(content.situation && content.recap && content.application, id);
    unique(content.tasks.map(task => task.id));
    for (const word of [...content.introduced, ...content.recalled]) assert.ok(wordById[word], word);
    for (const model of [...content.models, content.source, content.refresher].filter(Boolean)) assert.ok(exampleById[model], model);
    if (content.rule) assert.ok(rules.find(rule => rule.id === content.rule), id);
    for (const task of content.tasks) {
        assert.ok(wordById[task.review] && task.prompts.length >= 2, task.id);
        for (const prompt of task.prompts) {
            assert.ok(prompt.cue && prompt.feedback && prompt.hint && prompt.mistake, task.id);
            for (const key of [prompt.model, ...prompt.alternatives ?? []]) assert.ok(exampleById[key], key);
            if (prompt.audio) assert.ok(exampleById[prompt.audio], prompt.audio);
            if (prompt.passage) assert.ok(exampleById[prompt.passage], prompt.passage);
            if (prompt.opening) assert.ok(exampleById[prompt.opening], prompt.opening);
            if (prompt.details || prompt.paragraphs) {
                assert.deepEqual(missingDetails(prompt, exampleById[prompt.model].text), [], prompt.model);
                assert.ok(prompt.checklist?.length, prompt.model);
            }
            if (prompt.choices) {
                assert.ok(prompt.choices.includes(prompt.expected ?? prompt.model), task.id);
                if (!prompt.expected) for (const key of prompt.choices) assert.ok(exampleById[key], key);
            }
            if (task.skill === "handwriting") {
                for (const char of exampleById[prompt.model].text.replace(/[。？]/g, "")) {
                    assert.ok(practiceCharacters[id].includes(char) && characters.includes(char), char);
                }
            }
        }
    }
}
for (const rule of rules) {
    for (const key of [...rule.examples, ...rule.quiz]) assert.ok(exampleById[key], key);
    for (const id of rule.lessons) assert.ok(chapterById[id], id);
}
assert.deepEqual(activities.map(item => item.id), ["drinks", "recognize", "cup", "exchange", "question", "repeat", "build"]);
for (const word of words) {
    assert.match(word.id, /^[a-z]+(-[a-z]+)*$/);
    assert.ok(word.text && word.pinyin && word.meaning && word.note && word.examples.length, word.id);
    assert.ok(new Set(word.examples.map(key => exampleById[key]?.text)).size >= 2, "Review contexts for " + word.id);
    for (const example of word.examples) assert.ok(exampleById[example]?.text.includes(word.text), word.id + " in " + example);
    if (word.source === "supplied-vocabulary") {
        const parts = sourceParts[word.id] ?? [word.text];
        const sounds = word.id === "one-cup" ? ["yī", "bēi"] : word.pinyin.split(" ");
        assert.equal(parts.join(""), word.text);
        assert.ok(parts.every((text, i) => hasEntry(text, sounds[i])), "Source spelling for " + word.id);
    }
    assert.ok(word.numbered && word.canonical && word.spoken && word.partOfSpeech && word.source, word.id);
    assert.ok(courseEdition.sources[word.source], word.id);
    assert.ok(categories.includes(word.category), word.id);
    assert.ok(["word", "phrase"].includes(word.kind), word.id);
    assert.equal(word.category === "Numbers", word.partOfSpeech === "number", word.id);
    assert.equal(word.category === "Numbers", numberOrder.includes(word.id), word.id);
    for (const id of [...word.related, ...word.counters]) assert.ok(wordById[id], id);
    assert.ok(contentRoutes.includes("/library/" + word.id), word.id);
}
unique(numberOrder);
for (const [a, b] of [["degree", "must"], ["change", "completed-action"]]) {
    assert.ok(wordById[a].examples.every(key => !wordById[b].examples.includes(key)), a + " and " + b);
}
assert.ok(wordById.one.examples.some(key => exampleById[key].text === "一"));
assert.equal(wordById.meet.kind, "word");
assert.equal(wordById.tomorrow.kind, "word");
assert.equal(wordById["tomorrow-meeting"].kind, "phrase");
for (const item of activities) {
    assert.ok(item.title && item.skill && item.hint && item.words.length, item.id);
    for (const id of item.words) assert.ok(Object.hasOwn(wordById, id), id);
}
for (const phrase of Object.values(exampleById)) assert.ok(phrase.text && phrase.pinyin && phrase.meaning);
assert.deepEqual(drinkIds, ["tea", "water", "coffee"]);
assert.equal(orderTiles.map(id => wordById[id].text).join("") + "。", phrases.order.text);
assert.equal(phrases.statement.text.replace("。", "吗？"), phrases.question.text);
assert.equal(phrases.waterStatement.text.replace("。", "吗？"), phrases.waterQuestion.text);
assert.equal(phrases.coffeeStatement.text.replace("。", "吗？"), phrases.coffeeQuestion.text);
console.log("Checked " + practical.length + " lessons, " + foundations.length + " Foundations activities, 3 final tasks, " + guided.size + " beginner words, " + recognition.size + " recognition characters, " + characters.length + " handwriting targets, " + sentences.size + " contextual sentences, " + dialogues.length + " dialogues, " + words.length + " senses, " + rules.length + " rules and " + contentRoutes.length + " routes.");
