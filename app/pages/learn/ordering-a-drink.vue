<script setup lang="ts">
import type { Answer } from "#shared/types/learning";
import { activities, lesson, phrases } from "#shared/data/mandarin";
import { lessonPath, rulePath } from "#shared/data/routes";
import { completeActivity, saveAnswer } from "#shared/utils/learning";

const { state, update, ready, progress } = useLearning();
const route = useRoute();
const replay = computed(() => route.query.replay === "1");
const current = computed(() => {
    const id = route.query.activity;
    if (replay.value && !id) return activities[0]!.id;
    if (id === "recap" && progress.value.finished) return id;
    if (typeof id === "string" && activities.some(item => item.id === id)) return id;
    return state.value.lesson.current;
});
const index = computed(() => activities.findIndex(item => item.id === current.value));
const activity = computed(() => activities[index.value]);
const answer = computed(() => state.value.lesson.answers[current.value]);
const needsAnswer = computed(() => !!activity.value?.check && !answer.value?.correct);
const { available, play } = usePronunciation();

function onAnswer(value: Answer) {
    const id = current.value;
    update(record => saveAnswer(record, id, value));
}

function selectActivity(id: string) {
    update((record) => {
        record.lesson.current = id;
    });
}

function show(id: string, isReplay = false) {
    selectActivity(id);
    return navigateTo({ path: lessonPath, query: { activity: id, replay: isReplay ? "1" : undefined } }, { replace: true });
}

function advance() {
    if (!activity.value || needsAnswer.value) return;
    const id = current.value;
    const next = activities[index.value + 1];
    const replayNext = replay.value && next?.id;
    update((record) => {
        completeActivity(record, id);
        if (replayNext) record.lesson.current = replayNext;
    });
    const nextId = state.value.lesson.current;
    navigateTo({ path: lessonPath, query: { activity: nextId, replay: replay.value ? "1" : undefined } }, { replace: true });
}

watch([current, ready], ([id, loaded]) => {
    if (!loaded) return;
    if (id !== state.value.lesson.current) selectActivity(id);
    if (id === "repeat" && state.value.preferences.autoplay && available.value) play(phrases.question.text);
}, { immediate: true });
</script>

<template>
    <div>
        <StudioHeading
            :title="lesson.title"
            subtitle="Food & drink · Mandarin"
            hide-search
        />
        <p
            v-if="!ready"
            role="status"
            class="muted"
        >
            Opening your lesson…
        </p>
        <LearningRecap
            v-else-if="!activity"
            @replay="show(activities[0]!.id, true)"
        />
        <template v-else>
            <div class="between flex-wrap mb-4">
                <strong class="small text-[var(--jade-text)]">Activity {{ index + 1 }} of {{ activities.length }}</strong>
                <div class="actions">
                    <LearningSkipSeen />
                    <UButton
                        class="text-action"
                        to="/"
                        trailing-icon="i-lucide-chevron-right"
                    >
                        Exit lesson
                    </UButton>
                </div>
            </div>
            <LearningProgressBar class="mb-6" />
            <div
                :key="current"
                class="split lesson-body"
            >
                <section class="card stack">
                    <LearningIntro v-if="current === 'drinks'" />
                    <LearningDrinkMatch
                        v-else-if="current === 'recognize'"
                        :answer="answer"
                        @answer="onAnswer"
                    />
                    <LearningOneCup v-else-if="current === 'cup'" />
                    <LearningExchange
                        v-else-if="current === 'exchange'"
                        :answer="answer"
                        @answer="onAnswer"
                    />
                    <p
                        v-if="current === 'question'"
                        class="muted"
                    >
                        你喝茶 (nǐ hē chá) means “you drink tea.” Add the short sound 吗 (ma) at the end to ask a yes-or-no question.
                    </p>
                    <LearningChoice
                        v-if="current === 'question'"
                        question="Which sentence asks “Do you drink tea?”"
                        :choices="[phrases.statement, phrases.question]"
                        :answer="answer"
                        :correct="phrases.question.text"
                        success="The short sound ma at the end turns the statement into a question."
                        retry="This is a statement. Look for 吗 (ma) at the end of the question."
                        @answer="onAnswer"
                    />
                    <template v-else-if="current === 'repeat'">
                        <h2>Listen and repeat</h2>
                        <LearningPhrase
                            :phrase="phrases.question"
                            silent
                            show-reading
                            show-meaning
                        />
                        <p class="muted">
                            {{ activity.hint }}
                        </p>
                        <div
                            v-if="available"
                            class="actions"
                        >
                            <LearningSpeak
                                :text="phrases.question.text"
                                label="Play audio"
                            />
                            <LearningSpeak
                                :text="phrases.question.text"
                                label="Play slowly"
                                :speed="0.7"
                            />
                        </div>
                        <p
                            v-else
                            class="small muted"
                        >
                            No Mandarin voice available. Read the pronunciation aloud or continue.
                        </p>
                    </template>
                    <LearningBuilder
                        v-else-if="current === 'build'"
                        :answer="answer"
                        @answer="onAnswer"
                    />
                    <div class="actions justify-end">
                        <UButton
                            v-if="index > 0"
                            class="text-action mr-auto"
                            icon="i-lucide-arrow-left"
                            @click="show(activities[index - 1]!.id, replay)"
                        >
                            Back
                        </UButton>
                        <UButton
                            class="action min-w-36"
                            trailing-icon="i-lucide-chevron-right"
                            :disabled="needsAnswer"
                            @click="advance"
                        >
                            {{ current === "build" ? "Finish lesson" : "Continue" }}
                        </UButton>
                    </div>
                </section>
                <LearningRecorder v-if="current === 'repeat'" />
                <aside
                    v-else
                    class="section-note"
                >
                    <h2>{{ current === "question" ? "Grammar hint" : "A useful tip" }}</h2>
                    <p class="muted mt-3">
                        {{ activity.hint }}
                    </p>
                    <UButton
                        v-if="current === 'question'"
                        :to="{ path: rulePath, query: { from: 'lesson', replay: route.query.replay } }"
                        class="text-action mt-4 -ml-2"
                        trailing-icon="i-lucide-chevron-right"
                    >
                        View rule
                    </UButton>
                </aside>
            </div>
        </template>
    </div>
</template>

<style scoped>
.lesson-body { animation: activity-in var(--normal) var(--ease); }
@keyframes activity-in {
    from { opacity: 0; transform: translateY(6px); }
}
@media (max-width: 480px) {
    .actions { gap: 4px; }
    .text-action { padding-inline: 5px; }
}
</style>
