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
    <section class="lesson-card">
        <div class="intro">
            <p class="eyebrow">
                {{ progress.finished ? "Lesson complete" : started ? "Continue lesson" : "Your first lesson" }}
            </p>
            <h2>{{ lesson.title }}</h2>
            <p class="meta">
                {{ started && !progress.finished ? activity?.title : lesson.topic + ' · ' + lesson.activities.length + ' activities' }}
            </p>
            <LearningProgressBar
                v-if="started"
                class="lesson-progress"
            />
            <p
                v-else
                class="intro-text"
            >
                Learn to ask for a cup of tea, water or coffee in Mandarin.
            </p>
            <UButton
                :to="progress.finished ? lessonPath + '?replay=1' : lessonPath"
                class="action-light start"
                trailing-icon="i-lucide-chevron-right"
            >
                {{ button }}
            </UButton>
        </div>
        <NuxtLink
            to="/library/tea"
            class="word-preview"
            aria-label="Open tea in the library"
        >
            <span class="eyebrow">Lesson vocabulary</span>
            <span
                lang="zh-Hans"
                class="display-hanzi"
            >{{ tea.text }}</span>
            <span class="small font-semibold">{{ tea.pinyin }} · {{ tea.meaning }}</span>
        </NuxtLink>
    </section>
</template>

<style scoped>
.lesson-card {
    display: grid;
    grid-template-columns: 1fr 190px;
    align-items: stretch;
    gap: 22px;
    min-height: 244px;
    padding: 24px;
    color: white;
    background: var(--hero);
    border-radius: 24px;
    --bar-color: var(--hero-muted);
    --bar-prior: #c8b7e2;
    --bar-track: var(--hero-track);
    --bar-label: var(--hero-muted);
}
.intro { display: flex; flex-direction: column; align-items: flex-start; }
.eyebrow { font-size: 12px; text-transform: uppercase; font-weight: 600; letter-spacing: .01em; }
.intro .eyebrow, .meta { color: var(--hero-muted); }
h2 { font-size: 34px; line-height: 1.18; letter-spacing: -.035em; margin-block: 6px; }
.intro-text, .lesson-progress { margin-block: 14px 18px; }
.lesson-progress { max-width: 100%; width: 320px; }
.intro-text { max-width: 390px; color: var(--hero-muted); }
.start { min-width: 168px; margin-top: auto; }
.word-preview {
    background: var(--paper);
    color: var(--paper-ink);
    border-radius: 16px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    transition: transform var(--normal) var(--ease);
}
.word-preview:focus-visible { outline-color: var(--paper); }
.word-preview:hover { transform: translateY(-2px); }
.word-preview .display-hanzi { font-size: 76px; }
@media (max-width: 1150px) {
    .lesson-card { grid-template-columns: 1fr 140px; padding: 20px; gap: 14px; }
    h2 { font-size: 29px; }
    .word-preview .eyebrow { font-size: 10px; }
}
@media (max-width: 760px) {
    .lesson-card { display: block; position: relative; border-radius: 20px; min-height: 0; }
    .intro { display: block; }
    .intro > .eyebrow, .meta, h2 { padding-right: 112px; }
    h2 { font-size: 29px; }
    .meta { font-size: 13px; }
    .word-preview { position: absolute; top: 20px; right: 20px; height: 128px; width: 104px; border-radius: 14px; gap: 2px; }
    .word-preview .display-hanzi { font-size: 54px; }
    .word-preview .eyebrow { display: none; }
    .intro-text, .lesson-progress { margin-top: 26px; }
    .intro-text { margin-top: 36px; }
}
@media (max-width: 385px) {
    .lesson-card { padding: 16px; }
    .word-preview { top: 16px; right: 16px; width: 82px; height: 115px; }
    .intro > .eyebrow, .meta, h2 { padding-right: 89px; }
    h2 { font-size: 25px; }
    .intro-text { margin-top: 25px; }
}
</style>
