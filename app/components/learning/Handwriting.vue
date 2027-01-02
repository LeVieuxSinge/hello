<script setup lang="ts">
import { drinkIds, wordById, exampleById } from "#shared/data/mandarin";
import { getWords, studyWord } from "#shared/utils/learning";
import { strokes } from "~/utils/strokes";
import { characterParts } from "#shared/data/mandarin/support";
import type { Answer } from "#shared/types/learning";

const props = defineProps<{ character?: string }>();
const emit = defineEmits<{ memory: [value: boolean] }>();
const { state, update } = useLearning();
const base = useRuntimeConfig().app.baseURL;
const character = computed(() => props.character ?? "茶");
const word = computed(() => Object.values(wordById).find(item => item.text === character.value)
    ?? Object.values(wordById).find(item => item.text.includes(character.value)));
const example = computed(() => word.value ?? Object.values(exampleById).find(item => item.text === character.value)!);
const cue = computed(() => example.value.text === character.value ? example.value.meaning : `character ${example.value.text.indexOf(character.value) + 1} in “${example.value.meaning}”`);
const choices = computed(() => {
    if (!props.character) return getWords(drinkIds);
    const group = Object.keys(strokes);
    const position = group.indexOf(character.value);
    return [0, 1, 2].map((offset) => {
        const text = group[(position + offset) % group.length]!;
        return { text, pinyin: "", meaning: "" };
    }).sort((a, b) => a.text.localeCompare(b.text));
});
const modes = ["Watch", "Trace", "Memory", "Recognize"];
const mode = shallowRef("Watch");
const answer = shallowRef<Answer>();
const surface = useTemplateRef<HTMLElement>("surface");
const { width } = useElementSize(surface);
const status = shallowRef("");
watch(mode, name => emit("memory", name === "Memory"));

function practice(skill: "tracing" | "handwriting" | "recognition", method: "paper" | "screen" = "screen") {
    const text = character.value;
    const id = word.value?.id;
    update((record) => {
        if (skill !== "recognition" && !record.characters.includes(text)) record.characters.push(text);
        if (id) studyWord(record, id);
        record.practice.push({
            activity: text, skill, method, variant: 0,
            help: skill === "tracing" ? "model" : "none",
            outcome: method === "paper" ? "reflection" : "correct",
        });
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
            import("hanzi-writer"), strokes[character.value]!(),
        ]);
        if (!active) return;
        const styles = getComputedStyle(target);
        const writer = Writer.create(target, character.value, {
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
                    status.value = "You completed the character.";
                    practice(mode.value === "Trace" ? "tracing" : "handwriting");
                },
            });
        }
    }
    catch {
        if (active) {
            status.value = "Drawing is unavailable. Try this character on paper.";
            mode.value = "Paper";
        }
    }
});
</script>

<template>
    <div class="grid min-w-0 grid-cols-1 gap-5 max-desktop:gap-4">
        <LearningPhrase
            v-if="mode === 'Watch' || mode === 'Trace' || mode === 'Paper'"
            :phrase="example"
            show-meaning
            show-reading
        />
        <p v-else>
            Recall the character for {{ cue }}.
        </p>
        <p
            v-if="mode === 'Watch' || mode === 'Trace' || mode === 'Paper'"
            class="text-muted"
        >
            <LearningGloss :text="character" />
            <LearningGloss :text="characterParts[character] ?? 'Watch the direction and order of the strokes.'" />
        </p>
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
            :question="'Which character represents ' + cue + '?'"
            :choices="choices"
            :correct="character"
            :answer="answer"
            :success="'That’s ' + character + '. ' + example.pinyin + ' means “' + example.meaning + '”.'"
            :retry="'Look for ' + character + '.'"
            @answer="answer = $event; if ($event.correct) practice('recognition')"
        />
        <template v-else-if="mode === 'Paper'">
            <p
                role="status"
                class="text-muted"
            >
                {{ status }}
            </p>
            <p><LearningGloss :text="'Copy ' + character + ' on paper. Check each part before trying it from memory.'" /></p>
        </template>
        <template v-else>
            <div
                :key="mode"
                ref="surface"
                class="mx-auto aspect-square w-full max-w-[280px] touch-none rounded-md bg-writing-paper"
                role="img"
                :aria-label="mode === 'Memory' ? 'Write ' + cue + ' from memory' : mode + ' the strokes for ' + cue"
            />
            <p
                role="status"
                class="text-muted"
            >
                {{ status }}
            </p>
        </template>
        <UButton
            v-if="props.character && !state.characters.includes(character)"
            variant="soft"
            @click="practice('tracing', 'paper')"
        >
            I practiced this character on paper
        </UButton>
        <a
            class="text-caption text-muted underline"
            :href="base + 'licenses/ARPHICPL.TXT'"
        >Stroke data license</a>
    </div>
</template>
