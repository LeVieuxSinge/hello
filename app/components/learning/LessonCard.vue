<script setup lang="ts">
import { activities, lesson, wordById } from "#shared/data/mandarin";
import { lessonPath, lessonUrl } from "#shared/data/routes";
import { chapterById } from "#shared/data/course";
import { lessons } from "#shared/data/lessons";

const { progress, state } = useLearning();
const selected = computed(() => {
    const id = state.value.currentLesson;
    return lessons[id] ? chapterById[id] : undefined;
});
const record = computed(() => selected.value && state.value.lessons[selected.value.id]);
const word = computed(() => {
    if (!selected.value) return wordById.tea!;
    if (selected.value.id === "meet-mandarin") return wordById.hello!;
    const content = lessons[selected.value.id]!;
    const candidates = [...content.introduced, ...content.recalled].map(id => wordById[id]!);
    return candidates.find(item => item.text.length <= 2 && item.meaning.length < 16) ?? wordById.hello!;
});
const cafe = computed(() => state.value.lessons[lesson.id]);
const started = computed(() => progress.value.total > 0 || Object.keys(cafe.value.answers).length > 0 || cafe.value.current !== "drinks");
const activity = computed(() => activities.find(item => item.id === cafe.value.current));
const button = computed(() => {
    if (selected.value) return record.value?.current === "recap" ? "View recap" : record.value ? "Continue lesson" : "Start lesson";
    return progress.value.finished ? "Replay lesson" : started.value ? "Continue lesson" : "Start lesson";
});
const target = computed(() => selected.value ? lessonUrl(selected.value.id) : progress.value.finished ? lessonPath + "?replay=1" : lessonPath);
const caption = computed(() => {
    if (selected.value) return selected.value.position.startsWith("F") ? "Foundations" : selected.value.level + " · " + selected.value.position;
    return progress.value.finished ? "Lesson complete" : started.value ? "Continue lesson" : "Beginner · 5.1";
});
</script>

<template>
    <section class="grid min-h-61 grid-cols-[minmax(0,1fr)_190px] gap-5.5 rounded-lg bg-hero p-6 text-on-hero max-[1151px]:grid-cols-[minmax(0,1fr)_140px] max-[1151px]:gap-3.5 max-[1151px]:p-5 max-desktop:min-h-0 max-desktop:grid-cols-[minmax(0,1fr)_104px] max-desktop:rounded-[20px] max-[386px]:grid-cols-[minmax(0,1fr)_88px] max-[386px]:p-4 max-[361px]:gap-2">
        <div class="flex flex-col items-start">
            <p class="text-xs font-semibold tracking-[.01em] uppercase text-hero-muted">
                {{ caption }}
            </p>
            <h2 class="my-1.5 text-[34px] leading-[1.18] tracking-[-.035em] max-[1151px]:text-[29px] max-[386px]:text-[25px]">
                {{ selected?.title ?? lesson.title }}
            </h2>
            <p
                v-if="!selected"
                class="text-hero-muted max-desktop:text-caption"
            >
                {{ started && !progress.finished ? activity?.title : lesson.topic + ' · ' + lesson.activities.length + ' activities' }}
            </p>
            <LearningProgressBar
                v-if="started && !selected"
                hero
                class="mt-3.5 mb-4.5 w-80 max-w-full max-desktop:mt-6.5"
            />
            <p
                v-else
                class="mt-3.5 mb-4.5 max-w-[390px] text-hero-muted max-desktop:mt-2 max-desktop:text-caption"
            >
                {{ selected?.goal ?? "Learn to ask for a cup of tea, water or coffee in Mandarin." }}
            </p>
            <UButton
                :to="target"
                color="secondary"
                class="mt-auto min-w-42 max-desktop:min-w-0 max-desktop:px-3"
                trailing-icon="i-lucide-chevron-right"
            >
                {{ button }}
            </UButton>
        </div>
        <NuxtLink
            :to="'/library/' + word.id"
            class="flex flex-col items-center justify-center gap-2 rounded-card bg-secondary text-paper-ink transition-transform duration-240 ease-studio hover:-translate-y-0.5 focus-visible:outline-secondary max-desktop:min-h-32 max-desktop:self-start max-desktop:gap-1 max-desktop:rounded-[14px] max-desktop:py-3"
            :aria-label="'Open ' + word.meaning + ' in the library'"
        >
            <span class="text-xs font-semibold tracking-[.01em] uppercase max-[1151px]:text-[10px] max-desktop:hidden">Lesson vocabulary</span>
            <span
                lang="zh-Hans"
                class="font-display font-semibold leading-[1.3] whitespace-nowrap text-[76px] max-[1151px]:text-[56px] max-desktop:text-[40px] max-[386px]:text-[34px]"
            >{{ word.text }}</span>
            <span class="px-2 text-center text-caption font-semibold max-desktop:text-xs">{{ word.pinyin }} · {{ word.meaning }}</span>
        </NuxtLink>
    </section>
</template>
