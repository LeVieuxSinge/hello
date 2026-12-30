<script setup lang="ts">
import { words } from "#shared/data/mandarin";
import { getWords, searchWords } from "#shared/utils/learning";

const { searchOpen } = useStudio();
const { state } = useLearning();
const query = shallowRef("");
const results = computed(() => {
    if (query.value.trim()) return searchWords(words, query.value);
    return state.value.favorites.length ? getWords(state.value.favorites) : words.slice(0, 3);
});
const title = computed(() => {
    if (query.value.trim()) return "Results";
    return state.value.favorites.length ? "Saved words" : "Food & drink";
});

watch(searchOpen, (open) => {
    if (!open) query.value = "";
});
</script>

<template>
    <UModal
        v-model:open="searchOpen"
        title="Search Mandarin"
        :ui="{ content: 'modal-content max-w-lg' }"
    >
        <template #body>
            <UInput
                v-model="query"
                class="w-full"
                size="xl"
                icon="i-lucide-search"
                placeholder="Search by word, pinyin or meaning"
                aria-label="Search by word, pinyin or meaning"
                autofocus
            />
            <h3 class="mt-5 mb-3">
                {{ title }}
            </h3>
            <div class="results">
                <LibraryWordCard
                    v-for="word in results"
                    :key="word.id"
                    :word="word"
                    @open="searchOpen = false"
                />
                <p
                    v-if="!results.length"
                    role="status"
                    class="muted"
                >
                    No matches. Try tea, chá or cha.
                </p>
            </div>
            <UButton
                to="/library"
                class="text-action mt-3"
                trailing-icon="i-lucide-chevron-right"
                @click="searchOpen = false"
            >
                Open library
            </UButton>
        </template>
    </UModal>
</template>

<style scoped>
.results { display: grid; gap: 10px; max-height: 48dvh; overflow-y: auto; scrollbar-width: thin; }
</style>
