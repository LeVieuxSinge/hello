<script setup lang="ts">
import { reviewPath } from "#shared/data/routes";

const { state } = useLearning();
const count = computed(() => state.value.review.length);
</script>

<template>
    <section class="card review">
        <div class="flex items-center gap-3">
            <span class="tile-icon tone-jade"><UIcon name="i-lucide-refresh-cw" /></span>
            <h3>Smart Review</h3>
        </div>
        <div v-if="count">
            <p class="flex items-baseline gap-2">
                <strong>{{ count }}</strong> {{ count === 1 ? "item" : "items" }} to revisit
            </p>
            <p class="small muted">
                Vocabulary recall
            </p>
        </div>
        <p
            v-else
            class="muted"
        >
            Words you study in lessons and words you add from the Library will appear here.
        </p>
        <UButton
            class="action self-start"
            :to="reviewPath"
            trailing-icon="i-lucide-chevron-right"
        >
            {{ count ? "Start review" : "Explore review" }}
        </UButton>
    </section>
</template>

<style scoped>
.review { display: flex; flex-direction: column; justify-content: space-between; gap: 18px; }
.review strong { font-size: 30px; font-weight: 600; line-height: 1.25; }
.review .action { min-width: 168px; }
@media (max-width: 760px) {
    .review { padding: 16px; gap: 14px; }
    .review .tile-icon { width: 32px; height: 32px; }
}
</style>
