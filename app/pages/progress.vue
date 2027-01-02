<script setup lang="ts">
import { activities, lesson, words } from "#shared/data/mandarin";
import { lessonPath, lessonUrl } from "#shared/data/routes";
import { chapterById, lessonMap, levels } from "#shared/data/course";
import { courseStatus, activityStatus, undoSkip } from "#shared/utils/learning";

const { state, progress, update, ready, temporary, saving } = useLearning();
const storageStatus = computed(() => {
    if (!ready.value) return "Checking local storage…";
    if (temporary.value) return "Session only. Your progress will be lost when you leave.";
    return saving.value ? "Saving progress…" : "Progress saved locally in this browser on this device.";
});
const remaining = computed(() => activities.length - progress.value.total);
const course = computed(() => levels.map((level) => {
    const chapters = lessonMap.filter(item => item.level === level);
    const done = chapters.filter(item => courseStatus(state.value, item.id) === "Completed here").length;
    const prior = chapters.filter(item => courseStatus(state.value, item.id) === "Prior study").length;
    return { level, done, prior, total: chapters.length };
}));
const work = computed(() => lessonMap.filter(item => item.id !== lesson.id && state.value.lessons[item.id]));
const evidence = computed(() => [...work.value, chapterById[lesson.id]!].flatMap(item => state.value.lessons[item.id]!.evidence)
    .concat(state.value.practice));
const skills = computed(() => [...new Set(evidence.value.map(entry => entry.skill))].map((skill) => {
    const attempts = evidence.value.filter(item => item.skill === skill);
    return {
        skill,
        independent: attempts.filter(item => item.outcome === "correct" && item.help === "none").length,
        guided: attempts.filter(item => item.outcome === "correct" && item.help !== "none").length,
        retries: attempts.filter(item => item.outcome === "retry").length,
        reflections: attempts.filter(item => item.outcome === "reflection").length,
    };
}));
const attempts = computed(() => Object.values(state.value.lessons[lesson.id].attempts).reduce((sum, results) => sum + results.length, 0));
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
            subtitle="Mandarin · All levels"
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
            <section :class="panelStyle({ class: 'grid gap-4' })">
                <h2>Course progress</h2>
                <div class="grid gap-3 sm:grid-cols-3">
                    <div
                        v-for="item in course"
                        :key="item.level"
                        class="grid gap-1 rounded-card bg-canvas p-4"
                    >
                        <h3 class="capitalize">
                            {{ item.level }}
                        </h3>
                        <p>{{ item.done }} of {{ item.total }} completed</p>
                        <p
                            v-if="item.prior"
                            class="text-caption text-muted"
                        >
                            {{ item.prior }} with prior study
                        </p>
                    </div>
                </div>
                <div
                    v-for="item in work"
                    :key="item.id"
                    class="grid gap-2 border-t border-default pt-3"
                >
                    <NuxtLink
                        :to="lessonUrl(item.id)"
                        class="flex flex-wrap items-center justify-between gap-2 hover:text-jade-text"
                    >
                        <span>{{ item.title }}</span>
                        <span class="text-caption text-muted">{{ courseStatus(state, item.id) }}</span>
                    </NuxtLink>
                    <div
                        v-for="step in state.lessons[item.id]!.previous"
                        :key="step"
                        class="flex items-center justify-between gap-2"
                    >
                        <span class="text-caption text-muted">{{ step.replaceAll('-', ' ') }} · Previously studied</span>
                        <UButton
                            variant="ghost"
                            size="sm"
                            @click="update(record => undoSkip(record, step, item.id))"
                        >
                            Undo skip
                        </UButton>
                    </div>
                </div>
            </section>
            <section
                v-if="skills.length"
                :class="panelStyle({ class: 'grid gap-3' })"
            >
                <h2>Skill practice</h2>
                <p class="text-muted">
                    Independent answers were correct without hints or models. Paper checks and spoken self-ratings count as reflections.
                </p>
                <div
                    v-for="item in skills"
                    :key="item.skill"
                    class="flex flex-wrap items-center justify-between gap-2 border-t border-default pt-3"
                >
                    <strong class="capitalize">{{ item.skill }}</strong>
                    <span class="text-caption text-muted">
                        {{ item.independent }} independent · {{ item.guided }} guided · {{ item.retries }} {{ item.retries === 1 ? 'retry' : 'retries' }} · {{ item.reflections }} {{ item.reflections === 1 ? 'reflection' : 'reflections' }}
                    </span>
                </div>
            </section>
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
                            v-if="state.lessons[lesson.id].previous.includes(item.id)"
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
