<script setup lang="ts">
import { activities } from "#shared/data/mandarin";

const { progress } = useLearning();
const label = computed(() => progress.value.seen
    ? `${progress.value.seen} previously studied · ${progress.value.done} completed here`
    : `${progress.value.done} of ${activities.length} activities`);
</script>

<template>
    <div class="progress-line">
        <div
            class="track"
            role="progressbar"
            aria-label="Lesson progress"
            :aria-valuenow="progress.total"
            :aria-valuemin="0"
            :aria-valuemax="activities.length"
            :aria-valuetext="label"
        >
            <span
                class="previous"
                :style="{ width: (progress.seen / activities.length * 100) + '%' }"
            />
            <span
                class="done"
                :style="{ width: (progress.done / activities.length * 100) + '%' }"
            />
        </div>
        <span class="small">{{ label }}</span>
    </div>
</template>

<style scoped>
.progress-line { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; color: var(--bar-label, var(--muted)); }
.track { display: flex; height: 6px; overflow: hidden; flex: 1 1 120px; border-radius: 99px; background: var(--bar-track, var(--track)); }
.track span { transition: width var(--rail) var(--ease); }
.previous { background: var(--bar-prior, var(--violet)); }
.done { background: var(--bar-color, var(--jade)); }
</style>
