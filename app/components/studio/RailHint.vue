<script setup lang="ts">
defineProps<{ text: string; keys?: string[]; disabled?: boolean }>();
</script>

<template>
    <UTooltip
        :disabled="disabled"
        :text="text"
        :kbds="keys?.map(value => ({ value, variant: 'soft' as const }))"
        :delay-duration="200"
        :content="{ side: 'right', sideOffset: 14 }"
        arrow
    >
        <slot />
    </UTooltip>
</template>
