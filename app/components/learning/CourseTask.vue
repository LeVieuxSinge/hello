<script setup lang="ts">
import { exampleById } from "#shared/data/mandarin";
import { answerHelp, missingDetails, normalizeMessage, retryAnswer } from "#shared/utils/learning";
import type { Answer, Evidence, Task } from "#shared/types/learning";

const props = defineProps<{ task: Task; answer?: Answer; replay?: number }>();
const emit = defineEmits<{ answer: [answer: Answer, evidence?: Evidence]; complete: [] }>();
const { available } = usePronunciation();
const variant = computed(() => props.answer?.variant ?? (props.replay ?? 0) % props.task.prompts.length);
const prompt = computed(() => props.task.prompts[variant.value]!);
const model = computed(() => exampleById[prompt.value.model]!);
const audio = computed(() => prompt.value.audio && exampleById[prompt.value.audio]);
const listening = computed(() => props.task.skill === "listening");
const reading = computed(() => !!prompt.value.passage || (listening.value && (!available.value || props.answer?.reading || props.answer?.help === "reading")));
const revealed = computed(() => props.answer?.attempted || props.answer?.help === "model");
const checklist = computed(() => prompt.value.checklist ?? props.task.checklist);
const selfCheck = computed(() => !!checklist.value);
const passage = computed(() => prompt.value.passage && exampleById[prompt.value.passage]);
const conversation = computed(() => {
    if (!passage.value || passage.value === model.value) return "";
    const opening = prompt.value.opening && exampleById[prompt.value.opening]?.text;
    return [opening, model.value.text].filter(Boolean).join("\n");
});
const missing = computed(() => missingDetails(prompt.value, message.value));
const needsRevision = computed(() => !!prompt.value.revision && !props.answer?.revised);
const composing = shallowRef(false);
const message = shallowRef(props.answer?.text ?? "");
const checks = shallowRef<string[]>([...props.answer?.reflection ?? []]);
const canContinue = computed(() => props.answer?.attempted && props.answer.correct !== false
    && (props.task.skill !== "typing" || !selfCheck.value || (checks.value.length === checklist.value?.length && !needsRevision.value)));
const englishChoices = computed(() => !!prompt.value.expected);
const choices = computed(() => (prompt.value.choices ?? []).map(value => englishChoices.value
    ? { meaning: value, text: value, pinyin: "" }
    : exampleById[value]!));
const expected = computed(() => prompt.value.expected ?? model.value.text);
const accepted = computed(() => [model.value, ...(prompt.value.alternatives ?? []).map(id => exampleById[id]!)]);
const feedback = computed(() => {
    if (props.answer?.correct === false && missing.value.length) return "Check these details before continuing. " + missing.value.join(", ") + ".";
    if (props.answer?.correct === false) return prompt.value.mistake;
    if (props.answer?.help === "model" && !props.answer.attempted) return "Read the model, then try a different version.";
    return prompt.value.feedback;
});

function save(value: Answer, outcome?: Evidence["outcome"]) {
    const answer = { ...props.answer, ...value, variant: variant.value, reading: reading.value || value.help === "reading" };
    const evidence: Evidence | undefined = outcome && {
        activity: props.task.id, skill: reading.value ? "reading" : props.task.skill, variant: variant.value,
        help: answerHelp(answer) ?? "none", outcome,
        method: props.task.skill === "handwriting" ? "paper" : undefined,
    };
    emit("answer", answer, evidence);
}

function draft(value: string) {
    message.value = value;
    if (!composing.value) {
        checks.value = [];
        save({ text: value, attempted: false, correct: undefined, reflection: [], revised: false,
            priorHelp: revealed.value ? "model" : answerHelp(props.answer), help: undefined });
    }
}

function endComposition(event: CompositionEvent) {
    composing.value = false;
    draft((event.target as HTMLTextAreaElement).value);
}

function check() {
    if (composing.value || !message.value.trim()) return;
    if (selfCheck.value) {
        if (missing.value.length) {
            save({ text: message.value, attempted: true, correct: false }, "retry");
            return;
        }
        const firstDraft = prompt.value.revision ? props.answer?.firstDraft ?? message.value : undefined;
        const revised = !!firstDraft && normalizeMessage(firstDraft) !== normalizeMessage(message.value);
        save({ text: message.value, attempted: true, correct: undefined, firstDraft, revised }, "reflection");
        return;
    }
    const correct = accepted.value.some(phrase => normalizeMessage(phrase.text) === normalizeMessage(message.value));
    save({ text: message.value, attempted: true, correct }, correct ? "correct" : "retry");
}

function reflect(item: string, selected: boolean) {
    checks.value = selected ? [...checks.value, item] : checks.value.filter(value => value !== item);
    save({ reflection: checks.value });
}

function retry() {
    emit("answer", retryAnswer(props.answer, (variant.value + 1) % props.task.prompts.length));
}
</script>

<template>
    <div class="grid gap-5">
        <div class="grid gap-2">
            <p class="text-caption font-semibold text-jade-text capitalize">
                {{ reading ? "Reading practice" : task.skill }}
            </p>
            <h2><LearningGloss :text="prompt.cue" /></h2>
        </div>
        <div
            v-if="passage"
            class="rounded-card bg-canvas p-5"
        >
            <p class="mb-2 text-caption text-muted">
                {{ conversation ? "First source" : "Read the source" }}
            </p>
            <template v-if="conversation">
                <p
                    lang="zh-Hans"
                    class="font-hanzi text-xl leading-relaxed whitespace-pre-line"
                >
                    {{ conversation }}
                </p>
                <p class="mt-5 mb-2 text-caption text-muted">
                    Second source
                </p>
            </template>
            <p
                class="font-hanzi text-xl leading-relaxed whitespace-pre-line"
                lang="zh-Hans"
            >
                {{ passage.text }}
            </p>
        </div>
        <div
            v-if="audio && !reading && available"
            class="flex flex-wrap gap-3"
        >
            <LearningSpeak
                :text="audio.text"
                label="Play audio"
            />
            <LearningSpeak
                :text="audio.text"
                :speed="0.7"
                label="Play slowly"
            />
            <UButton
                v-if="listening"
                variant="ghost"
                size="sm"
                @click="save({ help: 'reading' })"
            >
                Use reading instead
            </UButton>
        </div>
        <template v-else-if="audio">
            <p class="text-muted">
                {{ listening ? "Read the text, then choose an answer." : "Read the speaker’s line, then reply aloud." }}
            </p>
            <p
                lang="zh-Hans"
                class="font-hanzi text-2xl whitespace-pre-line"
            >
                {{ audio.text }}
            </p>
        </template>
        <p
            v-if="englishChoices && !listening && !passage"
            class="font-hanzi text-2xl"
            lang="zh-Hans"
        >
            {{ model.text }}
        </p>
        <LearningChoice
            v-if="prompt.choices"
            question="Choose one answer"
            :choices="choices"
            :english="englishChoices"
            :correct="expected"
            :answer="answer"
            :success="prompt.feedback"
            :retry="prompt.mistake"
            @answer="save({ ...$event, attempted: true, priorHelp: revealed ? 'model' : answerHelp(answer) }, $event.correct ? 'correct' : 'retry')"
        />
        <form
            v-else-if="task.skill === 'typing'"
            class="grid gap-4"
            @submit.prevent="check"
        >
            <UFormField label="Your message">
                <UTextarea
                    :model-value="message"
                    :rows="prompt.paragraphs ? 7 : 3"
                    lang="zh-Hans"
                    class="w-full"
                    size="xl"
                    autocomplete="off"
                    spellcheck="false"
                    @update:model-value="draft"
                    @compositionstart="composing = true"
                    @compositionend="endComposition"
                />
            </UFormField>
            <UButton
                class="justify-self-start"
                type="submit"
                :disabled="composing || !message.trim()"
            >
                Check message
            </UButton>
        </form>
        <template v-else-if="selfCheck && !revealed">
            <p class="text-muted">
                {{ task.skill === "speaking" ? "Say your answer out loud. You can record it for comparison." : "Use a blank sheet of paper. Cover your notes until you’ve written the sentence." }}
            </p>
            <UButton
                class="justify-self-start"
                @click="save({ attempted: true }, 'reflection')"
            >
                {{ task.skill === "speaking" ? "I said it aloud" : "I wrote it on paper" }}
            </UButton>
        </template>
        <div
            v-if="!revealed"
            class="flex flex-wrap items-center gap-3"
        >
            <UButton
                variant="soft"
                size="sm"
                @click="save({ help: 'hint' })"
            >
                Show hint
            </UButton>
            <UButton
                variant="ghost"
                size="sm"
                @click="save({ help: 'model' })"
            >
                Show model
            </UButton>
        </div>
        <p
            v-if="!revealed && answer?.help === 'hint'"
            role="status"
            :class="feedbackStyle({ tone: 'violet' })"
        >
            <LearningGloss :text="prompt.hint" />
        </p>
        <div
            v-if="revealed"
            class="grid gap-4"
            aria-live="polite"
        >
            <p
                v-if="!prompt.choices"
                :class="feedbackStyle({ tone: answer?.correct === false ? 'clay' : 'jade' })"
            >
                <LearningGloss :text="feedback" />
            </p>
            <div
                v-if="answer?.revised && answer.firstDraft"
                class="rounded-card bg-canvas p-5"
            >
                <h3 class="mb-2 text-caption text-muted">
                    Your first draft
                </h3>
                <p
                    lang="zh-Hans"
                    class="font-hanzi leading-relaxed wrap-anywhere whitespace-pre-line"
                >
                    {{ answer.firstDraft }}
                </p>
            </div>
            <LearningPhrase
                v-for="phrase in accepted"
                :key="phrase.text"
                :phrase="phrase"
                show-meaning
                show-reading
            />
            <p
                v-if="accepted.length > 1"
                class="text-caption text-muted"
            >
                Both replies work here. Compare the details they share.
            </p>
            <p
                v-if="selfCheck && answer?.correct !== false"
                class="text-muted"
            >
                <LearningGloss :text="prompt.mistake" />
            </p>
            <p
                v-if="needsRevision && answer?.firstDraft"
                class="text-muted"
            >
                <LearningGloss :text="prompt.revision + ' Edit your draft above and check it again.'" />
            </p>
            <template v-if="answer?.attempted && answer.correct !== false && !needsRevision">
                <UCheckbox
                    v-for="item in checklist"
                    :key="item"
                    :label="item"
                    :model-value="checks.includes(item)"
                    @update:model-value="reflect(item, $event === true)"
                />
            </template>
            <div class="flex flex-wrap items-center justify-between gap-3">
                <UButton
                    variant="soft"
                    @click="retry"
                >
                    Try a new version
                </UButton>
                <UButton
                    :disabled="!canContinue"
                    trailing-icon="i-lucide-chevron-right"
                    @click="emit('complete')"
                >
                    Continue
                </UButton>
            </div>
        </div>
    </div>
</template>
