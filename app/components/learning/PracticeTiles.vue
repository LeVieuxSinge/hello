<script setup lang="ts">
import { tools } from "#shared/data/studio";
</script>

<template>
    <div class="tiles">
        <NuxtLink
            v-for="tool in tools"
            :key="tool.id"
            :to="`/practice/${tool.id}`"
            class="card card-link tile"
        >
            <span
                class="tile-icon"
                :class="`tone-${tool.color}`"
            ><UIcon :name="tool.icon" /></span>
            <h3>{{ tool.name }}</h3>
            <p class="small muted">{{ tool.description }}</p>
        </NuxtLink>
    </div>
</template>

<style scoped>
.tiles { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
.tile { padding: 16px; border-radius: 16px; }
.tile h3 { margin-top: 10px; margin-bottom: 3px; }
@media (max-width: 1120px) {
    .tiles { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 760px) {
    .tiles { gap: 12px; }
    .tile { padding: 12px; }
    .tile h3 { font-size: 16px; margin-top: 7px; }
    .tile-icon { width: 32px; height: 32px; }
}
</style>
