import type { DBSchema, IDBPDatabase, IDBPObjectStore } from "idb";
import { language, lesson } from "#shared/data/mandarin";
import type { LanguageRecord, LearningState, LegacyState, LessonRecord } from "#shared/types/learning";
import { initialState, migrateLegacy, restoreState } from "#shared/utils/learning";

interface StoredLesson {
    id: string;
    record: LessonRecord;
}

export interface StudyDatabase extends DBSchema {
    progress: { key: string; value: LanguageRecord | LegacyState | StoredLesson };
}

type Store = IDBPObjectStore<StudyDatabase, ["progress"], "progress", "readwrite">;
const profile = `${language.id}/profile`;
const legacy = `${language.id}/${lesson.id}`;
const prefix = `${language.id}/lessons/`;

async function read(store: Store) {
    const shared = await store.get(profile);
    if (!shared) {
        const previous = await store.get(legacy);
        if (!previous) return initialState();
        if (!("version" in previous) || previous.version !== 1) throw new Error("Unsupported legacy progress");
        const migrated = migrateLegacy(previous);
        await write(store, migrated);
        return migrated;
    }
    if (!("version" in shared) || shared.version !== 2) throw new Error("Unsupported progress version");
    const records = await store.getAll(IDBKeyRange.bound(prefix, prefix + "\uffff"));
    const lessons = initialState().lessons;
    for (const entry of records) {
        if (!("record" in entry)) throw new Error("Invalid lesson record");
        lessons[entry.id] = entry.record;
    }
    return restoreState({ ...shared, lessons });
}

async function write(store: Store, state: LearningState, before?: LearningState) {
    const { lessons, ...shared } = state;
    const writes = [store.put(shared, profile)];
    for (const [id, record] of Object.entries(lessons)) {
        if (JSON.stringify(before?.lessons[id]) !== JSON.stringify(record)) {
            writes.push(store.put({ id, record }, prefix + id));
        }
    }
    await Promise.all(writes);
}

export async function loadProgress(db: IDBPDatabase<StudyDatabase>, change?: (record: LearningState) => void, reset = false) {
    const transaction = db.transaction("progress", "readwrite");
    const store = transaction.store;
    try {
        const saved = await read(store);
        if (change) {
            const before = structuredClone(saved);
            change(saved);
            if (reset) {
                await store.delete(legacy);
                await store.delete(IDBKeyRange.bound(prefix, prefix + "\uffff"));
            }
            await write(store, saved, reset ? undefined : before);
        }
        await transaction.done;
        return saved;
    }
    catch (error) {
        if (!transaction.error) transaction.abort();
        await transaction.done.catch(() => {});
        throw error;
    }
}
