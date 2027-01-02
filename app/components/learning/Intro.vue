<script setup lang="ts">
import { drinkIds, wordById } from "#shared/data/mandarin";
import { toggleFavorite } from "#shared/utils/learning";

const { state, update } = useLearning();
</script>

<template>
    <div class="grid min-w-0 grid-cols-1 gap-5 max-desktop:gap-4">
        <div>
            <h2>Meet the drinks</h2>
            <p class="text-muted mt-2">
                The Chinese characters show the word. Pinyin spells out its sound. The marks above the vowels show how your voice rises, falls or stays level.
            </p>
        </div>
        <div
            v-for="id in drinkIds"
            :key="id"
            class="border-t border-default pt-4"
        >
            <div class="flex items-center justify-between gap-2.5 max-[491px]:flex-wrap">
                <NuxtLink
                    :to="`/library/${id}`"
                    class="flex items-center gap-4 rounded-xl"
                >
                    <span
                        class="font-display font-semibold leading-[1.3] min-w-15 rounded-sm bg-secondary p-1.5 text-center text-2xl text-paper-ink max-[491px]:min-w-11.5 max-[491px]:text-xl"
                        lang="zh-Hans"
                    >{{ wordById[id]!.text }}</span>
                    <span class="grid">
                        <strong class="text-lg font-semibold capitalize">{{ wordById[id]!.meaning }}</strong>
                        <span class="text-muted">{{ wordById[id]!.pinyin }}</span>
                    </span>
                </NuxtLink>
                <div class="flex flex-wrap items-center gap-3 max-[491px]:gap-0.5">
                    <UButton
                        :icon="state.favorites.includes(id) ? 'i-lucide-bookmark-check' : 'i-lucide-bookmark'"
                        variant="ghost"
                        size="sm"
                        class="max-[491px]:px-1.5"
                        :aria-pressed="state.favorites.includes(id)"
                        :aria-label="(state.favorites.includes(id) ? 'Unsave ' : 'Save ') + wordById[id]!.meaning"
                        @click="update(record => toggleFavorite(record, id))"
                    >
                        {{ state.favorites.includes(id) ? "Saved" : "Save" }}
                    </UButton>
                    <LearningSpeak :text="wordById[id]!.text" />
                </div>
            </div>
            <p class="text-muted text-caption mt-3">
                <LearningGloss :text="wordById[id]!.note" />
            </p>
        </div>
    </div>
</template>
