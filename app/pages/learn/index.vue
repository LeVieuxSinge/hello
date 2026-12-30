<script setup lang="ts">
import { activities, lesson } from "#shared/data/mandarin";
import { lessonPath, rulePath } from "#shared/data/routes";
import { activityStatus, undoSkip } from "#shared/utils/learning";

const { state, update, progress } = useLearning();
const route = useRoute();
const rules = computed(() => route.query.tab === "rules");
</script>

<template>
    <div>
        <StudioHeading
            title="Learn"
            subtitle="Mandarin · Beginner"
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
            <LearningSkipSeen v-if="!rules" />
        </div>
        <div
            v-if="!rules"
            class="grid min-w-0 grid-cols-1 gap-5 max-desktop:gap-4"
        >
            <LearningLessonCard />
            <div class="mb-3 flex items-center justify-between gap-2.5 max-desktop:mb-2 max-desktop:gap-0 mt-2">
                <h2>{{ lesson.title }}</h2>
                <span class="text-caption text-muted">{{ progress.total }} of {{ activities.length }} activities</span>
            </div>
            <div class="grid grid-cols-2 gap-3 max-[1041px]:grid-cols-1">
                <article
                    v-for="(item, index) in activities"
                    :key="item.id"
                    class="overflow-hidden rounded-card border border-default bg-default"
                >
                    <NuxtLink
                        :to="{ path: lessonPath, query: { activity: item.id } }"
                        class="flex items-center gap-3.5 p-4.5 hover:bg-jade-soft focus-visible:-outline-offset-3 max-[1041px]:p-3.5"
                    >
                        <span class="grid size-11 shrink-0 place-items-center rounded-sm text-lg font-semibold bg-jade-soft text-jade-text">{{ index + 1 }}</span>
                        <div>
                            <h3>{{ item.title }}</h3>
                            <p class="text-muted text-caption">{{ item.skill }} · {{ activityStatus(state, item.id) }}</p>
                        </div>
                        <UIcon
                            name="i-lucide-chevron-right"
                            class="size-4 ms-auto shrink-0"
                        />
                    </NuxtLink>
                    <UButton
                        v-if="state.lesson.previous.includes(item.id)"
                        variant="ghost"
                        size="sm"
                        class="mx-4 mb-2"
                        @click="update(record => undoSkip(record, item.id))"
                    >
                        Undo skip
                    </UButton>
                </article>
            </div>
        </div>
        <div
            v-else
            class="grid min-w-0 grid-cols-1 gap-5 max-desktop:gap-4"
        >
            <section :class="panelStyle({ kind: 'note' })">
                <p class="text-muted text-caption">
                    From Ordering a drink
                </p>
                <h2 class="my-3">
                    Questions with 吗 (ma)
                </h2>
                <p>Turn “You drink tea” into “Do you drink tea?” with one short sound at the end.</p>
                <UButton
                    class="mt-5"
                    :to="rulePath"
                    trailing-icon="i-lucide-chevron-right"
                >
                    Read rule
                </UButton>
            </section>
            <h2>Grammar & punctuation</h2>
            <NuxtLink
                :class="panelStyle({ kind: 'link', class: 'flex gap-4 items-center p-6 max-desktop:p-5' })"
                :to="rulePath"
            >
                <span
                    :class="tileStyle({ tone: 'violet', class: 'font-hanzi' })"
                    lang="zh-Hans"
                >吗</span>
                <div>
                    <h3>Yes-or-no questions</h3>
                    <p class="text-caption text-muted">Examples, pronunciation and an optional quiz</p>
                </div>
                <UIcon
                    class="ms-auto size-5"
                    name="i-lucide-chevron-right"
                />
            </NuxtLink>
        </div>
    </div>
</template>
