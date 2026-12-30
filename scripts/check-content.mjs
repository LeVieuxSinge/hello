import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { activities, drinkIds, exampleById, orderTiles, phrases, sourceParts, wordById, words } from "../shared/data/mandarin.ts";
import { contentRoutes } from "../shared/data/routes.ts";

const source = await readFile("assets/data.ts", "utf8");
const spellings = [...source.matchAll(/pinyin: "([^"]+)",\s*symbol: "([^"]+)"/g)];
const hasEntry = (text, pinyin) => spellings.some(entry => entry[2] === text && entry[1] === pinyin);
const unique = ids => assert.equal(new Set(ids).size, ids.length, "Duplicate IDs");
unique(contentRoutes);
unique(words.map(word => word.id));
unique(activities.map(activity => activity.id));
assert.deepEqual(activities.map(item => item.id), ["drinks", "recognize", "cup", "exchange", "question", "repeat", "build"]);

for (const word of words) {
    assert.match(word.id, /^[a-z]+(-[a-z]+)*$/);
    assert.ok(word.text && word.pinyin && word.meaning && word.note && word.examples.length, word.id);
    for (const example of word.examples) {
        assert.ok(exampleById[example]?.text.includes(word.text), `${word.id} in ${example}`);
    }
    const parts = sourceParts[word.id] ?? [word.text];
    const sounds = word.id === "one-cup" ? ["yī", "bēi"] : word.pinyin.split(" ");
    assert.equal(parts.join(""), word.text);
    assert.ok(parts.every((text, i) => hasEntry(text, sounds[i])), `Source spelling for ${word.id}`);
    assert.ok(activities.some(activity => activity.words.includes(word.id)), word.id);
}

for (const item of activities) {
    assert.ok(item.title && item.skill && item.hint && item.words.length, item.id);
    for (const id of item.words) assert.ok(Object.hasOwn(wordById, id), id);
}
for (const phrase of Object.values(phrases)) {
    assert.ok(phrase.text && phrase.pinyin && phrase.meaning);
}
assert.deepEqual(drinkIds, ["tea", "water", "coffee"]);
assert.equal(orderTiles.map(id => wordById[id].text).join("") + "。", phrases.order.text);
assert.equal(phrases.statement.text.replace("。", "吗？"), phrases.question.text);
assert.equal(phrases.waterStatement.text.replace("。", "吗？"), phrases.waterQuestion.text);
console.log(`Checked ${words.length} study targets, ${activities.length} activities and ${contentRoutes.length} routes.`);
