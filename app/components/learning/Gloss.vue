<script setup lang="ts">
import { glossText } from "#shared/data/mandarin/glossary";

const props = defineProps<{ text: string }>();
const parts = computed(() => glossText(props.text));
</script>

<template>
    <template
        v-for="(part, index) in parts"
        :key="index"
    >
        <LearningGlossTerm
            v-if="part.gloss"
            :value="part.value"
            :gloss="part.gloss"
        />
        <template v-else>
            {{ part.value }}
        </template>
    </template>
</template>
