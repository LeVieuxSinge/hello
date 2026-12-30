<script setup lang="ts">
import { orderTiles, phrases } from "#shared/data/mandarin";
import { getWords } from "#shared/utils/learning";

const drinks = [phrases.order, phrases.water, phrases.coffee];
const parts = getWords(orderTiles);
const selected = shallowRef(0);
</script>

<template>
    <div class="stack">
        <h2>Order one cup</h2>
        <p class="muted">
            Start with “I’d like”, then say “one cup” and name the drink.
        </p>
        <div class="phrase-blocks">
            <div
                v-for="part in parts"
                :key="part.id"
            >
                <b
                    class="hanzi"
                    lang="zh-Hans"
                >{{ part.text }}</b> {{ part.pinyin }} <span>{{ part.meaning }}</span>
            </div>
        </div>
        <p class="muted">
            “One” sounds like yī on its own. Before a steady high tone like bēi, the word for cup, it takes a falling tone and sounds like yì.
        </p>
        <div class="actions">
            <UButton
                v-for="(drink, i) in ['Tea', 'Water', 'Coffee']"
                :key="drink"
                :class="i === selected ? 'action' : 'action-soft'"
                :aria-pressed="i === selected"
                @click="selected = i"
            >
                {{ drink }}
            </UButton>
        </div>
        <LearningPhrase
            class="tone-paper rounded-2xl p-5"
            :phrase="drinks[selected]!"
            show-meaning
            show-reading
        />
    </div>
</template>

<style scoped>
.phrase-blocks { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
.phrase-blocks > div { display: grid; padding: 12px 8px; text-align: center; border-radius: 12px; background: var(--canvas); gap: 4px; }
.phrase-blocks span { color: var(--muted); font-size: 13px; }
.hanzi { font-size: 24px; }
@media (max-width: 560px) {
    .phrase-blocks { grid-template-columns: repeat(2, 1fr); }
}
</style>
