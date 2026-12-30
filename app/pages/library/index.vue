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
            <span class="text-caption text-muted">{{ results.length }} {{ results.length === 1 ? "word" : "words" }}</span>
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
            :class="panelStyle({ class: 'mt-6' })"
            role="status"
        >
            <h2>{{ saved && !query ? "No saved words yet" : "No matches" }}</h2>
            <p class="text-muted mt-2">
                {{ saved && !query ? "Open a word and choose Save to keep it here." : "Try an English word or its pronunciation, such as tea or cha." }}
            </p>
            <UButton
                v-if="saved"
                variant="ghost"
                size="sm"
                class="mt-3"
                to="/library"
                @click="query = ''"
            >
                Browse all words
            </UButton>
            <UButton
                v-else
                variant="ghost"
                size="sm"
                class="mt-3"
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
