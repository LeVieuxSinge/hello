import { openDB, type DBSchema, type IDBPDatabase } from "idb";
import { useBroadcastChannel } from "@vueuse/core";
import type { LearningState } from "#shared/types/learning";
import { language, lesson } from "#shared/data/mandarin";
import { initialState, lessonProgress, restoreState } from "#shared/utils/learning";

interface StudyDatabase extends DBSchema {
    progress: { key: string; value: LearningState };
}

type Update = (state: LearningState) => void;
const key = `${language.id}/${lesson.id}`;

function createLearning() {
    const state = shallowRef(initialState());
    const ready = shallowRef(false);
    const temporary = shallowRef(false);
    const progress = computed(() => lessonProgress(state.value));
    const sync = useBroadcastChannel<number, number>({ name: "hello-progress" });
    let db: IDBPDatabase<StudyDatabase> | undefined;
    const saving = shallowRef(false);
    const pending: Update[] = [];

    function useSessionOnly() {
        temporary.value = true;
        saving.value = false;
        pending.length = 0;
        db?.close();
        db = undefined;
    }

    onMounted(async () => {
        try {
            db = await openDB<StudyDatabase>("hello", 1, {
                upgrade(database) {
                    database.createObjectStore("progress");
                },
                blocking: useSessionOnly,
                terminated: useSessionOnly,
            });
            const saved = await db.get("progress", key);
            state.value = restoreState(saved);
            for (const change of pending) change(state.value);
        }
        catch {
            useSessionOnly();
        }
        finally {
            ready.value = true;
            if (db && pending.length) {
                const changes = pending.splice(0);
                for (const change of changes) persist(change);
            }
        }
    });

    onBeforeUnmount(() => db?.close());

    // Read inside the write transaction so an older tab cannot overwrite newer work.
    function update(change: Update) {
        const next = structuredClone(state.value);
        change(next);
        state.value = next;
        if (!ready.value) pending.push(change);
        else if (db) persist(change);
    }

    async function persist(change: Update) {
        if (!db) return;
        saving.value = true;
        pending.push(change);
        try {
            const transaction = db.transaction("progress", "readwrite");
            const saved = restoreState(await transaction.store.get(key));
            change(saved);
            await transaction.store.put(saved, key);
            await transaction.done;
            pending.shift();
            if (!pending.length) {
                state.value = saved;
                saving.value = false;
            }
            if (sync.isSupported.value) sync.post(Date.now());
        }
        catch {
            useSessionOnly();
        }
    }

    watch(sync.data, async () => {
        if (!db || pending.length) return;
        try {
            const current = await db.get("progress", key);
            if (!pending.length) state.value = restoreState(current);
        }
        catch {
            useSessionOnly();
        }
    });

    function preference<K extends keyof LearningState["preferences"]>(name: K, value: LearningState["preferences"][K]) {
        update((record) => {
            record.preferences[name] = value;
        });
    }

    function reset() {
        update(record => Object.assign(record, initialState()));
    }

    return { state: readonly(state), progress, ready: readonly(ready), temporary: readonly(temporary), saving: readonly(saving), update, preference, reset };
}

const learningKey: InjectionKey<ReturnType<typeof createLearning>> = Symbol("learning");

export function provideLearning() {
    const learning = createLearning();
    provide(learningKey, learning);
    return learning;
}

export function useLearning() {
    const learning = inject(learningKey);
    if (!learning) throw new Error("Learning state requires the Hello app shell.");
    return learning;
}
