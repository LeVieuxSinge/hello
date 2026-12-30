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
        />
        <div
            v-if="!quiz"
            class="grid min-w-0 grid-cols-1 gap-5 max-desktop:gap-4"
        >
            <section :class="panelStyle()">
                <h2>Add one short sound at the end</h2>
                <p class="text-muted mt-3">
                    To ask a yes-or-no question, keep the words in the same order. Add 吗 (ma) and replace the full stop with a question mark.
                </p>
            </section>
            <div class="grid grid-cols-2 gap-5 max-desktop:grid-cols-1">
                <section :class="panelStyle()">
                    <p class="text-muted text-caption mb-4">
                        Statement
                    </p>
                    <LearningPhrase
                        :phrase="phrases.statement"
                        show-reading
                        show-meaning
                    />
                </section>
                <section :class="panelStyle({ kind: 'note' })">
                    <p class="text-caption mb-4">
                        Question
                    </p>
                    <LearningPhrase
                        :phrase="phrases.question"
                        show-reading
                        show-meaning
                    />
                </section>
            </div>
            <section :class="panelStyle({ kind: 'note', class: 'bg-violet-soft' })">
                <h2>A light final syllable</h2>
                <p class="text-muted mt-3">
                    Say ma briefly, without a strong rise or fall. This is called the neutral tone.
                </p>
            </section>
            <div class="flex items-center justify-between gap-2.5">
                <UButton
                    :to="back"
                    icon="i-lucide-arrow-left"
                    variant="ghost"
                    size="sm"
                >
                    {{ fromLesson ? "Back to lesson" : "All rules" }}
                </UButton>
                <UButton
                    trailing-icon="i-lucide-chevron-right"
                    @click="quiz = true"
                >
                    Try a quiz
                </UButton>
            </div>
        </div>
        <div
            v-else
            class="grid grid-cols-[minmax(0,1.75fr)_minmax(300px,1fr)] items-start gap-6 max-[901px]:grid-cols-1 max-[901px]:gap-4"
        >
            <section :class="panelStyle({ class: 'grid min-w-0 grid-cols-1 gap-5 max-desktop:gap-4' })">
                <LearningChoice
                    question="Which sentence asks “Do you drink water?”"
                    :choices="[phrases.waterStatement, phrases.waterQuestion]"
                    :answer="answer"
                    :correct="phrases.waterQuestion.text"
                    success="The final ma makes this a question."
                    retry="Look for 吗 (ma) at the end."
                    @answer="grade"
                />
                <div class="flex flex-wrap items-center gap-3 justify-between">
                    <UButton
                        variant="ghost"
                        size="sm"
                        icon="i-lucide-arrow-left"
                        @click="quiz = false"
                    >
                        Back to rule
                    </UButton>
                    <UButton
                        v-if="answer?.correct"
                        variant="soft"
                        @click="answer = undefined"
                    >
                        Try again
                    </UButton>
                    <UButton
                        v-if="fromLesson"
                        :to="back"
                    >
                        Back to lesson
                    </UButton>
                </div>
            </section>
            <aside :class="panelStyle({ kind: 'note' })">
                <h2>Remember</h2>
                <p class="mt-3">
                    Shuǐ means water. Look for the short ma at the end of the question.
                </p>
            </aside>
        </div>
    </div>
</template>
