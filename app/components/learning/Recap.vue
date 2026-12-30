<script setup lang="ts">
import { phrases } from "#shared/data/mandarin";
import { reviewPath } from "#shared/data/routes";

const { state, progress } = useLearning();
defineEmits<{ replay: [] }>();
</script>

<template>
    <div class="stack">
        <section class="section-note">
            <div class="flex items-center gap-3">
                <UIcon
                    name="i-lucide-circle-check"
                    class="size-6"
                />
                <h2>Lesson complete</h2>
            </div>
            <p class="my-3">
                You can now ask for a drink in Mandarin. Here’s the café exchange.
            </p>
            <LearningProgressBar />
        </section>
        <section class="card stack">
            <LearningPhrase
                :phrase="phrases.ask"
                show-meaning
                show-reading
            />
            <LearningPhrase
                :phrase="phrases.order"
                show-meaning
                show-reading
            />
            <p class="muted small">
                {{ state.studied.length }} words studied here · {{ progress.done }} activities completed here
            </p>
        </section>
        <div class="actions">
            <UButton
                to="/"
                class="action"
                trailing-icon="i-lucide-chevron-right"
            >
                Back to Home
            </UButton>
            <UButton
                :to="reviewPath"
                class="action-soft"
            >
                Review words
            </UButton>
            <UButton
                class="text-action"
                @click="$emit('replay')"
            >
                Replay lesson
            </UButton>
        </div>
    </div>
</template>
