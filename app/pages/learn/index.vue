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
        <div class="between mb-5 flex-wrap">
            <div class="actions">
                <UButton
                    :class="rules ? 'text-action' : 'action-soft'"
                    to="/learn"
                >
                    Course
                </UButton>
                <UButton
                    :class="rules ? 'action-soft' : 'text-action'"
                    to="/learn?tab=rules"
                >
                    Rules
                </UButton>
            </div>
            <LearningSkipSeen v-if="!rules" />
        </div>
        <div
            v-if="!rules"
            class="stack"
        >
            <LearningLessonCard />
            <div class="section-heading mt-2">
                <h2>{{ lesson.title }}</h2>
                <span class="small muted">{{ progress.total }} of {{ activities.length }} activities</span>
            </div>
            <div class="units">
                <article
                    v-for="(item, index) in activities"
                    :key="item.id"
                    class="card unit"
                >
                    <NuxtLink
                        :to="{ path: lessonPath, query: { activity: item.id } }"
                        class="unit-link"
                    >
                        <span class="number tone-jade">{{ index + 1 }}</span>
                        <div>
                            <h3>{{ item.title }}</h3>
                            <p class="muted small">{{ item.skill }} · {{ activityStatus(state, item.id) }}</p>
                        </div>
                        <UIcon
                            name="i-lucide-chevron-right"
                            class="size-4 ml-auto shrink-0"
                        />
                    </NuxtLink>
                    <UButton
                        v-if="state.lesson.previous.includes(item.id)"
                        class="text-action"
                        @click="update(record => undoSkip(record, item.id))"
                    >
                        Undo skip
                    </UButton>
                </article>
            </div>
        </div>
        <div
            v-else
            class="stack"
        >
            <section class="section-note">
                <p class="muted small">
                    From Ordering a drink
                </p>
                <h2 class="my-3">
                    Questions with 吗 (ma)
                </h2>
                <p>Turn “You drink tea” into “Do you drink tea?” with one short sound at the end.</p>
                <UButton
                    class="action mt-5"
                    :to="rulePath"
                    trailing-icon="i-lucide-chevron-right"
                >
                    Read rule
                </UButton>
            </section>
            <h2>Grammar & punctuation</h2>
            <NuxtLink
                class="card card-link flex gap-4 items-center"
                :to="rulePath"
            >
                <span
                    class="tile-icon tone-violet hanzi"
                    lang="zh-Hans"
                >吗</span>
                <div>
                    <h3>Yes-or-no questions</h3>
                    <p class="small muted">Examples, pronunciation and an optional quiz</p>
                </div>
                <UIcon
                    class="ml-auto size-5"
                    name="i-lucide-chevron-right"
                />
            </NuxtLink>
        </div>
    </div>
</template>

<style scoped>
.units { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.unit { padding: 0; border-radius: 16px; overflow: hidden; }
.unit-link { display: flex; align-items: center; gap: 14px; padding: 18px; }
.unit-link:hover { background: var(--jade-soft); }
.unit-link:focus-visible { outline-offset: -3px; }
.unit > .text-action { margin: 0 16px 8px; }
.number { width: 44px; height: 44px; display: grid; place-items: center; border-radius: 12px; font-size: 18px; font-weight: 600; flex: none; }
@media (max-width: 1040px) {
    .units { grid-template-columns: 1fr; }
    .unit-link { padding: 14px; }
}
</style>
