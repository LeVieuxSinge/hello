import { activities, lesson, wordById } from "../data/mandarin.ts";
import { lessons, practiceSets } from "../data/lessons.ts";
import type { Answer, Evidence, LearningState, LegacyState, LessonRecord, Prompt, Sense, Task } from "../types/learning.ts";

export function emptyLesson(first: string): LessonRecord {
    return { current: first, completed: [], previous: [], answers: {}, attempts: {}, evidence: [], replays: 0 };
}

export function initialState(): LearningState {
    return {
        version: 2,
        currentLesson: "meet-mandarin",
        practice: [],
        lessons: { [lesson.id]: emptyLesson(activities[0]!.id) },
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

export function migrateLegacy(saved: LegacyState): LearningState {
    const { lesson: cafe, ...language } = saved;
    return restoreState({
        ...language, version: 2, currentLesson: lesson.id, practice: [],
        lessons: { [lesson.id]: { ...cafe, evidence: [], replays: 0 } },
    });
}

export function restoreState(saved?: LearningState) {
    if (!saved || saved.version !== 2) return initialState();
    const cafe = saved.lessons[lesson.id];
    for (const record of Object.values(saved.lessons)) record.replays ??= 0;
    const current = cafe.current;
    const progress = lessonProgress(saved);
    if (!activities.some(item => item.id === current) && !(current === "recap" && progress.finished)) {
        cafe.current = progress.next?.id ?? "recap";
    }
    return saved;
}

export function lessonProgress(state: LearningState) {
    const { completed, previous } = state.lessons[lesson.id];
    const done = activities.filter(item => completed.includes(item.id)).length;
    const seen = activities.filter(item => !completed.includes(item.id) && previous.includes(item.id)).length;
    const next = activities.find(item => !completed.includes(item.id) && !previous.includes(item.id));
    return { done, seen, total: done + seen, finished: !next, next };
}

export function activityStatus(state: { lessons: Record<string, { completed: readonly string[]; previous: readonly string[]; current: string; answers: Record<string, unknown> }> }, id: string, courseLesson: string = lesson.id) {
    const record = state.lessons[courseLesson];
    if (record?.completed.includes(id)) return "Completed here";
    if (record?.previous.includes(id)) return "Previously studied";
    return record?.current === id && record.answers[id] ? "In progress" : "Ready";
}

export function skipTo(state: LearningState, id: string) {
    skipActivities(state, lesson.id, activities.map(item => item.id), id);
}

export function skipActivities(state: LearningState, lessonId: string, stages: string[], id: string) {
    const index = stages.indexOf(id);
    if (index < 0) return;
    const record = openLesson(state, lessonId);
    for (const activity of stages.slice(0, index)) {
        if (!record.completed.includes(activity) && !record.previous.includes(activity)) {
            record.previous.push(activity);
        }
    }
    record.current = id;
    state.currentLesson = lessonId;
}

export function undoSkip(state: LearningState, id: string, lessonId: string = lesson.id) {
    const record = state.lessons[lessonId];
    if (!record) return;
    record.previous = record.previous.filter(item => item !== id);
    record.current = lessonId === lesson.id ? lessonProgress(state).next?.id ?? record.current : id;
}

export function saveAnswer(state: LearningState, id: string, answer: Answer) {
    const cafe = state.lessons[lesson.id];
    cafe.answers[id] = answer;
    cafe.current = id;
    if (answer.correct !== undefined) {
        const attempts = cafe.attempts[id] ??= [];
        attempts.push(answer.correct);
        cafe.evidence.push({
            activity: id, variant: 0, help: answer.help === "hint" ? "hint" : "none",
            skill: id === "build" ? "tiles" : id === "recognize" ? (answer.reading ? "reading" : "listening") : "recognition",
            outcome: answer.correct ? "correct" : "retry",
        });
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
    const cafe = state.lessons[lesson.id];
    if (!cafe.completed.includes(id)) cafe.completed.push(id);
    cafe.previous = cafe.previous.filter(item => item !== id);
    cafe.answers = Object.fromEntries(Object.entries(cafe.answers).filter(([key]) => key !== id));
    for (const word of activity.words) studyWord(state, word);
    const isPending = (item: typeof activity) => !cafe.completed.includes(item.id) && !cafe.previous.includes(item.id);
    const next = activities.slice(index + 1).find(isPending) ?? activities.find(isPending);
    cafe.current = next?.id ?? "recap";
}

export function openLesson(state: LearningState, id: string) {
    if (id === lesson.id) {
        state.currentLesson = id;
        return state.lessons[lesson.id];
    }
    const content = lessons[id] ?? practiceSets[id];
    if (!content) throw new Error(`Unknown lesson ${id}`);
    if (lessons[id]) state.currentLesson = id;
    return state.lessons[id] ??= emptyLesson("model");
}

export function saveTask(state: LearningState, id: string, task: Task, answer: Answer, evidence?: Evidence) {
    const record = openLesson(state, id);
    record.current = task.id;
    // A restored checklist can be a read-only Vue proxy. IndexedDB needs plain data.
    record.answers[task.id] = answer.reflection ? { ...answer, reflection: [...answer.reflection] } : answer;
    if (evidence) {
        if (practiceSets[id]) state.practice.push({ ...evidence, lessonId: id });
        else record.evidence.push(evidence);
    }
}

export function courseStatus(state: { lessons: Record<string, { completed: readonly string[]; previous: readonly string[] }> }, id: string) {
    const record = state.lessons[id];
    if (!record) return "Start";
    const required = id === lesson.id ? activities.map(item => item.id) : ["model", ...lessons[id]!.tasks.map(task => task.id)];
    if (required.every(activity => record.completed.includes(activity))) return "Completed here";
    if (required.every(activity => record.completed.includes(activity) || record.previous.includes(activity))) return "Prior study";
    return "Continue";
}

export function finishTask(state: LearningState, id: string, activity: string, next: string) {
    const record = openLesson(state, id);
    if (!record.completed.includes(activity)) record.completed.push(activity);
    record.previous = record.previous.filter(value => value !== activity);
    record.answers = Object.fromEntries(Object.entries(record.answers).filter(([key]) => key !== activity));
    record.current = next;
    const content = lessons[id] ?? practiceSets[id]!;
    if (activity === "model") {
        for (const word of content.introduced) studyWord(state, word);
    }
    else {
        const task = content.tasks.find(item => item.id === activity);
        if (task) studyWord(state, task.review);
    }
}

export function normalizeMessage(text: string) {
    return text.normalize("NFKC").replace(/[\s，,。！？!?]/g, "");
}

export function missingDetails(prompt: Prompt, message: string) {
    const text = normalizeMessage(message);
    const missing = [...new Set((prompt.details ?? [])
        .filter(item => !item.forms.some(form => text.includes(normalizeMessage(form))))
        .map(item => item.label))];
    if (!/\p{Script=Han}/u.test(text)) missing.push("use Simplified Chinese");
    if (prompt.paragraphs && message.split(/\n+/).filter(line => /\p{Script=Han}/u.test(line)).length < prompt.paragraphs) {
        missing.push(`write ${prompt.paragraphs} short paragraphs on separate lines`);
    }
    return missing;
}

export function retryAnswer(answer: Answer | undefined, variant: number): Answer {
    // A changed prompt starts with a blank draft, retaining the support already used.
    return { variant, priorHelp: answer?.attempted ? "model" : answerHelp(answer), reading: answer?.reading };
}

export function answerHelp(answer?: Answer) {
    if (answer?.help === "model" || answer?.priorHelp === "model") return "model";
    if (answer?.help === "hint" || answer?.priorHelp === "hint") return "hint";
    return undefined;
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

export function searchWords(words: Sense[], query: string) {
    const key = normalizeSearch(query);
    return words.filter(word => [word.pinyin, word.text, word.meaning, word.canonical, word.spoken, word.numbered]
        .some(value => normalizeSearch(value).includes(key)));
}

export function getWords(ids: readonly string[]) {
    return ids.map(id => wordById[id]).filter((word): word is Sense => !!word);
}
