<script setup lang="ts">
import { drinkIds, wordById } from "#shared/data/mandarin";
import { toggleFavorite } from "#shared/utils/learning";

const { state, update } = useLearning();
</script>

<template>
    <div class="stack">
        <div>
            <h2>Meet the drinks</h2>
            <p class="muted mt-2">
                The Chinese characters show the word. Pinyin spells out its sound. The marks above the vowels show how your voice rises, falls or stays level.
            </p>
        </div>
        <div
            v-for="id in drinkIds"
            :key="id"
            class="drink"
        >
            <div class="between">
                <NuxtLink
                    :to="`/library/${id}`"
                    class="flex items-center gap-4 rounded-xl"
                >
                    <span
                        class="glyph display-hanzi"
                        lang="zh-Hans"
                    >{{ wordById[id]!.text }}</span>
                    <span class="grid">
                        <strong>{{ wordById[id]!.meaning }}</strong>
                        <span class="muted">{{ wordById[id]!.pinyin }}</span>
                    </span>
                </NuxtLink>
                <div class="actions">
                    <UButton
                        :icon="state.favorites.includes(id) ? 'i-lucide-bookmark-check' : 'i-lucide-bookmark'"
                        class="text-action"
                        :aria-pressed="state.favorites.includes(id)"
                        :aria-label="(state.favorites.includes(id) ? 'Unsave ' : 'Save ') + wordById[id]!.meaning"
                        @click="update(record => toggleFavorite(record, id))"
                    >
                        {{ state.favorites.includes(id) ? "Saved" : "Save" }}
                    </UButton>
                    <LearningSpeak :text="wordById[id]!.text" />
                </div>
            </div>
            <p class="muted small mt-3">
                {{ wordById[id]!.note }}
            </p>
        </div>
    </div>
</template>

<style scoped>
.drink { border-top: 1px solid var(--line); padding-top: 16px; }
.glyph { background: var(--paper); color: var(--paper-ink); padding: 6px; min-width: 60px; border-radius: 12px; font-size: 24px; text-align: center; }
strong { font-size: 18px; font-weight: 600; text-transform: capitalize; }
@media (max-width: 490px) {
    .drink .actions { gap: 2px; }
    .drink .actions .text-action { padding: 6px; }
    .drink .actions .icon-action { width: 32px; }
    .drink .between { flex-wrap: wrap; }
    .glyph { min-width: 46px; font-size: 20px; }
}
</style>
