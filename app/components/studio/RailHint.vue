<script setup lang="ts">
defineProps<{ text: string; shortcut?: string; disabled?: boolean }>();
</script>

<template>
    <UTooltip
        :disabled="disabled"
        :text="text"
        :kbds="shortcut ? ['G', shortcut] : undefined"
        :delay-duration="200"
        :content="{ side: 'right', sideOffset: 14 }"
        :ui="{
            content: 'h-9 gap-3 rounded-xl bg-[#1b2925] px-3 text-sm text-white shadow-lg ring-0',
            arrow: 'fill-[#1b2925] stroke-none',
            kbds: 'inline-flex gap-0.5 before:hidden [&_kbd]:bg-white/10 [&_kbd]:text-white [&_kbd]:ring-0',
            kbdsSize: 'md',
        }"
        arrow
    >
        <slot />
    </UTooltip>
</template>
