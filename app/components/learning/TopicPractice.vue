<script setup lang="ts">
import { units } from "#shared/data/course";
import { lessons, practiceCharacters, practiceSets } from "#shared/data/lessons";
import { studyWord } from "#shared/utils/learning";
import type { Answer, Evidence, Task } from "#shared/types/learning";

const { state, update } = useLearning();
const topics = units.map(unit => ({
    label: unit.title + " · " + unit.level,
    value: unit.id,
    tasks: unit.chapters.flatMap((chapter) => {
        const content = lessons[chapter.id] ?? practiceSets["cafe-order"]!;
        const id = lessons[chapter.id] ? chapter.id : "cafe-order";
        return content.tasks.map(task => ({ task, id, title: chapter.title }));
    }),
}));
const topic = shallowRef(topics[0]!.value);
const available = computed(() => topics.find(item => item.value === topic.value)!.tasks);
const skills = computed(() => [...new Set(available.value.map(item => item.task.skill))].map(value => ({
    value, label: value[0]!.toUpperCase() + value.slice(1),
})));
const skill = shallowRef<Task["skill"]>("listening");
const prompts = computed(() => available.value.filter(item => item.task.skill === skill.value));
const index = shallowRef(0);
const selected = computed(() => prompts.value[index.value]);
const answer = shallowRef<Answer>();
const round = shallowRef(0);
const started = shallowRef(false);
const needsPractice = computed(() => {
    if (!selected.value || skill.value !== "handwriting") return;
    return [...practiceCharacters[selected.value.id]!].find(char => !state.value.characters.includes(char));
});

function reset() {
    index.value = 0;
    round.value = 0;
    answer.value = undefined;
    started.value = false;
}

function next() {
    answer.value = undefined;
    index.value = (index.value + 1) % prompts.value.length;
    if (!index.value) round.value++;
}

function save(value: Answer, evidence?: Evidence) {
    answer.value = value;
    if (!evidence || !selected.value) return;
    const { id, task } = selected.value;
    update((record) => {
        record.practice.push({ ...evidence, lessonId: id });
        if (evidence.outcome !== "retry") studyWord(record, task.review);
    });
}

watch(topic, () => {
    if (!skills.value.some(item => item.value === skill.value)) skill.value = skills.value[0]!.value;
    reset();
});
watch(skill, reset);
</script>

<template>
    <section :class="panelStyle({ class: 'grid gap-5' })">
        <h2>Practice by topic</h2>
        <div class="grid gap-4 sm:grid-cols-[2fr_1fr]">
            <UFormField label="Topic">
                <USelectMenu
                    v-model="topic"
                    :items="topics"
                    value-key="value"
                    class="w-full"
                />
            </UFormField>
            <UFormField label="Skill">
                <USelect
                    v-model="skill"
                    :items="skills"
                    class="w-full"
                />
            </UFormField>
        </div>
        <UButton
            v-if="!started"
            class="justify-self-start"
            @click="started = true"
        >
            Start practice
        </UButton>
        <template v-else-if="selected">
            <p class="text-caption text-muted">
                {{ selected.title }} · {{ index + 1 }} of {{ prompts.length }}
            </p>
            <template v-if="needsPractice">
                <h3>Practice this character before writing the sentence</h3>
                <LearningHandwriting
                    :key="needsPractice"
                    :character="needsPractice"
                />
            </template>
            <LearningCourseTask
                v-else
                :key="selected.id + round + (answer?.variant ?? round)"
                :task="selected.task"
                :answer="answer"
                :replay="round"
                @answer="save"
                @complete="next"
            />
            <LearningRecorder v-if="skill === 'speaking'" />
            <UButton
                variant="ghost"
                class="justify-self-start"
                @click="reset"
            >
                Finish practice
            </UButton>
        </template>
    </section>
</template>
