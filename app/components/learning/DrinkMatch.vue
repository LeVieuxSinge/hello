<script setup lang="ts">
import { drinkIds, wordById } from "#shared/data/mandarin";
import { getWords } from "#shared/utils/learning";
import type { Answer } from "#shared/types/learning";

const props = defineProps<{ answer?: Answer; target?: string }>();
const emit = defineEmits<{ answer: [value: Answer] }>();
const targetWord = computed(() => wordById[props.target ?? "water"]!);
const { available, play } = usePronunciation();
const { state } = useLearning();
const reveal = shallowRef(false);
const reading = computed(() => !available.value || reveal.value);
const prompt = computed(() => reading.value ? `Which word means “${targetWord.value.meaning}”?` : "Which drink did you hear?");
const choices = getWords(drinkIds);

onMounted(() => {
    if (available.value && state.value.preferences.autoplay) play(targetWord.value.text);
});
</script>

<template>
    <div class="grid min-w-0 grid-cols-1 gap-5 max-desktop:gap-4">
        <div
            v-if="!reading"
            class="flex flex-wrap items-center gap-3"
        >
            <LearningSpeak
                :text="targetWord.text"
                label="Play word"
            />
            <UButton
                variant="ghost"
                size="sm"
                @click="reveal = true"
            >
                Use reading instead
            </UButton>
        </div>
        <p
            v-else-if="!available"
            class="text-caption text-muted"
        >
            No Mandarin voice is available. Try this reading exercise.
        </p>
        <LearningChoice
            :question="prompt"
            :choices="choices"
            :correct="targetWord.text"
            :answer="answer"
            :success="`${targetWord.text} (${targetWord.pinyin}) means ${targetWord.meaning}.`"
            :retry="targetWord.note"
            @answer="emit('answer', { ...$event, reading })"
        />
    </div>
</template>
