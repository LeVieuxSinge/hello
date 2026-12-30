<script setup lang="ts">
import { orderTiles, phrases, wordById } from "#shared/data/mandarin";
import type { Answer } from "#shared/types/learning";

const props = defineProps<{ answer?: Answer }>();
const emit = defineEmits<{ answer: [value: Answer] }>();
const tiles = computed(() => props.answer?.tiles ?? []);
const bank = ["one-cup", "i", "tea", "would-like"];
const { state } = useLearning();
const feedback = computed(() => {
    if (!tiles.value.length) return "Start with the word for “I”.";
    const wrong = tiles.value.findIndex((id, i) => orderTiles[i] !== id);
    if (wrong >= 0) return `Try “${wordById[orderTiles[wrong]!]!.meaning}” in position ${wrong + 1}. Tap a tile in the sentence to remove it.`;
    if (tiles.value.length === orderTiles.length) return "Well done. You’ve ordered a cup of tea.";
    return "Choose the next word.";
});

function change(ids: string[]) {
    const complete = ids.length === orderTiles.length;
    const correct = complete ? ids.every((id, index) => id === orderTiles[index]) : undefined;
    emit("answer", { tiles: ids, correct });
}
</script>

<template>
    <div class="stack">
        <div>
            <h2>I would like a cup of tea.</h2>
            <p class="small muted mt-2">
                Choose the words in order. Tap a word in your sentence to remove it.
            </p>
        </div>
        <div
            class="tiles"
            aria-label="Your sentence"
        >
            <template
                v-for="(_, index) in orderTiles"
                :key="index"
            >
                <button
                    v-if="tiles[index]"
                    class="placed hanzi"
                    type="button"
                    lang="zh-Hans"
                    :aria-label="`Remove ${wordById[tiles[index]!]!.meaning}`"
                    @click="change(tiles.filter((_, i) => i !== index))"
                >
                    {{ wordById[tiles[index]!]!.text }}
                </button>
                <span
                    v-else
                    class="slot"
                />
            </template>
        </div>
        <div
            class="tiles"
            aria-label="Available words"
        >
            <button
                v-for="id in bank"
                :key="id"
                class="bank"
                type="button"
                :disabled="tiles.includes(id)"
                @click="change([...tiles, id])"
            >
                <span
                    class="hanzi"
                    lang="zh-Hans"
                >{{ wordById[id]!.text }}</span>
                <span
                    v-if="state.preferences.pinyin"
                    class="small"
                >{{ wordById[id]!.pinyin }}</span>
            </button>
        </div>
        <p
            role="status"
            :class="answer?.correct ? 'feedback' : 'muted'"
        >
            {{ feedback }}
        </p>
        <LearningPhrase
            v-if="answer?.correct"
            :phrase="phrases.order"
            show-reading
            show-meaning
        />
        <div class="actions">
            <UButton
                class="text-action"
                :disabled="!tiles.length"
                icon="i-lucide-undo-2"
                @click="change(tiles.slice(0, -1))"
            >
                Undo
            </UButton>
            <UButton
                class="text-action"
                :disabled="!tiles.length"
                @click="change([])"
            >
                Try again
            </UButton>
        </div>
    </div>
</template>

<style scoped>
.tiles { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
.tiles > * { border-radius: 13px; min-height: 62px; border: 1px solid var(--line); display: grid; place-content: center; }
.slot { background: var(--canvas); }
.placed { background: var(--jade-soft); color: var(--jade-text); }
.hanzi { font-size: 23px; }
.bank .small { color: var(--muted); }
.bank:disabled { opacity: .46; background: var(--canvas); }
.bank:enabled:hover, .placed:hover { border-color: var(--jade); }
@media (max-width: 550px) {
    .tiles { gap: 6px; }
    .tiles > * { min-height: 56px; }
    .hanzi { font-size: 20px; }
    .bank .small { font-size: 11px; }
}
</style>
