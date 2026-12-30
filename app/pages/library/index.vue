<script setup lang="ts">
import { words } from "#shared/data/mandarin";
import { getWords, searchWords } from "#shared/utils/learning";

const { state } = useLearning();
const route = useRoute();
const query = shallowRef("");
const saved = computed(() => route.query.tab === "saved");
const source = computed(() => saved.value ? getWords(state.value.favorites) : words);
const results = computed(() => searchWords(source.value, query.value));
const groups = computed(() => {
    const categories = ["Drinks", "Ordering", "Questions"];
    return categories.map(name => ({ name, entries: results.value.filter(word => word.category === name) }))
        .filter(group => group.entries.length);
});
</script>

<template>
    <div>
        <StudioHeading
            title="Library"
            subtitle="Mandarin · Simplified Chinese"
            hide-search
        />
        <div class="between mb-5">
            <div class="actions">
                <UButton
                    to="/library"
                    :class="saved ? 'text-action' : 'action-soft'"
                >
                    Browse
                </UButton>
                <UButton
                    to="/library?tab=saved"
                    :class="saved ? 'action-soft' : 'text-action'"
                >
                    Saved
                </UButton>
            </div>
            <span class="small muted">{{ results.length }} {{ results.length === 1 ? "word" : "words" }}</span>
        </div>
        <UInput
            v-model="query"
            icon="i-lucide-search"
            class="w-full"
            size="xl"
            placeholder="Search by word, pinyin or meaning"
            aria-label="Search by word, pinyin or meaning"
        />
        <div
            v-if="!results.length"
            class="card mt-6"
            role="status"
        >
            <h2>{{ saved && !query ? "No saved words yet" : "No matches" }}</h2>
            <p class="muted mt-2">
                {{ saved && !query ? "Open a word and choose Save to keep it here." : "Try an English word or its pronunciation, such as tea or cha." }}
            </p>
            <UButton
                v-if="saved"
                class="text-action mt-3"
                to="/library"
                @click="query = ''"
            >
                Browse all words
            </UButton>
            <UButton
                v-else
                class="text-action mt-3"
                @click="query = ''"
            >
                Clear search
            </UButton>
        </div>
        <section
            v-for="group in groups"
            :key="group.name"
            class="mt-7"
        >
            <h2 class="mb-4">
                {{ group.name }}
            </h2>
            <div class="word-grid">
                <LibraryWordCard
                    v-for="word in group.entries"
                    :key="word.id"
                    :word="word"
                />
            </div>
        </section>
    </div>
</template>

<style scoped>
.word-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
@media (max-width: 1180px) { .word-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 870px) { .word-grid { grid-template-columns: 1fr; } }
</style>
