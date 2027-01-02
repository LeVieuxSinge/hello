<script setup lang="ts">
import { chapterById } from "#shared/data/course";
import { exampleById, wordById } from "#shared/data/mandarin";
import { practiceCharacters, recommended } from "#shared/data/lessons";
import { lessonUrl, ruleUrl } from "#shared/data/routes";
import { finishTask, openLesson, saveTask } from "#shared/utils/learning";
import type { Answer, Evidence, LessonContent } from "#shared/types/learning";

const props = defineProps<{ id: string; title: string; subtitle: string; goal: string; content: LessonContent; practice?: boolean }>();
const { state, update, ready } = useLearning();
const route = useRoute();
const stages = computed(() => [
    ...props.content.tasks.filter(task => task.beforeModel).map(task => task.id),
    "model", ...props.content.tasks.filter(task => !task.beforeModel).map(task => task.id), "recap",
]);
const level = computed(() => chapterById[props.id]?.level ?? "beginner");
const newWords = computed(() => [...props.content.introduced, ...props.content.recalled].map(id => wordById[id]!));
const beforeModel = computed(() => task.value?.beforeModel && !reviewing.value);
const variant = computed(() => record.value?.replays ?? 0);
const models = computed(() => variant.value % 2 && props.content.alternateModels
    ? props.content.alternateModels
    : props.content.models);
const context = computed(() => props.content.context?.[variant.value % 2]);
const record = computed(() => state.value.lessons[props.id]);
const current = computed(() => {
    const activity = route.query.activity;
    if (typeof activity === "string" && stages.value.includes(activity)) return activity;
    const saved = record.value?.current;
    return saved && stages.value.includes(saved) ? saved : stages.value[0]!;
});
const task = computed(() => props.content.tasks.find(item => item.id === current.value));
const steps = computed(() => stages.value.slice(0, -1).map((id) => {
    const task = props.content.tasks.find(item => item.id === id);
    return { id, title: task ? task.prompts[0]!.cue : "Examples and explanation" };
}));
const answer = computed(() => record.value?.answers[current.value]);
const index = computed(() => stages.value.indexOf(current.value));
const nextId = computed(() => recommended[recommended.indexOf(props.id) + 1]);
const recap = computed(() => current.value === "recap");
const recall = shallowRef(false);
const reviewing = shallowRef(false);
const characters = computed(() => [...practiceCharacters[props.id] ?? ""]);
const missing = computed(() => characters.value.filter(char => !state.value.characters.includes(char)));
const character = shallowRef("");
const needsWriting = computed(() => task.value?.skill === "handwriting" && missing.value.length > 0);
const selected = computed(() => character.value || missing.value[0] || characters.value[0]);
const prior = computed(() => chapterById[props.content.recallLesson ?? chapterById[props.id]?.prerequisiteId ?? ""]);
const memory = shallowRef(false);
const panel = useTemplateRef<HTMLElement>("panel");

function save(answer: Answer, evidence?: Evidence) {
    const active = task.value;
    const id = props.id;
    if (active) update(state => saveTask(state, id, active, answer, evidence));
}

function reviewExamples() {
    save({ ...answer.value, priorHelp: "model" });
    reviewing.value = true;
}

function show(id: string) {
    reviewing.value = false;
    character.value = "";
    memory.value = false;
    navigateTo({ path: route.path, query: { activity: id } }, { replace: true });
}

function advance() {
    const next = stages.value[index.value + 1];
    if (!next) return;
    const activity = current.value;
    const id = props.id;
    update(state => finishTask(state, id, activity, next));
    show(next);
}

function replay() {
    update((state) => {
        const record = openLesson(state, props.id);
        record.answers = {};
        record.replays++;
        record.current = stages.value[0]!;
    });
    recall.value = false;
    show(stages.value[0]!);
}

watch([current, ready], ([id, loaded]) => {
    if (!loaded) return;
    if (record.value?.current !== id || (!props.practice && state.value.currentLesson !== props.id)) {
        const lessonId = props.id;
        update((state) => {
            openLesson(state, lessonId).current = id;
        });
    }
    panel.value?.scrollIntoView({ block: "start" });
}, { immediate: true, flush: "post" });
</script>

<template>
    <div>
        <StudioHeading
            :title="title"
            :subtitle="subtitle"
        />
        <p
            v-if="!ready"
            role="status"
        >
            Opening your lesson…
        </p>
        <template v-else>
            <div class="mb-5 flex flex-wrap items-center justify-between gap-3">
                <span class="text-caption font-semibold text-jade-text">
                    {{ recap ? "Recap" : `Step ${index + 1} of ${stages.length - 1}` }}
                </span>
                <LearningSkipSeen
                    v-if="!practice && !recap"
                    :lesson-id="id"
                    :steps="steps"
                    @selected="character = ''; reviewing = false"
                />
                <UButton
                    variant="ghost"
                    size="sm"
                    :to="practice ? '/practice' : '/learn'"
                    icon="i-lucide-arrow-left"
                >
                    {{ practice ? "Back to practice" : "Exit lesson" }}
                </UButton>
            </div>
            <div
                ref="panel"
                class="grid scroll-mt-6 grid-cols-[minmax(0,1.75fr)_minmax(280px,1fr)] items-start gap-6 max-[1001px]:grid-cols-1 max-desktop:gap-4"
            >
                <section
                    :key="current"
                    :class="panelStyle({ class: 'grid gap-5 animate-reveal' })"
                >
                    <template v-if="recap">
                        <h2>{{ practice ? "Practice complete" : "Lesson complete" }}</h2>
                        <p
                            v-if="record?.previous.length"
                            class="text-caption text-muted"
                        >
                            {{ record.previous.length }} previously studied · {{ record.completed.length }} completed here
                        </p>
                        <p><LearningGloss :text="content.recap" /></p>
                        <div
                            v-if="content.dialogue"
                            class="grid gap-4 rounded-card bg-canvas p-5"
                        >
                            <h3>Practice the dialogue</h3>
                            <div
                                v-for="(line, turn) in content.dialogue"
                                :key="line"
                            >
                                <p class="mb-2 text-caption text-muted">
                                    {{ turn ? "You" : content.role }}
                                </p>
                                <LearningPhrase
                                    :phrase="exampleById[line]!"
                                    show-reading
                                    show-meaning
                                />
                            </div>
                        </div>
                        <p class="text-muted">
                            <LearningGloss :text="content.application" />
                        </p>
                        <div class="flex flex-wrap gap-3">
                            <UButton
                                v-if="!practice && nextId"
                                :to="lessonUrl(nextId)"
                                trailing-icon="i-lucide-chevron-right"
                            >
                                {{ chapterById[nextId]!.title }}
                            </UButton>
                            <UButton
                                variant="soft"
                                to="/practice/review"
                            >
                                Review words
                            </UButton>
                            <UButton
                                variant="ghost"
                                @click="replay"
                            >
                                Try again
                            </UButton>
                        </div>
                    </template>
                    <template v-else-if="(!task && !character) || reviewing">
                        <template v-if="!practice && content.recall && !recall && !reviewing">
                            <h2>What do you remember?</h2>
                            <p><LearningGloss :text="content.recall" /></p>
                            <UButton
                                class="justify-self-start"
                                @click="recall = true"
                            >
                                {{ id === 'say-hello' ? 'Show the greeting' : 'Show examples' }}
                            </UButton>
                        </template>
                        <template v-else>
                            <h2>{{ reviewing ? "A quick refresher" : content.situation }}</h2>
                            <UButton
                                v-if="prior && !reviewing"
                                :to="lessonUrl(prior.id)"
                                size="sm"
                                variant="ghost"
                                class="justify-self-start"
                                icon="i-lucide-arrow-left"
                            >
                                {{ prior.title }}
                            </UButton>
                            <LearningPhrase
                                v-if="content.refresher && !reviewing"
                                :phrase="exampleById[content.refresher]!"
                                show-reading
                                show-meaning
                            />
                            <div
                                v-if="context?.length"
                                class="grid gap-4 rounded-card bg-canvas p-5"
                            >
                                <h3>Earlier exchanges</h3>
                                <LearningPhrase
                                    v-for="line in context"
                                    :key="line"
                                    :phrase="exampleById[line]!"
                                    hide-aids
                                    :show-reading="reviewing"
                                    :show-meaning="reviewing"
                                />
                            </div>
                            <div
                                v-for="model in models"
                                :key="model"
                                class="rounded-card bg-canvas p-5"
                            >
                                <LearningPhrase
                                    :phrase="exampleById[model]!"
                                    :hide-aids="level !== 'beginner'"
                                    :show-reading="level === 'beginner' || reviewing"
                                    :show-meaning="level === 'beginner' || reviewing"
                                />
                                <LearningSpeak
                                    class="mt-3"
                                    :text="exampleById[model]!.text"
                                    :speed="0.7"
                                    label="Play slowly"
                                />
                            </div>
                            <div
                                v-if="content.source"
                                :class="panelStyle({ kind: 'note' })"
                            >
                                <h3 class="mb-3">
                                    Another source
                                </h3>
                                <LearningPhrase
                                    :phrase="exampleById[content.source]!"
                                    show-meaning
                                    show-reading
                                />
                            </div>
                            <p><LearningGloss :text="content.explanation" /></p>
                            <UButton
                                v-if="level !== 'beginner' && !reviewing"
                                variant="ghost"
                                size="sm"
                                class="justify-self-start"
                                @click="reviewing = true"
                            >
                                Show pinyin and English
                            </UButton>
                            <div
                                v-if="content.preparation?.length"
                                class="grid gap-3"
                            >
                                <h3>Useful expressions</h3>
                                <LearningPhrase
                                    v-for="phrase in content.preparation"
                                    :key="phrase.text"
                                    :phrase="phrase"
                                    show-meaning
                                    show-reading
                                />
                            </div>
                            <p
                                v-if="id === 'say-hello'"
                                class="text-muted"
                            >
                                <LearningGloss text="To type a greeting, switch to a Chinese pinyin keyboard. Type nihao and choose 你好 from the suggestions." />
                            </p>
                            <div class="flex flex-wrap items-center gap-3">
                                <UButton
                                    v-if="!reviewing || !task"
                                    trailing-icon="i-lucide-chevron-right"
                                    @click="advance"
                                >
                                    Try it
                                </UButton>
                                <UButton
                                    v-else
                                    @click="reviewing = false"
                                >
                                    Return to exercise
                                </UButton>
                                <UButton
                                    v-if="content.rule"
                                    variant="ghost"
                                    :to="{ path: ruleUrl(content.rule), query: { from: id, activity: current } }"
                                >
                                    View rule
                                </UButton>
                            </div>
                        </template>
                    </template>
                    <template v-else-if="needsWriting || character">
                        <h2>Practice the characters</h2>
                        <p class="text-muted">
                            Trace each character or copy it on paper. Then try the whole sentence from memory.
                        </p>
                        <div
                            v-if="!memory"
                            class="flex flex-wrap gap-2"
                        >
                            <UButton
                                v-for="char in characters"
                                :key="char"
                                :variant="char === selected ? 'solid' : 'soft'"
                                :aria-pressed="char === selected"
                                :icon="state.characters.includes(char) ? 'i-lucide-check' : undefined"
                                lang="zh-Hans"
                                @click="character = char"
                            >
                                {{ char }}
                            </UButton>
                        </div>
                        <LearningHandwriting
                            :key="selected"
                            :character="selected"
                            @memory="memory = $event"
                        />
                        <UButton
                            v-if="!needsWriting"
                            @click="character = ''; memory = false"
                        >
                            {{ task?.skill === "handwriting" ? "Write the sentence" : "Return to lesson" }}
                        </UButton>
                        <UButton
                            v-if="missing.length && missing[0] !== selected"
                            variant="soft"
                            @click="character = missing[0]!; memory = false"
                        >
                            Practice next character
                        </UButton>
                    </template>
                    <LearningCourseTask
                        v-else-if="task"
                        :key="task.id + (answer?.variant ?? variant)"
                        :task="task"
                        :answer="answer"
                        :replay="variant"
                        @answer="save"
                        @complete="advance"
                    />
                </section>
                <aside class="grid gap-4">
                    <section :class="panelStyle({ kind: 'note' })">
                        <h3>{{ content.role }}</h3>
                        <p class="mt-2">
                            <LearningGloss :text="goal" />
                        </p>
                        <UButton
                            v-if="task && !reviewing && !beforeModel && !memory"
                            variant="ghost"
                            size="sm"
                            class="mt-3 -ms-2"
                            @click="reviewExamples"
                        >
                            Review examples
                        </UButton>
                        <UButton
                            v-if="characters.length && !character && !needsWriting && !recap && !beforeModel"
                            variant="ghost"
                            size="sm"
                            class="mt-3 -ms-2"
                            @click="character = selected!"
                        >
                            Practice characters
                        </UButton>
                        <UButton
                            v-if="task && content.rule && !beforeModel"
                            variant="ghost"
                            size="sm"
                            :to="{ path: ruleUrl(content.rule), query: { from: id, activity: current } }"
                        >
                            View rule
                        </UButton>
                    </section>
                    <LearningRecorder v-if="task?.skill === 'speaking' && !reviewing" />
                    <section
                        v-if="!task && !character && (recall || !content.recall || practice || recap) && newWords.length && (level === 'beginner' || reviewing || recap)"
                        :class="panelStyle({ class: 'grid gap-4' })"
                    >
                        <h3>Words in this exchange</h3>
                        <NuxtLink
                            v-for="word in newWords"
                            :key="word.id"
                            :to="'/library/' + word.id"
                            class="flex items-center justify-between gap-3 hover:text-jade-text"
                        >
                            <span
                                class="font-hanzi text-lg"
                                lang="zh-Hans"
                            >{{ word.text }}</span>
                            <span class="text-caption text-muted">{{ word.pinyin }} · {{ word.meaning }}</span>
                        </NuxtLink>
                    </section>
                </aside>
            </div>
        </template>
    </div>
</template>
