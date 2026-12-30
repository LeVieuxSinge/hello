<script setup lang="ts">
import { phrases } from "#shared/data/mandarin";
import { lessonPath } from "#shared/data/routes";
import type { Answer } from "#shared/types/learning";

const route = useRoute();
const { update } = useLearning();
const quiz = shallowRef(false);
const answer = shallowRef<Answer>();
const fromLesson = computed(() => route.query.from === "lesson");
const back = computed(() => fromLesson.value
    ? { path: lessonPath, query: { activity: "question", replay: route.query.replay } }
    : "/learn?tab=rules");

function grade(value: Answer) {
    answer.value = value;
    update((record) => {
        record.quiz.attempts++;
        if (value.correct) record.quiz.correct++;
    });
}
</script>

<template>
    <div>
        <StudioHeading
            :title="quiz ? 'Quick quiz' : 'Questions with 吗'"
            subtitle="Learn · Grammar"
            hide-search
        />
        <div
            v-if="!quiz"
            class="stack"
        >
            <section class="card">
                <h2>Add one short sound at the end</h2>
                <p class="muted mt-3">
                    To ask a yes-or-no question, keep the words in the same order. Add 吗 (ma) and replace the full stop with a question mark.
                </p>
            </section>
            <div class="examples">
                <section class="card">
                    <p class="muted small mb-4">
                        Statement
                    </p>
                    <LearningPhrase
                        :phrase="phrases.statement"
                        show-reading
                        show-meaning
                    />
                </section>
                <section class="section-note">
                    <p class="small mb-4">
                        Question
                    </p>
                    <LearningPhrase
                        :phrase="phrases.question"
                        show-reading
                        show-meaning
                    />
                </section>
            </div>
            <section class="tone-violet-soft section-note">
                <h2>A light final syllable</h2>
                <p class="muted mt-3">
                    Say ma briefly, without a strong rise or fall. This is called the neutral tone.
                </p>
            </section>
            <div class="between">
                <UButton
                    :to="back"
                    icon="i-lucide-arrow-left"
                    class="text-action"
                >
                    {{ fromLesson ? "Back to lesson" : "All rules" }}
                </UButton>
                <UButton
                    class="action"
                    trailing-icon="i-lucide-chevron-right"
                    @click="quiz = true"
                >
                    Try a quiz
                </UButton>
            </div>
        </div>
        <div
            v-else
            class="split"
        >
            <section class="card stack">
                <LearningChoice
                    question="Which sentence asks “Do you drink water?”"
                    :choices="[phrases.waterStatement, phrases.waterQuestion]"
                    :answer="answer"
                    :correct="phrases.waterQuestion.text"
                    success="The final ma makes this a question."
                    retry="Look for 吗 (ma) at the end."
                    @answer="grade"
                />
                <div class="actions justify-between">
                    <UButton
                        class="text-action"
                        icon="i-lucide-arrow-left"
                        @click="quiz = false"
                    >
                        Back to rule
                    </UButton>
                    <UButton
                        v-if="answer?.correct"
                        class="action-soft"
                        @click="answer = undefined"
                    >
                        Try again
                    </UButton>
                    <UButton
                        v-if="fromLesson"
                        class="action"
                        :to="back"
                    >
                        Back to lesson
                    </UButton>
                </div>
            </section>
            <aside class="section-note">
                <h2>Remember</h2><p class="mt-3">
                    Shuǐ means water. Look for the short ma at the end of the question.
                </p>
            </aside>
        </div>
    </div>
</template>

<style scoped>
.examples { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
.tone-violet-soft { background: var(--violet-soft); }
@media (max-width: 760px) { .examples { grid-template-columns: 1fr; } }
</style>
