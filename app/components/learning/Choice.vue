<script setup lang="ts">
import type { Answer, Phrase } from "#shared/types/learning";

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
    <div class="question">
        <h2>{{ question }}</h2>
        <div class="options">
            <button
                v-for="(choice, index) in choices"
                :key="choice.text"
                type="button"
                class="option"
                :class="{ correct: choice.text === answer?.choice && answer?.correct, wrong: choice.text === answer?.choice && !answer?.correct }"
                :aria-pressed="answer?.choice === choice.text"
                @click="choose(choice)"
            >
                <span class="letter">{{ String.fromCharCode(65 + index) }}</span>
                <span v-if="english">{{ choice.meaning }}</span>
                <span
                    v-else
                    class="answer-text"
                >
                    <span
                        lang="zh-Hans"
                        class="hanzi"
                    >{{ choice.text }}</span>
                    <span
                        v-if="state.preferences.pinyin"
                        class="small muted"
                    >{{ choice.pinyin }}</span>
                </span>
            </button>
        </div>
        <div aria-live="polite">
            <p
                v-if="!answer?.choice"
                class="muted"
            >
                Choose one answer.
            </p>
            <div
                v-else
                class="feedback"
                :class="{ retry: !answer.correct }"
            >
                <strong>{{ answer.correct ? "That’s right." : "Try again." }}</strong>
                <p>{{ answer.correct ? success : retry }}</p>
            </div>
        </div>
    </div>
</template>

<style scoped>
.question { display: grid; gap: 24px; }
.options { display: grid; gap: 12px; }
.option {
    display: flex;
    min-height: 80px;
    align-items: center;
    gap: 16px;
    text-align: left;
    border: 1px solid var(--line);
    border-radius: 14px;
    padding: 14px 16px;
    background: var(--surface);
    font-weight: 500;
    transition: background var(--fast), border-color var(--fast);
}
.option:hover { border-color: var(--jade); }
.letter { width: 32px; height: 32px; border-radius: 10px; background: var(--canvas); display: grid; place-items: center; flex: none; }
.answer-text { display: grid; gap: 5px; }
.hanzi { font-size: 23px; }
.option.correct { background: var(--jade-soft); border-color: var(--jade); }
.option.wrong { background: var(--clay-soft); border-color: var(--clay); }
.feedback p { margin-top: 4px; }
@media (max-width: 760px) {
    .question { gap: 18px; }
    .option { padding: 10px; gap: 12px; }
    .hanzi { font-size: 20px; }
}
</style>
