<script setup lang="ts">
import { lesson } from "#shared/data/mandarin";
import { lessonIds } from "#shared/data/routes";
import { lessons } from "#shared/data/lessons";
import { chapterById } from "#shared/data/course";

definePageMeta({ validate: route => typeof route.params.lesson === "string" && lessonIds.includes(route.params.lesson) });
const route = useRoute();
const id = computed(() => String(route.params.lesson));
const chapter = computed(() => chapterById[id.value]!);
</script>

<template>
    <LearningCafeLesson v-if="id === lesson.id" />
    <LearningCoursePlayer
        v-else
        :id="id"
        :key="id"
        :title="chapter.title"
        :subtitle="`${chapter.level[0]!.toUpperCase() + chapter.level.slice(1)} · ${chapter.position} · Mandarin`"
        :goal="chapter.goal"
        :content="lessons[id]!"
    />
</template>
