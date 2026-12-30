<script setup lang="ts">
import { activities } from "#shared/data/mandarin";
import { tv } from "tailwind-variants";

const props = defineProps<{ hero?: boolean }>();
const progressBar = tv({
    slots: {
        base: "flex flex-wrap items-center gap-x-3.5 gap-y-2.5 text-muted",
        track: "flex h-1.5 flex-[1_1_120px] overflow-hidden rounded-full bg-track",
        previous: "bg-violet-ink transition-[width] duration-320 ease-studio",
        done: "bg-primary transition-[width] duration-320 ease-studio",
    },
    variants: {
        hero: {
            true: { base: "text-hero-muted", track: "bg-hero-track", previous: "bg-hero-prior", done: "bg-hero-muted" },
        },
    },
});
const bar = computed(() => progressBar({ hero: props.hero }));
const { progress } = useLearning();
const label = computed(() => progress.value.seen
    ? `${progress.value.seen} previously studied · ${progress.value.done} completed here`
    : `${progress.value.done} of ${activities.length} activities`);
</script>

<template>
    <div :class="bar.base()">
        <div
            :class="bar.track()"
            role="progressbar"
            aria-label="Lesson progress"
            :aria-valuenow="progress.total"
            :aria-valuemin="0"
            :aria-valuemax="activities.length"
            :aria-valuetext="label"
        >
            <span
                :class="bar.previous()"
                :style="{ width: (progress.seen / activities.length * 100) + '%' }"
            />
            <span
                :class="bar.done()"
                :style="{ width: (progress.done / activities.length * 100) + '%' }"
            />
        </div>
        <span class="text-caption">{{ label }}</span>
    </div>
</template>
