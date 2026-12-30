<script setup lang="ts">
import { guide } from "#shared/data/studio";

const props = defineProps<{ title: string; subtitle?: string; showGuide?: boolean }>();
useHead(() => ({ title: props.title }));
const { showGuide: launch } = useStudio();
const { state } = useLearning();
const finished = computed(() => state.value.guide.length === guide.length);
</script>

<template>
    <header class="mb-6 flex items-center justify-between gap-4 max-[921px]:flex-wrap max-[921px]:items-start max-desktop:relative max-desktop:mb-5 max-[376px]:gap-2">
        <div>
            <h1>{{ title }}</h1>
            <p
                v-if="subtitle"
                class="mt-1 text-muted"
                :class="{ 'max-desktop:pe-28 max-[376px]:pe-0 max-[359px]:text-caption': showGuide }"
            >
                {{ subtitle }}
            </p>
        </div>
        <StudioActions class="ms-auto max-desktop:hidden" />
        <UButton
            v-if="showGuide"
            variant="soft"
            size="sm"
            class="absolute end-0 bottom-0 max-[376px]:static desktop:hidden"
            @click="launch()"
        >
            Get Started{{ finished ? " ✓" : "" }}
        </UButton>
    </header>
</template>
