<script setup lang="ts">
import { activities, words } from "#shared/data/mandarin";
import { lessonPath } from "#shared/data/routes";
import { activityStatus, undoSkip } from "#shared/utils/learning";

const { state, progress, update } = useLearning();
const remaining = computed(() => activities.length - progress.value.total);
const attempts = computed(() => Object.values(state.value.lesson.attempts).reduce((sum, results) => sum + results.length, 0));
const practice = computed(() => [
    { name: "Lesson answers", count: attempts.value },
    { name: "Grammar quiz answers", count: state.value.quiz.attempts },
    { name: "Review attempts", count: state.value.reviews },
]);
</script>

<template>
    <div>
        <StudioHeading
            title="Progress"
            subtitle="Mandarin · Beginner"
        />
        <div class="stack">
            <LearningMetrics />
            <div class="split">
                <section class="card study">
                    <div class="between flex-wrap">
                        <h2>Ordering a drink</h2>
                        <UButton
                            :to="progress.finished ? lessonPath + '?replay=1' : lessonPath"
                            class="text-action"
                            trailing-icon="i-lucide-chevron-right"
                        >
                            {{ progress.finished ? "Replay lesson" : "Continue lesson" }}
                        </UButton>
                    </div>
                    <LearningProgressBar class="my-5" />
                    <div
                        v-for="(item, index) in activities"
                        :key="item.id"
                        class="activity"
                    >
                        <NuxtLink :to="{ path: lessonPath, query: { activity: item.id } }">
                            <span class="small muted">{{ index + 1 }}</span>
                            <span>{{ item.title }}</span>
                            <span class="small muted">{{ activityStatus(state, item.id) }}</span>
                        </NuxtLink>
                        <UButton
                            v-if="state.lesson.previous.includes(item.id)"
                            class="text-action"
                            @click="update(record => undoSkip(record, item.id))"
                        >
                            Undo skip
                        </UButton>
                    </div>
                </section>
                <div class="stack">
                    <section class="card">
                        <h2>Practice activity</h2>
                        <div class="rows">
                            <div
                                v-for="item in practice"
                                :key="item.name"
                                class="between"
                            >
                                <span>{{ item.name }}</span><strong>{{ item.count }}</strong>
                            </div>
                            <div class="between">
                                <span>Words studied</span><strong>{{ state.studied.length }} / {{ words.length }}</strong>
                            </div>
                        </div>
                    </section>
                    <section class="section-note">
                        <h2>Milestones</h2>
                        <p class="mt-3 font-medium">
                            {{ progress.finished ? "First lesson complete" : "Finish your first lesson" }}
                        </p>
                        <p class="muted small mt-1">
                            {{ progress.finished ? "Achieved" : `${remaining} ${remaining === 1 ? "activity" : "activities"} remaining` }}
                        </p>
                    </section>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.activity, .rows > div { padding-block: 12px; border-top: 1px solid var(--line); }
.activity a { display: grid; grid-template-columns: 18px 1fr auto; align-items: center; gap: 8px; }
.activity a:hover { color: var(--jade-text); }
.activity .text-action { margin: 4px 0 0 18px; }
.rows { margin-top: 16px; }
@media (max-width: 540px) {
    .activity a { grid-template-columns: 18px 1fr; gap: 3px 8px; }
    .activity a > :last-child { grid-column: 2; }
}
</style>
