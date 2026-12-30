<script setup lang="ts">
import { phrases } from "#shared/data/mandarin";
import type { Answer } from "#shared/types/learning";

defineProps<{ answer?: Answer }>();
const emit = defineEmits<{ answer: [value: Answer] }>();
</script>

<template>
    <div class="stack">
        <div class="section-note">
            <p class="small muted font-semibold">
                At the café
            </p>
            <LearningPhrase
                class="mt-3"
                :phrase="phrases.ask"
                show-meaning
                show-reading
            />
            <p class="muted mt-3">
                Nǐ means “you”, xiǎng hē means “want to drink”, and shénme means “what”.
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
