<script setup lang="ts">
import { wordById, words, exampleById } from "#shared/data/mandarin";
import { lessonPath, rulePath } from "#shared/data/routes";
import { toggleFavorite, toggleReview } from "#shared/utils/learning";

definePageMeta({ validate: route => typeof route.params.word === "string" && Object.hasOwn(wordById, route.params.word) });
const route = useRoute();
const { state, update } = useLearning();
const word = computed(() => wordById[String(route.params.word)]!);
const name = computed(() => word.value.meaning[0]!.toUpperCase() + word.value.meaning.slice(1));
const saved = computed(() => state.value.favorites.includes(word.value.id));
const reviewing = computed(() => state.value.review.some(item => item.wordId === word.value.id));
const related = computed(() => words.filter(item => item.id !== word.value.id && item.category === word.value.category).slice(0, 3));

function toggle(kind: "save" | "review") {
    const id = word.value.id;
    update(record => kind === "save" ? toggleFavorite(record, id) : toggleReview(record, id));
}
</script>

<template>
    <div>
        <StudioHeading
            :title="name"
            :subtitle="'Library · ' + word.category"
        />
        <div class="stack">
            <div class="between word-actions">
                <UButton
                    class="text-action"
                    icon="i-lucide-arrow-left"
                    to="/library"
                >
                    Back to list
                </UButton>
                <div class="actions">
                    <UButton
                        :class="saved ? 'action-soft' : 'action'"
                        :aria-pressed="saved"
                        :icon="saved ? 'i-lucide-bookmark-check' : 'i-lucide-bookmark'"
                        @click="toggle('save')"
                    >
                        {{ saved ? "Saved" : "Save" }}
                    </UButton>
                    <UButton
                        class="action-soft"
                        :aria-pressed="reviewing"
                        @click="toggle('review')"
                    >
                        {{ reviewing ? "In review ✓" : "Add to Smart Review" }}
                    </UButton>
                </div>
            </div>
            <div class="detail">
                <section class="word tone-paper">
                    <span
                        class="display-hanzi"
                        :class="{ long: word.text.length > 1 }"
                        lang="zh-Hans"
                    >{{ word.text }}</span>
                    <strong>{{ word.pinyin }}</strong>
                    <span>{{ word.meaning }}</span>
                    <LearningSpeak
                        class="mt-5"
                        :text="word.text"
                    />
                </section>
                <section class="card examples">
                    <h2>In a sentence</h2>
                    <LearningPhrase
                        v-for="key in word.examples"
                        :key="key"
                        :phrase="exampleById[key]!"
                    />
                </section>
            </div>
            <div class="section-note">
                <h3>{{ word.id === 'tea' ? 'A cup of tea' : 'How to use it' }}</h3>
                <p class="mt-2 muted">
                    {{ word.id === 'tea' ? 'Use 杯 (bēi) to count cups. 一杯茶 (yì bēi chá) means “a cup of tea.”' : word.note }}
                </p>
                <UButton
                    v-if="word.id === 'ma'"
                    :to="rulePath"
                    class="text-action mt-2 -ml-2"
                    trailing-icon="i-lucide-chevron-right"
                >
                    View rule
                </UButton>
                <UButton
                    v-else
                    :to="lessonPath"
                    class="text-action mt-2 -ml-2"
                    trailing-icon="i-lucide-chevron-right"
                >
                    Go to lesson
                </UButton>
            </div>
            <h2>Related words</h2>
            <div class="related">
                <LibraryWordCard
                    v-for="item in related"
                    :key="item.id"
                    :word="item"
                />
            </div>
        </div>
    </div>
</template>

<style scoped>
.word-actions { flex-wrap: wrap; }
.detail { display: grid; grid-template-columns: minmax(270px, 1fr) minmax(0, 1.8fr); gap: 20px; }
.word { border-radius: 22px; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 8px; text-align: center; padding: 25px; }
.display-hanzi { font-size: 112px; }
.long { font-size: 82px; }
.word strong { font-size: 26px; font-weight: 600; }
.examples { display: grid; align-content: start; gap: 22px; }
.examples .phrase + .phrase { padding-top: 22px; border-top: 1px solid var(--line); }
.related { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
@media (max-width: 1050px) {
    .related { grid-template-columns: 1fr; }
    .detail { grid-template-columns: 1fr; }
    .display-hanzi { font-size: 80px; }
}
@media (max-width: 500px) {
    .word-actions .actions { gap: 8px; }
    .word-actions .actions > * { font-size: 13px; }
    .word { padding: 16px; }
}
</style>
