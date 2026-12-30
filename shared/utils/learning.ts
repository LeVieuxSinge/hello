import { activities, wordById } from "../data/mandarin.ts";
import type { Answer, LearningState, Word } from "../types/learning.ts";

export function initialState(): LearningState {
    return {
        version: 1,
        lesson: { current: "drinks", completed: [], previous: [], answers: {}, attempts: {} },
        quiz: { attempts: 0, correct: 0 },
        favorites: [],
        studied: [],
        characters: [],
        review: [],
        reviews: 0,
        guide: [],
        preferences: { collapsed: false, pinyin: true, translations: true, autoplay: false, voice: "", rate: 1 },
    };
}

export function restoreState(saved?: LearningState) {
    if (!saved || saved.version !== 1) return initialState();
    const current = saved.lesson.current;
    const progress = lessonProgress(saved);
    if (!activities.some(item => item.id === current) && !(current === "recap" && progress.finished)) {
        saved.lesson.current = progress.next?.id ?? "recap";
    }
    return saved;
}

export function lessonProgress(state: LearningState) {
    const { completed, previous } = state.lesson;
    const done = activities.filter(item => completed.includes(item.id)).length;
    const seen = activities.filter(item => !completed.includes(item.id) && previous.includes(item.id)).length;
    const next = activities.find(item => !completed.includes(item.id) && !previous.includes(item.id));
    return { done, seen, total: done + seen, finished: !next, next };
}

export function activityStatus(state: { lesson: { completed: readonly string[]; previous: readonly string[]; current: string; answers: Record<string, unknown> } }, id: string) {
    if (state.lesson.completed.includes(id)) return "Completed here";
    if (state.lesson.previous.includes(id)) return "Previously studied";
    return state.lesson.current === id && state.lesson.answers[id] ? "In progress" : "Ready";
}

export function skipTo(state: LearningState, id: string) {
    const index = activities.findIndex(activity => activity.id === id);
    if (index < 0) return;
    const { lesson } = state;
    for (const activity of activities.slice(0, index)) {
        if (!lesson.completed.includes(activity.id) && !lesson.previous.includes(activity.id)) {
            lesson.previous.push(activity.id);
        }
    }
    lesson.current = id;
}

export function undoSkip(state: LearningState, id: string) {
    state.lesson.previous = state.lesson.previous.filter(item => item !== id);
    state.lesson.current = lessonProgress(state).next?.id ?? state.lesson.current;
}

export function saveAnswer(state: LearningState, id: string, answer: Answer) {
    state.lesson.answers[id] = answer;
    state.lesson.current = id;
    if (answer.correct !== undefined) {
        const attempts = state.lesson.attempts[id] ??= [];
        attempts.push(answer.correct);
    }
}

export function addReview(state: LearningState, wordId: string) {
    if (!state.review.some(item => item.wordId === wordId)) {
        state.review.push({ wordId, due: 0, repetitions: 0 });
    }
}

export function studyWord(state: LearningState, id: string) {
    if (state.studied.includes(id)) return;
    state.studied.push(id);
    addReview(state, id);
}

export function completeActivity(state: LearningState, id: string) {
    const index = activities.findIndex(item => item.id === id);
    const activity = activities[index];
    if (!activity) return;
    const { lesson } = state;
    if (!lesson.completed.includes(id)) lesson.completed.push(id);
    lesson.previous = lesson.previous.filter(item => item !== id);
    lesson.answers = Object.fromEntries(Object.entries(lesson.answers).filter(([key]) => key !== id));
    for (const word of activity.words) studyWord(state, word);
    const isPending = (item: typeof activity) => !lesson.completed.includes(item.id) && !lesson.previous.includes(item.id);
    const next = activities.slice(index + 1).find(isPending) ?? activities.find(isPending);
    lesson.current = next?.id ?? "recap";
}

export function toggleFavorite(state: LearningState, id: string) {
    if (state.favorites.includes(id)) state.favorites = state.favorites.filter(word => word !== id);
    else state.favorites.unshift(id);
}

export function toggleReview(state: LearningState, id: string) {
    if (state.review.some(item => item.wordId === id)) state.review = state.review.filter(item => item.wordId !== id);
    else addReview(state, id);
}

export function rateRecall(state: LearningState, id: string, recalled: boolean, now: number) {
    const item = state.review.find(entry => entry.wordId === id);
    if (!item) return;
    state.reviews++;
    item.repetitions = recalled ? item.repetitions + 1 : 0;
    const delay = recalled ? 86400000 * Math.min(14, 2 ** (item.repetitions - 1)) : 60000;
    item.due = now + delay;
    if (!state.studied.includes(id)) state.studied.push(id);
}

export function normalizeSearch(text: string) {
    return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[\s-]/g, "");
}

export function searchWords(words: Word[], query: string) {
    const key = normalizeSearch(query);
    return words.filter(word => [word.pinyin, word.text, word.meaning].some(value => normalizeSearch(value).includes(key)));
}

export function getWords(ids: readonly string[]) {
    return ids.map(id => wordById[id]).filter((word): word is Word => !!word);
}
