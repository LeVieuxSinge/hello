<script setup lang="ts">
import { activities, lesson } from "#shared/data/mandarin";
import { lessonUrl, ruleUrl } from "#shared/data/routes";
import { chapterById, levels, units, scenarios, lessonMap } from "#shared/data/course";
import { lessons, rules as grammar } from "#shared/data/lessons";
import type { Level } from "#shared/types/learning";
import { courseStatus } from "#shared/utils/learning";

const { state } = useLearning();
const route = useRoute();
const rules = computed(() => route.query.tab === "rules");
const level = shallowRef<Level>(chapterById[state.value.currentLesson]?.level ?? "beginner");
const levelOptions = levels.map(value => ({ value, label: value[0]!.toUpperCase() + value.slice(1) }));
const activeUnits = computed(() => units.filter(unit => unit.level === level.value));
const foundations = lessonMap.filter(chapter => chapter.unitId === "foundations");
const final = computed(() => chapterById[level.value + "-final"]!);
const query = shallowRef("");
const results = computed(() => grammar.filter(rule => [rule.title, rule.explanation, rule.goal]
    .some(value => value.toLowerCase().includes(query.value.trim().toLowerCase()))));

const active = computed(() => chapterById[state.value.currentLesson]!);
const next = computed(() => chapterById[active.value.nextId ?? ""]);
const currentTask = computed(() => {
    const id = active.value.id;
    const step = state.value.lessons[id]?.current;
    if (!step) return "Start with the example.";
    if (step === "recap") return "Review your lesson.";
    if (step === "model") return "Study the examples.";
    if (id === lesson.id) return activities.find(item => item.id === step)?.title;
    const task = lessons[id]?.tasks.find(task => task.id === step);
    if (!task) return active.value.goal;
    const record = state.value.lessons[id]!;
    const variant = record.answers[step]?.variant ?? record.replays % task.prompts.length;
    return task.prompts[variant]?.cue;
});
</script>

<template>
    <div>
        <StudioHeading
            title="Learn"
            subtitle="Mandarin · Three levels"
        />
        <div class="flex items-center justify-between gap-2.5 mb-5 flex-wrap">
            <div class="flex flex-wrap items-center gap-3">
                <UButton
                    :variant="rules ? 'ghost' : 'soft'"
                    to="/learn"
                >
                    Course
                </UButton>
                <UButton
                    :variant="rules ? 'soft' : 'ghost'"
                    to="/learn?tab=rules"
                >
                    Rules
                </UButton>
            </div>
            <USelect
                v-if="!rules"
                v-model="level"
                aria-label="Course level"
                :items="levelOptions"
                class="w-44"
            />
        </div>
        <div
            v-if="!rules"
            class="grid min-w-0 grid-cols-1 gap-5 max-desktop:gap-4"
        >
            <section :class="panelStyle({ class: 'flex flex-wrap items-center justify-between gap-4' })">
                <div>
                    <p class="text-caption text-muted">
                        Current lesson
                    </p>
                    <h2 class="mt-1">
                        {{ active.title }}
                    </h2>
                    <p class="mt-2">
                        <LearningGloss :text="currentTask ?? active.goal" />
                    </p>
                    <p
                        v-if="next"
                        class="mt-2 text-caption text-muted"
                    >
                        Up next · {{ next.title }}
                    </p>
                </div>
                <UButton :to="lessonUrl(active.id)">
                    {{ courseStatus(state, active.id) === 'Start' ? 'Begin course' : 'Open current lesson' }}
                </UButton>
            </section>
            <section
                v-if="level === 'beginner'"
                :class="panelStyle({ kind: 'note' })"
            >
                <h2>Foundations</h2>
                <p class="mt-2 text-muted">
                    Start with a greeting, then explore its sounds and characters.
                </p>
                <div class="mt-5 grid grid-cols-2 gap-4 max-[981px]:grid-cols-1">
                    <NuxtLink
                        v-for="chapter in foundations"
                        :key="chapter.id"
                        :to="lessonUrl(chapter.id)"
                        :class="panelStyle({ kind: 'link', class: 'grid gap-2 p-5' })"
                    >
                        <span class="text-caption text-muted">
                            {{ chapter.position }}
                        </span>
                        <h3>{{ chapter.title }}</h3>
                        <p>{{ chapter.goal }}</p>
                        <span class="text-caption font-semibold text-jade-text">
                            {{ courseStatus(state, chapter.id) }}
                        </span>
                    </NuxtLink>
                </div>
            </section>
            <section
                v-for="(unit, index) in activeUnits"
                :key="unit.id"
                :class="panelStyle({ class: 'grid gap-4' })"
            >
                <div>
                    <p class="text-caption text-muted">
                        Unit {{ index + 1 }} · {{ scenarios[unit.scenario] }}
                    </p>
                    <h2 class="mt-1">
                        {{ unit.title }}
                    </h2>
                    <p class="mt-2">
                        {{ unit.goal }}
                    </p>
                </div>
                <div class="grid gap-2">
                    <NuxtLink
                        v-for="chapter in unit.chapters"
                        :key="chapter.id"
                        :to="lessonUrl(chapter.id)"
                        class="flex items-center gap-4 rounded-sm bg-canvas p-4 hover:bg-jade-soft"
                    >
                        <span class="text-caption text-muted">{{ chapterById[chapter.id]!.position }}</span>
                        <div class="min-w-0 grow">
                            <h3>{{ chapter.title }}</h3>
                            <p class="text-caption text-muted">{{ chapter.goal }}</p>
                        </div>
                        <span class="text-caption text-jade-text">{{ courseStatus(state, chapter.id) }}</span>
                    </NuxtLink>
                </div>
            </section>
            <NuxtLink
                :to="lessonUrl(final.id)"
                :class="panelStyle({ kind: 'link', class: 'grid gap-3 p-5' })"
            >
                <span class="text-caption text-muted">Final task</span>
                <h2>{{ final.title }}</h2>
                <p>{{ final.goal }}</p>
            </NuxtLink>
        </div>
        <div
            v-else
            class="grid min-w-0 grid-cols-1 gap-5 max-desktop:gap-4"
        >
            <h2>Grammar & punctuation</h2>
            <UInput
                v-model="query"
                icon="i-lucide-search"
                placeholder="Find a rule"
                aria-label="Find a rule"
            />
            <p v-if="!results.length">
                No matching rules. Try an example or a lesson name.
            </p>
            <NuxtLink
                v-for="rule in results"
                :key="rule.id"
                :class="panelStyle({ kind: 'link', class: 'flex gap-4 items-center p-6 max-desktop:p-5' })"
                :to="ruleUrl(rule.id)"
            >
                <span
                    :class="tileStyle({ tone: 'violet', class: 'font-hanzi' })"
                    lang="zh-Hans"
                >{{ rule.id === 'questions-with-ma' ? '吗' : chapterById[rule.lessons[0]!]!.position }}</span>
                <div>
                    <h3>{{ rule.title }}</h3>
                    <p class="text-caption text-muted">{{ rule.goal }}</p>
                </div>
                <UIcon
                    class="ms-auto size-5"
                    name="i-lucide-chevron-right"
                />
            </NuxtLink>
        </div>
    </div>
</template>
