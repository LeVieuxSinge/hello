<script setup lang="ts">
import { drinkIds, wordById } from "#shared/data/mandarin";
import { getWords, studyWord } from "#shared/utils/learning";
import type { Answer } from "#shared/types/learning";

const { update } = useLearning();
const base = useRuntimeConfig().app.baseURL;
const tea = wordById.tea!;
const modes = ["Watch", "Trace", "Memory", "Recognize"];
const mode = shallowRef("Watch");
const answer = shallowRef<Answer>();
const surface = useTemplateRef<HTMLElement>("surface");
const { width } = useElementSize(surface);
const status = shallowRef("");

function practice() {
    update((record) => {
        if (!record.characters.includes(tea.text)) record.characters.push(tea.text);
        studyWord(record, tea.id);
    });
}

watch([surface, width], async ([target, size], _, onCleanup) => {
    if (!target || !size) return;
    let active = true;
    onCleanup(() => {
        active = false;
    });
    status.value = "Loading strokes…";
    try {
        const [{ default: Writer }, { default: data }] = await Promise.all([
            import("hanzi-writer"), import("hanzi-writer-data/茶.json"),
        ]);
        if (!active) return;
        const styles = getComputedStyle(target);
        const writer = Writer.create(target, tea.text, {
            width: size, height: size, padding: 10,
            strokeColor: styles.getPropertyValue("--color-stroke"),
            outlineColor: styles.getPropertyValue("--color-stroke-guide"),
            highlightColor: styles.getPropertyValue("--color-clay-500"),
            showOutline: mode.value !== "Memory", showCharacter: mode.value === "Watch",
            charDataLoader: () => data,
        });
        onCleanup(() => {
            writer.cancelQuiz();
            writer.pauseAnimation();
            target.replaceChildren();
        });
        if (mode.value === "Watch") {
            status.value = "Watch the strokes in order, then try tracing.";
            await writer.animateCharacter();
        }
        else {
            status.value = "Draw each stroke with your finger or pointer.";
            writer.quiz({
                onMistake: () => { status.value = "Try that stroke again."; },
                onCorrectStroke: () => { status.value = "Good. Draw the next stroke."; },
                onComplete: () => {
                    status.value = "You wrote tea!";
                    practice();
                },
            });
        }
    }
    catch {
        if (active) mode.value = "Recognize";
    }
});
</script>

<template>
    <div class="grid min-w-0 grid-cols-1 gap-5 max-desktop:gap-4">
        <LearningPhrase
            :phrase="tea"
            show-meaning
            show-reading
        />
        <div class="flex flex-wrap items-center gap-3">
            <UButton
                v-for="name in modes"
                :key="name"
                :aria-pressed="mode === name"
                :variant="mode === name ? 'solid' : 'soft'"
                @click="mode = name; answer = undefined"
            >
                {{ name }}
            </UButton>
        </div>
        <LearningChoice
            v-if="mode === 'Recognize'"
            question="Which character means tea?"
            :choices="getWords(drinkIds)"
            :correct="tea.text"
            :answer="answer"
            success="That’s tea, pronounced chá."
            retry="Look for 茶."
            @answer="answer = $event; if ($event.correct) practice()"
        />
        <template v-else>
            <div
                :key="mode"
                ref="surface"
                class="mx-auto aspect-square w-full max-w-[280px] touch-none rounded-md bg-writing-paper"
                role="img"
                :aria-label="mode === 'Memory' ? 'Write tea from memory' : mode + ' the strokes for tea'"
            />
            <p
                role="status"
                class="text-muted"
            >
                {{ status }}
            </p>
        </template>
        <a
            class="text-caption text-muted underline"
            :href="base + 'licenses/ARPHICPL.TXT'"
        >Stroke data license</a>
    </div>
</template>
