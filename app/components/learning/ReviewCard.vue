<script setup lang="ts">
import { reviewPath } from "#shared/data/routes";

const { state } = useLearning();
const count = computed(() => state.value.review.length);
</script>

<template>
    <section :class="panelStyle({ class: 'flex flex-col justify-between gap-4.5 max-desktop:gap-3.5 max-desktop:p-4' })">
        <div class="flex items-center gap-3">
            <span :class="tileStyle({ tone: 'jade' })"><UIcon name="i-lucide-refresh-cw" /></span>
            <h3>Smart Review</h3>
        </div>
        <div v-if="count">
            <p class="flex items-baseline gap-2">
                <strong class="text-3xl leading-tight font-semibold">{{ count }}</strong> {{ count === 1 ? "item" : "items" }} to revisit
            </p>
            <p class="text-caption text-muted">
                Vocabulary recall
            </p>
        </div>
        <p
            v-else
            class="text-muted"
        >
            Words you study in lessons and words you add from the Library will appear here.
        </p>
        <UButton
            class="min-w-42 self-start"
            :to="reviewPath"
            trailing-icon="i-lucide-chevron-right"
        >
            {{ count ? "Start review" : "Explore review" }}
        </UButton>
    </section>
</template>
