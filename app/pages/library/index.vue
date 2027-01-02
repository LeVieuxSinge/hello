<script setup lang="ts">
import { words, categories, numberOrder } from "#shared/data/mandarin";
import { getWords, searchWords } from "#shared/utils/learning";

const { state } = useLearning();
const route = useRoute();
const query = shallowRef("");
const topic = shallowRef("All categories");
const kind = shallowRef("all");
const kinds = [
    { label: "All", value: "all" },
    { label: "Words", value: "word" },
    { label: "Phrases", value: "phrase" },
];
const saved = computed(() => route.query.tab === "saved");
const source = computed(() => saved.value ? getWords(state.value.favorites) : words);
const results = computed(() => searchWords(source.value, query.value)
    .filter(word => (kind.value === "all" || kind.value === word.kind)
        && (topic.value === "All categories" || word.category === topic.value)));
const groups = computed(() => {
    return categories.map((name) => {
        const entries = results.value.filter(word => word.category === name);
        if (name === "Numbers") entries.sort((a, b) => numberOrder.indexOf(a.id) - numberOrder.indexOf(b.id));
        return { name, entries };
    }).filter(group => group.entries.length);
});

function clearFilters() {
    topic.value = "All categories";
    kind.value = "all";
    query.value = "";
}
</script>

<template>
    <div>
        <StudioHeading
            title="Library"
            subtitle="Mandarin · Simplified Chinese"
        />
        <div class="flex items-center justify-between gap-2.5 mb-5">
            <div class="flex flex-wrap items-center gap-3">
                <UButton
                    to="/library"
                    :variant="saved ? 'ghost' : 'soft'"
                >
                    Browse
                </UButton>
                <UButton
                    to="/library?tab=saved"
                    :variant="saved ? 'soft' : 'ghost'"
                >
                    Saved
                </UButton>
            </div>
            <span class="text-caption text-muted">{{ results.length }} {{ results.length === 1 ? "entry" : "entries" }}</span>
        </div>
        <UTabs
            v-model="kind"
            :items="kinds"
            :content="false"
            aria-label="Entry type"
            class="mb-4 w-full sm:w-80"
            :ui="{ trigger: 'flex-1' }"
        />
        <div class="grid gap-3 sm:grid-cols-[1fr_220px]">
            <UInput
                v-model="query"
                icon="i-lucide-search"
                class="w-full"
                size="xl"
                placeholder="Search by word, pinyin or meaning"
                aria-label="Search by word, pinyin or meaning"
            />
            <USelectMenu
                v-model="topic"
                :items="['All categories', ...categories]"
                aria-label="Word category"
                size="xl"
            />
        </div>
        <div
            v-if="!results.length"
            :class="panelStyle({ class: 'mt-6' })"
            role="status"
        >
            <h2>{{ saved && !source.length ? "No saved entries yet" : "No matches" }}</h2>
            <p class="text-muted mt-2">
                {{ saved && !source.length ? "Open an entry and choose Save to keep it here." : "Try another category or search by Chinese, pinyin or English." }}
            </p>
            <UButton
                v-if="saved && !source.length"
                variant="ghost"
                size="sm"
                class="mt-3"
                to="/library"
                @click="clearFilters"
            >
                Browse Library
            </UButton>
            <UButton
                v-else
                variant="ghost"
                size="sm"
                class="mt-3"
                @click="clearFilters"
            >
                Clear filters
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
            <div class="grid grid-cols-3 gap-3 max-[1181px]:grid-cols-2 max-[871px]:grid-cols-1">
                <LibraryWordCard
                    v-for="word in group.entries"
                    :key="word.id"
                    :word="word"
                />
            </div>
        </section>
    </div>
</template>
