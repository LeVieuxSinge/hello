<script setup lang="ts">
import { wordById, words, exampleById, cafeWords } from "#shared/data/mandarin";
import { strokes } from "~/utils/strokes";
import { lessonPath, rulePath } from "#shared/data/routes";
import { lessons, practiceSets } from "#shared/data/lessons";
import { chapterById } from "#shared/data/course";
import { toggleFavorite, toggleReview } from "#shared/utils/learning";

definePageMeta({ validate: route => typeof route.params.word === "string" && Object.hasOwn(wordById, route.params.word) });
const route = useRoute();
const { state, update } = useLearning();
const word = computed(() => wordById[String(route.params.word)]!);
const name = computed(() => word.value.meaning[0]!.toUpperCase() + word.value.meaning.slice(1));
const saved = computed(() => state.value.favorites.includes(word.value.id));
const reviewing = computed(() => state.value.review.some(item => item.wordId === word.value.id));
const related = computed(() => [...new Set([...word.value.related, ...word.value.counters,
    ...words.filter(item => item.id !== word.value.id && item.category === word.value.category).map(item => item.id)])]
    .slice(0, 3).map(id => wordById[id]!));
const characters = computed(() => [...new Set(word.value.characters)].filter(char => strokes[char]));
const selected = shallowRef("");
const memory = shallowRef(false);
watch(word, () => {
    selected.value = "";
    memory.value = false;
});
const lessonsForWord = computed(() => Object.entries(lessons).filter(([id, content]) =>
    [...content.introduced, ...content.recalled].includes(word.value.id)
    || word.value.examples.some(key => key.startsWith(id + "-"))).map(([id]) => chapterById[id]!));
const meetingWord = computed(() => practiceSets["meeting-time"]!.introduced.includes(word.value.id));

function toggle(kind: "save" | "review") {
    const id = word.value.id;
    update(record => kind === "save" ? toggleFavorite(record, id) : toggleReview(record, id));
}
</script>

<template>
    <div>
        <StudioHeading
            :title="name"
            :subtitle="'Library · ' + (word.kind === 'word' ? 'Word' : 'Phrase') + ' · ' + word.category"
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
            <div
                v-if="!memory"
                class="grid grid-cols-[minmax(270px,1fr)_minmax(0,1.8fr)] gap-5 max-[1051px]:grid-cols-1"
            >
                <section class="flex flex-col items-center justify-center gap-2 rounded-[22px] p-6.25 text-center bg-secondary text-paper-ink max-[501px]:p-4">
                    <span
                        class="font-display font-semibold leading-[1.3]"
                        :class="word.text.length > 2 ? 'text-5xl max-[501px]:text-4xl' : 'text-[82px] max-[501px]:text-6xl'"
                        lang="zh-Hans"
                    >{{ word.text }}</span>
                    <strong class="text-[26px] font-semibold">{{ word.pinyin }}</strong>
                    <span
                        v-if="word.spoken !== word.pinyin"
                        class="text-caption"
                    >In speech · {{ word.spoken }}</span>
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
            <section
                v-if="characters.length"
                :class="panelStyle({ class: 'grid gap-4' })"
            >
                <h2>Practice a character</h2>
                <div
                    v-if="!memory"
                    class="flex flex-wrap gap-3"
                >
                    <UButton
                        v-for="char in characters"
                        :key="char"
                        :variant="selected === char ? 'solid' : 'soft'"
                        :aria-pressed="selected === char"
                        lang="zh-Hans"
                        @click="selected = selected === char ? '' : char"
                    >
                        {{ char }}
                    </UButton>
                </div>
                <LearningHandwriting
                    v-if="selected"
                    :key="selected"
                    :character="selected"
                    @memory="memory = $event"
                />
            </section>
            <div
                v-if="!memory"
                :class="panelStyle({ kind: 'note' })"
            >
                <h3>{{ word.id === 'tea' ? 'A cup of tea' : 'How to use it' }}</h3>
                <p class="mt-2 text-muted">
                    <LearningGloss :text="word.id === 'tea' ? 'Use 杯 (bēi) to count cups. 一杯茶 (yì bēi chá) means “a cup of tea.”' : word.note" />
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
                    v-for="chapter in lessonsForWord"
                    :key="chapter.id"
                    :to="'/learn/' + chapter.id"
                    variant="ghost"
                    size="sm"
                    class="mt-2"
                    trailing-icon="i-lucide-chevron-right"
                >
                    {{ chapter.title }}
                </UButton>
                <UButton
                    v-if="meetingWord"
                    to="/practice/meeting-time"
                    variant="ghost"
                    size="sm"
                    class="mt-2"
                >
                    Listening & writing
                </UButton>
                <UButton
                    v-else-if="cafeWords.some(item => item.id === word.id) && word.id !== 'ma'"
                    :to="lessonPath"
                    variant="ghost"
                    size="sm"
                    class="mt-2 -ms-2"
                    trailing-icon="i-lucide-chevron-right"
                >
                    Go to lesson
                </UButton>
            </div>
            <h2 v-if="!memory">
                Related words
            </h2>
            <div
                v-if="!memory"
                class="grid grid-cols-3 gap-3 max-[1051px]:grid-cols-1"
            >
                <LibraryWordCard
                    v-for="item in related"
                    :key="item.id"
                    :word="item"
                />
            </div>
        </div>
    </div>
</template>
