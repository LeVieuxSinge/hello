import assert from "node:assert/strict";
import { test } from "node:test";
import { readFile } from "node:fs/promises";
import { activities, lesson, words } from "../shared/data/mandarin.ts";
import {
    completeActivity, initialState, lessonProgress, rateRecall, restoreState, saveAnswer, missingDetails, retryAnswer, answerHelp,
    searchWords, skipTo, toggleFavorite, toggleReview, undoSkip, migrateLegacy, skipActivities, courseStatus, finishTask, saveTask,
} from "../shared/utils/learning.ts";
import { lessons } from "../shared/data/lessons.ts";
import { glossText } from "../shared/data/mandarin/glossary.ts";

test("group updates need a time, place, recipient and action specific to the current notice", () => {
    const [first, changed] = lessons["advanced-final"].tasks.find(task => task.id === "group").prompts;
    assert.deepEqual(missingDetails(first, "你好"), ["four o’clock", "the school", "the group", "the next action"]);
    assert.deepEqual(missingDetails(first, "大家四点在学校见，早点出发。"), []);
    assert.deepEqual(missingDetails(changed, "大家四点在学校见，早点出发。"), ["five o’clock", "the next action"]);
    assert.deepEqual(missingDetails(changed, "各位，5点在校门见，坐公交车吧。"), []);
});

test("a restored checklist stays cloneable when the learner checks a draft again", () => {
    const state = initialState();
    const id = "advanced-final";
    const task = lessons[id].tasks.find(task => task.id === "group");
    const reflection = new Proxy([], {});
    saveTask(state, id, task, { reflection, text: "大家四点学校见！请提前出发。" });
    assert.deepEqual(structuredClone(state).lessons[id].answers.group.reflection, []);
});

test("a retry hides the model, drops the previous draft and retains prior help", () => {
    const hinted = retryAnswer({ text: "三点", help: "hint" }, 1);
    assert.equal(answerHelp(hinted), "hint");
    assert.equal(hinted.text, undefined);
    const retry = retryAnswer({ ...hinted, attempted: true, correct: false }, 0);
    assert.equal(answerHelp(retry), "model");
    assert.equal(retry.help, undefined);
    assert.equal(retry.attempted, undefined);
    assert.equal(answerHelp(retryAnswer({ priorHelp: "model" }, 1)), "model");
});

test("prior study advances the lesson without creating evidence", () => {
    const state = initialState();
    skipTo(state, "question");
    assert.deepEqual(lessonProgress(state), { done: 0, seen: 4, total: 4, finished: false, next: activities[4] });
    assert.equal(state.lessons[lesson.id].current, "question");
    assert.deepEqual(state.lessons[lesson.id].attempts, {});
    assert.deepEqual(state.studied, []);
    assert.deepEqual(state.review, []);
    for (const item of activities.slice(4)) completeActivity(state, item.id);
    assert.equal(lessonProgress(state).finished, true);
    assert.equal(lessonProgress(state).seen, 4);
    completeActivity(state, "recognize");
    completeActivity(state, "recognize");
    assert.deepEqual(lessonProgress(state), { done: 4, seen: 3, total: 7, finished: true, next: undefined });
    undoSkip(state, "cup");
    assert.equal(state.lessons[lesson.id].current, "cup");
    assert.equal(lessonProgress(state).finished, false);
});

test("skip preserves existing work and a draft survives a content change", () => {
    const state = initialState();
    completeActivity(state, "drinks");
    saveAnswer(state, "recognize", { choice: "茶", correct: false });
    skipTo(state, "question");
    skipTo(state, "question");
    assert.equal(lessonProgress(state).seen, 3);
    const cafe = state.lessons[lesson.id];
    assert.deepEqual(cafe.attempts.recognize, [false]);
    assert.equal(cafe.answers.recognize.choice, "茶");
    cafe.current = "removed";
    assert.equal(restoreState(state).lessons[lesson.id].current, "question");
    assert.equal(restoreState({ version: 0 }).version, 2);
});

test("a version 1 browser record retains the café draft, prior study and language preferences", async () => {
    const legacy = JSON.parse(await readFile(new URL("./fixtures/cafe-v1.json", import.meta.url), "utf8"));
    const { lesson: cafe, version, ...shared } = legacy;
    assert.equal(version, 1);
    const { lessons, ...language } = migrateLegacy(structuredClone(legacy));
    assert.deepEqual(lessons[lesson.id], { ...cafe, evidence: [], replays: 0 });
    assert.deepEqual(language, { ...shared, currentLesson: lesson.id, version: 2, practice: [] });
});

test("saving, studying and review stay independent", () => {
    const state = initialState();
    toggleFavorite(state, "tea");
    toggleReview(state, "tea");
    completeActivity(state, "drinks");
    toggleFavorite(state, "tea");
    assert.equal(state.favorites.length, 0);
    assert.equal(state.review.length, 3);
    rateRecall(state, "tea", true, 1000);
    assert.equal(state.review[0].due, 86401000);
    rateRecall(state, "tea", false, 2000);
    assert.equal(state.review[0].due, 62000);
    assert.equal(state.reviews, 2);
    assert.equal(state.studied.length, 3);
});

test("English, characters and pinyin locate the same word", () => {
    for (const query of ["tea", "茶", "chá", "CHA"]) {
        assert.equal(searchWords(words, query)[0].id, "tea");
    }
    assert.equal(searchWords(words, "yi bei")[0].id, "one-cup");
    assert.equal(searchWords(words, "ni3 hao3")[0].id, "hello");
});

test("inline explanations distinguish words, connected readings and phone digits", () => {
    const sentence = lessons["agree-on-the-visit"].explanation;
    const parts = glossText(sentence);
    assert.equal(parts.map(part => part.value).join(""), sentence);
    assert.deepEqual(parts.flatMap(part => part.gloss ? [part.gloss.meaning] : []), ["want to", "first", "then", "together"]);
    const terms = glossText("In a café, say ní hǎo. Read 0123 digit by digit.").filter(item => item.gloss);
    assert.deepEqual(terms.map(item => item.gloss.text), ["你好", "零幺二三"]);
    assert.equal(glossText("Use 得 pronounced děi for an obligation.").find(item => item.value === "得").gloss.meaning, "have to");
    assert.equal(glossText("This 得 sounds like de.").find(item => item.value === "得").gloss.pinyin, "de");
});

test("a course skip, a guided reply and an independent answer carry separate credit", () => {
    const state = initialState();
    const id = "meet-mandarin";
    const [listening, speaking] = lessons[id].tasks;
    skipActivities(state, id, ["model", listening.id, speaking.id], speaking.id);
    const record = state.lessons[id];
    assert.deepEqual(record.previous, ["model", listening.id]);
    assert.deepEqual(record.evidence, []);
    saveTask(state, id, speaking, { attempted: true }, {
        activity: speaking.id, variant: 0, skill: "speaking", help: "hint", outcome: "reflection",
    });
    finishTask(state, id, speaking.id, "recap");
    assert.equal(courseStatus(state, id), "Prior study");
    undoSkip(state, listening.id, id);
    assert.equal(record.current, listening.id);
    assert.equal(courseStatus(state, id), "Continue");
    saveTask(state, id, listening, { correct: true }, {
        activity: listening.id, variant: 1, skill: "listening", help: "none", outcome: "correct",
    });
    finishTask(state, id, listening.id, speaking.id);
    finishTask(state, id, "model", listening.id);
    assert.equal(courseStatus(state, id), "Completed here");
    assert.equal(record.evidence.length, 2);
    assert.deepEqual(record.previous, []);
});
