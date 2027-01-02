<script setup lang="ts">
import { lessonIds } from "#shared/data/routes";
import { courseStatus } from "#shared/utils/learning";

const { state } = useLearning();
const completed = computed(() => lessonIds.filter(id => courseStatus(state.value, id) === "Completed here").length);
const stats = computed(() => [
    { name: "Lessons", value: `${completed.value} / ${lessonIds.length}`, desc: "Completed", icon: "i-lucide-book-open" },
    { name: "Vocabulary", value: state.value.studied.length, desc: "Words studied", icon: "i-lucide-book" },
    { name: "Characters", value: state.value.characters.length, desc: "Practiced", icon: "i-lucide-pen-tool" },
]);
</script>

<template>
    <div class="grid grid-cols-3 gap-3 max-desktop:gap-2">
        <div
            v-for="item in stats"
            :key="item.name"
            class="min-w-0 rounded-card border border-default bg-default px-5 py-4 max-desktop:rounded-[14px] max-desktop:px-2.5 max-desktop:py-3 max-[361px]:px-1.75 max-[361px]:py-2.5"
        >
            <div class="flex items-center justify-between gap-2.5">
                <span class="text-caption text-muted max-desktop:text-xs max-[361px]:text-[11px] font-medium">{{ item.name }}</span>
                <UIcon
                    :name="item.icon"
                    class="size-5 text-jade-text max-desktop:hidden"
                />
            </div>
            <strong class="my-0.5 block text-3xl leading-tight font-semibold tracking-[-.03em] max-desktop:my-1.25 max-desktop:text-xl">{{ item.value }}</strong>
            <p class="text-caption text-muted max-desktop:text-xs max-[361px]:text-[11px]">
                {{ item.desc }}
            </p>
        </div>
    </div>
</template>
