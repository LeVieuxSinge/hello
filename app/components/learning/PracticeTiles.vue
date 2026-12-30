<script setup lang="ts">
import { tools } from "#shared/data/studio";
</script>

<template>
    <div class="grid grid-cols-3 gap-3.5 max-[1121px]:grid-cols-2 max-desktop:gap-3">
        <NuxtLink
            v-for="tool in tools"
            :key="tool.id"
            :to="`/practice/${tool.id}`"
            :class="panelStyle({ kind: 'link', class: 'p-4 max-desktop:p-3' })"
        >
            <span
                :class="tileStyle({ tone: tool.color })"
            ><UIcon :name="tool.icon" /></span>
            <h3 class="mt-2.5 mb-0.75 max-desktop:mt-1.75 max-desktop:text-base">{{ tool.name }}</h3>
            <p class="text-caption text-muted">{{ tool.description }}</p>
        </NuxtLink>
    </div>
</template>
