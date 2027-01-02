<script setup lang="ts">
import { wordById, exampleById } from "#shared/data/mandarin";
import { rateRecall } from "#shared/utils/learning";

const { state, update, ready } = useLearning();
const queue = shallowRef<string[]>([]);
const revealed = shallowRef(false);
const started = shallowRef(false);
const word = computed(() => wordById[queue.value[0] ?? ""]);
const misses = shallowRef<Record<string, number>>({});
const missed = computed(() => misses.value[word.value?.id ?? ""] ?? 0);
const example = computed(() => {
    const keys = word.value?.examples;
    return keys && exampleById[keys[missed.value % keys.length]!];
});

function start() {
    const entries = [...state.value.review].sort((a, b) => a.due - b.due);
    queue.value = entries.slice(0, 6).map(entry => entry.wordId);
    started.value = true;
    misses.value = Object.fromEntries(entries.filter(entry => entry.due > 0 && entry.repetitions === 0)
        .map(entry => [entry.wordId, 1]));
    revealed.value = false;
}

function rate(recalled: boolean) {
    const id = word.value?.id;
    if (!id || !revealed.value) return;
    const now = Date.now();
    update(record => rateRecall(record, id, recalled, now));
    queue.value = queue.value.slice(1);
    if (!recalled) {
        misses.value = { ...misses.value, [id]: missed.value + 1 };
        queue.value.push(id);
    }
    revealed.value = false;
}

watch(ready, (loaded) => {
    if (loaded) start();
}, { immediate: true });
</script>

<template>
    <div>
        <StudioHeading
            title="Smart Review"
            subtitle="Practice · Vocabulary recall"
        />
        <div class="grid grid-cols-[minmax(0,1.75fr)_minmax(300px,1fr)] items-start gap-6 max-[901px]:grid-cols-1 max-[901px]:gap-4">
            <section :class="panelStyle({ class: 'grid min-w-0 grid-cols-1 gap-5 max-desktop:gap-4' })">
                <p
                    v-if="!started"
                    role="status"
                >
                    Opening your review…
                </p>
                <template v-else-if="word">
                    <div class="flex items-center justify-between gap-2.5">
                        <h2>{{ missed ? 'What does it mean here?' : 'What does this mean?' }}</h2>
                        <span class="text-caption text-muted">{{ queue.length }} left</span>
                    </div>
                    <template v-if="missed && !revealed">
                        <p class="text-muted">
                            Hint · {{ word.category }} · {{ word.partOfSpeech }}
                        </p>
                        <p
                            v-if="example"
                            class="font-hanzi text-xl"
                            lang="zh-Hans"
                        >
                            {{ example.text }}
                        </p>
                    </template>
                    <LearningPhrase
                        v-if="revealed && example"
                        :phrase="example"
                        show-meaning
                        show-reading
                    />
                    <div class="bg-secondary text-paper-ink rounded-card p-6 text-center">
                        <p
                            class="font-display font-semibold leading-[1.3] text-6xl"
                            lang="zh-Hans"
                        >
                            {{ word.text }}
                        </p>
                        <p
                            v-if="revealed || state.preferences.pinyin"
                            class="mt-3"
                        >
                            {{ word.pinyin }}
                        </p>
                        <div
                            v-if="revealed"
                            class="mt-3"
                        >
                            <strong>{{ word.meaning }}</strong>
                            <LearningSpeak
                                :text="word.text"
                                class="ms-2"
                            />
                        </div>
                    </div>
                    <UButton
                        v-if="!revealed"
                        @click="revealed = true"
                    >
                        Show answer
                    </UButton>
                    <div
                        v-else
                        class="flex flex-wrap items-center gap-3 justify-center"
                    >
                        <UButton
                            variant="soft"
                            @click="rate(false)"
                        >
                            Practice again
                        </UButton>
                        <UButton
                            @click="rate(true)"
                        >
                            I remembered
                        </UButton>
                    </div>
                </template>
                <template v-else-if="state.review.length">
                    <h2>Review complete</h2>
                    <p class="text-muted">
                        Your responses are saved. Pick up another set whenever you feel like it.
                    </p>
                    <UButton
                        class="self-start"
                        @click="start"
                    >
                        Review another set
                    </UButton>
                </template>
                <template v-else>
                    <h2>Choose a word to review</h2>
                    <p class="text-muted">
                        Open a word in the Library and choose Add to Smart Review, or study a word in a lesson.
                    </p>
                    <UButton
                        to="/library"
                    >
                        Open Library
                    </UButton>
                </template>
                <UButton
                    variant="ghost"
                    size="sm"
                    class="justify-self-start"
                    to="/practice"
                    icon="i-lucide-arrow-left"
                >
                    Back to practice
                </UButton>
            </section>
            <aside :class="panelStyle({ kind: 'note' })">
                <h2>At your own pace</h2>
                <p class="text-muted mt-3">
                    Each set starts with up to six words. Choose Practice again to bring a word back in this set. You can leave at any time.
                </p>
            </aside>
        </div>
    </div>
</template>
