<script setup lang="ts">
import { phrases } from "#shared/data/mandarin";
import type { Answer } from "#shared/types/learning";

defineProps<{ answer?: Answer }>();
const emit = defineEmits<{ answer: [value: Answer] }>();
</script>

<template>
    <div class="grid min-w-0 grid-cols-1 gap-5 max-desktop:gap-4">
        <div :class="panelStyle({ kind: 'note' })">
            <p class="text-caption text-muted font-semibold">
                At the café
            </p>
            <LearningPhrase
                class="mt-3"
                :phrase="phrases.ask"
                show-meaning
                show-reading
            />
            <p class="text-muted mt-3">
                <LearningGloss text="Nǐ means “you”, xiǎng hē means “want to drink”, and shénme means “what”." />
            </p>
        </div>
        <LearningChoice
            question="How would you ask for coffee?"
            :choices="[phrases.water, phrases.coffee, phrases.order]"
            :correct="phrases.coffee.text"
            :answer="answer"
            success="Kāfēi means coffee. The rest of the request stays the same."
            retry="Look for the word for coffee at the end of the request. It sounds like kāfēi."
            @answer="emit('answer', $event)"
        />
    </div>
</template>
