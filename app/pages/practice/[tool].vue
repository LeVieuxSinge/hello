<script setup lang="ts">
import { drinkIds, phrases } from "#shared/data/mandarin";
import { tools } from "#shared/data/studio";
import { getWords, studyWord } from "#shared/utils/learning";
import type { Answer } from "#shared/types/learning";
import { practiceSets } from "#shared/data/lessons";

definePageMeta({ validate: route => tools.some(item => item.id === route.params.tool) });
const route = useRoute();
const tool = computed(() => tools.find(item => item.id === route.params.tool)!);
const { update } = useLearning();
const drinks = getWords(drinkIds);
const orders = [phrases.order, phrases.water, phrases.coffee];
const index = shallowRef(0);
const word = computed(() => drinks[index.value]!);
const answer = shallowRef<Answer>();
const revealed = shallowRef(false);

function select(position: number) {
    index.value = position;
    answer.value = undefined;
    revealed.value = false;
}

function remember() {
    const id = word.value.id;
    update(record => studyWord(record, id));
}

function respond(value: Answer) {
    answer.value = value;
    const toolId = tool.value.id;
    if (value.correct !== undefined) {
        update(record => record.practice.push({
            activity: toolId, variant: 0, help: "none",
            skill: toolId === "sentence-builder" ? "tiles" : value.reading ? "reading" : "listening",
            outcome: value.correct ? "correct" : "retry",
        }));
    }
    if (!value.correct) return;
    if (tool.value.id === "listening") remember();
    else update(record => ["i", "would-like", "one-cup", "tea"].forEach(id => studyWord(record, id)));
}

watch(tool, () => select(0));
</script>

<template>
    <LearningCoursePlayer
        v-if="practiceSets[tool.id]"
        :id="tool.id"
        :key="tool.id"
        :title="tool.name"
        :subtitle="'Practice · ' + tool.description"
        :goal="practiceSets[tool.id]!.recap"
        :content="practiceSets[tool.id]!"
        practice
    />
    <div v-else>
        <StudioHeading
            :title="tool.name"
            :subtitle="'Practice · ' + tool.description"
        />
        <div class="grid grid-cols-[minmax(0,1.75fr)_minmax(300px,1fr)] items-start gap-6 max-[901px]:grid-cols-1 max-[901px]:gap-4">
            <section
                :key="tool.id"
                :class="panelStyle({ class: 'grid min-w-0 grid-cols-1 gap-5 max-desktop:gap-4' })"
            >
                <div
                    v-if="tool.id === 'pronunciation' || tool.id === 'conversation'"
                    class="flex flex-wrap items-center gap-3"
                >
                    <UButton
                        v-for="(drink, i) in drinks"
                        :key="drink.id"
                        class="capitalize"
                        :aria-pressed="i === index"
                        :variant="i === index ? 'solid' : 'soft'"
                        @click="select(i)"
                    >
                        {{ drink.meaning }}
                    </UButton>
                </div>
                <template v-if="tool.id === 'pronunciation'">
                    <LearningPhrase
                        :phrase="word"
                        show-reading
                        show-meaning
                    />
                    <p><LearningGloss :text="word.note" /></p>
                    <div class="flex flex-wrap items-center gap-3">
                        <LearningSpeak
                            :text="word.text"
                            label="Play slowly"
                            :speed="0.7"
                        />
                        <UButton
                            @click="remember(); select((index + 1) % drinks.length)"
                        >
                            Next word
                        </UButton>
                    </div>
                </template>
                <LearningHandwriting v-else-if="tool.id === 'characters'" />
                <template v-else-if="tool.id === 'vocabulary'">
                    <h2>What does this word mean?</h2>
                    <button
                        type="button"
                        class="bg-secondary text-paper-ink p-8 rounded-card"
                        :aria-pressed="revealed"
                        @click="revealed = !revealed"
                    >
                        <span
                            class="font-display font-semibold leading-[1.3] text-6xl block"
                            lang="zh-Hans"
                        >{{ word.text }}</span>
                        <span
                            v-if="revealed"
                            class="block mt-4"
                        >{{ word.pinyin }} · {{ word.meaning }}</span>
                        <span
                            v-else
                            class="block mt-4"
                        >Show answer</span>
                    </button>
                    <UButton
                        :disabled="!revealed"
                        @click="remember(); select((index + 1) % drinks.length)"
                    >
                        Next word
                    </UButton>
                </template>
                <LearningBuilder
                    v-else-if="tool.id === 'sentence-builder'"
                    :answer="answer"
                    @answer="respond"
                />
                <template v-else-if="tool.id === 'listening'">
                    <LearningDrinkMatch
                        :key="word.id"
                        :target="word.id"
                        :answer="answer"
                        @answer="respond"
                    />
                    <UButton
                        :disabled="!answer?.correct"
                        @click="select((index + 1) % drinks.length)"
                    >
                        Next drink
                    </UButton>
                </template>
                <template v-else-if="tool.id === 'conversation'">
                    <h2>At the café</h2>
                    <LearningPhrase
                        :phrase="phrases.ask"
                        show-meaning
                        show-reading
                    />
                    <div :class="panelStyle({ kind: 'note' })">
                        <p class="text-caption mb-3">
                            Your reply
                        </p>
                        <LearningPhrase
                            :phrase="orders[index]!"
                            show-meaning
                            show-reading
                        />
                    </div>
                    <UButton
                        @click="remember(); select((index + 1) % drinks.length)"
                    >
                        Try another order
                    </UButton>
                </template>
                <UButton
                    variant="ghost"
                    size="sm"
                    class="justify-self-start"
                    to="/practice"
                    icon="i-lucide-arrow-left"
                >
                    Back to practice
                </UButton>
            </section>
            <LearningRecorder v-if="tool.id === 'conversation' || tool.id === 'pronunciation'" />
            <LearningReviewCard v-else />
        </div>
    </div>
</template>
