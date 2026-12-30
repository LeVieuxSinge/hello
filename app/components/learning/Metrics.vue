<script setup lang="ts">
const { state, progress } = useLearning();
const stats = computed(() => [
    { name: "Lessons", value: progress.value.finished ? "1 / 1" : "0 / 1", desc: "Completed", icon: "i-lucide-book-open" },
    { name: "Vocabulary", value: state.value.studied.length, desc: "Words studied", icon: "i-lucide-book" },
    { name: "Characters", value: state.value.characters.length, desc: "Practiced", icon: "i-lucide-pen-tool" },
]);
</script>

<template>
    <div class="metrics">
        <div
            v-for="item in stats"
            :key="item.name"
            class="card metric"
        >
            <div class="between">
                <span class="small muted font-medium">{{ item.name }}</span>
                <UIcon
                    :name="item.icon"
                    class="metric-icon size-5"
                />
            </div>
            <strong>{{ item.value }}</strong>
            <p class="small muted">
                {{ item.desc }}
            </p>
        </div>
    </div>
</template>

<style scoped>
.metrics { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.metric { padding: 16px 20px; border-radius: 16px; }
.metric-icon { color: var(--jade-text); }
.metric strong { font-size: 30px; font-weight: 600; letter-spacing: -.03em; display: block; margin-block: 2px; line-height: 1.25; }
@media (max-width: 760px) {
    .metrics { gap: 8px; }
    .metric { padding: 12px 10px; border-radius: 14px; }
    .metric strong { font-size: 20px; margin-block: 5px; }
    .metric-icon { display: none; }
    .metric .small { font-size: 12px; }
}
@media (max-width: 360px) {
    .metric { padding: 10px 7px; }
    .metric .small { font-size: 11px; }
}
</style>
