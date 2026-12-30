<script setup lang="ts">
import { activities, lesson, wordById } from "#shared/data/mandarin";
import { lessonPath } from "#shared/data/routes";

const { progress, state } = useLearning();
const tea = wordById.tea!;
const started = computed(() => progress.value.total > 0 || Object.keys(state.value.lesson.answers).length > 0 || state.value.lesson.current !== "drinks");
const activity = computed(() => activities.find(item => item.id === state.value.lesson.current));
const button = computed(() => progress.value.finished ? "Replay lesson" : started.value ? "Continue lesson" : "Start lesson");
</script>

<template>
    <section class="grid min-h-61 grid-cols-[minmax(0,1fr)_190px] gap-5.5 rounded-lg bg-hero p-6 text-on-hero max-[1151px]:grid-cols-[minmax(0,1fr)_140px] max-[1151px]:gap-3.5 max-[1151px]:p-5 max-desktop:relative max-desktop:block max-desktop:min-h-0 max-desktop:rounded-[20px] max-[386px]:p-4">
        <div class="flex flex-col items-start max-desktop:block">
            <p class="text-xs font-semibold tracking-[.01em] uppercase text-hero-muted max-desktop:pe-28 max-[386px]:pe-[89px]">
                {{ progress.finished ? "Lesson complete" : started ? "Continue lesson" : "Your first lesson" }}
            </p>
            <h2 class="my-1.5 text-[34px] leading-[1.18] tracking-[-.035em] max-[1151px]:text-[29px] max-desktop:pe-28 max-[386px]:pe-[89px] max-[386px]:text-[25px]">
                {{ lesson.title }}
            </h2>
            <p class="text-hero-muted max-desktop:pe-28 max-desktop:text-caption max-[386px]:pe-[89px]">
                {{ started && !progress.finished ? activity?.title : lesson.topic + ' · ' + lesson.activities.length + ' activities' }}
            </p>
            <LearningProgressBar
                v-if="started"
                hero
                class="mt-3.5 mb-4.5 w-80 max-w-full max-desktop:mt-6.5"
            />
            <p
                v-else
                class="mt-3.5 mb-4.5 max-w-[390px] text-hero-muted max-desktop:mt-9 max-[386px]:mt-6.25"
            >
                Learn to ask for a cup of tea, water or coffee in Mandarin.
            </p>
            <UButton
                :to="progress.finished ? lessonPath + '?replay=1' : lessonPath"
                color="secondary"
                class="mt-auto min-w-42"
                trailing-icon="i-lucide-chevron-right"
            >
                {{ button }}
            </UButton>
        </div>
        <NuxtLink
            to="/library/tea"
            class="flex flex-col items-center justify-center gap-2 rounded-card bg-secondary text-paper-ink transition-transform duration-240 ease-studio hover:-translate-y-0.5 focus-visible:outline-secondary max-desktop:absolute max-desktop:top-5 max-desktop:end-5 max-desktop:h-32 max-desktop:w-26 max-desktop:gap-0.5 max-desktop:rounded-[14px] max-[386px]:top-4 max-[386px]:end-4 max-[386px]:h-[115px] max-[386px]:w-[82px]"
            aria-label="Open tea in the library"
        >
            <span class="text-xs font-semibold tracking-[.01em] uppercase max-[1151px]:text-[10px] max-desktop:hidden">Lesson vocabulary</span>
            <span
                lang="zh-Hans"
                class="font-display font-semibold leading-[1.3] text-[76px] max-desktop:text-[54px]"
            >{{ tea.text }}</span>
            <span class="text-caption font-semibold">{{ tea.pinyin }} · {{ tea.meaning }}</span>
        </NuxtLink>
    </section>
</template>
