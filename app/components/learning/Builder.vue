<script setup lang="ts">
import { orderTiles, phrases, wordById } from "#shared/data/mandarin";
import type { Answer } from "#shared/types/learning";
import { tv } from "tailwind-variants";

const tile = tv({
    base: "grid min-h-15.5 place-content-center rounded-[13px] border border-default max-[551px]:min-h-14",
    variants: {
        state: {
            empty: "bg-canvas",
            placed: "font-hanzi text-[23px] font-medium leading-[1.4] max-[551px]:text-xl bg-jade-soft text-jade-text hover:border-primary",
            available: "enabled:hover:border-primary disabled:bg-canvas disabled:opacity-45",
        },
    },
});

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
    <div class="grid min-w-0 grid-cols-1 gap-5 max-desktop:gap-4">
        <div>
            <h2>I would like a cup of tea.</h2>
            <p class="mt-2 text-caption text-muted">
                Choose the words in order. Tap a word in your sentence to remove it.
            </p>
        </div>
        <div
            class="grid grid-cols-4 gap-3 max-[551px]:gap-1.5"
            aria-label="Your sentence"
        >
            <template
                v-for="(_, index) in orderTiles"
                :key="index"
            >
                <button
                    v-if="tiles[index]"
                    :class="tile({ state: 'placed' })"
                    type="button"
                    lang="zh-Hans"
                    :aria-label="`Remove ${wordById[tiles[index]!]!.meaning}`"
                    @click="change(tiles.filter((_, i) => i !== index))"
                >
                    {{ wordById[tiles[index]!]!.text }}
                </button>
                <span
                    v-else
                    :class="tile({ state: 'empty' })"
                />
            </template>
        </div>
        <div
            class="grid grid-cols-4 gap-3 max-[551px]:gap-1.5"
            aria-label="Available words"
        >
            <button
                v-for="id in bank"
                :key="id"
                :class="tile({ state: 'available' })"
                type="button"
                :disabled="tiles.includes(id)"
                @click="change([...tiles, id])"
            >
                <span
                    class="font-hanzi font-medium leading-[1.4] text-[23px] max-[551px]:text-xl"
                    lang="zh-Hans"
                >{{ wordById[id]!.text }}</span>
                <span
                    v-if="state.preferences.pinyin"
                    class="text-caption text-muted max-[551px]:text-[11px]"
                >{{ wordById[id]!.pinyin }}</span>
            </button>
        </div>
        <p
            role="status"
            :class="answer?.correct ? feedbackStyle() : 'text-muted'"
        >
            {{ feedback }}
        </p>
        <LearningPhrase
            v-if="answer?.correct"
            :phrase="phrases.order"
            show-reading
            show-meaning
        />
        <div class="flex flex-wrap items-center gap-3">
            <UButton
                variant="ghost"
                size="sm"
                :disabled="!tiles.length"
                icon="i-lucide-undo-2"
                @click="change(tiles.slice(0, -1))"
            >
                Undo
            </UButton>
            <UButton
                variant="ghost"
                size="sm"
                :disabled="!tiles.length"
                @click="change([])"
            >
                Try again
            </UButton>
        </div>
    </div>
</template>
