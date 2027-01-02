<script setup lang="ts">
import type { Answer, Phrase } from "#shared/types/learning";
import { tv } from "tailwind-variants";

const option = tv({
    base: "flex min-h-20 items-center gap-4 rounded-[14px] border px-4 py-3.5 text-start font-medium transition-colors max-desktop:gap-3 max-desktop:p-2.5",
    variants: {
        result: {
            idle: "border-default bg-default hover:border-primary",
            correct: "border-primary bg-jade-soft",
            wrong: "border-error bg-clay-soft",
        },
    },
});

const props = defineProps<{
    question: string;
    choices: Phrase[];
    correct: string;
    success: string;
    retry: string;
    answer?: Answer;
    english?: boolean;
}>();
const emit = defineEmits<{ answer: [value: Answer] }>();
const { state } = useLearning();

function choose(choice: Phrase) {
    emit("answer", { choice: choice.text, correct: choice.text === props.correct });
}
</script>

<template>
    <div class="grid gap-6 max-desktop:gap-4.5">
        <h2><LearningGloss :text="question" /></h2>
        <div class="grid gap-3">
            <button
                v-for="(choice, index) in choices"
                :key="choice.text"
                type="button"
                :class="option({ result: choice.text === answer?.choice ? (answer?.correct ? 'correct' : 'wrong') : 'idle' })"
                :aria-pressed="answer?.choice === choice.text"
                @click="choose(choice)"
            >
                <span class="grid size-8 shrink-0 place-items-center rounded-[10px] bg-canvas">{{ String.fromCharCode(65 + index) }}</span>
                <span v-if="english">{{ choice.meaning }}</span>
                <span
                    v-else
                    class="grid gap-1.25"
                >
                    <span
                        lang="zh-Hans"
                        class="font-hanzi font-medium leading-[1.4] text-[23px] max-desktop:text-xl"
                    >{{ choice.text }}</span>
                    <span
                        v-if="state.preferences.pinyin"
                        class="text-caption text-muted"
                    >{{ choice.pinyin }}</span>
                </span>
            </button>
        </div>
        <div aria-live="polite">
            <p
                v-if="!answer?.choice"
                class="text-muted"
            >
                Choose one answer.
            </p>
            <div
                v-else
                :class="feedbackStyle({ tone: answer.correct ? 'jade' : 'clay' })"
            >
                <strong>{{ answer.correct ? "That’s right." : "Try again." }}</strong>
                <p class="mt-1">
                    <LearningGloss :text="answer.correct ? success : retry" />
                </p>
            </div>
        </div>
    </div>
</template>
