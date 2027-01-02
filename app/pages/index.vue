<script setup lang="ts">
import { getWords } from "#shared/utils/learning";
import { lessonPath, lessonUrl, reviewPath } from "#shared/data/routes";
import { chapterById } from "#shared/data/course";

const { state, progress, ready } = useLearning();
const favorites = computed(() => getWords(state.value.favorites.slice(0, 3)));
const returning = computed(() => progress.value.total || state.value.favorites.length || Object.keys(state.value.lessons).length > 1);
const current = computed(() => chapterById[state.value.currentLesson]!);
const courseStarted = computed(() => current.value.id !== "ordering-a-drink" && !!state.value.lessons[current.value.id]);
</script>

<template>
    <p
        v-if="!ready"
        role="status"
        class="text-muted"
    >
        Opening your dashboard…
    </p>
    <div v-else>
        <StudioHeading
            :title="returning ? 'Welcome back.' : 'Welcome to Hello'"
            :subtitle="'Mandarin · ' + current.level[0]!.toUpperCase() + current.level.slice(1)"
            show-guide
        />
        <div class="grid gap-6 max-[1025px]:gap-5">
            <div class="grid grid-cols-[minmax(0,1.8fr)_minmax(284px,1fr)] gap-5 max-[1025px]:grid-cols-1">
                <LearningLessonCard />
                <LearningReviewCard />
            </div>
            <section>
                <div class="mb-3 flex items-center justify-between gap-2.5 max-desktop:mb-2 max-desktop:gap-0">
                    <h2>Your progress</h2>
                    <UButton
                        variant="ghost"
                        size="sm"
                        to="/progress"
                        trailing-icon="i-lucide-chevron-right"
                    >
                        View progress
                    </UButton>
                </div>
                <LearningMetrics />
            </section>
            <div class="grid grid-cols-[minmax(0,1.8fr)_minmax(284px,1fr)] gap-5 max-[1025px]:grid-cols-1">
                <section>
                    <div class="mb-3 flex items-center justify-between gap-2.5 max-desktop:mb-2 max-desktop:gap-0">
                        <h2>Practice tools</h2>
                        <UButton
                            variant="ghost"
                            size="sm"
                            to="/practice"
                            trailing-icon="i-lucide-chevron-right"
                        >
                            All practice
                        </UButton>
                    </div>
                    <LearningPracticeTiles />
                </section>
                <section class="flex flex-col">
                    <div class="mb-3 flex items-center justify-between gap-2.5 max-desktop:mb-2 max-desktop:gap-0">
                        <h2>Saved words</h2>
                        <UButton
                            variant="ghost"
                            size="sm"
                            to="/library"
                            trailing-icon="i-lucide-chevron-right"
                        >
                            Open library
                        </UButton>
                    </div>
                    <div class="min-w-0 flex flex-1 flex-col justify-center rounded-[20px] border border-default bg-default px-4.5 py-2.5">
                        <LibraryWordCard
                            v-for="word in favorites"
                            :key="word.id"
                            :word="word"
                            compact
                        />
                        <div
                            v-if="!favorites.length"
                            class="grid justify-items-start gap-2.5 px-1 py-3"
                        >
                            <span :class="tileStyle({ tone: 'jade' })"><UIcon name="i-lucide-bookmark" /></span>
                            <h3>Keep a word for later</h3>
                            <p class="text-muted">
                                Open a word in the Library and choose Save. Your saved words will appear here.
                            </p>
                            <UButton
                                variant="ghost"
                                size="sm"
                                class="-ms-2.5"
                                to="/library/tea"
                                trailing-icon="i-lucide-chevron-right"
                            >
                                Explore tea
                            </UButton>
                        </div>
                    </div>
                </section>
            </div>
            <section class="flex items-center gap-3.5 rounded-card bg-jade-soft px-4.5 py-2.75 text-jade-text max-desktop:flex-wrap max-desktop:gap-2 [&>:last-child]:ms-auto max-desktop:[&>:last-child]:ms-5.5">
                <UIcon
                    :name="progress.finished ? 'i-lucide-circle-check' : 'i-lucide-book-open'"
                    class="size-6 shrink-0"
                />
                <div>
                    <strong class="text-sm font-semibold">{{ courseStarted ? current.title : progress.finished ? 'Café lesson complete' : 'Learn at your own pace' }}</strong>
                    <p class="text-caption text-muted">
                        {{ courseStarted ? current.goal : progress.finished ? 'Ordering a drink' : 'Pick up where you left off in this browser.' }}
                    </p>
                </div>
                <UButton
                    v-if="courseStarted"
                    :to="lessonUrl(current.id)"
                    variant="ghost"
                    size="sm"
                    trailing-icon="i-lucide-chevron-right"
                >
                    Resume
                </UButton>
                <UButton
                    v-else-if="progress.finished"
                    :to="reviewPath"
                    variant="ghost"
                    size="sm"
                    trailing-icon="i-lucide-chevron-right"
                >
                    Review words
                </UButton>
                <UButton
                    v-else-if="progress.total"
                    :to="lessonPath"
                    variant="ghost"
                    size="sm"
                    trailing-icon="i-lucide-chevron-right"
                >
                    Resume
                </UButton>
                <LearningSkipSeen v-else />
            </section>
        </div>
    </div>
</template>
