<script setup lang="ts">
import { getWords } from "#shared/utils/learning";
import { lessonPath, reviewPath } from "#shared/data/routes";

const { state, progress, ready } = useLearning();
const favorites = computed(() => getWords(state.value.favorites.slice(0, 3)));
const returning = computed(() => progress.value.total || state.value.favorites.length || Object.keys(state.value.lesson.answers).length);
</script>

<template>
    <p
        v-if="!ready"
        role="status"
        class="muted"
    >
        Opening your dashboard…
    </p>
    <div v-else>
        <StudioHeading
            :title="returning ? 'Welcome back.' : 'Welcome to Hello'"
            subtitle="Mandarin · Beginner"
            show-guide
        />
        <div class="dashboard">
            <div class="columns">
                <LearningLessonCard />
                <LearningReviewCard />
            </div>
            <section>
                <div class="section-heading">
                    <h2>Your progress</h2>
                    <UButton
                        class="text-action"
                        to="/progress"
                        trailing-icon="i-lucide-chevron-right"
                    >
                        View progress
                    </UButton>
                </div>
                <LearningMetrics />
            </section>
            <div class="columns">
                <section>
                    <div class="section-heading">
                        <h2>Practice tools</h2>
                        <UButton
                            class="text-action"
                            to="/practice"
                            trailing-icon="i-lucide-chevron-right"
                        >
                            All practice
                        </UButton>
                    </div>
                    <LearningPracticeTiles />
                </section>
                <section class="saved">
                    <div class="section-heading">
                        <h2>Saved words</h2>
                        <UButton
                            class="text-action"
                            to="/library"
                            trailing-icon="i-lucide-chevron-right"
                        >
                            Open library
                        </UButton>
                    </div>
                    <div class="card words">
                        <LibraryWordCard
                            v-for="word in favorites"
                            :key="word.id"
                            :word="word"
                            compact
                        />
                        <div
                            v-if="!favorites.length"
                            class="empty"
                        >
                            <span class="tile-icon tone-jade"><UIcon name="i-lucide-bookmark" /></span>
                            <h3>Keep a word for later</h3>
                            <p class="muted">
                                Open a word in the Library and choose Save. Your saved words will appear here.
                            </p>
                            <UButton
                                class="text-action"
                                to="/library/tea"
                                trailing-icon="i-lucide-chevron-right"
                            >
                                Explore tea
                            </UButton>
                        </div>
                    </div>
                </section>
            </div>
            <section class="milestone">
                <UIcon
                    :name="progress.finished ? 'i-lucide-circle-check' : 'i-lucide-book-open'"
                    class="size-6 shrink-0"
                />
                <div>
                    <strong>{{ progress.finished ? 'First lesson complete' : 'Learn at your own pace' }}</strong>
                    <p class="small muted">
                        {{ progress.finished ? 'Ordering a drink' : 'Pick up where you left off in this browser.' }}
                    </p>
                </div>
                <UButton
                    v-if="progress.finished"
                    :to="reviewPath"
                    class="text-action"
                    trailing-icon="i-lucide-chevron-right"
                >
                    Review words
                </UButton>
                <UButton
                    v-else-if="progress.total"
                    :to="lessonPath"
                    class="text-action"
                    trailing-icon="i-lucide-chevron-right"
                >
                    Resume
                </UButton>
                <LearningSkipSeen v-else />
            </section>
        </div>
    </div>
</template>

<style scoped>
.dashboard { display: grid; gap: 24px; }
.columns { display: grid; grid-template-columns: minmax(0, 1.8fr) minmax(284px, 1fr); gap: 20px; }
.saved { display: flex; flex-direction: column; }
.words { flex: 1; padding: 10px 18px; display: flex; flex-direction: column; justify-content: center; }
.empty { display: grid; justify-items: start; gap: 10px; padding: 12px 4px; }
.empty .text-action { margin-left: -10px; }
.milestone {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 11px 18px;
    border-radius: 16px;
    background: var(--jade-soft);
    color: var(--jade-text);
}
.milestone > :last-child { margin-left: auto; }
.milestone strong { font-size: 14px; font-weight: 600; }
@media (max-width: 1024px) {
    .columns { grid-template-columns: minmax(0, 1fr); }
    .dashboard { gap: 20px; }
}
@media (max-width: 760px) {
    .milestone { flex-wrap: wrap; gap: 8px; }
    .milestone > :last-child { margin-left: 22px; }
    .section-heading { gap: 0; margin-bottom: 8px; }
    .section-heading .text-action { padding-inline: 4px; }
}
</style>
