import assert from "node:assert/strict";
import { test } from "node:test";
import { activities, words } from "../shared/data/mandarin.ts";
import {
    completeActivity, initialState, lessonProgress, rateRecall, restoreState, saveAnswer,
    searchWords, skipTo, toggleFavorite, toggleReview, undoSkip,
} from "../shared/utils/learning.ts";

test("prior study advances the lesson without creating evidence", () => {
    const state = initialState();
    skipTo(state, "question");
    assert.deepEqual(lessonProgress(state), { done: 0, seen: 4, total: 4, finished: false, next: activities[4] });
    assert.equal(state.lesson.current, "question");
    assert.deepEqual(state.lesson.attempts, {});
    assert.deepEqual(state.studied, []);
    assert.deepEqual(state.review, []);
    for (const item of activities.slice(4)) completeActivity(state, item.id);
    assert.equal(lessonProgress(state).finished, true);
    assert.equal(lessonProgress(state).seen, 4);
    completeActivity(state, "recognize");
    completeActivity(state, "recognize");
    assert.deepEqual(lessonProgress(state), { done: 4, seen: 3, total: 7, finished: true, next: undefined });
    undoSkip(state, "cup");
    assert.equal(state.lesson.current, "cup");
    assert.equal(lessonProgress(state).finished, false);
});

test("skip preserves existing work and a draft survives a content change", () => {
    const state = initialState();
    completeActivity(state, "drinks");
    saveAnswer(state, "recognize", { choice: "茶", correct: false });
    skipTo(state, "question");
    skipTo(state, "question");
    assert.equal(lessonProgress(state).seen, 3);
    assert.deepEqual(state.lesson.attempts.recognize, [false]);
    assert.equal(state.lesson.answers.recognize.choice, "茶");
    state.lesson.current = "removed";
    assert.equal(restoreState(state).lesson.current, "question");
    assert.equal(restoreState({ version: 0 }).version, 1);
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
        assert.deepEqual(searchWords(words, query).map(word => word.id), ["tea"]);
    }
    assert.equal(searchWords(words, "yi bei")[0].id, "one-cup");
});
