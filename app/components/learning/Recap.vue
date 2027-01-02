<script setup lang="ts">
import { phrases } from "#shared/data/mandarin";
import { reviewPath, lessonUrl } from "#shared/data/routes";
import { chapterById } from "#shared/data/course";

const { state, progress } = useLearning();
defineEmits<{ replay: [] }>();
</script>

<template>
    <div class="grid min-w-0 grid-cols-1 gap-5 max-desktop:gap-4">
        <section :class="panelStyle({ kind: 'note' })">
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
        <section :class="panelStyle({ class: 'grid min-w-0 grid-cols-1 gap-5 max-desktop:gap-4' })">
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
            <p class="text-muted text-caption">
                {{ state.studied.length }} words studied across the course · {{ progress.done }} activities completed here
            </p>
        </section>
        <div class="flex flex-wrap items-center gap-3">
            <UButton
                :to="lessonUrl(chapterById['ordering-a-drink']!.nextId!)"
                trailing-icon="i-lucide-chevron-right"
            >
                {{ chapterById[chapterById['ordering-a-drink']!.nextId!]!.title }}
            </UButton>
            <UButton
                to="/"
                variant="soft"
            >
                Back to Home
            </UButton>
            <UButton
                :to="reviewPath"
                variant="soft"
            >
                Review words
            </UButton>
            <UButton
                variant="ghost"
                size="sm"
                @click="$emit('replay')"
            >
                Replay lesson
            </UButton>
        </div>
    </div>
</template>
