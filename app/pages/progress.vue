<script setup lang="ts">
import { activities, words } from "#shared/data/mandarin";
import { lessonPath } from "#shared/data/routes";
import { activityStatus, undoSkip } from "#shared/utils/learning";

const { state, progress, update, ready, temporary, saving } = useLearning();
const storageStatus = computed(() => {
    if (!ready.value) return "Checking local storage…";
    if (temporary.value) return "Session only. Your progress will be lost when you leave.";
    return saving.value ? "Saving progress…" : "Progress saved locally in this browser on this device.";
});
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
        <div class="grid min-w-0 grid-cols-1 gap-5 max-desktop:gap-4">
            <LearningMetrics />
            <p
                class="flex items-center gap-2 text-caption text-muted"
                role="status"
            >
                <UIcon
                    :name="temporary ? 'i-lucide-circle-alert' : saving ? 'i-lucide-save' : 'i-lucide-circle-check'"
                    class="size-4 shrink-0"
                    :class="temporary ? 'text-error' : 'text-jade-text'"
                />
                {{ storageStatus }}
            </p>
            <div class="grid grid-cols-[minmax(0,1.75fr)_minmax(300px,1fr)] items-start gap-6 max-[901px]:grid-cols-1 max-[901px]:gap-4">
                <section :class="panelStyle()">
                    <div class="flex items-center justify-between gap-2.5 flex-wrap">
                        <h2>Ordering a drink</h2>
                        <UButton
                            :to="progress.finished ? lessonPath + '?replay=1' : lessonPath"
                            variant="ghost"
                            size="sm"
                            trailing-icon="i-lucide-chevron-right"
                        >
                            {{ progress.finished ? "Replay lesson" : "Continue lesson" }}
                        </UButton>
                    </div>
                    <LearningProgressBar class="my-5" />
                    <div
                        v-for="(item, index) in activities"
                        :key="item.id"
                        class="border-t border-default py-3"
                    >
                        <NuxtLink
                            class="grid grid-cols-[18px_1fr_auto] items-center gap-2 hover:text-jade-text max-[541px]:grid-cols-[18px_1fr] max-[541px]:gap-y-0.75"
                            :to="{ path: lessonPath, query: { activity: item.id } }"
                        >
                            <span class="text-caption text-muted">{{ index + 1 }}</span>
                            <span>{{ item.title }}</span>
                            <span class="text-caption text-muted max-[541px]:col-start-2">{{ activityStatus(state, item.id) }}</span>
                        </NuxtLink>
                        <UButton
                            v-if="state.lesson.previous.includes(item.id)"
                            variant="ghost"
                            size="sm"
                            class="mt-1 ms-4.5"
                            @click="update(record => undoSkip(record, item.id))"
                        >
                            Undo skip
                        </UButton>
                    </div>
                </section>
                <div class="grid min-w-0 grid-cols-1 gap-5 max-desktop:gap-4">
                    <section :class="panelStyle()">
                        <h2>Practice activity</h2>
                        <div class="mt-4 divide-y divide-default border-t border-default *:py-3">
                            <div
                                v-for="item in practice"
                                :key="item.name"
                                class="flex items-center justify-between gap-2.5"
                            >
                                <span>{{ item.name }}</span><strong>{{ item.count }}</strong>
                            </div>
                            <div class="flex items-center justify-between gap-2.5">
                                <span>Words studied</span><strong>{{ state.studied.length }} / {{ words.length }}</strong>
                            </div>
                        </div>
                    </section>
                    <section :class="panelStyle({ kind: 'note' })">
                        <h2>Milestones</h2>
                        <p class="mt-3 font-medium">
                            {{ progress.finished ? "First lesson complete" : "Finish your first lesson" }}
                        </p>
                        <p class="text-muted text-caption mt-1">
                            {{ progress.finished ? "Achieved" : `${remaining} ${remaining === 1 ? "activity" : "activities"} remaining` }}
                        </p>
                    </section>
                </div>
            </div>
        </div>
    </div>
</template>
