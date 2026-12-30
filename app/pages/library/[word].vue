<script setup lang="ts">
import { wordById, words, exampleById } from "#shared/data/mandarin";
import { lessonPath, rulePath } from "#shared/data/routes";
import { toggleFavorite, toggleReview } from "#shared/utils/learning";

definePageMeta({ validate: route => typeof route.params.word === "string" && Object.hasOwn(wordById, route.params.word) });
const route = useRoute();
const { state, update } = useLearning();
const word = computed(() => wordById[String(route.params.word)]!);
const name = computed(() => word.value.meaning[0]!.toUpperCase() + word.value.meaning.slice(1));
const saved = computed(() => state.value.favorites.includes(word.value.id));
const reviewing = computed(() => state.value.review.some(item => item.wordId === word.value.id));
const related = computed(() => words.filter(item => item.id !== word.value.id && item.category === word.value.category).slice(0, 3));

function toggle(kind: "save" | "review") {
    const id = word.value.id;
    update(record => kind === "save" ? toggleFavorite(record, id) : toggleReview(record, id));
}
</script>

<template>
    <div>
        <StudioHeading
            :title="name"
            :subtitle="'Library · ' + word.category"
        />
        <div class="grid min-w-0 grid-cols-1 gap-5 max-desktop:gap-4">
            <div class="flex items-center justify-between gap-2.5 flex-wrap">
                <UButton
                    variant="ghost"
                    size="sm"
                    icon="i-lucide-arrow-left"
                    to="/library"
                >
                    Back to list
                </UButton>
                <div class="flex flex-wrap items-center gap-3 max-[501px]:gap-2">
                    <UButton
                        :variant="saved ? 'soft' : 'solid'"
                        :aria-pressed="saved"
                        :icon="saved ? 'i-lucide-bookmark-check' : 'i-lucide-bookmark'"
                        @click="toggle('save')"
                    >
                        {{ saved ? "Saved" : "Save" }}
                    </UButton>
                    <UButton
                        variant="soft"
                        :aria-pressed="reviewing"
                        @click="toggle('review')"
                    >
                        {{ reviewing ? "In review ✓" : "Add to Smart Review" }}
                    </UButton>
                </div>
            </div>
            <div class="grid grid-cols-[minmax(270px,1fr)_minmax(0,1.8fr)] gap-5 max-[1051px]:grid-cols-1">
                <section class="flex flex-col items-center justify-center gap-2 rounded-[22px] p-6.25 text-center bg-secondary text-paper-ink max-[501px]:p-4">
                    <span
                        class="font-display font-semibold leading-[1.3] max-[1051px]:text-[80px]"
                        :class="word.text.length > 1 ? 'text-[82px]' : 'text-[112px]'"
                        lang="zh-Hans"
                    >{{ word.text }}</span>
                    <strong class="text-[26px] font-semibold">{{ word.pinyin }}</strong>
                    <span>{{ word.meaning }}</span>
                    <LearningSpeak
                        class="mt-5"
                        :text="word.text"
                    />
                </section>
                <section :class="panelStyle({ class: 'grid content-start gap-5.5' })">
                    <h2>In a sentence</h2>
                    <LearningPhrase
                        v-for="(key, index) in word.examples"
                        :key="key"
                        :class="index > 0 ? 'border-t border-default pt-5.5' : undefined"
                        :phrase="exampleById[key]!"
                    />
                </section>
            </div>
            <div :class="panelStyle({ kind: 'note' })">
                <h3>{{ word.id === 'tea' ? 'A cup of tea' : 'How to use it' }}</h3>
                <p class="mt-2 text-muted">
                    {{ word.id === 'tea' ? 'Use 杯 (bēi) to count cups. 一杯茶 (yì bēi chá) means “a cup of tea.”' : word.note }}
                </p>
                <UButton
                    v-if="word.id === 'ma'"
                    :to="rulePath"
                    variant="ghost"
                    size="sm"
                    class="mt-2 -ms-2"
                    trailing-icon="i-lucide-chevron-right"
                >
                    View rule
                </UButton>
                <UButton
                    v-else
                    :to="lessonPath"
                    variant="ghost"
                    size="sm"
                    class="mt-2 -ms-2"
                    trailing-icon="i-lucide-chevron-right"
                >
                    Go to lesson
                </UButton>
            </div>
            <h2>Related words</h2>
            <div class="grid grid-cols-3 gap-3 max-[1051px]:grid-cols-1">
                <LibraryWordCard
                    v-for="item in related"
                    :key="item.id"
                    :word="item"
                />
            </div>
        </div>
    </div>
</template>
