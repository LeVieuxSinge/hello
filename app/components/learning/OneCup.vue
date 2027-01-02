<script setup lang="ts">
import { orderTiles, phrases } from "#shared/data/mandarin";
import { getWords } from "#shared/utils/learning";

const drinks = [phrases.order, phrases.water, phrases.coffee];
const parts = getWords(orderTiles);
const selected = shallowRef(0);
</script>

<template>
    <div class="grid min-w-0 grid-cols-1 gap-5 max-desktop:gap-4">
        <h2>Order one cup</h2>
        <p class="text-muted">
            Start with “I’d like”, then say “one cup” and name the drink.
        </p>
        <div class="grid grid-cols-4 gap-2.5 max-[561px]:grid-cols-2">
            <div
                v-for="part in parts"
                :key="part.id"
                class="grid gap-1 rounded-sm bg-canvas px-2 py-3 text-center"
            >
                <b
                    class="font-hanzi font-medium leading-[1.4] text-2xl"
                    lang="zh-Hans"
                >{{ part.text }}</b> {{ part.pinyin }} <span class="text-caption text-muted">{{ part.meaning }}</span>
            </div>
        </div>
        <p class="text-muted">
            <LearningGloss text="“One” sounds like yī on its own. Before a steady high tone like bēi, the word for cup, it takes a falling tone and sounds like yì." />
        </p>
        <div class="flex flex-wrap items-center gap-3">
            <UButton
                v-for="(drink, i) in ['Tea', 'Water', 'Coffee']"
                :key="drink"
                :variant="i === selected ? 'solid' : 'soft'"
                :aria-pressed="i === selected"
                @click="selected = i"
            >
                {{ drink }}
            </UButton>
        </div>
        <LearningPhrase
            class="bg-secondary text-paper-ink rounded-card p-5"
            :phrase="drinks[selected]!"
            show-meaning
            show-reading
        />
    </div>
</template>
