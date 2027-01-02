<script setup lang="ts">
import { exampleById } from "#shared/data/mandarin";
import { rules } from "#shared/data/lessons";
import { lessonUrl, lessonIds } from "#shared/data/routes";
import { chapterById } from "#shared/data/course";
import type { Answer } from "#shared/types/learning";

definePageMeta({ validate: route => rules.some(rule => rule.id === route.params.rule) });
const route = useRoute();
const rule = computed(() => rules.find(rule => rule.id === route.params.rule)!);
const examples = computed(() => rule.value.examples.map(id => exampleById[id]!));
const question = computed(() => rule.value.id === "questions-with-ma");
const changedDrink = shallowRef(false);
const choices = computed(() => {
    const ids = question.value && changedDrink.value ? ["coffeeStatement", "coffeeQuestion"] : rule.value.quiz;
    return ids.map(id => exampleById[id]!);
});
const { update } = useLearning();
const quiz = shallowRef(false);
const answer = shallowRef<Answer>();
const origin = computed(() => route.query.from === "lesson" ? "ordering-a-drink" : String(route.query.from));
const fromLesson = computed(() => lessonIds.includes(origin.value) || origin.value === "meeting-time");
const back = computed(() => fromLesson.value
    ? {
            path: origin.value === "meeting-time" ? "/practice/meeting-time" : lessonUrl(origin.value),
            query: { activity: route.query.from === "lesson" ? "question" : route.query.activity, replay: route.query.replay },
        }
    : "/learn?tab=rules");

watch(rule, () => {
    quiz.value = false;
    changedDrink.value = false;
    answer.value = undefined;
});

function retry() {
    answer.value = undefined;
    changedDrink.value = !changedDrink.value;
}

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
            :title="quiz ? 'Quick quiz' : rule.title"
            subtitle="Learn · Grammar"
        />
        <div
            v-if="!quiz"
            class="grid min-w-0 grid-cols-1 gap-5 max-desktop:gap-4"
        >
            <section :class="panelStyle()">
                <h2>{{ rule.goal }}</h2>
                <p class="text-muted mt-3">
                    <LearningGloss :text="rule.explanation" />
                </p>
            </section>
            <div class="grid grid-cols-2 gap-5 max-desktop:grid-cols-1">
                <section :class="panelStyle()">
                    <p class="text-muted text-caption mb-4">
                        {{ question ? 'Statement' : 'Example' }}
                    </p>
                    <LearningPhrase
                        :phrase="examples[0]!"
                        show-reading
                        show-meaning
                    />
                </section>
                <section :class="panelStyle({ kind: 'note' })">
                    <p class="text-caption mb-4">
                        {{ question ? 'Question' : 'New version' }}
                    </p>
                    <LearningPhrase
                        :phrase="examples[1]!"
                        show-reading
                        show-meaning
                    />
                </section>
            </div>
            <section
                v-if="question"
                :class="panelStyle({ kind: 'note', class: 'bg-violet-soft' })"
            >
                <h2>A light final syllable</h2>
                <p class="text-muted mt-3">
                    <LearningGloss text="Say ma briefly, without a strong rise or fall. This is called the neutral tone." />
                </p>
            </section>
            <section :class="panelStyle({ class: 'grid gap-3' })">
                <h2>Use this pattern</h2>
                <div class="flex flex-wrap gap-3">
                    <UButton
                        v-for="id in rule.lessons"
                        :key="id"
                        :to="lessonUrl(id)"
                        variant="soft"
                        size="sm"
                    >
                        {{ chapterById[id]!.title }}
                    </UButton>
                </div>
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
                    :question="rule.question ?? (question ? 'Which sentence asks “Do you drink ' + (changedDrink ? 'coffee' : 'water') + '?”' : 'Which message confirms both the time and the place?')"
                    :choices="choices"
                    :answer="answer"
                    :correct="choices[1]!.text"
                    :success="rule.feedback"
                    :retry="rule.retry ?? (question ? 'Look for 吗 (ma) at the end.' : 'Look for the place between the time and the action.')"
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
                        @click="retry"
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
                    <LearningGloss :text="rule.explanation" />
                </p>
            </aside>
        </div>
    </div>
</template>
